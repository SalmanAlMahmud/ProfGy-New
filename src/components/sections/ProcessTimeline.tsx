"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { processContent, type ProcessStep } from "@/content/process";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./ProcessTimeline.module.css";

const IMAGE_ALT: Record<string, string> = {
  "01": "Researching a professional's field, audience, and competitors",
  "02": "Analyzing content gaps and credible angles",
  "03": "Testing ideas with a small audience before committing",
  "04": "Creating scripts, shoots, designs, and written content",
  "05": "Publishing content where the audience already spends time",
  "06": "Measuring watches, saves, and shares",
  "07": "Optimizing the strategy around the strongest results",
};

// One drawing per step, in a 24 x 24 box.
const ICON_PATHS: Record<string, string> = {
  "01": "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5 21 21", // search
  "02": "M4 20V11M10 20V4M16 20v-6M3 20h18", // bars
  "03": "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9", // flask
  "04": "M4 20l4-1L20 7a2.1 2.1 0 0 0-3-3L5 16l-1 4zM14.5 6.5l3 3", // pen
  "05": "M21 3 10 14M21 3l-7 18-4-7-7-4 18-7z", // send
  "06": "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", // eye
  "07": "M3 17l6-6 4 4 8-9M15 6h6v6", // rising line
};

const totalSteps = processContent.steps.length;

function StepIcon({ step, className }: { step: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[step] ?? "M12 5v14M5 12h14"} />
    </svg>
  );
}

