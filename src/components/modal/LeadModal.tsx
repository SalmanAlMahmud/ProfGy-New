"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useModal } from "./ModalProvider";
import { LeadForm, type FocusedFieldName } from "./LeadForm";
import { getPricingContext } from "@/lib/leadContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BrandLogo } from "@/components/ui/BrandLogo";

// Where the mascot looks for each field: [left x, right x, y]
const GAZE: Record<string, [number, number, number]> = {
  name: [58.5, 82.5, 72],
  email: [59, 83, 74],
  phone: [59.5, 83.5, 75.5],
  social: [60, 84, 77],
};

function ProfPeek({
  isWaving,
  focusedField,
  hasError,
  isSubmitted,
}: {
  isWaving: boolean;
  focusedField: FocusedFieldName;
  hasError: boolean;
  isSubmitted: boolean;
}) {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const blink = () => {
      timer = setTimeout(() => {
        setIsBlinking(true);
        timer = setTimeout(() => {
          setIsBlinking(false);
          blink();
        }, 130);
      }, 3000 + Math.random() * 2500);
    };
    blink();
    return () => clearTimeout(timer);
  }, []);

  const [leftX, rightX, eyeY] = GAZE[focusedField] ?? [59.5, 83.5, 72.5];
  const mouth = hasError ? "M66 82q4 -3 8 0" : isSubmitted ? "M63 80q7 8 14 0" : "M65 81q5 4 10 0";

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute -top-[52px] left-8 z-20 select-none sm:-top-[60px] sm:left-12"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 140 100"
        className="h-auto w-18 overflow-visible drop-shadow-[0_10px_30px_rgba(116,37,224,0.6)] transition-transform duration-300 sm:w-22"
        style={{
          transform: hasError
            ? "rotate(-4deg) scale(0.96)"
            : isSubmitted
              ? "scale(1.06) translateY(-4px)"
              : "rotate(0deg)",
        }}
      >
        <g
          className={`origin-[24px_58px] transition-transform duration-300 ${isWaving ? "animate-mascot-wave" : ""}`}
          style={{ transform: isSubmitted ? "rotate(-40deg)" : "rotate(0deg)" }}
        >
          <rect x="12" y="32" width="22" height="46" rx="11" fill="#5b1db3" />
          {isSubmitted && <circle cx="23" cy="28" r="6" fill="#a874ff" />}
        </g>
        <path d="M26 95 C26 38 114 38 114 95 Z" fill="#7425E0" />
        <path d="M70 42c-8-10-5-22 4-30 1 9 9 12 5 22z" fill="#b48cf0" />
        <path d="M70 42c7-6 16-4 22-13-9-1-19 3-22 13z" fill="#9a63ec" />
        <rect x="42" y="54" width="56" height="34" rx="17" fill="#ffffff" />
        <g
          style={{
            transform: isBlinking ? "scaleY(0.08)" : hasError ? "scaleY(0.4)" : "scaleY(1)",
            transformOrigin: "70px 70px",
            transition: "transform 100ms ease",
          }}
        >
          <circle cx="58" cy="70" r="7" fill="#F7F5FA" />
          <circle cx="82" cy="70" r="7" fill="#F7F5FA" />
          <circle cx={leftX} cy={eyeY} r="3.5" fill="#24202B" />
          <circle cx={rightX} cy={eyeY} r="3.5" fill="#24202B" />
        </g>
        <path d={mouth} stroke="#24202B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

