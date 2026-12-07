"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import { GithubTelemetryResponse } from "@/types/portfolio";
import { SOCIAL_LINKS } from "@/data/social";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialReveal } from "@/components/animations/EditorialMotion";

export function GithubActivitySection() {
  const [data, setData] = useState<GithubTelemetryResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadTelemetry = async () => {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("Failed");
        const json = (await res.json()) as GithubTelemetryResponse;
        if (active) setData(json);
      } catch {
        if (active) {
          setData({
            available: false,
            username: "Shivraj1712",
            profileUrl: SOCIAL_LINKS.github,
            contributions: [],
            recentRepos: [],
            fetchedAt: new Date().toISOString(),
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadTelemetry();
    return () => {
      active = false;
    };
  }, []);

  const gridColumns = useMemo(() => {
    if (!data?.contributions?.length) return [];
    const last182 = data.contributions.slice(-182);
    const cols: Array<Array<{ date: string; level: number }>> = [];
    for (let i = 0; i < last182.length; i += 7) {
      cols.push(last182.slice(i, i + 7));
    }
    return cols;
  }, [data]);

  return (
    <section
      id="github"
      className="border-b border-border py-16 sm:py-20 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="06"
          eyebrow="GitHub"
          title="Public repositories and commit activity."
          description="Retrieved dynamically from GitHub—omitting metrics gracefully when external feeds are unavailable."
        />

        <EditorialReveal>
          <div className="rounded-xl border border-border bg-card p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex items-center gap-3">
                <GitCommitHorizontal className="h-5 w-5 text-accent" aria-hidden="true" />
                <div>
                  <div className="font-heading text-lg font-semibold text-foreground">
                    github.com/Shivraj1712
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {loading
                      ? "Checking GitHub telemetry..."
                      : data?.available
                      ? "Live GitHub data"
                      : "External telemetry unavailable — direct profile link below"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                {typeof data?.publicRepos === "number" ? (
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      Public Repos
                    </div>
                    <div className="font-heading text-xl font-semibold text-foreground">
                      {data.publicRepos}
                    </div>
                  </div>
                ) : null}

                {typeof data?.activeDaysCount === "number" ? (
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      Active Days (12m)
                    </div>
                    <div className="font-heading text-xl font-semibold text-foreground">
                      {data.activeDaysCount}
                    </div>
                  </div>
                ) : null}

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary-bg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  Open GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {loading ? (
              <div className="rounded-lg border border-border bg-background p-6 text-center font-mono text-xs text-muted">
                Loading GitHub contribution calendar...
              </div>
            ) : gridColumns.length > 0 ? (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  <span>Recent 26-Week Contribution Grid</span>
                  <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    <span className="h-2.5 w-2.5 rounded-xs border border-border bg-secondary-bg" />
                    <span className="h-2.5 w-2.5 rounded-xs bg-accent/25" />
                    <span className="h-2.5 w-2.5 rounded-xs bg-accent/50" />
                    <span className="h-2.5 w-2.5 rounded-xs bg-accent/75" />
                    <span className="h-2.5 w-2.5 rounded-xs bg-accent" />
                    <span>More</span>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-lg border border-border bg-background p-4">
                  <div className="mx-auto flex w-fit min-w-max gap-1.5">
                    {gridColumns.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-1.5">
                        {week.map((day) => (
                          <div
                            key={day.date}
                            title={`${day.date} · activity level ${day.level}`}
                            className={
                              day.level === 0
                                ? "h-3.5 w-3.5 rounded-xs border border-border/60 bg-secondary-bg"
                                : day.level === 1
                                ? "h-3.5 w-3.5 rounded-xs bg-accent/25"
                                : day.level === 2
                                ? "h-3.5 w-3.5 rounded-xs bg-accent/50"
                                : day.level === 3
                                ? "h-3.5 w-3.5 rounded-xs bg-accent/75"
                                : "h-3.5 w-3.5 rounded-xs bg-accent"
                            }
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-border bg-background p-5 text-sm text-secondary">
                Contribution calendar data could not be loaded right now. View the authoritative activity graph directly on{" "}
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent underline underline-offset-4"
                >
                  github.com/Shivraj1712
                </a>
                .
              </div>
            )}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