function StepFigure({ step }: { step: ProcessStep }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const alt = IMAGE_ALT[step.step] ?? step.title;

  return (
    <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-primary-light/20 bg-[#0d0b12]">
      <div
        className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(116,37,224,0.18),transparent_70%)] text-white/15"
        aria-hidden="true"
      >
        <StepIcon step={step.step} className="h-20 w-20" />
      </div>
      {!failed && (
        <Image
          src={`/images/process/${step.step}.jpg`}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={clsx(
            "object-cover transition-opacity duration-500",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </figure>
  );
}

function ProcessCard({ step, reached }: { step: ProcessStep; reached: boolean }) {
  return (
    <div
      className={clsx(
        styles.card,
        reached && styles.reached,
        "flex h-full flex-col justify-center p-7 xl:p-10"
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-light/30 bg-primary/20 text-primary-light">
        <StepIcon step={step.step} className="h-7 w-7" />
      </span>
      <h3 className="mt-6 text-2xl font-medium leading-tight tracking-[-0.03em] text-ink xl:text-[2rem]">
        {step.title}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-[#b9b1c7] xl:text-lg">
        {step.description}
      </p>
    </div>
  );
}

function StepDot({ step, reached }: { step: string; reached: boolean }) {
  return (
    <div
      className={clsx(
        "flex h-full w-full items-center justify-center rounded-full border-2 transition-all duration-500",
        reached
          ? "scale-105 border-primary-light bg-primary text-white shadow-glow"
          : "border-white/20 bg-black text-ink/60"
      )}
    >
      <StepIcon step={step} className="h-1/2 w-1/2" />
    </div>
  );
}

export function ProcessTimeline() {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileFillRef = useRef<HTMLDivElement>(null);
  const mobileSparkRef = useRef<HTMLDivElement>(null);
  const desktopFillRef = useRef<HTMLDivElement>(null);
  const desktopSparkRef = useRef<HTMLDivElement>(null);

  const [reachedSteps, setReachedSteps] = useState<boolean[]>(
    () => new Array(totalSteps).fill(false)
  );

  useEffect(() => {
    if (prefersReduced) {
      setReachedSteps(new Array(totalSteps).fill(true));
      return;
    }

    let isCancelled = false;
    let scrollTriggerInstance: { kill: () => void } | null = null;
    let killMatchMedia: (() => void) | null = null;

    async function initScrollTimeline() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      if (isCancelled || !timelineRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      scrollTriggerInstance = ScrollTrigger.create({
        trigger: timelineRef.current,
        start: "top 65%",
        end: "bottom 75%",
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const percent = `${(progress * 100).toFixed(2)}%`;

          [mobileFillRef.current, desktopFillRef.current].forEach((el) => {
            if (el) el.style.height = percent;
          });
          [mobileSparkRef.current, desktopSparkRef.current].forEach((el) => {
            if (!el) return;
            el.style.top = percent;
            el.style.opacity = progress > 0.02 && progress < 0.99 ? "1" : "0";
          });

          setReachedSteps(
            processContent.steps.map((_, i) => progress >= i / (totalSteps - 0.5))
          );
        },
      });

      const mm = gsap.matchMedia();
      killMatchMedia = () => mm.kill();

      mm.add("(min-width: 1024px)", () => {
        const root = desktopRef.current;
        if (!root) return;

        root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          const row = el.closest("[data-step-row]");
          if (!row) return;

          const direction = Number(el.dataset.reveal ?? "1") || 1;
          gsap.from(el, {
            x: direction * 48,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: row, start: "top 85%", once: true },
          });
        });
      });

      ScrollTrigger.refresh();
    }

    initScrollTimeline();

    return () => {
      isCancelled = true;
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      if (killMatchMedia) killMatchMedia();
    };
  }, [prefersReduced]);

  const line = "absolute w-[3px] rounded-full";
  const spark =
    "pointer-events-none absolute h-2 w-2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow-[0_0_12px_4px_#b48cf0] transition-opacity duration-200";

  return (
    <div ref={timelineRef} className="relative w-full">
      {/* Phone and tablet */}
      <div className="relative pl-14 sm:pl-[70px] lg:hidden">
        <div className={clsx(line, "bottom-[10px] left-[21px] top-[10px] bg-white/14")} aria-hidden="true" />
        <div
          ref={mobileFillRef}
          className={clsx(line, "left-[21px] top-[10px] bg-primary")}
          style={{ height: prefersReduced ? "100%" : "0%" }}
          aria-hidden="true"
        />
        {!prefersReduced && (
          <div ref={mobileSparkRef} className={clsx(spark, "left-[18.5px] top-0")} aria-hidden="true" />
        )}

        {processContent.steps.map((step: ProcessStep, idx: number) => {
          const isReached = reachedSteps[idx] || prefersReduced;

          return (
            <div key={step.step} className="relative pb-8 last:pb-0">
              <div className="absolute -left-14 top-6 h-[46px] w-[46px] sm:-left-[70px]">
                <StepDot step={step.step} reached={isReached} />
              </div>
              <div className={clsx(styles.card, isReached && styles.reached, "p-6")}>
                <h3 className="text-2xl font-medium leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#b9b1c7] sm:text-lg">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Laptop and desktop */}
      <div ref={desktopRef} className="relative hidden lg:block">
        <div className={clsx(line, "bottom-0 left-1/2 top-0 -translate-x-1/2 bg-white/14")} aria-hidden="true" />
        <div
          ref={desktopFillRef}
          className={clsx(line, "left-1/2 top-0 -translate-x-1/2 bg-primary")}
          style={{ height: prefersReduced ? "100%" : "0%" }}
          aria-hidden="true"
        />
        {!prefersReduced && (
          <div ref={desktopSparkRef} className={clsx(spark, "left-1/2 top-0 -translate-x-1/2")} aria-hidden="true" />
        )}

        {processContent.steps.map((step: ProcessStep, idx: number) => {
          const isReached = reachedSteps[idx] || prefersReduced;
          const isOdd = idx % 2 === 0;

          const card = (
            <div data-reveal={isOdd ? "-1" : "1"} className="h-full">
              <ProcessCard step={step} reached={isReached} />
            </div>
          );
          const figure = (
            <div data-reveal={isOdd ? "1" : "-1"} className="self-center">
              <StepFigure step={step} />
            </div>
          );

          return (
            <div
              key={step.step}
              data-step-row
              className="relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-x-8 py-8 first:pt-0 last:pb-0 xl:gap-x-12 xl:py-10"
            >
              {isOdd ? card : figure}
              <div className="relative z-10 flex items-center justify-center px-1">
                <div className="h-14 w-14">
                  <StepDot step={step.step} reached={isReached} />
                </div>
              </div>
              {isOdd ? figure : card}
            </div>
          );
        })}
      </div>
    </div>
  );
}
