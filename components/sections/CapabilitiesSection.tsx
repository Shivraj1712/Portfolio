import React from "react";
import { CAPABILITY_GROUPS } from "@/data/capabilities";
import { PROFILE_DATA } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";
import { BentoGrid, BentoGridItem } from "@/components/aceternity/BentoGrid";

const SPAN_CLASSES = [
  "md:col-span-2",
  "md:col-span-4",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-3",
] as const;

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-b border-border py-20 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="Technical Capabilities"
          title="Demonstrated capabilities organized by system responsibility."
          description="Focused on Go backend engineering, C++ CS foundations, relational databases, authentication boundaries, and production integration."
        />

        <EditorialReveal>
          <BentoGrid>
            {CAPABILITY_GROUPS.map((group, idx) => (
              <BentoGridItem
                key={group.index}
                eyebrow={`${group.index} · ${group.subtitle}`}
                title={group.title}
                className={SPAN_CLASSES[idx] ?? "md:col-span-3"}
              >
                <div className="divide-y divide-border/70">
                  {group.items.map((item) => (
                    <div key={item.name} className="py-3 first:pt-0 last:pb-0">
                      <div className="font-mono text-xs font-semibold text-foreground">
                        {item.name}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-secondary">
                        {item.context}
                      </p>
                    </div>
                  ))}
                </div>
              </BentoGridItem>
            ))}
          </BentoGrid>
        </EditorialReveal>

        <EditorialReveal delay={0.1} className="mt-6">
          <div className="rounded-xl border border-border bg-secondary-bg p-6">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-secondary">
                  Active Study
                </div>
                <h3 className="mt-1 font-heading text-lg font-semibold text-foreground">
                  Currently sharpening
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 lg:col-span-8">
                {PROFILE_DATA.interests.exploring.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs text-secondary"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
