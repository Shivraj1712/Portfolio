"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { PROFILE_DATA } from "@/data/profile";
import { SOCIAL_LINKS, VERIFIED_PROJECT_URLS } from "@/data/social";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { TextGenerateEffect } from "@/components/aceternity/TextGenerateEffect";
import { HoverBorderGradient } from "@/components/aceternity/HoverBorderGradient";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.from(".hero-gsap-card", {
        y: 16,
        duration: 0.65,
        ease: "power3.out",
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden border-b border-border pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Subtle Aceternity Grid + Sky Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dark-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_82%)]"
      />
      <Spotlight
        className="-top-36 left-0 md:-top-20 md:left-40"
        fill="#38BDF8"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 font-mono text-xs uppercase tracking-[0.16em]">
          <span className="font-semibold text-accent">
            {PROFILE_DATA.heroEyebrow}
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {PROFILE_DATA.location}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Primary Identity & Intro */}
          <div className="lg:col-span-7">
            <div className="font-calligraphy text-2xl text-accent sm:text-3xl">
              Shivrajsinh
            </div>
            <h1 className="mt-1 font-heading text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[4.35rem] lg:leading-[1.03]">
              {PROFILE_DATA.name.split(" ")[0]}{" "}
              <span className="italic font-normal text-accent">
                {PROFILE_DATA.name.split(" ")[1]}
              </span>
            </h1>

            <p className="mt-4 font-mono text-sm font-medium tracking-[0.08em] text-accent sm:text-base">
              {PROFILE_DATA.positioning}
            </p>

            <div className="mt-6 max-w-2xl">
              <TextGenerateEffect
                words={PROFILE_DATA.heroIntro}
                className="text-base leading-relaxed text-secondary sm:text-lg"
              />
            </div>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <HoverBorderGradient
                href="#projects"
                containerClassName="rounded-lg"
                className="font-mono text-xs uppercase tracking-[0.14em] text-foreground"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </HoverBorderGradient>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#060911] transition-opacity hover:opacity-90"
              >
                Contact Me
              </a>
            </div>

            {/* Verified Profile Links */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 font-mono text-xs">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-accent"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-accent"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.mailto}
                className="text-secondary transition-colors hover:text-foreground"
              >
                {SOCIAL_LINKS.email}
              </a>
            </div>
          </div>

          {/* Right Column: Engineering Focus & Project Index */}
          <aside className="hero-gsap-card rounded-xl border border-border bg-card shadow-[0_20px_60px_rgba(0,0,0,0.5)] lg:col-span-5">
            <div className="flex items-center justify-between rounded-t-xl border-b border-border bg-secondary-bg px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-muted">System Focus</span>
              <span className="font-semibold text-accent">
                Go · C++ · PostgreSQL
              </span>
            </div>

            <div className="divide-y divide-border">
              <div className="px-5 py-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Current Role &amp; Track
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                  {PROFILE_DATA.role} building REST APIs, database-backed services, and authentication systems in Go, with C++ as my algorithmic foundation.
                </p>
              </div>

              <a
                href="#project-spendgrid"
                className="group block px-5 py-4 transition-colors hover:bg-elevated"
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em]">
                  <span className="font-semibold text-accent">01 · SpendGrid</span>
                  <span className="text-muted group-hover:text-foreground">
                    View Details →
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  Layered Go 1.27 &amp; Fiber v3 personal finance platform with pgxpool PostgreSQL queries and HTTP-only JWT cookie rotation.
                </p>
              </a>

              <a
                href="#project-lattice"
                className="group block px-5 py-4 transition-colors hover:bg-elevated"
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em]">
                  <span className="font-semibold text-accent-secondary">
                    02 · Lattice
                  </span>
                  <span className="text-muted group-hover:text-foreground">
                    View Details →
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  Collaborative developer showcase (V1 Live; V2 Upgrade in progress) built with Go, Fiber v2, GORM, Neon PostgreSQL, Redis, and Google OAuth.
                </p>
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-xl bg-secondary-bg px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em]">
                <a
                  href={VERIFIED_PROJECT_URLS.spendgrid.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary transition-colors hover:text-accent"
                >
                  SpendGrid OpenAPI ↗
                </a>
                <a
                  href={VERIFIED_PROJECT_URLS.lattice.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary transition-colors hover:text-accent-secondary"
                >
                  Lattice Swagger ↗
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
