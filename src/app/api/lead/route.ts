import { randomUUID } from "node:crypto";
import { NextResponse,after } from "next/server";
import { parsePhoneNumber } from "libphonenumber-js";
import { leadSchema, DEFAULT_COUNTRY } from "@/lib/leadSchema";
import { getPricingDetails } from "@/lib/leadContext";
import {
  insertLead,
  markLeadEmailFailed,
  markLeadEmailSending,
  markLeadEmailSent,
} from "@/lib/leadStore";
import { sendLeadEmail, type LeadEmailInput } from "@/lib/leadEmail";

export const runtime = "nodejs";

// In-memory rate limiting fallback for development / serverless instances
interface RateLimitRecord {
  count: number;
  resetAt: number;
}
const ipRateLimitMap = new Map<string, RateLimitRecord>();
const RATE_LIMIT_MAX = 5; // max 5 submissions
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_IDEMPOTENCY_KEY_LENGTH = 128;

async function checkRateLimit(ip: string): Promise<boolean> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const key = `profgy_ratelimit_${ip.replace(/[^a-zA-Z0-9_]/g, "_")}`;
      const incrRes = await fetch(`${upstashUrl}/incr/${key}`, {
        headers: { Authorization: `Bearer ${upstashToken}` },
        cache: "no-store",
      });
      const data = await incrRes.json();
      const count = Number(data.result);

      if (count === 1) {
        // Set 10-minute expiry on first request
        await fetch(`${upstashUrl}/expire/${key}/600`, {
          headers: { Authorization: `Bearer ${upstashToken}` },
          cache: "no-store",
        });
      }

      return count <= RATE_LIMIT_MAX;
    } catch {
      // Fallback to in-memory check if Redis request fails
    }
  }

  // In-memory rate limiting fallback
  const now = Date.now();
  const record = ipRateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    ipRateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  record.count += 1;
  return record.count <= RATE_LIMIT_MAX;
}

function normalizePhoneNumber(rawPhone: string): string {
  try {
    const parsed = rawPhone.startsWith("+")
      ? parsePhoneNumber(rawPhone)
      : parsePhoneNumber(rawPhone, DEFAULT_COUNTRY);

    if (parsed && parsed.isValid()) {
      return parsed.format("E.164");
    }
  } catch {
    // Return sanitized original if strict parse fails
  }
  return rawPhone.trim();
}

function getIdempotencyKey(request: Request): string {
  const raw = request.headers.get("idempotency-key")?.trim();
  if (raw && raw.length <= MAX_IDEMPOTENCY_KEY_LENGTH && /^[A-Za-z0-9._:-]+$/.test(raw)) {
    return raw;
  }

  // Preserve compatibility for callers that do not send the header.
  return randomUUID();
}

function getSafeErrorName(error: unknown): string {
  return error instanceof Error ? error.name : "UnknownError";
}

async function attemptEmailNotification(
  leadId: string,
  emailLead: LeadEmailInput
): Promise<void> {
  const attemptedAt = new Date().toISOString();

  // Do not attempt delivery unless the database is reachable for status tracking.
  try {
    await markLeadEmailSending(leadId, attemptedAt);
  } catch (error) {
    console.error(
      `[Lead Email] Could not mark email as sending (${getSafeErrorName(error)}); delivery skipped.`
    );
    return;
  }

  try {
    const result = await sendLeadEmail(emailLead);

    if (result.status === "sent") {
      try {
        await markLeadEmailSent(leadId, result.providerMessageId, result.sentAt);
      } catch (error) {
        console.error(
          `[Lead Email] Email was accepted but its status could not be recorded (${getSafeErrorName(error)}).`
        );
      }
      return;
    }

    console.error(`[Lead Email] ${result.error}`);
    try {
      await markLeadEmailFailed(leadId, result.error, result.attemptedAt);
    } catch (error) {
      console.error(
        `[Lead Email] Failed status could not be recorded (${getSafeErrorName(error)}).`
      );
    }
  } catch (error) {
    console.error(`[Lead Email] Unexpected delivery error (${getSafeErrorName(error)}).`);
    try {
      await markLeadEmailFailed(leadId, "Unexpected email delivery error.", attemptedAt);
    } catch (markError) {
      console.error(
        `[Lead Email] Failed status could not be recorded (${getSafeErrorName(markError)}).`
      );
    }
  }
}

interface SecondaryNotificationPayload {
  name: string;
  email: string;
  phone: string;
  social: string;
  source: string;
  pagePath: string;
  referrer: string;
  utm?: Record<string, string>;
  timestamp: string;
}

