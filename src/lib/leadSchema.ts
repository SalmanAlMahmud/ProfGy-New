import { z } from "zod";
import { isValidPhoneNumber, type CountryCode } from "libphonenumber-js";

/**
 * Default ISO country code used for local phone number validation.
 * Must be a NEXT_PUBLIC_* variable so the client and server agree.
 */
export const DEFAULT_COUNTRY = (process.env.NEXT_PUBLIC_DEFAULT_COUNTRY as CountryCode) || "BD";

const PHONE_ERROR = "Enter a valid phone number.";

/**
 * Shared Lead Schema for Client and API Route validation
 */
export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters)")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(120, "Email is too long"),
  phone: z
    .string()
    .trim()
    .min(6, PHONE_ERROR)
    .refine((val) => {
      try {
        if (val.startsWith("+")) {
          return isValidPhoneNumber(val);
        }
        return isValidPhoneNumber(val, DEFAULT_COUNTRY) || /^[0-9+\s()-]{7,20}$/.test(val);
      } catch {
        return /^[0-9+\s()-]{7,20}$/.test(val);
      }
    }, PHONE_ERROR),
  social: z
    .string()
    .trim()
    .max(200, "Link is too long")
    .optional()
    .or(z.literal("")),
  // Honeypot field for spam bots - should remain empty. Length is intentionally
  // not constrained here so the API can silently discard spam instead of
  // returning a validation error that reveals the trap.
  honeypot: z.string().max(500).optional(),
  // Metadata fields for context capture & origin attribution
  source: z.string().optional(),
  fillTimeMs: z.number().optional(),
  pagePath: z.string().optional(),
  referrer: z.string().optional(),
  utm: z.record(z.string()).optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;
