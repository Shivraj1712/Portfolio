"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ARCHITECTURE_MODEL } from "@/data/architecture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";
import { TracingBeam } from "@/components/aceternity/TracingBeam";
import { cn } from "@/lib/utils";

export function ArchitectureApproachSection() {
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_MODEL[1].id);
  const prefersReducedMotion = useReducedMotion();

  const activeLayer =
    ARCHITECTURE_MODEL.find((layer) => layer.id === selectedId) ??
    ARCHITECTURE_MODEL[0];

  return (
    <section
      id="architecture"
      className="border-b border-border bg-secondary-bg/35 py-20 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="03"
          eyebrow="Engineering & Architecture"
          title="How I reason about request flow and separation of concerns."
          description="A conceptual backend mental model—each application selects its database, ORM or SQL driver, caching, and storage based on actual requirements."
        />

        <TracingBeam>
          <EditorialReveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left: Conceptual Request Flow Stack */}
              <div
                className="space-y-2.5 lg:col-span-5"
                role="tablist"
                aria-label="Conceptual Backend Architecture Layers"
              >
                {ARCHITECTURE_MODEL.map((layer, idx) => {
                  const isSelected = layer.id === selectedId;
                  return (
                    <div key={layer.id} className="space-y-2.5">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedId(layer.id)}
                        className={cn(
                          "w-full rounded-xl border p-4 text-left transition-colors cursor-pointer",
                          isSelected
                            ? "border-accent/60 bg-elevated"
                            : "border-border bg-card hover:border-border/80 hover:bg-elevated/60"
                        )}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                          <span
                            className={
                              isSelected ? "text-accent font-semibold" : "text-muted"
                            }
                          >
                            {layer.index} · {layer.role}
                          </span>
                          <span className="text-muted">
                            {isSelected ? "Selected" : "Inspect"}
                          </span>
                        </div>
                        <div className="mt-1.5 font-heading text-lg font-semibold text-foreground">
                          {layer.name}
                        </div>
                      </button>

                      {idx < ARCHITECTURE_MODEL.length - 1 ? (
                        <div
                          aria-hidden="true"
                          className="flex justify-center font-mono text-xs text-muted"
                        >
                          ↓
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Right: Layer Responsibilities & Verified Project Implementations */}
              <div className="min-h-[380px] rounded-xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLayer.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-border pb-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                        Layer {activeLayer.index} — {activeLayer.role}
                      </div>
                      <h3 className="mt-1.5 font-heading text-2xl font-semibold text-foreground">
                        {activeLayer.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-secondary">
                        {activeLayer.description}
                      </p>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                        Layer Responsibilities
                      </div>
                      <ul className="mt-3 space-y-2">
                        {activeLayer.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-2.5 text-sm text-foreground"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary"
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-border pt-5">
                      <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                        How This Maps to Real Projects
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {activeLayer.concreteExamples.map((ex) => (
                          <div
                            key={ex.project}
                            className="rounded-lg border border-border bg-background p-4"
                          >
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                              {ex.project}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                              {ex.implementation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </EditorialReveal>
        </TracingBeam>
      </div>
    </section>
  );
}
