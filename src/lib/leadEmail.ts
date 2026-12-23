import "server-only";

import { getPricingDetails } from "@/lib/leadContext";
import { siteUrl } from "@/lib/seo";

export interface LeadEmailInput {
  leadId: string;
  name: string;
  email: string;
  phone: string;
  social: string;
  source: string;
  pagePath: string;
  referrer: string;
  utm: Record<string, string> | null;
  timestamp: string;
}

export interface LeadEmailContent {
  subject: string;
  html: string;
  text: string;
}

export type LeadEmailDeliveryResult =
  | {
      status: "sent";
      providerMessageId: string;
      attemptedAt: string;
      sentAt: string;
    }
  | {
      status: "failed";
      error: string;
      attemptedAt: string;
      sentAt: null;
    };

const RESEND_API_URL = "https://api.resend.com/emails";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
    // Treat malformed or relative URLs as plain text.
  }
  return null;
}

function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? timestamp : `${date.toISOString()} (UTC)`;
}

function getUtmEntries(utm: Record<string, string> | null): Array<[string, string]> {
  if (!utm) return [];

  return UTM_KEYS.flatMap((key) => {
    const value = utm[key];
    return value ? [[key, value] as [string, string]] : [];
  });
}

export function buildLeadEmail(lead: LeadEmailInput): LeadEmailContent {
  const pricing = getPricingDetails(lead.source);
  const submittedAt = formatTimestamp(lead.timestamp);
  const planLabel = pricing?.planLabel ?? "Not specified";
  const pricingContext = pricing?.pricingContext ?? null;
  const utmEntries = getUtmEntries(lead.utm);
  const referrer = lead.referrer || "Direct";

  const safeSocialUrl = safeHttpUrl(lead.social);
  const phoneHref = `tel:${lead.phone.replace(/[^\d+]/g, "")}`;
  const emailHref = `mailto:${lead.email}`;

  const escapedName = escapeHtml(lead.name);
  const escapedEmail = escapeHtml(lead.email);
  const escapedPhone = escapeHtml(lead.phone);
  const escapedSocial = lead.social ? escapeHtml(lead.social) : "Not provided";
  const escapedSource = escapeHtml(lead.source);
  const escapedPagePath = escapeHtml(lead.pagePath);
  const escapedReferrer = escapeHtml(referrer);
  const escapedSubmittedAt = escapeHtml(submittedAt);
  const escapedPlanLabel = escapeHtml(planLabel);
  const escapedPricingContext = pricingContext ? escapeHtml(pricingContext) : null;

  const htmlUtm =
    utmEntries.length > 0
      ? `<p><strong>UTM:</strong> ${utmEntries
          .map(([key, value]) => `${escapeHtml(key)}=${escapeHtml(value)}`)
          .join(" · ")}</p>`
      : "";

  const html = `
    <div style="font-family: sans-serif; max-width: 560px; line-height: 1.6; color: #1e1e24;">
          <div style="background-color: #ffffff; padding: 12px 0;">
        <img src="${siteUrl}/images/profgy-logo-on-light.png" width="140" height="32" alt="ProfGy" />
      </div>
      <h2 style="color: #7425E0; margin-bottom: 4px;">New Lead Captured</h2>
      <p style="color: #6c667a; margin-top: 0; font-size: 14px;">Submitted at ${escapedSubmittedAt}</p>
      <hr style="border: none; border-top: 1px solid #e5e2ed; margin: 16px 0;" />
      <p><strong>Name:</strong> ${escapedName}</p>
      <p><strong>Email:</strong> <a href="${escapeHtml(emailHref)}">${escapedEmail}</a></p>
      <p><strong>Phone / WhatsApp:</strong> <a href="${escapeHtml(phoneHref)}">${escapedPhone}</a></p>
      <p><strong>Social / Website:</strong> ${
        safeSocialUrl
          ? `<a href="${escapeHtml(safeSocialUrl)}">${escapedSocial}</a>`
          : escapedSocial
      }</p>
      <hr style="border: none; border-top: 1px solid #e5e2ed; margin: 16px 0;" />
      <p><strong>Selected plan:</strong> ${escapedPlanLabel}</p>
      ${
        escapedPricingContext
          ? `<p><strong>Pricing context:</strong> ${escapedPricingContext}</p>`
          : ""
      }
      <p style="font-size: 13px; color: #6c667a;">
        <strong>Inquiry source:</strong> ${escapedSource}<br />
        <strong>Page:</strong> ${escapedPagePath}<br />
        <strong>Referrer:</strong> ${escapedReferrer}
      </p>
      ${htmlUtm}
    </div>
  `.trim();

  const textLines = [
    "New ProfGy Lead",
    "",
    `Submitted at: ${submittedAt}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Social / Website: ${lead.social || "Not provided"}`,
    `Selected plan: ${planLabel}`,
    ...(pricingContext ? [`Pricing context: ${pricingContext}`] : []),
    `Inquiry source: ${lead.source}`,
    `Page: ${lead.pagePath}`,
    `Referrer: ${referrer}`,
    ...(utmEntries.length > 0
      ? [`UTM: ${utmEntries.map(([key, value]) => `${key}=${value}`).join(", ")}`]
      : []),
  ];

  const subjectName = lead.name.replace(/[\r\n]+/g, " ").trim() || "Unknown";

  return {
    subject: `New ProfGy Lead: ${subjectName}`,
    html,
    text: textLines.join("\n"),
  };
}

interface EmailConfig {
  apiKey: string;
  from: string;
  to: string;
}

function getEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const to = process.env.LEAD_NOTIFY_EMAIL?.trim();

  if (!apiKey || !from || !to) return null;

  return { apiKey, from, to };
}

export async function sendLeadEmail(lead: LeadEmailInput): Promise<LeadEmailDeliveryResult> {
  const attemptedAt = new Date().toISOString();
  const config = getEmailConfig();

  if (!config) {
    return {
      status: "failed",
      error: "Email configuration is incomplete.",
      attemptedAt,
      sentAt: null,
    };
  }

  const { subject, html, text } = buildLeadEmail(lead);

  try {
    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": lead.leadId,
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        subject,
        html,
        text,
      }),
    });

    if (!response.ok) {
      return {
        status: "failed",
        error: `Resend rejected the email (HTTP ${response.status}).`,
        attemptedAt,
        sentAt: null,
      };
    }

    const data: unknown = await response.json().catch(() => null);
    const providerMessageId =
      data &&
      typeof data === "object" &&
      "id" in data &&
      typeof (data as { id?: unknown }).id === "string"
        ? (data as { id: string }).id.trim()
        : "";

    if (!providerMessageId) {
      return {
        status: "failed",
        error: "Resend did not return a provider message ID.",
        attemptedAt,
        sentAt: null,
      };
    }

    return {
      status: "sent",
      providerMessageId,
      attemptedAt,
      sentAt: new Date().toISOString(),
    };
  } catch {
    return {
      status: "failed",
      error: "Resend request failed due to a network or service error.",
      attemptedAt,
      sentAt: null,
    };
  }
}
