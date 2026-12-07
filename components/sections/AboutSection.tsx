import React from "react";
import { PROFILE_DATA } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-border bg-secondary-bg/40 py-20 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Turning requirements into structured, reliable backend systems."
          description="A Computer Science student building practical backend experience through API design, relational schemas, and authentication architecture."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <EditorialReveal className="space-y-5 lg:col-span-6">
            {PROFILE_DATA.aboutNarrative.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-secondary">
                {paragraph}
              </p>
            ))}

            <div className="border-t border-border pt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Areas of Focus
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROFILE_DATA.interests.primary.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>

          <div className="space-y-4 lg:col-span-6">
            {PROFILE_DATA.pillars.map((pillar, idx) => (
              <EditorialReveal
                key={pillar.index}
                delay={idx * 0.08}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/40"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <span className="font-mono text-xs text-accent">
                    {pillar.index}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {pillar.description}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
