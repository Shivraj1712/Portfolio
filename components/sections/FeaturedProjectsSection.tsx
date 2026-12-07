import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROJECTS_CASE_STUDIES } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";
import { cn } from "@/lib/utils";

export function FeaturedProjectsSection() {
  const primaryProjects = PROJECTS_CASE_STUDIES.slice(0, 2);
  const secondaryProject = PROJECTS_CASE_STUDIES[2];

  return (
    <section
      id="featured"
      className="border-b border-border py-20 sm:py-24 lg:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow="Featured Projects"
          title="Production applications built around real backend requirements."
          description="SpendGrid and Lattice anchor my backend work in Go, PostgreSQL, authentication boundaries, and API documentation."
        />

        {/* Primary Centerpiece Projects: SpendGrid & Lattice */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {primaryProjects.map((project, idx) => (
            <EditorialReveal
              key={project.id}
              delay={idx * 0.1}
              className="arch-frame flex flex-col justify-between p-6 sm:p-8 transition-colors hover:border-terracotta/55"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-muted">
                    {project.id} · {project.category}
                  </span>
                  <span
                    className={cn(
                      "px-2.5 py-0.5 border",
                      project.status === "Live"
                        ? "border-terracotta/40 bg-accent-soft text-terracotta font-medium"
                        : "border-border bg-surface text-ink"
                    )}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-3xl font-normal text-ink">
                  {project.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-terracotta">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
                  {project.summary}
                </p>

                {project.collaboration ? (
                  <p className="mt-4 border-l-2 border-terracotta/60 pl-3.5 text-xs leading-relaxed text-secondary">
                    {project.collaboration.text}
                  </p>
                ) : null}

                {/* Highlights */}
                <ul className="mt-6 space-y-2 border-t border-border/70 pt-5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-terracotta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-border pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stackGroups[0]?.items.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`#case-${project.slug}`}
                    className="inline-flex items-center gap-1.5 bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-terracotta"
                  >
                    Read Case Study
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                    {project.links
                      .filter((l) => l.kind !== "collaborator")
                      .map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-secondary transition-colors hover:text-terracotta"
                        >
                          {link.label.replace(" Live", "").replace(" Repository", "")}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>

        {/* Secondary Full-Stack Project: NoteItDown */}
        {secondaryProject ? (
          <EditorialReveal delay={0.15} className="mt-8">
            <div className="arch-surface p-6 sm:p-7">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    <span>{secondaryProject.id}</span>
                    <span>·</span>
                    <span>{secondaryProject.category}</span>
                    <span>·</span>
                    <span className="text-terracotta">{secondaryProject.status}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-ink">
                    {secondaryProject.name} — {secondaryProject.subtitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {secondaryProject.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                  <a
                    href={`#case-${secondaryProject.slug}`}
                    className="inline-flex items-center gap-1.5 border border-border bg-elevated px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                  >
                    Details
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {secondaryProject.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary transition-colors hover:text-terracotta"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </EditorialReveal>
        ) : null}
      </div>
    </section>
  );
}