async function deliverSecondaryNotifications(payload: SecondaryNotificationPayload) {
  const deliveryPromises: Promise<unknown>[] = [];

  const sheetWebhookUrl = process.env.LEAD_SHEET_WEBHOOK_URL;
  if (sheetWebhookUrl) {
    deliveryPromises.push(
      fetch(sheetWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then((response) => {
          if (!response.ok) {
            console.error(`[Sheet Webhook] Request rejected (HTTP ${response.status}).`);
          }
        })
        .catch(() => {
          console.error("[Sheet Webhook] Request failed due to a network or service error.");
        })
    );
  }

  const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.TELEGRAM_CHAT_ID;
  if (telegramBotToken && telegramChatId) {
    const text = `New ProfGy Lead
Name: ${payload.name}
Email: ${payload.email}
Phone: ${payload.phone}
Social: ${payload.social || "None"}
Source: ${payload.source}
Page: ${payload.pagePath}
Time: ${payload.timestamp}`;

    deliveryPromises.push(
      fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text,
        }),
      })
        .then((response) => {
          if (!response.ok) {
            console.error(`[Telegram] Request rejected (HTTP ${response.status}).`);
          }
        })
        .catch(() => {
          console.error("[Telegram] Request failed due to a network or service error.");
        })
    );
  }

  if (deliveryPromises.length > 0) {
    await Promise.allSettled(deliveryPromises);
  }
}

export async function POST(request: Request) {
  try {
    // Extract Client IP
    const forwarded = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");
    const cfIp = request.headers.get("cf-connecting-ip");
    const clientIp = (forwarded?.split(",")[0] || realIp || cfIp || "127.0.0.1").trim();

    // Check IP rate limit
    const isAllowed = await checkRateLimit(clientIp);
    if (!isAllowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload" },
        { status: 400 }
      );
    }

    // Validate body using shared schema
    const validation = leadSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          ok: false,
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      social,
      honeypot,
      source = "modal",
      fillTimeMs,
      pagePath = "/",
      referrer = "",
      utm,
    } = validation.data;

    // Spam Protection 1: Honeypot trap
    if (honeypot && honeypot.length > 0) {
      // Silently discard spam without alerting the bot
      return NextResponse.json({ ok: true });
    }

    // Spam Protection 2: Minimum fill time (must be >= 2000ms)
    if (typeof fillTimeMs === "number" && fillTimeMs < 2000) {
      return NextResponse.json(
        { ok: false, error: "Submission completed too fast. Please try again." },
        { status: 400 }
      );
    }

    // Normalize phone number with libphonenumber-js
    const normalizedPhone = normalizePhoneNumber(phone);
    const timestamp = new Date().toISOString();
    const resolvedReferrer = referrer || request.headers.get("referer") || "";
    const idempotencyKey = getIdempotencyKey(request);
    const pricing = getPricingDetails(source);

    const leadForStorage = {
      idempotencyKey,
      createdAt: timestamp,
      name,
      email,
      phone: normalizedPhone,
      social: social || "",
      source,
      planId: pricing?.planId ?? null,
      planLabel: pricing?.planLabel ?? null,
      pricingContext: pricing?.pricingContext ?? null,
      pagePath,
      referrer: resolvedReferrer,
      utm: utm ?? null,
    };

    // The lead must be stored before any notification is attempted.
    const storageResult = await insertLead(leadForStorage);

    if (!storageResult.inserted) {
      // A retry of an already stored submission: return success without re-notifying.
      return NextResponse.json({ ok: true, message: "Lead captured successfully" });
    }

    const secondaryPayload: SecondaryNotificationPayload = {
      name,
      email,
      phone: normalizedPhone,
      social: social || "",
      source,
      pagePath,
      referrer: resolvedReferrer,
      utm,
      timestamp,
    };

    try {
      await attemptEmailNotification(storageResult.leadId, {
        leadId: storageResult.leadId,
        name,
        email,
        phone: normalizedPhone,
        social: social || "",
        source,
        pagePath,
        referrer: resolvedReferrer,
        utm: utm ?? null,
        timestamp,
      });

      await deliverSecondaryNotifications(secondaryPayload);
    } catch (error) {
      // The lead is already stored; notification problems must not turn this into a failure.
      console.error(`[Lead] Post-storage notification error (${getSafeErrorName(error)}).`);
    }

    return NextResponse.json({ ok: true, message: "Lead captured successfully" });
  } catch {
    // Never leak stack trace or internal details
    return NextResponse.json(
      { ok: false, error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Method Not Allowed" },
    { status: 405 }
  );
}
