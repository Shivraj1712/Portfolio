import React from "react";
import { SOCIAL_LINKS, VERIFIED_PROJECT_URLS } from "@/data/social";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div>
          <div className="font-calligraphy text-2xl text-accent">
            Shivrajsinh Maharaul
          </div>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Backend Engineer | Go | C++ | Computer Science
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-secondary">
          <a
            href={VERIFIED_PROJECT_URLS.spendgrid.frontend}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-secondary"
          >
            SpendGrid
          </a>
          <a
            href={VERIFIED_PROJECT_URLS.lattice.frontend}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            Lattice
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.mailto}
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
