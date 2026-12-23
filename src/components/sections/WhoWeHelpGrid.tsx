"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { personasContent } from "@/content/personas";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./WhoWeHelpGrid.module.css";

type Persona = (typeof personasContent.personas)[number];

const AUTO_SPEED = 34;
const IDLE_RESUME_MS = 2000;
const MAX_ANGLE = 1.05;
const MIN_STAGE_WIDTH = 700;
const TARGET_CARDS = 14;
const DRAG_THRESHOLD = 6;

const repeatCount = Math.max(
  1,
  Math.ceil(TARGET_CARDS / personasContent.personas.length)
);

const cardItems = Array.from({ length: repeatCount }).flatMap((_, rep) =>
  personasContent.personas.map((persona) => ({
    key: `${rep}-${persona.id}`,
    persona,
    duplicate: rep > 0,
  }))
);

interface PersonaCardProps {
  persona: Persona;
  duplicate: boolean;
  cardRef: (el: HTMLButtonElement | null) => void;
  suppressClickRef: React.MutableRefObject<boolean>;
}

function PersonaCard({
  persona,
  duplicate,
  cardRef,
  suppressClickRef,
}: PersonaCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <button
      ref={cardRef}
      type="button"
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate || undefined}
      aria-label={`${persona.role}. ${persona.description}`}
      onClick={() => !suppressClickRef.current && setOpen((v) => !v)}
      onBlur={() => setOpen(false)}
      className={clsx(
        styles.card,
        "group w-[160px] shrink-0 cursor-pointer text-center focus:outline-none md:w-[210px]"
      )}
    >
      <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-white/[0.18] bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] group-focus-visible:ring-2 group-focus-visible:ring-primary">
        <Image
          src={persona.poster}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 768px) 210px, 160px"
          loading="eager"
          draggable={false}
          className="pointer-events-none select-none object-cover"
        />
        <video
          src={persona.video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <span
          className={clsx(
            "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-10 text-xs leading-snug text-white transition-opacity duration-300",
            "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
            open && "opacity-100"
          )}
        >
          {persona.description}
        </span>
      </span>

      <span className="mt-3.5 inline-block select-none rounded-full border border-white/[0.22] bg-white/[0.08] px-5 py-2 text-[0.92rem] font-medium tracking-wide text-ink backdrop-blur-md transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white group-focus-visible:border-primary group-focus-visible:bg-primary group-focus-visible:text-white">
        {persona.role}
      </span>
    </button>
  );
}

