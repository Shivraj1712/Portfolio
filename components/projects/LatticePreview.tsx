"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layers, GitBranch, UserCheck, ExternalLink } from "lucide-react";
import { PROJECTS_CASE_STUDIES } from "@/data/projects";
import { cn } from "@/lib/utils";

type LatticeTab = "feed" | "architecture" | "evolution";

export function LatticePreview() {
  const [activeTab, setActiveTab] = useState<LatticeTab>("feed");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [selectedAuthor, setSelectedAuthor] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const showcaseItems = useMemo(() => {
    return PROJECTS_CASE_STUDIES.map((project) => ({
      id: project.id,
      title: project.name,
      authorHandle:
        project.slug === "lattice" ? "Shivraj1712 & Nikunj-1812" : "Shivraj1712",
      category: project.category.split(" / ")[0],
      summary: project.summary,
      stack: project.stackGroups[0]?.items.slice(0, 3) ?? [],
      url: project.links.find((l) => l.kind === "source")?.href ?? "#",
    }));
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(showcaseItems.map((i) => i.category)))],
    [showcaseItems]
  );

  const visibleItems = useMemo(() => {
    return showcaseItems.filter((item) => {
      if (selectedAuthor && !item.authorHandle.includes(selectedAuthor)) {
        return false;
      }
      if (categoryFilter !== "All" && item.category !== categoryFilter) {
        return false;
      }
      return true;
    });
  }, [showcaseItems, categoryFilter, selectedAuthor]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary-bg px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-semibold text-foreground">
            Lattice · V1 Showcase &amp; V2 Scope
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Lattice Preview Views"
          className="flex flex-wrap gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em]"
        >
          {[
            { id: "feed" as const, label: "V1 Showcase", icon: UserCheck },
            { id: "architecture" as const, label: "V1 Backend", icon: Layers },
            { id: "evolution" as const, label: "V1 → V2", icon: GitBranch },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors cursor-pointer",
                  active
                    ? "bg-accent text-[#060911] font-semibold"
                    : "border border-border bg-elevated text-secondary hover:text-foreground"
                )}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {activeTab === "feed" ? (
            <motion.div
              key="lat-feed"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={cn(
                        "rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer",
                        categoryFilter === cat
                          ? "bg-accent text-[#060911] font-semibold"
                          : "border border-border bg-secondary-bg text-secondary hover:text-foreground"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {selectedAuthor ? (
                  <button
                    type="button"
                    onClick={() => setSelectedAuthor(null)}
                    className="rounded-md border border-accent/40 bg-accent/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-accent cursor-pointer"
                  >
                    /profile/{selectedAuthor} · Reset ×
                  </button>
                ) : (
                  <span className="font-mono text-[10px] text-muted">
                    Filter by category or author profile
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {visibleItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-lg border border-border bg-background p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-accent-secondary">
                        <span>{item.category}</span>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} repository`}
                          className="text-muted hover:text-foreground"
                        >
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                      <h4 className="mt-2 font-heading text-lg font-semibold text-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-border/70 pt-3">
                      <div className="flex flex-wrap gap-1">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-border bg-secondary-bg px-2 py-0.5 font-mono text-[9px] text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const handle = item.authorHandle.includes("Nikunj")
                            ? "Nikunj-1812"
                            : "Shivraj1712";
                          setSelectedAuthor((prev) =>
                            prev === handle ? null : handle
                          );
                        }}
                        className="mt-3 block font-mono text-[10px] text-accent hover:underline cursor-pointer text-left"
                      >
                        @{item.authorHandle} →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : null}

          {activeTab === "architecture" ? (
            <motion.div
              key="lat-arch"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-4 lg:grid-cols-12"
            >
              <div className="rounded-lg border border-border bg-background p-4 lg:col-span-7">
                <div className="border-b border-border pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  V1 Monorepo Responsibilities
                </div>
                <div className="mt-3 space-y-3 text-xs">
                  <div className="border-l-2 border-accent pl-3">
                    <div className="font-mono text-[11px] font-semibold text-foreground">
                      server/ · Go + Fiber v2 + GORM + Goth (Shivrajsinh)
                    </div>
                    <p className="mt-0.5 text-secondary">
                      REST endpoints, bcrypt + Google OAuth authentication, author ownership protection on PUT/DELETE, Upstash Redis sessions, Cloudinary uploads, and Swagger docs.
                    </p>
                  </div>
                  <div className="border-l-2 border-accent-secondary pl-3">
                    <div className="font-mono text-[11px] font-semibold text-foreground">
                      client/ · Next.js 16 + React 19 + TypeScript (Nikunj)
                    </div>
                    <p className="mt-0.5 text-secondary">
                      Discovery feed, /profile/[userId] views, project modals, and Axios credentialed requests with in-memory profile caching.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-background p-4 font-mono text-[11px] lg:col-span-5">
                <div className="mb-2 border-b border-border pb-2 text-[10px] uppercase tracking-[0.12em] text-accent">
                  V1 Route Surface (/api/v1)
                </div>
                <div className="space-y-1 text-[11px] text-secondary">
                  <div><span className="text-accent-secondary">GET</span>  /api/v1/projects/all</div>
                  <div><span className="text-accent-secondary">GET</span>  /api/v1/projects/search</div>
                  <div><span className="text-accent">POST</span> /api/v1/projects</div>
                  <div><span className="text-accent">PUT</span>  /api/v1/projects/:id</div>
                  <div><span className="text-accent">DEL</span>  /api/v1/projects/:id</div>
                  <div><span className="text-accent">POST</span> /api/v1/auth/signup</div>
                  <div><span className="text-accent">POST</span> /api/v1/auth/login</div>
                  <div><span className="text-accent-secondary">GET</span>  /api/v1/auth/:provider</div>
                  <div><span className="text-accent-secondary">GET</span>  /swagger/*</div>
                </div>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "evolution" ? (
            <motion.div
              key="lat-evo"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-3.5"
            >
              <div className="rounded-lg border border-accent/35 bg-accent/10 px-4 py-2.5 font-mono text-[11px] text-accent">
                Verified distinction: V1 is live on Vercel &amp; Render; V2 is an ongoing engineering upgrade whose final implementation details are documented only as verified in source.
              </div>
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-background p-4">
                  <div className="border-b border-border pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">
                    Live in V1
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-secondary">
                    <li>• Public discovery feed &amp; developer profile pages</li>
                    <li>• Local bcrypt auth + Google OAuth via Goth</li>
                    <li>• Author-scoped project CRUD &amp; Cloudinary media</li>
                    <li>• Neon PostgreSQL, Upstash Redis, Swagger UI</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border bg-secondary-bg p-4">
                  <div className="border-b border-border pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-secondary">
                    V2 Direction (In Progress)
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-secondary">
                    <li>• Stronger architectural separation &amp; cleaner service boundaries</li>
                    <li>• Improved code quality, validation, and maintainability</li>
                    <li>• Upgraded stack will be documented once implemented in the repository</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
