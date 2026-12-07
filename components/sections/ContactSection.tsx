"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/social";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";
import { HoverBorderGradient } from "@/components/aceternity/HoverBorderGradient";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="contact"
      className="bg-secondary-bg/40 py-20 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Get in touch."
          description="Open to backend engineering internships, entry-level opportunities, and technical collaboration."
        />

        <EditorialReveal>
          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-border p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct Email</span>
                </div>
                <h3 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                  Interested in discussing SpendGrid, Lattice, or backend engineering roles?
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-secondary">
                  Reach me directly by email or connect on GitHub and LinkedIn.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <HoverBorderGradient
                  href={SOCIAL_LINKS.mailto}
                  containerClassName="rounded-lg"
                  className="px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em]"
                >
                  <span>Email Shivrajsinh</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                </HoverBorderGradient>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary-bg px-4 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-accent/50 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
                      <span>Copied: {SOCIAL_LINKS.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      <span>{SOCIAL_LINKS.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="divide-y divide-border lg:col-span-5">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 transition-colors hover:bg-elevated/60"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    GitHub
                  </div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                    @Shivraj1712
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-accent" aria-hidden="true" />
              </a>

              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 transition-colors hover:bg-elevated/60"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    LinkedIn
                  </div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground group-hover:text-accent-secondary transition-colors">
                    Shivrajsinh Maharaul
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-accent-secondary" aria-hidden="true" />
              </a>

              <div className="flex items-center justify-between bg-secondary-bg/60 p-6">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    Location
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 font-heading text-lg font-semibold text-foreground">
                    <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>{SOCIAL_LINKS.location}</span>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  IST (UTC+5:30)
                </span>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
