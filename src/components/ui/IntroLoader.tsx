"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const INTRO_MS = 4100; // intro kotokkhon thakbe
const SEEN_KEY = "profgy-intro-seen";
const ease = [0.22, 1, 0.36, 1] as const;

// Positions inside the 1243 x 284 logo canvas, as percentages.
const GAP = "5.87%"; // half the width of the missing "o"
const O = { x: 55.67, y: 54.4 };

// The dot's path: up and out of the "y", then down into the gap.
const path = Array.from({ length: 31 }, (_, i) => {
  const t = i / 30;
  const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
  const curve = (a: number, b: number, c: number) =>
    (1 - e) ** 2 * a + 2 * (1 - e) * e * b + e ** 2 * c;
  return { left: `${curve(87.4, 76, O.x)}%`, top: `${curve(30, -60, O.y)}%` };
});

function Art({ name }: { name: string }) {
  return (
    <Image
      src={`/images/intro/${name}.png`}
      alt=""
      fill
      priority
      sizes="(min-width: 640px) 460px, 80vw"
    />
  );
}

function Letter({ name, delay }: { name: string; delay: number }) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0, x: "-3%" }}
      animate={{ opacity: 1, x: "0%" }}
      transition={{ delay, duration: 0.6, ease }}
    >
      <Art name={name} />
    </motion.div>
  );
}

// Holds one half of the logo close to the middle, then opens the gap.
function Side({ from, children }: { from: string; children: React.ReactNode }) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ x: from }}
      animate={{ x: "0%" }}
      transition={{ delay: 2.4, duration: 0.7, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // Storage may be blocked. Play the intro.
    }
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      return;
    }

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // Ignore.
      }
      setShow(false);
    }, INTRO_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!show) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          onClick={() => setShow(false)}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
          className="fixed inset-0 z-[200] hidden items-center justify-center bg-[#050507] [.js_&]:flex"
        >
          {/* The logo swells softly and dissolves when the intro ends */}
          <motion.div
            className="relative aspect-[1243/284] w-[min(80vw,460px)]"
            exit={{ scale: 1.12, opacity: 0, filter: "blur(14px)", transition: { duration: 0.7 } }}
          >
            {/* Starts with the mark in the middle, then moves left */}
            <motion.div
              className="absolute inset-0"
              initial={{ x: "31.3%" }}
              animate={{ x: "0%" }}
              transition={{ delay: 1.2, duration: 0.9, ease: "easeInOut" }}
            >
              <Side from={GAP}>
                <motion.div
                  className="absolute inset-0"
                  style={{ transformOrigin: "13% 50%" }}
                  initial={{ opacity: 0, scale: 0.3, rotate: -200 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 1, ease }}
                >
                  <Art name="purple" />
                </motion.div>
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0, x: "-5%", y: "28%" }}
                  animate={{ opacity: 1, x: "0%", y: "0%" }}
                  transition={{ delay: 0.75, duration: 0.6, ease }}
                >
                  <Art name="orange" />
                </motion.div>
                <Letter name="p" delay={1.45} />
                <Letter name="r" delay={1.53} />
              </Side>
              <Side from={`-${GAP}`}>
                <Letter name="f" delay={1.61} />
                <Letter name="g" delay={1.69} />
                <Letter name="y" delay={1.77} />
              </Side>

              {/* The "o" grows where the dot lands */}
              <motion.div
                className="absolute inset-0"
                style={{ transformOrigin: `${O.x}% ${O.y}%` }}
                initial={{ opacity: 0, scale: 0.15 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 3.15,
                  type: "spring",
                  stiffness: 220,
                  damping: 17,
                  opacity: { delay: 3.15, duration: 0.15 },
                }}
              >
                <Art name="o" />
              </motion.div>

              <motion.span
                className="absolute aspect-square w-[3%] rounded-full bg-white shadow-[0_0_14px_3px_rgba(255,255,255,0.55)]"
                style={{ x: "-50%", y: "-50%" }}
                initial={{ ...path[0], opacity: 0, scale: 0 }}
                animate={{
                  left: path.map((p) => p.left),
                  top: path.map((p) => p.top),
                  opacity: [0, 1, 1, 0],
                  scale: [0, 1, 1, 2.6],
                }}
                transition={{
                  left: { delay: 2.3, duration: 0.95, ease: "linear" },
                  top: { delay: 2.3, duration: 0.95, ease: "linear" },
                  opacity: { delay: 2.2, duration: 1.2, times: [0, 0.1, 0.82, 1] },
                  scale: { delay: 2.2, duration: 1.2, times: [0, 0.12, 0.82, 1] },
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
