"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  duration?: number;
}

export function TextGenerateEffect({
  words,
  className,
  duration = 0.35,
}: TextGenerateEffectProps) {
  const prefersReducedMotion = useReducedMotion();
  const wordList = words.split(" ");

  if (prefersReducedMotion) {
    return (
      <p className={cn("text-secondary leading-relaxed", className)}>{words}</p>
    );
  }

  return (
    <p className={cn("text-secondary leading-relaxed", className)}>
      {wordList.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0.25 }}
          animate={{ opacity: 1 }}
          transition={{
            duration,
            delay: Math.min(idx * 0.018, 0.45),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
          {idx < wordList.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </p>
  );
}
