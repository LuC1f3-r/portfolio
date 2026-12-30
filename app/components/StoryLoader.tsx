"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface StoryLoaderProps {
  onComplete: () => void;
  onSkip: () => void;
}

export default function StoryLoader({ onComplete, onSkip }: StoryLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "settled" | "exiting">(
    "loading"
  );

  // Honor reduced-motion: skip the whole loader.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onSkip();
    }
  }, [onSkip]);

  // Failsafe: never trap the user on the loader. Force the exit iris after a
  // hard cap even if the simulated progress stalls for any reason.
  useEffect(() => {
    const failsafe = setTimeout(() => {
      setPhase((p) => (p === "exiting" ? p : "exiting"));
    }, 8000);
    return () => clearTimeout(failsafe);
  }, []);

  // Simulated load progress (~4.5s). The color wipe across the name tracks it.
  // Keep the updater pure — no side effects inside setProgress (React
  // StrictMode double-invokes updaters in dev and would lose them).
  useEffect(() => {
    if (phase !== "loading") return;
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + (Math.random() * 1.3 + 0.9), 100));
    }, 75);
    return () => clearInterval(interval);
  }, [phase]);

  // Once fully loaded, let the color "lock in", then trigger the exit iris.
  // Driven off progress in its own effect so it's StrictMode-safe.
  useEffect(() => {
    if (phase !== "loading" || progress < 100) return;
    const settle = setTimeout(() => setPhase("settled"), 320);
    return () => clearTimeout(settle);
  }, [progress, phase]);

  useEffect(() => {
    if (phase !== "settled") return;
    const exit = setTimeout(() => setPhase("exiting"), 680);
    return () => clearTimeout(exit);
  }, [phase]);

  // Color fills the word left→right by load progress; cyan drops on settle.
  const revealClip = `inset(0 ${100 - progress}% 0 0)`;
  const cyanOpacity = phase === "settled" ? 0 : 1;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a0a] overflow-hidden"
      initial={{ opacity: 1 }}
      animate={
        phase === "exiting"
          ? { clipPath: "circle(0% at 50% 50%)" }
          : { clipPath: "circle(150% at 50% 50%)" }
      }
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (phase === "exiting") onComplete();
      }}
    >
      <button
        type="button"
        onClick={onSkip}
        className="absolute bottom-10 right-6 z-30 border border-[#c8ff00] bg-[#0a0a0a] px-5 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#c8ff00] transition-colors hover:bg-[#c8ff00] hover:text-[#0a0a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8ff00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0a0a0a] sm:right-12"
      >
        Skip intro <span aria-hidden="true">→</span>
      </button>
      {/* Subtle scan lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)",
        }}
      />

      {/* The glitching username IS the loading screen */}
      <div
        className={`load-glitch relative z-10 px-6 ${
          phase === "loading" ? "is-loading" : ""
        }`}
        aria-label="LuC1f3-r"
      >
        <span className="load-glitch__layer load-glitch__base font-[family-name:var(--font-mono)] text-[16vw] font-bold leading-none tracking-tighter md:text-[11vw]">
          LuC1f3-r
        </span>

        {/* Colored copies revealed left→right by progress */}
        <div className="load-glitch__reveal" style={{ clipPath: revealClip }}>
          <span
            className="load-glitch__layer load-glitch__ghost--cyan font-[family-name:var(--font-mono)] text-[16vw] font-bold leading-none tracking-tighter md:text-[11vw]"
            style={{ opacity: cyanOpacity }}
          >
            LuC1f3-r
          </span>
          <span className="load-glitch__layer load-glitch__ghost--lime font-[family-name:var(--font-mono)] text-[16vw] font-bold leading-none tracking-tighter md:text-[11vw]">
            LuC1f3-r
          </span>
        </div>
      </div>
    </motion.div>
  );
}
