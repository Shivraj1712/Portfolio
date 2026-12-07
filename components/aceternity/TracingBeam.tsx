"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TracingBeamProps {
  children: React.ReactNode;
  className?: string;
}

export function TracingBeam({ children, className }: TracingBeamProps) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const updateHeight = () => {
      if (contentRef.current) {
        setSvgHeight(contentRef.current.offsetHeight);
      }
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    if (contentRef.current) {
      observer.observe(contentRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.85], [32, Math.max(svgHeight, 100)]),
    { stiffness: 320, damping: 60 }
  );

  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [32, Math.max(svgHeight - 80, 32)]),
    { stiffness: 320, damping: 60 }
  );

  return (
    <div ref={ref} className={cn("relative w-full", className)}>
      {!prefersReducedMotion && svgHeight > 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 hidden md:block lg:left-2"
        >
          <div className="flex h-4 w-4 items-center justify-center rounded-full border border-border bg-secondary-bg">
            <div className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
          <svg
            viewBox={`0 0 20 ${svgHeight}`}
            width="20"
            height={svgHeight}
            className="-ml-0.5 block"
          >
            <path
              d={`M 9 0 V ${svgHeight}`}
              fill="none"
              stroke="#252B38"
              strokeWidth="1.25"
            />
            <motion.path
              d={`M 9 0 V ${svgHeight}`}
              fill="none"
              stroke="url(#tracing-beam-gradient)"
              strokeWidth="1.75"
            />
            <defs>
              <motion.linearGradient
                id="tracing-beam-gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={y1}
                y2={y2}
              >
                <stop stopColor="#38BDF8" stopOpacity="0" />
                <stop stopColor="#38BDF8" />
                <stop offset="0.45" stopColor="#8B9CFF" />
                <stop offset="1" stopColor="#8B9CFF" stopOpacity="0" />
              </motion.linearGradient>
            </defs>
          </svg>
        </div>
      ) : null}

      <div ref={contentRef} className="md:pl-10 lg:pl-12">
        {children}
      </div>
    </div>
  );
}