export function LeadModal() {
  const { isOpen, closeModal, source } = useModal();
  const pricingContext = getPricingContext(source);
  const prefersReduced = useReducedMotion();

  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number | null>(null);

  const [isWaving, setIsWaving] = useState(false);
  const [focusedField, setFocusedField] = useState<FocusedFieldName>("none");
  const [hasError, setHasError] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFieldFocus = useCallback((field: FocusedFieldName) => setFocusedField(field), []);
  const handleErrorState = useCallback((error: boolean) => setHasError(error), []);
  const handleSuccessState = useCallback((done: boolean) => setIsSubmitted(done), []);

  // Lock page scroll, focus the first field, and restore focus on close
  useEffect(() => {
    if (!isOpen) {
      setHasError(false);
      setIsSubmitted(false);
      setFocusedField("none");
      return;
    }

    const previous = document.activeElement as HTMLElement | null;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const { overflow, paddingRight } = document.body.style;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    setIsWaving(true);
    const waveTimer = setTimeout(() => setIsWaving(false), 2400);
    const focusTimer = setTimeout(() => {
      dialogRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
      setFocusedField("name");
    }, 520);

    return () => {
      clearTimeout(waveTimer);
      clearTimeout(focusTimer);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previous?.focus();
    };
  }, [isOpen]);

  // Escape closes; Tab stays inside the dialog
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key !== "Tab" || !dialogRef.current) return;

    const items = dialogRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="lead-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
        >
          {/* Dark backdrop with a light violet glow */}
          <div className="absolute inset-0 bg-[#050507]/75 backdrop-blur-[14px]" onClick={closeModal} aria-hidden="true">
            <div className="h-full w-full bg-[radial-gradient(circle_at_center,rgba(116,37,224,0.22),transparent_65%)]" />
          </div>

          <motion.div
            ref={dialogRef}
            initial={prefersReduced ? false : { y: 32, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[calc(100dvh-80px)] w-full flex-col rounded-t-[32px] border border-[#a874ff]/30 bg-[#18132d]/95 pb-[env(safe-area-inset-bottom)] text-ink shadow-[0_25px_80px_rgba(0,0,0,0.8),0_0_60px_rgba(116,37,224,0.3)] sm:max-h-[calc(100dvh-140px)] sm:max-w-[560px] sm:rounded-[32px]"
          >
            {!prefersReduced && (
              <div
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] p-[1px]"
                aria-hidden="true"
              >
                <div
                  className="absolute -inset-[150%] animate-border-sweep opacity-70"
                  style={{
                    background:
                      "conic-gradient(from 0deg at 50% 50%, transparent 0deg, #7425E0 90deg, #d8b4fe 180deg, #f472b6 270deg, transparent 360deg)",
                  }}
                />
                <div className="h-full w-full rounded-[inherit] bg-[#18132d]" />
              </div>
            )}

            <ProfPeek
              isWaving={isWaving}
              focusedField={focusedField}
              hasError={hasError}
              isSubmitted={isSubmitted}
            />

            {/* Swipe down to close on phones */}
            <div
              onTouchStart={(e) => (touchStartY.current = e.touches[0].clientY)}
              onTouchEnd={(e) => {
                if (touchStartY.current !== null && e.changedTouches[0].clientY - touchStartY.current > 80) {
                  closeModal();
                }
                touchStartY.current = null;
              }}
              className="flex justify-center pb-2 pt-4 sm:hidden"
              aria-hidden="true"
            >
              <div className="h-1.5 w-12 rounded-full bg-white/25" />
            </div>

            <button
              type="button"
              onClick={closeModal}
              data-cursor="link"
              aria-label="Close dialog"
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-primary sm:right-6 sm:top-6"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div
              data-lenis-prevent
              className="min-h-0 overflow-y-auto overscroll-contain p-6 text-center [scrollbar-width:none] sm:px-10 sm:py-8 [&::-webkit-scrollbar]:hidden"
            >
              <div className="mb-3 flex justify-center">
                <BrandLogo height={24} />
              </div>

              <div className="mb-6 pt-2">
                <h2 id="lead-modal-title" className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-[2rem]">
                  {["Ready", "to", "be", "recognized?"].map((word, i) => (
                    <span key={word} className="-mb-[0.1em] mr-[0.28em] inline-block overflow-hidden pb-[0.1em] align-top last:mr-0">
                      <motion.span
                        initial={prefersReduced ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.55, delay: 0.22 + i * 0.055, ease: [0.2, 0.7, 0.2, 1] }}
                        className={
                          word === "recognized?"
                            ? "inline-block animate-text-shimmer bg-gradient-to-r from-[#d8b4fe] via-[#f0abfc] to-[#f472b6] bg-clip-text text-transparent"
                            : "inline-block text-white"
                        }
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h2>
                <motion.p
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.45, ease: "easeOut" }}
                  className="mt-2 text-sm font-medium text-muted"
                >
                  Leave your details and we’ll review your inquiry.
                </motion.p>
                {pricingContext && (
                  <p className="mt-2 text-xs font-semibold tracking-wide text-primary-light">{pricingContext}</p>
                )}
              </div>

              <LeadForm
                source={source}
                onFieldFocus={handleFieldFocus}
                onErrorState={handleErrorState}
                onSuccessState={handleSuccessState}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
