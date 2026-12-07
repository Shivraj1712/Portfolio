import React from "react";
import { DEVELOPMENT_JOURNEY } from "@/data/journey";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-border bg-secondary-bg/35 py-20 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow="Journey"
          title="Progression through Computer Science and real systems."
          description="Verified academic and project milestones—each building deeper understanding of data modeling, APIs, and reliability."
        />

        <div className="relative border-l border-border pl-6 sm:pl-10 space-y-8">
          {DEVELOPMENT_JOURNEY.map((milestone, idx) => (
            <EditorialReveal
              key={milestone.index}
              delay={idx * 0.06}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[45px] top-6 h-2.5 w-2.5 rounded-full border border-accent bg-background"
              />

              <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/40">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="font-semibold text-accent">
                      {milestone.index}
                    </span>
                    <span className="text-muted">{milestone.phase}</span>
                  </div>
                  <span className="font-mono text-[11px] text-accent-secondary">
                    {milestone.focus}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {milestone.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {milestone.artifacts.map((artifact) => (
                    <span
                      key={artifact}
                      className="rounded border border-border bg-secondary-bg px-2.5 py-1 font-mono text-[10px] text-secondary"
                    >
                      {artifact}
                    </span>
                  ))}
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
