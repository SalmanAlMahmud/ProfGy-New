"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { siteConfig } from "@/content/site";
import { useModal } from "@/components/modal/ModalProvider";
import { Logo } from "@/components/ui/Logo";

const companyLinks = [
  { label: "Concept studies", href: "/case-studies" },
  { label: "Services", href: "/services" },
  { label: "Privacy", href: "/privacy" },
];

const socialIcons: Record<
  (typeof siteConfig.socialLinks)[number]["platform"],
  React.ReactNode
> = {
  LinkedIn: (
    <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-.9 1.83-1.85 3.77-1.85 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.5c0-1.3-.03-3-1.85-3-1.85 0-2.13 1.43-2.13 2.9V21h-4z" />
  ),
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.9" r="1.1" fill="currentColor" />
    </>
  ),
  Facebook: (
    <path d="M14.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3 0-1.28-.1-2.43-.1-2.4 0-4.05 1.47-4.05 4.18v2.22H8.5V13h2.72v8z" />
  ),
};
const brandColors = {
  LinkedIn: "bg-[#0A66C2]",
  Facebook: "bg-[#1877F2]",
  Instagram: "bg-[linear-gradient(45deg,#f58529,#dd2a7b_50%,#8134af_75%,#515bd4)]",
};
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm";

const nameClass =
  "block whitespace-nowrap bg-gradient-to-b from-[#f4f1fa]/90 via-primary-light/60 to-primary/20 bg-clip-text text-center font-extrabold leading-none tracking-[-0.05em] text-transparent";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center text-muted transition-colors hover:text-white md:min-h-8 ${focusRing}`}
    >
      {children}
    </Link>
  );
}

export function Footer() {
  const { openModal } = useModal();
  const heading = "text-xs font-semibold uppercase tracking-[0.18em] text-ink";

  return (
    <footer className="relative overflow-hidden pt-6 text-[0.95rem] text-muted">
      <div
        className="absolute left-1/2 top-0 h-px w-[min(1100px,88%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary-light/45 to-transparent"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-[1180px] px-6"
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 pt-6 md:grid-cols-12">
          <div className="col-span-2 md:col-span-12 lg:col-span-5">
            <Link href="/" className={`group inline-flex min-h-11 items-center ${focusRing}`}>
              <Logo height={28} />
            </Link>
            <p className="mt-1 max-w-sm">{siteConfig.tagline}</p>
            <nav aria-label="Social profiles" className="mt-4 flex flex-wrap gap-2.5">
              {siteConfig.socialLinks.map((item) => (
                <a
                  key={item.platform}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ProfGy on ${item.platform} (opens in a new tab)`}
                                   className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${brandColors[item.platform]}`}
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                    {socialIcons[item.platform]}
                  </svg>
                </a>
              ))}
            </nav>
          </div>

          <nav aria-label="Footer Primary" className="min-w-0 md:col-span-4 lg:col-span-2">
            <p className={heading}>Explore</p>
            <ul className="mt-3 flex flex-col items-start">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="min-w-0 md:col-span-4 lg:col-span-2">
            <p className={heading}>Company</p>
            <ul className="mt-3 flex flex-col items-start">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-4 lg:col-span-3">
            <p className={heading}>Get in touch</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className={`mt-3 inline-flex min-h-11 items-center break-all text-sm transition-colors hover:text-white md:min-h-8 ${focusRing}`}
            >
              {siteConfig.email}
            </a>
            <button
              type="button"
              onClick={(e) => openModal("footer", e.currentTarget.getBoundingClientRect())}
              data-cursor="cta"
              className="mt-3 flex min-h-11 items-center gap-2 rounded-btn border border-primary/40 bg-primary/10 px-5 py-2.5 font-semibold text-primary-light transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Request a call</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-1 border-t border-white/10 pt-3 text-center text-[0.82rem] text-muted/80 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} ProfGy. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6">
            <FooterLink href="/privacy">Privacy</FooterLink>
            <FooterLink href="/#top">Back to top</FooterLink>
          </div>
        </div>
      </motion.div>

      {/* Big brand name: sized by screen width and height, lower quarter cut off */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none relative mt-3 h-[0.66em] select-none overflow-hidden text-[31vw]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <span className={`${nameClass} -mt-[0.08em] [mask-image:linear-gradient(to_bottom,#000_50%,transparent_66%)]`}>
          ProfGy
        </span>
        {/* Blurred copy that shows only along the bottom */}
        <span
          className={`${nameClass} absolute inset-x-0 -top-[0.08em] blur-[10px] [mask-image:linear-gradient(to_bottom,transparent_45%,#000_65%)]`}
        >
          ProfGy
        </span>
      </motion.div>
    </footer>
  );
}