export function WhoWeHelpGrid() {
  const prefersReduced = useReducedMotion();

  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const offsetRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const radiusRef = useRef(MIN_STAGE_WIDTH * 0.6);
  const stepRef = useRef(220);
  const initializedRef = useRef(false);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const playingCountRef = useRef(0);
  const lastInteractionRef = useRef(0);
  const suppressClickRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const applyRef = useRef<() => void>(() => {});

  const reducedRef = useRef(prefersReduced);
  useEffect(() => {
    reducedRef.current = prefersReduced;
  }, [prefersReduced]);

  const dragRef = useRef({
    active: false,
    dragging: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastT: 0,
    startOffset: 0,
    velocity: 0,
  });

  const handlePlayingChange = useCallback((playing: boolean) => {
    playingCountRef.current = Math.max(
      0,
      playingCountRef.current + (playing ? 1 : -1)
    );
    lastInteractionRef.current = performance.now();
  }, []);

  const stepBy = useCallback((direction: 1 | -1) => {
    lastInteractionRef.current = performance.now();
    velocityRef.current = 0;
    const next =
      (targetRef.current ?? offsetRef.current) + direction * stepRef.current;

    if (reducedRef.current) {
      offsetRef.current = next;
      targetRef.current = null;
      applyRef.current();
      return;
    }

    targetRef.current = next;
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const stageWidth = stage.clientWidth || MIN_STAGE_WIDTH;
      const radius = Math.max(stageWidth, MIN_STAGE_WIDTH) * 0.6;
      radiusRef.current = radius;
      stage.style.perspective = `${radius}px`;

      const firstCard = cardRefs.current.find(Boolean) ?? null;
      const cardWidth = firstCard?.offsetWidth ?? 210;
      const gap = cardWidth > 180 ? 24 : 18;
      stepRef.current = cardWidth + gap;

      if (!initializedRef.current) {
        initializedRef.current = true;
        offsetRef.current = -2 * stepRef.current;
      }
    };

    const apply = () => {
      const radius = radiusRef.current;
      const step = stepRef.current;
      const total = cardItems.length * step;
      const offset = offsetRef.current;

      cardRefs.current.forEach((el, index) => {
        if (!el) return;

        let s = ((index * step + offset) % total + total) % total;
        if (s > total / 2) s -= total;

        const angle = s / radius;
        if (Math.abs(angle) > MAX_ANGLE) {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
                    el.querySelector("video")?.pause();
          return;
        }

        const x = radius * Math.sin(angle);
        const z = radius * (1 - Math.cos(angle));
        el.style.visibility = "visible";
        el.style.opacity = "1";
        el.style.pointerEvents = "auto";
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(
          2
        )}px, 0, ${z.toFixed(2)}px) rotateY(${(-angle).toFixed(5)}rad)`;
                const video = el.querySelector("video");
        if (video?.paused && !video.error && rafRef.current !== null && !reducedRef.current) {
          video.muted = true;
          video.play().catch(() => {});
        }
      });
    };

    applyRef.current = apply;

    const pauseVideos = () => {
      stage.querySelectorAll("video").forEach((video) => {
        video.pause();
        try {
          video.currentTime = 0;
        } catch {
          // Ignore videos that are not ready for seeking yet.
        }
      });
    };

    const canAuto = (now: number) =>
      !reducedRef.current &&
      !hoverRef.current &&
      !focusRef.current &&
      !dragRef.current.active &&
      playingCountRef.current === 0 &&
      targetRef.current === null &&
      now - lastInteractionRef.current > IDLE_RESUME_MS;

    let lastFrame = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
      lastFrame = now;

      if (!dragRef.current.active) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - offsetRef.current;
          offsetRef.current += diff * (1 - Math.exp(-dt * 9));
          if (Math.abs(targetRef.current - offsetRef.current) < 0.4) {
            offsetRef.current = targetRef.current;
            targetRef.current = null;
            lastInteractionRef.current = now;
          }
        } else if (Math.abs(velocityRef.current) > 3) {
          offsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.exp(-dt * 4.2);
        } else {
          velocityRef.current = 0;
          if (canAuto(now)) {
            offsetRef.current -= AUTO_SPEED * dt;
          }
        }
      }

      apply();
      rafRef.current = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafRef.current !== null) return;
      lastFrame = performance.now();
      rafRef.current = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    measure();
    apply();

    const resizeObserver = new ResizeObserver(() => {
      measure();
      apply();
    });
    resizeObserver.observe(stage);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          lastFrame = performance.now();
          apply();
          start();
        } else {
          stop();
          pauseVideos();
        }
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(stage);

    const handlePointerMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active || event.pointerId !== drag.pointerId) return;

      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;

      if (!drag.dragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD) return;
        if (event.pointerType === "touch" && Math.abs(dy) > Math.abs(dx)) {
          return;
        }
        drag.dragging = true;
        targetRef.current = null;
        velocityRef.current = 0;
      }

      const now = performance.now();
      const frameDt = Math.max(now - drag.lastT, 1) / 1000;
      const previousOffset = offsetRef.current;
      offsetRef.current = drag.startOffset + dx;
      const instantVelocity = (offsetRef.current - previousOffset) / frameDt;
      drag.velocity = drag.velocity * 0.7 + instantVelocity * 0.3;
      drag.lastT = now;
      lastInteractionRef.current = now;

      if (event.cancelable) event.preventDefault();
    };

    const endDrag = (cancelled: boolean) => {
      const drag = dragRef.current;
      if (!drag.active) return;

      const wasDragging = drag.dragging;
      drag.active = false;
      drag.dragging = false;

      if (!wasDragging) return;

      suppressClickRef.current = true;
      velocityRef.current =
        cancelled || reducedRef.current
          ? 0
          : Math.max(-2600, Math.min(2600, drag.velocity));
      lastInteractionRef.current = performance.now();
    };

    const handlePointerUp = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      endDrag(false);
    };

    const handlePointerCancel = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      endDrag(true);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: false,
    });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
    };
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    suppressClickRef.current = false;

    const now = performance.now();
    const drag = dragRef.current;
    drag.active = true;
    drag.dragging = false;
    drag.pointerId = event.pointerId;
    drag.startX = event.clientX;
    drag.startY = event.clientY;
    drag.startOffset = offsetRef.current;
    drag.lastT = now;
    drag.velocity = 0;

    targetRef.current = null;
    velocityRef.current = 0;
    lastInteractionRef.current = now;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(1);
    }
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    hoverRef.current = true;
    lastInteractionRef.current = performance.now();
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    hoverRef.current = false;
    lastInteractionRef.current = performance.now();
  };

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (!target.matches(":focus-visible")) return;
    focusRef.current = true;
    lastInteractionRef.current = performance.now();
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (wrapperRef.current?.contains(event.relatedTarget as Node | null)) return;
    focusRef.current = false;
    lastInteractionRef.current = performance.now();
  };

  return (
    <div
      ref={wrapperRef}
      className={clsx(styles.wrapper, "mt-12 md:mt-[54px]")}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      
      <div
        ref={stageRef}
        data-carousel
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Profession videos"
        className={styles.stage}
        onPointerDown={handlePointerDown}
      >
        {cardItems.map((item, index) => (
          <PersonaCard
            key={item.key}
            persona={item.persona}
            duplicate={item.duplicate}
            suppressClickRef={suppressClickRef}
            cardRef={(el) => {
              cardRefs.current[index] = el;
            }}
          />
        ))}
        <span className="sr-only">
          Use the left and right arrow keys to browse professions.
        </span>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.navButton}
          aria-label="Previous profession"
          onClick={() => stepBy(1)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          className={styles.navButton}
          aria-label="Next profession"
          onClick={() => stepBy(-1)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
