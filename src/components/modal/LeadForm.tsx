"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { siteConfig } from "@/content/site";
import { leadSchema, type LeadFormData } from "@/lib/leadSchema";
import { markLeadSubmitted } from "@/lib/modalTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type FocusedFieldName = "none" | "name" | "email" | "phone" | "social";

type ServerFieldErrors = Partial<Record<"name" | "email" | "phone" | "social", string>>;

function readServerFieldErrors(data: unknown): ServerFieldErrors | null {
  if (!data || typeof data !== "object") return null;
  const errors = (data as { errors?: unknown }).errors;
  if (!errors || typeof errors !== "object") return null;

  const result: ServerFieldErrors = {};
  for (const field of ["name", "email", "phone", "social"] as const) {
    const value = (errors as Record<string, unknown>)[field];
    if (Array.isArray(value)) {
      const first = value.find(
        (item): item is string => typeof item === "string" && item.length > 0
      );
      if (first) result[field] = first;
    } else if (typeof value === "string" && value.length > 0) {
      result[field] = value;
    }
  }

  return Object.keys(result).length > 0 ? result : null;
}

function getSubmissionErrorMessage(status: number): string {
  if (status === 429) {
    return "Too many requests from this connection. Please wait a few minutes and try again, or contact us directly.";
  }
  if (status === 400) {
    return "Please check your details. If everything looks right, wait a moment and try again.";
  }
  return "We couldn’t send your request just now. Please try again, or contact us directly.";
}

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `submission-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

interface LeadFormProps {
  source?: string;
  onFieldFocus?: (fieldName: FocusedFieldName) => void;
  onErrorState?: (hasError: boolean) => void;
  onSuccessState?: (isSubmitted: boolean) => void;
}

export function LeadForm({
  source = "modal",
  onFieldFocus,
  onErrorState,
  onSuccessState,
}: LeadFormProps) {
  const prefersReduced = useReducedMotion();
  const formMountTime = useRef(Date.now());
  const idempotencyKeyRef = useRef<string | null>(null);

  const getSubmissionKey = () => {
    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = createIdempotencyKey();
    }
    return idempotencyKeyRef.current;
  };

  const whatsappDigits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[^0-9]/g, "");
  const hasWhatsapp = whatsappDigits.length >= 8 && whatsappDigits !== "1234567890";
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        "Hi ProfGy, I would like to discuss my personal brand."
      )}`
    : "";
  const contactFallbackHref = hasWhatsapp ? whatsappUrl : `mailto:${siteConfig.email}`;
  const contactFallbackLabel = hasWhatsapp ? "Chat on WhatsApp" : "Email us instead";

  const [formData, setFormData] = useState<LeadFormData>({
    name: "",
    email: "",
    phone: "",
    social: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [apiError, setApiError] = useState("");

  const handleChange = (field: keyof LeadFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  useEffect(() => {
    const hasAnyError = Boolean(apiError) || Object.values(errors).some(Boolean);
    onErrorState?.(hasAnyError);
  }, [apiError, errors, onErrorState]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    // Honeypot bot trap
    if (formData.honeypot && formData.honeypot.length > 0) {
      // Silently pretend success to bots
      setStatus("success");
      onSuccessState?.(true);
      return;
    }

    const fillTimeMs = Date.now() - formMountTime.current;

    // Context attributes
    let utm: Record<string, string> | undefined;
    let pagePath = "/";
    let referrer = "";

    if (typeof window !== "undefined") {
      pagePath = window.location.pathname;
      referrer = document.referrer;
      const searchParams = new URLSearchParams(window.location.search);
      const extractedUtm: Record<string, string> = {};
      ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((k) => {
        const v = searchParams.get(k);
        if (v) extractedUtm[k] = v;
      });
      if (Object.keys(extractedUtm).length > 0) {
        utm = extractedUtm;
      }
    }

    const validationResult = leadSchema.safeParse({
      ...formData,
      source,
      fillTimeMs,
      pagePath,
      referrer,
      utm,
    });

    if (!validationResult.success) {
      const fieldErrors: Partial<Record<keyof LeadFormData, string>> = {};
      for (const issue of validationResult.error.issues) {
        const path = issue.path[0] as keyof LeadFormData;
        if (path && !fieldErrors[path]) {
          fieldErrors[path] = issue.message;
        }
      }
      setErrors(fieldErrors);
      onErrorState?.(true);

      // Focus first error field
      const firstErrorField = Object.keys(fieldErrors)[0];
      if (firstErrorField) {
        const el = document.getElementById(`lead-${firstErrorField}`);
        el?.focus();
        onFieldFocus?.(firstErrorField as FocusedFieldName);
      }
      return;
    }

    setStatus("submitting");
    setApiError("");
    onErrorState?.(false);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": getSubmissionKey(),
        },
        body: JSON.stringify({
          ...validationResult.data,
          source,
          fillTimeMs,
          pagePath,
          referrer,
          utm,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok !== false) {
        setStatus("success");
        onSuccessState?.(true);
        markLeadSubmitted();
      } else {
        setStatus("error");
        const serverFieldErrors = readServerFieldErrors(data);
        if (serverFieldErrors) {
          setErrors(serverFieldErrors);
          setApiError("Please check the highlighted fields and try again.");
          onErrorState?.(true);

          const firstErrorField = Object.keys(serverFieldErrors)[0];
          if (firstErrorField) {
            const el = document.getElementById(`lead-${firstErrorField}`);
            el?.focus();
            onFieldFocus?.(firstErrorField as FocusedFieldName);
          }
        } else {
          setApiError(getSubmissionErrorMessage(res.status));
          onErrorState?.(true);
        }
      }
    } catch {
      setStatus("error");
      setApiError("We couldn’t reach the server. Check your connection and try again, or contact us directly.");
      onErrorState?.(true);
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-6 px-2 space-y-6 animate-fade-in" role="status" aria-live="polite">
        {/* Animated Checkmark + Prof Thumbs Up */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-[#7425E0]/40 to-[#a874ff]/30 flex items-center justify-center border border-primary/40 shadow-glow mb-4">
            <svg
              className="w-10 h-10 text-white"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="24" cy="24" r="20" className="opacity-20 stroke-primary" />
              <path
                d="M14 24l7 7 13-13"
                className={prefersReduced ? "" : "animate-draw-check"}
                style={{
                  strokeDasharray: 40,
                  strokeDashoffset: prefersReduced ? 0 : 0,
                }}
              />
            </svg>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-xs font-semibold text-purple-200 mb-2">
            <span>👍 Prof gives a thumbs-up</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Request received.
          </h3>
          <p className="text-muted text-sm max-w-sm mt-2 leading-relaxed">
            We’ll review your inquiry and reach out with the next step.
          </p>
        </div>

        {/* WhatsApp direct fallback */}
        <div className="pt-2 border-t border-white/10 flex flex-col items-center gap-2">
          <span className="text-xs text-muted/70">Prefer to message us directly?</span>
          <a
            href={contactFallbackHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-xs font-medium hover:underline ${
              hasWhatsapp ? "text-[#25D366]" : "text-primary-light"
            }`}
          >
            <span>{contactFallbackLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
      {/* Hidden honeypot field for bot trapping */}
      <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
        <label htmlFor="company_lead_hp">Leave empty</label>
        <input
          id="company_lead_hp"
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={(e) => handleChange("honeypot", e.target.value)}
        />
      </div>

      {apiError && (
        <div
          role="alert"
          className="p-3.5 text-xs rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 leading-relaxed space-y-1.5"
        >
          <p>{apiError}</p>
          <a
            href={contactFallbackHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold hover:underline ${
              hasWhatsapp ? "text-[#25D366]" : "text-primary-light"
            }`}
          >
            <span>{contactFallbackLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      )}

      {/* Field 1: Name (Stagger 1: 0.30s) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={prefersReduced ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.30, ease: "easeOut" }}
        className="space-y-1"
      >
        <label htmlFor="lead-name" className="block text-xs font-semibold text-ink/90">
          Name
        </label>
        <div className="relative">
          <input
            id="lead-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            inputMode="text"
            placeholder="e.g. Jane Doe"
            value={formData.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "lead-name-error" : undefined}
            onFocus={() => onFieldFocus?.("name")}
            onBlur={() => onFieldFocus?.("none")}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`w-full h-14 px-5 rounded-2xl bg-white text-neutral-900 placeholder:text-neutral-400 font-medium text-[16px] outline-none transition-all duration-200 border ${
              errors.name
                ? "border-red-400 focus:ring-4 focus:ring-red-400/20"
                : "border-transparent focus:border-primary focus:ring-4 focus:ring-primary/25"
            }`}
          />
        </div>
        {errors.name && (
          <p id="lead-name-error" className="text-xs text-red-300 font-medium px-2 pt-0.5">
            {errors.name}
          </p>
        )}
      </motion.div>

      {/* Field 2: Email (Stagger 2: 0.36s) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={prefersReduced ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.36, ease: "easeOut" }}
        className="space-y-1"
      >
        <label htmlFor="lead-email" className="block text-xs font-semibold text-ink/90">
          Email address
        </label>
        <div className="relative">
          <input
            id="lead-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="e.g. you@example.com"
            value={formData.email}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "lead-email-error" : undefined}
            onFocus={() => onFieldFocus?.("email")}
            onBlur={() => onFieldFocus?.("none")}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`w-full h-14 px-5 rounded-2xl bg-white text-neutral-900 placeholder:text-neutral-400 font-medium text-[16px] outline-none transition-all duration-200 border ${
              errors.email
                ? "border-red-400 focus:ring-4 focus:ring-red-400/20"
                : "border-transparent focus:border-primary focus:ring-4 focus:ring-primary/25"
            }`}
          />
        </div>
        {errors.email && (
          <p id="lead-email-error" className="text-xs text-red-300 font-medium px-2 pt-0.5">
            {errors.email}
          </p>
        )}
      </motion.div>

      {/* Field 3: Phone / WhatsApp (Stagger 3: 0.42s) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={prefersReduced ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.42, ease: "easeOut" }}
        className="space-y-1"
      >
        <label htmlFor="lead-phone" className="block text-xs font-semibold text-ink/90">
          Phone or WhatsApp
        </label>
        <div className="relative">
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+1 555 123 4567"
            value={formData.phone}
            aria-invalid={!!errors.phone}
            aria-describedby={
              errors.phone ? "lead-phone-help lead-phone-error" : "lead-phone-help"
            }
            onFocus={() => onFieldFocus?.("phone")}
            onBlur={() => onFieldFocus?.("none")}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={`w-full h-14 px-5 rounded-2xl bg-white text-neutral-900 placeholder:text-neutral-400 font-medium text-[16px] outline-none transition-all duration-200 border ${
              errors.phone
                ? "border-red-400 focus:ring-4 focus:ring-red-400/20"
                : "border-transparent focus:border-primary focus:ring-4 focus:ring-primary/25"
            }`}
          />
        </div>
        <p id="lead-phone-help" className="text-xs text-muted/80 px-2 pt-0.5">
          Include your country code.
        </p>
        {errors.phone && (
          <p id="lead-phone-error" className="text-xs text-red-300 font-medium px-2 pt-0.5">
            {errors.phone}
          </p>
        )}
      </motion.div>

      {/* Field 4: Website / Social Link (Stagger 4: 0.48s) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={prefersReduced ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.48, ease: "easeOut" }}
        className="space-y-1"
      >
        <label htmlFor="lead-social" className="block text-xs font-semibold text-ink/90">
          Website / social link (optional)
        </label>
        <div className="relative">
          <input
            id="lead-social"
            name="social"
            type="url"
            autoComplete="url"
            inputMode="url"
            placeholder="e.g. https://linkedin.com/in/your-name"
            value={formData.social}
            aria-invalid={!!errors.social}
            aria-describedby={errors.social ? "lead-social-error" : undefined}
            onFocus={() => onFieldFocus?.("social")}
            onBlur={() => onFieldFocus?.("none")}
            onChange={(e) => handleChange("social", e.target.value)}
            className={`w-full h-14 px-5 rounded-2xl bg-white text-neutral-900 placeholder:text-neutral-400 font-medium text-[16px] outline-none transition-all duration-200 border ${
              errors.social
                ? "border-red-400 focus:ring-4 focus:ring-red-400/20"
                : "border-transparent focus:border-primary focus:ring-4 focus:ring-primary/25"
            }`}
          />
        </div>
        {errors.social && (
          <p id="lead-social-error" className="text-xs text-red-300 font-medium px-2 pt-0.5">
            {errors.social}
          </p>
        )}
      </motion.div>

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={prefersReduced ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.52, ease: "easeOut" }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-light">
          What happens next
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          We’ll review your details and reach out with the next step.
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted/80">
          No spam, no obligation.
        </p>
        <a
          href={contactFallbackHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline ${
            hasWhatsapp ? "text-[#25D366]" : "text-primary-light"
          }`}
        >
          <span>{contactFallbackLabel}</span>
          <span aria-hidden="true">→</span>
        </a>
      </motion.div>

      {/* Full-width Gradient Submit Button (Stagger 5: 0.54s) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={prefersReduced ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.54, ease: "easeOut" }}
        className="pt-2"
      >
        <button
          type="submit"
          disabled={status === "submitting"}
          data-cursor="cta"
          className="group relative w-full h-14 rounded-2xl bg-gradient-to-r from-[#a874ff] via-[#8539f0] to-[#7425E0] text-white font-semibold text-[1.05rem] tracking-tight shadow-[0_10px_35px_rgba(116,37,224,0.45)] hover:shadow-[0_12px_45px_rgba(116,37,224,0.65)] active:scale-[0.985] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 overflow-hidden"
        >
          {status === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              <span>Sending request…</span>
            </span>
          ) : (
            <>
              <span>Send request</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 ease-out group-hover:translate-x-1 font-bold"
              >
                →
              </span>
            </>
          )}
        </button>
      </motion.div>

      {/* Privacy Reassurance + Policy Link (Fades last: 0.64s) */}
      <motion.p
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={prefersReduced ? false : { opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.64, ease: "easeOut" }}
        className="text-center text-xs text-muted/80 pt-1 leading-relaxed"
      >
        We use your details only to respond to your inquiry. Read our{" "}
        <Link
          href="/privacy"
          className="underline hover:text-white transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy Policy
          <span className="sr-only"> (opens in a new tab)</span>
        </Link>
        .
      </motion.p>
    </form>
  );
}
