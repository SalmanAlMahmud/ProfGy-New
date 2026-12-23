import { pricingContent, type PricingPackage } from "@/content/pricing";

export interface LeadPricingDetails {
  planId: PricingPackage["id"];
  planLabel: string;
  pricingContext: string;
}

/**
 * Resolve the selected International pricing plan encoded in a modal source.
 * Sources that are not pricing context return null.
 */
export function getPricingDetails(source: string): LeadPricingDetails | null {
  const parts = source.split(":");
  if (parts.length !== 3 || parts[0] !== "pricing" || parts[1] !== "intl") return null;

  const planId = parts[2];
  const pkg = pricingContent.packages.find((item) => item.id === planId);
  if (!pkg) return null;

  return {
    planId: pkg.id,
    planLabel: pkg.label,
    pricingContext: `${pkg.label} plan · International pricing`,
  };
}

/**
 * User-facing pricing context used by the lead modal and notification email.
 */
export function getPricingContext(source: string): string | null {
  return getPricingDetails(source)?.pricingContext ?? null;
}
