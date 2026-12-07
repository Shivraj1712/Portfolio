import React from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-6 lg:gap-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  eyebrow,
  title,
  description,
  children,
}: {
  className?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-accent/40 hover:bg-elevated/80",
        className
      )}
    >
      <div>
        {eyebrow ? (
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            {eyebrow}
          </div>
        ) : null}
        <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
          {title}
        </h3>
        {description ? (
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </div>
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}

