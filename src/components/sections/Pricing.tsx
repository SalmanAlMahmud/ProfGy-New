import React from "react";
import { pricingContent } from "@/content/pricing";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PricingCards } from "./PricingCards";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative overflow-hidden border-t border-white/5 py-20 md:py-[120px] z-10"
    >
      <div
        className="absolute inset-0 pointer-events-none -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute rounded-full blur-[100px] opacity-65"
          style={{
            width: "760px",
            height: "620px",
            left: "50%",
            top: "35%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(ellipse at center, rgba(116, 37, 224, 0.34) 0%, rgba(91, 29, 179, 0.16) 45%, transparent 72%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1180px] px-6">
        <div className="mx-auto max-w-[44rem] text-center">
          <SplitHeading
            as="h2"
            text={pricingContent.headline}
            className="text-display-h2 text-ink mx-auto max-w-[12em]"
          />
          <Reveal delay={1} className="mx-auto mt-5 max-w-[38rem]">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {pricingContent.subtext}
            </p>
          </Reveal>
        </div>

        <PricingCards />
      </div>
    </section>
  );
}
