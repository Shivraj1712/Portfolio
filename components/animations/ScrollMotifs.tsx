"use client";

import React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export function ScrollMotifs() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });

  // Parallax & rotational trajectories across scroll
  const ringRotate = useTransform(smoothProgress, [0, 1], [0, 200]);
  const ringY = useTransform(smoothProgress, [0, 1], [0, 260]);
  const ringX = useTransform(smoothProgress, [0, 1], [0, -70]);

  const diamondRotate = useTransform(smoothProgress, [0, 1], [15, -165]);
  const diamondY = useTransform(smoothProgress, [0, 1], [120, -180]);
  const diamondX = useTransform(smoothProgress, [0, 1], [0, 55]);

  const orbY = useTransform(smoothProgress, [0, 1], ["8vh", "72vh"]);
  const orbX = useTransform(smoothProgress, [0, 1], ["74vw", "18vw"]);

  const lineSweepX = useTransform(smoothProgress, [0, 1], ["-15vw", "45vw"]);
  const nodeY = useTransform(smoothProgress, [0, 1], ["65vh", "16vh"]);
  const nodeRotate = useTransform(smoothProgress, [0, 1], [0, 360]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <>
      {/* Top Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-accent via-accent-secondary to-accent"
      />

      {/* Atmospheric Scroll-Driven Architectural Objects */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Drifting Ambient Aura Orb */}
        <motion.div
          style={{ y: orbY, x: orbX }}
          className="absolute h-80 w-80 rounded-full bg-accent/10 blur-[110px]"
        />

        {/* Rotating Orbital Wireframe Rings (Top Right) */}
        <motion.div
          style={{ rotate: ringRotate, y: ringY, x: ringX }}
          className="absolute top-20 right-[-3.5rem] hidden h-56 w-56 items-center justify-center rounded-full border border-accent/20 sm:flex lg:right-8"
        >
          <div className="h-36 w-36 rounded-full border border-dashed border-accent-secondary/25" />
          <span className="absolute -top-1 h-2 w-2 rounded-full bg-accent/70" />
          <span className="absolute -bottom-1 h-1.5 w-1.5 rounded-full bg-accent-secondary/70" />
        </motion.div>

        {/* Counter-Rotating Geometric Diamond (Mid Left) */}
        <motion.div
          style={{ rotate: diamondRotate, y: diamondY, x: diamondX }}
          className="absolute top-[42vh] left-[-2rem] hidden h-36 w-36 items-center justify-center rounded-2xl border border-accent-secondary/20 md:flex lg:left-10"
        >
          <div className="h-20 w-20 rounded-lg border border-accent/20" />
          <span className="absolute -right-1 h-2 w-2 rounded-full bg-accent-secondary/65" />
        </motion.div>

        {/* Floating Coordinate Reticle (Lower Right) */}
        <motion.div
          style={{ y: nodeY, rotate: nodeRotate }}
          className="absolute right-10 hidden h-20 w-20 items-center justify-center md:flex"
        >
          <div className="h-full w-px bg-accent/25" />
          <div className="absolute h-px w-full bg-accent/25" />
          <div className="h-8 w-8 rounded-full border border-accent/35" />
        </motion.div>

        {/* Horizontal Gliding Drafting Rule */}
        <motion.div
          style={{ x: lineSweepX }}
          className="absolute bottom-[18vh] left-0 hidden h-px w-64 bg-gradient-to-r from-transparent via-accent/30 to-transparent sm:block"
        />
      </div>
    </>
  );
}

