import React from "react";
import { ArchitecturalRule } from "@/components/animations/EditorialMotion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 sm:mb-14">
      <div className="flex flex-wrap items-center gap-3 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span className="font-semibold text-accent">{index}</span>
        <span aria-hidden="true" className="text-border">
          /
        </span>
        <span>{eyebrow}</span>
      </div>

      <ArchitecturalRule className="mb-7" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:col-span-7 lg:text-[2.95rem] lg:leading-[1.08]">
          {title}
        </h2>
        {description ? (
          <p className="text-sm leading-relaxed text-secondary sm:text-base lg:col-span-5 lg:pl-6">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
