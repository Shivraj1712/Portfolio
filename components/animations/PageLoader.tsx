"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface QuoteEntry {
  threshold: number;
  quote: string;
  speaker: string;
  series: string;
}

const HIGH_ENERGY_QUOTES: QuoteEntry[] = [
  {
    threshold: 0,
    quote: "I don't have dreams. I have goals.",
    speaker: "Harvey Specter",
    series: "SUITS",
  },
  {
    threshold: 20,
    quote: "Chaos isn't a pit. Chaos is a ladder.",
    speaker: "Petyr Baelish",
    series: "GAME OF THRONES",
  },
  {
    threshold: 40,
    quote: "You don't send a puppy to clean a wolf's mess.",
    speaker: "Harvey Specter",
    series: "SUITS",
  },
  {
    threshold: 60,
    quote: "You have to be a killer.",
    speaker: "Logan Roy",
    series: "SUCCESSION",
  },
  {
    threshold: 80,
    quote: "I am not in danger. I am the danger.",
    speaker: "Walter White",
    series: "BREAKING BAD",
  },
];

interface PageLoaderProps {
  children: React.ReactNode;
}

export function PageLoader({ children }: PageLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const isDone = prefersReducedMotion || dismissed;

  useEffect(() => {
    if (prefersReducedMotion || dismissed) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const durationMs = 4600;
    let frameId = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / durationMs);
      // Smooth sine ease-in-out curve for steady, fluid counting
      const eased = -(Math.cos(Math.PI * linear) - 1) / 2;
      setProgress(eased * 100);

      if (linear < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion, dismissed]);

  useEffect(() => {
    if (progress < 99.9 || dismissed) return;
    const timeout = window.setTimeout(() => {
      setDismissed(true);
    }, 450);
    return () => window.clearTimeout(timeout);
  }, [progress, dismissed]);

  const rounded = Math.min(100, Math.round(progress));
  const activeQuote =
    [...HIGH_ENERGY_QUOTES]
      .reverse()
      .find((entry) => rounded >= entry.threshold) ?? HIGH_ENERGY_QUOTES[0];

  return (
    <>
      <AnimatePresence>
        {!isDone ? (
          <motion.div
            key="portfolio-loader"
            initial={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.96 }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            role="status"
            aria-live="polite"
            aria-label={`Loading portfolio: ${rounded}%`}
            className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-background px-6 py-8 sm:px-10 sm:py-10"
          >
            {/* Subtle Grid & Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-dark-grid [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[130px]"
            />

            {/* Top Row */}
            <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span className="font-calligraphy text-2xl text-accent sm:text-3xl">
                  Shivrajsinh Maharaul
                </span>
              </div>

              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="rounded-lg border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary transition-colors hover:border-accent hover:text-foreground cursor-pointer"
              >
                Skip →
              </button>
            </div>

            {/* Centerpiece Counter + High-Energy Quote */}
            <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                Initializing Engineering Portfolio
              </div>

              <div className="mt-4 font-heading text-7xl font-semibold tracking-tight text-foreground sm:text-8xl md:text-9xl tabular-nums">
                {String(rounded).padStart(2, "0")}
                <span className="text-accent">%</span>
              </div>

              {/* GPU-composited Progress Bar */}
              <div className="mt-6 h-1.5 w-full max-w-md overflow-hidden rounded-full border border-border bg-secondary-bg">
                <div
                  className="h-full w-full rounded-full bg-gradient-to-r from-accent via-accent-secondary to-accent will-change-transform"
                  style={{
                    transform: `scaleX(${Math.min(1, progress / 100)})`,
                    transformOrigin: "left center",
                  }}
                />
              </div>

              {/* Dynamic High-Energy Quote Stage */}
              <div className="mt-10 min-h-[124px] w-full max-w-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeQuote.quote}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-xl border border-border bg-card/85 px-6 py-5 backdrop-blur-sm"
                  >
                    <p className="font-heading text-xl italic text-foreground sm:text-2xl">
                      &ldquo;{activeQuote.quote}&rdquo;
                    </p>
                    <div className="mt-3 flex items-center justify-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-secondary">{activeQuote.speaker}</span>
                      <span className="text-muted">·</span>
                      <span className="rounded border border-accent/40 bg-accent/10 px-2 py-0.5 font-semibold text-accent">
                        {activeQuote.series}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Strip */}
            <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span>Backend Engineer · Go · C++</span>
              <span>{rounded < 100 ? "Loading..." : "Ready"}</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main Website Content */}
      <div
        aria-hidden={!isDone}
        className={
          isDone
            ? "opacity-100 transition-opacity duration-700"
            : "opacity-0 pointer-events-none"
        }
      >
        {children}
      </div>
    </>
  );
}
