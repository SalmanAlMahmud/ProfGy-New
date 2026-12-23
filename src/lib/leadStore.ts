import "server-only";

import { neon } from "@neondatabase/serverless";

export interface NewLeadRecord {
  idempotencyKey: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  social: string;
  source: string;
  planId: string | null;
  planLabel: string | null;
  pricingContext: string | null;
  pagePath: string;
  referrer: string;
  utm: Record<string, string> | null;
}

export type InsertLeadResult =
  | { inserted: true; leadId: string }
  | { inserted: false; leadId: null };

function getDatabaseUrl(): string {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error("Lead storage is not configured: DATABASE_URL is missing.");
  }
  return databaseUrl;
}

function getSql() {
  return neon(getDatabaseUrl());
}

function sanitizeStoredError(error: string): string {
  const sanitized = error
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 500);

  return sanitized || "Email delivery failed.";
}

/**
 * Persist a validated lead once per idempotency key.
 * Returns inserted: false when the key already exists.
 */
export async function insertLead(lead: NewLeadRecord): Promise<InsertLeadResult> {
  const sql = getSql();
  const utmJson = lead.utm ? JSON.stringify(lead.utm) : null;

  const rows = (await sql`
    INSERT INTO leads (
      idempotency_key,
      created_at,
      name,
      email,
      phone,
      social,
      source,
      plan_id,
      plan_label,
      pricing_context,
      page_path,
      referrer,
      utm,
      email_status
    )
    VALUES (
      ${lead.idempotencyKey},
      ${lead.createdAt},
      ${lead.name},
      ${lead.email},
      ${lead.phone},
      ${lead.social},
      ${lead.source},
      ${lead.planId},
      ${lead.planLabel},
      ${lead.pricingContext},
      ${lead.pagePath},
      ${lead.referrer},
      ${utmJson}::jsonb,
      'pending'
    )
    ON CONFLICT (idempotency_key) DO NOTHING
    RETURNING id
  `) as Array<{ id: string }>;

  if (rows.length === 0) {
    return { inserted: false, leadId: null };
  }

  return { inserted: true, leadId: String(rows[0].id) };
}

export async function markLeadEmailSending(leadId: string, attemptedAt: string): Promise<void> {
  const sql = getSql();

  await sql`
    UPDATE leads
    SET
      email_status = 'sending',
      resend_message_id = NULL,
      email_error = NULL,
      email_attempted_at = ${attemptedAt},
      email_sent_at = NULL
    WHERE id = ${leadId}::uuid
  `;
}

export async function markLeadEmailSent(
  leadId: string,
  providerMessageId: string,
  sentAt: string
): Promise<void> {
  const sql = getSql();

  await sql`
    UPDATE leads
    SET
      email_status = 'sent',
      resend_message_id = ${providerMessageId},
      email_error = NULL,
      email_attempted_at = COALESCE(email_attempted_at, ${sentAt}),
      email_sent_at = ${sentAt}
    WHERE id = ${leadId}::uuid
  `;
}

export async function markLeadEmailFailed(
  leadId: string,
  error: string,
  attemptedAt: string
): Promise<void> {
  const sql = getSql();

  await sql`
    UPDATE leads
    SET
      email_status = 'failed',
      resend_message_id = NULL,
      email_error = ${sanitizeStoredError(error)},
      email_attempted_at = ${attemptedAt},
      email_sent_at = NULL
    WHERE id = ${leadId}::uuid
  `;
}
