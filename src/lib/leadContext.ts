import { pricingContent, localPackages, type PricingPackage } from "@/content/pricing";

export interface LeadPricingDetails {
  planId: PricingPackage["id"];
  planLabel: string;
  pricingContext: string;
}

/**
 * Resolve the selected pricing plan encoded in a modal source,
 * e.g. "pricing:intl:growth" or "pricing:local:starter".
 */
export function getPricingDetails(source: string): LeadPricingDetails | null {
  const [kind, market, planId, extra] = source.split(":");
  if (kind !== "pricing" || extra !== undefined) return null;
  if (market !== "intl" && market !== "local") return null;

  const packages = market === "local" ? localPackages : pricingContent.packages;
  const pkg = packages.find((item) => item.id === planId);
  if (!pkg) return null;

  return {
    planId: pkg.id,
    planLabel: pkg.label,
    pricingContext: `${pkg.label} plan · ${market === "local" ? "Bangladesh" : "International"} pricing`,
  };
}

/**
 * User-facing pricing context used by the lead modal and notification email.
 */
export function getPricingContext(source: string): string | null {
  return getPricingDetails(source)?.pricingContext ?? null;
}
