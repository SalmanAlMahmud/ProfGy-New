"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const INTRO_MS = 2200; // intro kotokkhon thakbe
const SEEN_KEY = "profgy-intro-seen";
const ease = [0.2, 0.7, 0.2, 1] as const;

function Layer({ name }: { name: "purple" | "orange" | "word" }) {
  return (
    <Image
      src={`/images/intro/${name}.png`}
      alt=""
      fill
      priority
      sizes="(min-width: 640px) 420px, 75vw"
    />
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
          className="fixed inset-0 z-[200] hidden items-center justify-center bg-[#050507]/55 backdrop-blur-[24px] [.js_&]:flex"
        >
          {/* Starts with the mark in the middle, then moves left to make room */}
          <motion.div
            className="relative aspect-[1243/284] w-[min(75vw,420px)]"
            initial={{ x: "37%" }}
            animate={{ x: "0%" }}
            transition={{ delay: 1, duration: 0.7, ease }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: "13% 50%" }}
              initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <Layer name="purple" />
            </motion.div>
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0, x: "-6%", y: "30%" }}
              animate={{ opacity: 1, x: "0%", y: "0%" }}
              transition={{ delay: 0.55, type: "spring", stiffness: 300, damping: 16 }}
            >
              <Layer name="orange" />
            </motion.div>
            <motion.div
              className="absolute inset-0"
              initial={{ clipPath: "inset(0% 73% 0% 27%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 27%)" }}
              transition={{ delay: 1.05, duration: 0.7, ease }}
            >
              <Layer name="word" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
