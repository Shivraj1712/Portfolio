"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";

const MOVING_MAP: Record<Direction, string> = {
  TOP: "radial-gradient(24% 55% at 50% 0%, #38BDF8 0%, rgba(56, 189, 248, 0) 100%)",
  LEFT: "radial-gradient(20% 48% at 0% 50%, #818CF8 0%, rgba(129, 140, 248, 0) 100%)",
  BOTTOM: "radial-gradient(24% 55% at 50% 100%, #38BDF8 0%, rgba(56, 189, 248, 0) 100%)",
  RIGHT: "radial-gradient(20% 48% at 100% 50%, #818CF8 0%, rgba(129, 140, 248, 0) 100%)",
};

const HIGHLIGHT =
  "radial-gradient(85% 180% at 50% 50%, #38BDF8 0%, rgba(129, 140, 248, 0.35) 55%, rgba(12, 16, 24, 0) 100%)";

interface HoverBorderGradientProps {
  children: React.ReactNode;
  containerClassName?: string;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  duration?: number;
}

export function HoverBorderGradient({
  children,
  containerClassName,
  className,
  href,
  target,
  rel,
  duration = 1.4,
}: HoverBorderGradientProps) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>("TOP");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (hovered || prefersReducedMotion) return;
    const dirs: Direction[] = ["TOP", "LEFT", "BOTTOM", "RIGHT"];
    const interval = setInterval(() => {
      setDirection((prev) => {
        const nextIdx = (dirs.indexOf(prev) + 1) % dirs.length;
        return dirs[nextIdx];
      });
    }, duration * 1000);
    return () => clearInterval(interval);
  }, [hovered, duration, prefersReducedMotion]);

  const inner = (
    <>
      <div
        className={cn(
          "relative z-10 flex items-center justify-center gap-2 rounded-[inherit] bg-[#0F172A] px-5 py-2.5 font-medium text-foreground transition-colors hover:bg-[#162036]",
          className
        )}
      >
        {children}
      </div>
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
        style={{ filter: "blur(2px)" }}
        initial={{ background: MOVING_MAP[direction] }}
        animate={{
          background: hovered
            ? [MOVING_MAP[direction], HIGHLIGHT]
            : MOVING_MAP[direction],
        }}
        transition={{ ease: "linear", duration }}
      />
      <div className="pointer-events-none absolute inset-[1.5px] z-[1] rounded-[inherit] bg-[#0F172A]" />
    </>
  );

  const wrapperClass = cn(
    "relative inline-flex w-fit items-center justify-center overflow-hidden rounded-lg border border-accent/40 bg-[#0F172A] p-[1px] shadow-[0_0_24px_rgba(56,189,248,0.14)] transition duration-300",
    containerClassName
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={wrapperClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={wrapperClass}
    >
      {inner}
    </div>
  );
}
