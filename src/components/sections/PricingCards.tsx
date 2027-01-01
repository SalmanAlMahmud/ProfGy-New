"use client";

import React, { useState } from "react";
import clsx from "clsx";
import { pricingContent, localPackages, localTerms, type PricingPackage } from "@/content/pricing";
import { Reveal } from "@/components/ui/Reveal";
import { useModal } from "@/components/modal/ModalProvider";
import styles from "./PricingCards.module.css";

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="mt-[2px] h-4 w-4 shrink-0 text-primary-light" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" className="stroke-current/35" />
      <path d="M5.2 8.2l1.9 1.9 3.8-4.2" className="stroke-current" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PricingCard({
  pkg,
  ctaText,
  onCta,
}: {
  pkg: PricingPackage;
  ctaText: string;
  onCta: (pkg: PricingPackage, target: HTMLElement) => void;
}) {
  const featured = Boolean(pkg.featured);

  return (
    <article
      className={clsx(
        styles.card,
        featured && styles.featured,
        "relative flex h-full flex-col p-6 focus-within:ring-2 focus-within:ring-primary/60 sm:p-8"
      )}
    >
      <div className="mb-6">
        <h3 className="text-xl font-semibold tracking-tight text-white">
          {pkg.label}
        </h3>

        {pkg.offerPrice && (
          <div className="mt-6 flex items-center gap-2.5">
            <s className="text-lg text-muted">
              <span className="sr-only">Standard price </span>
              {pkg.price}
            </s>
            <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-white">25% OFF</span>
          </div>
        )}

        <div className={clsx("flex items-end gap-1.5", pkg.offerPrice ? "mt-3" : "mt-6")}>
          <p className="text-[2.8rem] font-medium leading-none tracking-[-0.04em] text-ink sm:text-[3.2rem]">
            {pkg.offerPrice ?? pkg.price}
          </p>
          <span className="pb-1.5 text-sm text-muted">{pkg.unit}</span>
        </div>

        {pkg.offerNote && <p className="mt-2 text-xs font-semibold text-primary-light">{pkg.offerNote}</p>}
        <p className="mt-4 text-sm leading-relaxed text-muted">{pkg.tagline}</p>
        <p className="mt-3 text-xs leading-relaxed text-primary-light">Best for: {pkg.bestFor}</p>
      </div>

      <div className="h-px w-full bg-white/10" aria-hidden="true" />

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-ink/88">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        data-cursor="cta"
        onClick={(e) => onCta(pkg, e.currentTarget)}
        className={clsx(
          "mt-8 inline-flex w-full items-center justify-center rounded-btn px-5 py-3.5 text-sm font-semibold transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]",
          featured
            ? "bg-primary text-white shadow-glow hover:bg-primary-dark"
            : "border border-white/16 bg-white/[0.04] text-ink hover:border-primary/45 hover:bg-primary/10 hover:text-white"
        )}
        aria-label={`${ctaText} about the ${pkg.label} service`}
      >
        {ctaText}
      </button>
    </article>
  );
}

export function PricingCards() {
  const { openModal } = useModal();
  const [market, setMarket] = useState<"intl" | "local">("intl");
  const isLocal = market === "local";
  const packages = isLocal ? localPackages : pricingContent.packages;
  const terms = isLocal ? localTerms : pricingContent.campaignTerms;
  const branding = packages.filter((p) => p.id !== "authority");
  const editing = packages.find((p) => p.id === "authority");

  const open = (pkg: PricingPackage, target: HTMLElement) =>
    openModal(`pricing:${market}:${pkg.id}`, target.getBoundingClientRect());

  return (
    <div>
      <Reveal delay={2} className="mt-4 flex justify-center">
        <div role="group" aria-label="Choose pricing region" className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
          {([["intl", "International (USD)"], ["local", "Bangladesh (BDT)"]] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={market === value}
              onClick={() => setMarket(value)}
              className={clsx(
                "min-h-11 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                market === value ? "bg-primary text-white" : "text-muted hover:text-white"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-[820px] grid-cols-1 gap-5 md:mt-14 lg:grid-cols-2 lg:gap-6">
        {branding.map((pkg, index) => (
          <Reveal key={pkg.id} delay={index + 2} className="h-full">
            <PricingCard pkg={pkg} ctaText={pricingContent.ctaText} onCta={open} />
          </Reveal>
        ))}
      </div>

      {!isLocal && pricingContent.note && (
        <p className="mx-auto mt-6 max-w-[52rem] text-center text-sm leading-relaxed text-muted/90">
          {pricingContent.note}
        </p>
      )}

      {editing && (
        <Reveal delay={4} className="mx-auto mt-12 max-w-[820px]">
          <div className={clsx(styles.card, "grid gap-7 p-6 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10")}>
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-semibold tracking-tight text-white">
                {editing.label}
              </h3>
              {editing.tiers ? (
                <ul className="mt-6 w-full space-y-2">
                  {editing.tiers.map((tier) => (
                    <li key={tier.name} className="flex items-baseline justify-between border-b border-white/10 pb-2">
                      <span className="text-sm text-muted">{tier.name}</span>
                      <span className="text-xl font-medium text-ink">
                        {tier.price}
                        <span className="ml-1 text-xs text-muted">{editing.unit}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <>
              <p className="mt-6 text-sm text-muted">Starting at</p>
              <p className="mt-1 text-[2.8rem] font-medium leading-none tracking-[-0.04em] text-ink">
                {editing.price}
                <span className="ml-1 text-sm font-normal tracking-normal text-muted">{editing.unit}</span>
              </p>
                </>
              )}
              <p className="mt-4 text-sm leading-relaxed text-muted">{editing.tagline}</p>
              <button
                type="button"
                data-cursor="cta"
                onClick={(e) => open(editing, e.currentTarget)}
                className="mt-6 w-full rounded-btn border border-white/16 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-primary/45 hover:bg-primary/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:mt-auto"
              >
                Get a quote
              </button>
            </div>

            <ul className="grid content-center gap-x-5 gap-y-3 border-t border-white/10 pt-6 sm:grid-cols-2 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              {editing.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug text-ink/88">
                  <CheckIcon />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}

      <Reveal delay={5} className="mt-10">
        <div className="rounded-[24px] border border-white/10 bg-white/[0.03] px-6 py-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {pricingContent.campaignTermsTitle}
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
            {terms.map((term) => (
              <li key={term} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-primary-light/70" aria-hidden="true" />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
