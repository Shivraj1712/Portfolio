import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_CASE_STUDIES } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";
import { CardContainer, CardBody, CardItem } from "@/components/aceternity/Card3D";
import { HoverBorderGradient } from "@/components/aceternity/HoverBorderGradient";
import { SpendGridPreview } from "./SpendGridPreview";
import { LatticePreview } from "./LatticePreview";
import { cn } from "@/lib/utils";

export function FeaturedProjectsShowcase() {
  const spendgrid = PROJECTS_CASE_STUDIES.find((p) => p.slug === "spendgrid");
  const lattice = PROJECTS_CASE_STUDIES.find((p) => p.slug === "lattice");
  const noteitdown = PROJECTS_CASE_STUDIES.find((p) => p.slug === "noteitdown");

  return (
    <section
      id="projects"
      className="border-b border-border py-20 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow="Featured Projects"
          title="Complete applications examined from schema to client."
          description="SpendGrid and Lattice lead my backend work—focused on Go APIs, PostgreSQL modeling, authentication boundaries, and explicit architecture."
        />

        <div className="space-y-24">
          {/* 01 · SPENDGRID — Prominent Feature Card + Secondary Engineering Column */}
          {spendgrid ? (
            <article id="project-spendgrid" className="scroll-mt-28 space-y-8">
              <EditorialReveal>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="font-semibold text-accent-secondary">01</span>
                    <span className="text-muted">/</span>
                    <span className="text-secondary">{spendgrid.category}</span>
                  </div>
                  <span className="rounded-full border border-accent-secondary/40 bg-accent-secondary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-secondary">
                    {spendgrid.status}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <h3 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                      {spendgrid.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                      {spendgrid.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                    {spendgrid.links.map((link) =>
                      link.kind === "live" ? (
                        <HoverBorderGradient
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          containerClassName="rounded-lg"
                          className="px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
                        </HoverBorderGradient>
                      ) : (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary transition-colors hover:border-accent/50 hover:text-foreground"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              </EditorialReveal>

              {/* Feature Grid: Left Interactive 3D Preview, Right Engineering Breakdown */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <EditorialReveal className="lg:col-span-7">
                  <CardContainer containerClassName="w-full">
                    <CardBody>
                      <CardItem translateZ={8} className="w-full">
                        <SpendGridPreview />
                      </CardItem>
                    </CardBody>
                  </CardContainer>
                </EditorialReveal>

                <EditorialReveal delay={0.08} className="space-y-5 lg:col-span-5">
                  <div className="rounded-xl border border-border bg-card p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent-secondary">
                      Product &amp; Problem
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">
                      {spendgrid.purpose}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-secondary">
                      {spendgrid.engineeringProblem}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                      My Engineering Contribution
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-secondary">
                      {spendgrid.architectureSummary}
                    </p>
                    <ul className="mt-3 space-y-2 border-t border-border pt-3">
                      {spendgrid.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-foreground"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Supporting Stack */}
                  <div className="rounded-xl border border-border bg-secondary-bg p-5 space-y-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                      Supporting Technology
                    </div>
                    {spendgrid.stackGroups.map((group) => (
                      <div key={group.category}>
                        <div className="font-mono text-[10px] text-accent">
                          {group.category}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {group.items.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </EditorialReveal>
              </div>

              {/* SpendGrid Request Flow + Key Decisions */}
              <EditorialReveal className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {spendgrid.requestFlow.map((step) => (
                  <div
                    key={step.layer}
                    className="rounded-xl border border-border bg-secondary-bg/80 p-4"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-secondary">
                      {step.layer}
                    </div>
                    <div className="mt-1.5 font-heading text-base font-semibold text-foreground">
                      {step.component}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </EditorialReveal>

              <EditorialReveal className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {spendgrid.decisions.map((d) => (
                  <div
                    key={d.title}
                    className="flex flex-col justify-between rounded-xl border border-border bg-card p-5"
                  >
                    <div className="space-y-2.5">
                      <h4 className="font-heading text-base font-semibold text-foreground">
                        {d.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-muted">
                        <span className="font-mono uppercase text-secondary">Why: </span>
                        {d.challenge}
                      </p>
                      <p className="text-xs leading-relaxed text-secondary">
                        <span className="font-mono uppercase text-accent">Choice: </span>
                        {d.decision}
                      </p>
                    </div>
                    <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-foreground/90">
                      <span className="font-mono uppercase text-accent-secondary">Result: </span>
                      {d.outcome}
                    </p>
                  </div>
                ))}
              </EditorialReveal>
            </article>
          ) : null}

          {/* 02 · LATTICE — Distinct Asymmetric Split Layout */}
          {lattice ? (
            <article
              id="project-lattice"
              className="scroll-mt-28 border-t border-border pt-20 space-y-8"
            >
              <EditorialReveal>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="font-semibold text-accent">02</span>
                    <span className="text-muted">/</span>
                    <span className="text-secondary">{lattice.category}</span>
                  </div>
                  <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {lattice.status}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-6">
                    <h3 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                      {lattice.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.12em] text-accent-secondary">
                      {lattice.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end">
                    {lattice.links.map((link) =>
                      link.kind === "live" ? (
                        <HoverBorderGradient
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          containerClassName="rounded-lg"
                          className="px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        </HoverBorderGradient>
                      ) : (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary transition-colors hover:border-accent/50 hover:text-foreground"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              </EditorialReveal>

              {/* Distinct Layout: Narrative & Collaboration Left, Interactive Preview Right */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <EditorialReveal className="space-y-5 lg:col-span-5">
                  <div className="rounded-xl border border-border bg-card p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                      Platform Purpose &amp; Ownership
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">
                      {lattice.purpose}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-secondary">
                      {lattice.engineeringProblem}
                    </p>
                  </div>

                  {lattice.collaboration ? (
                    <div className="rounded-xl border border-accent/30 bg-elevated/70 p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent-secondary">
                        Collaboration Split
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-foreground/90">
                        {lattice.collaboration.text}
                      </p>
                      <a
                        href={lattice.collaboration.collaboratorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
                      >
                        GitHub: @{lattice.collaboration.collaboratorName}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}

                  <div className="rounded-xl border border-border bg-secondary-bg p-5 space-y-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                      V1 Technology Stack (Verified)
                    </div>
                    {lattice.stackGroups.map((group) => (
                      <div key={group.category}>
                        <div className="font-mono text-[10px] text-accent-secondary">
                          {group.category}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {group.items.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </EditorialReveal>

                <EditorialReveal delay={0.08} className="space-y-6 lg:col-span-7">
                  <LatticePreview />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {lattice.decisions.slice(0, 2).map((d) => (
                      <div
                        key={d.title}
                        className="rounded-xl border border-border bg-card p-5"
                      >
                        <h4 className="font-heading text-base font-semibold text-foreground">
                          {d.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-secondary">
                          {d.decision}
                        </p>
                        <p className="mt-2.5 border-t border-border pt-2.5 text-xs text-muted">
                          {d.outcome}
                        </p>
                      </div>
                    ))}
                  </div>
                </EditorialReveal>
              </div>
            </article>
          ) : null}

          {/* 03 · NOTEITDOWN — Compact Subordinate Entry */}
          {noteitdown ? (
            <EditorialReveal>
              <article
                id="project-noteitdown"
                className="scroll-mt-28 rounded-xl border border-border bg-secondary-bg/70 p-6 sm:p-7"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-2 lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                      <span className="text-accent">03</span>
                      <span>/</span>
                      <span>{noteitdown.category}</span>
                      <span>·</span>
                      <span className="text-secondary">{noteitdown.status}</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                      {noteitdown.name} — {noteitdown.subtitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-secondary">
                      {noteitdown.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {noteitdown.stackGroups[0]?.items.map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            "rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-secondary"
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                    {noteitdown.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary transition-colors hover:border-accent/50 hover:text-foreground"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </EditorialReveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}

