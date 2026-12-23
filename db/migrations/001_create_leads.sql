-- ProfGy lead storage
-- Run this migration against the Neon database before enabling the lead API.

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  social text NOT NULL DEFAULT '',
  source text NOT NULL DEFAULT 'modal',
  plan_id text,
  plan_label text,
  pricing_context text,
  page_path text NOT NULL DEFAULT '/',
  referrer text NOT NULL DEFAULT '',
  utm jsonb,
  email_status text NOT NULL DEFAULT 'pending'
    CHECK (email_status IN ('pending', 'sending', 'sent', 'failed')),
  resend_message_id text,
  email_error text,
  email_attempted_at timestamptz,
  email_sent_at timestamptz,
  CONSTRAINT leads_idempotency_key_unique UNIQUE (idempotency_key),
  CONSTRAINT leads_idempotency_key_not_blank CHECK (length(btrim(idempotency_key)) > 0)
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx
  ON leads (created_at DESC);

CREATE INDEX IF NOT EXISTS leads_email_status_idx
  ON leads (email_status, created_at);
