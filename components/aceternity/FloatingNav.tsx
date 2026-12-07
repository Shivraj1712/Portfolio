"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SOCIAL_LINKS } from "@/data/social";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "architecture", label: "Architecture" },
  { id: "capabilities", label: "Capabilities" },
  { id: "journey", label: "Journey" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;

export function FloatingNav() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (current) => {
    const prev = scrollY.getPrevious() ?? 0;
    const isAtTop = current < 64;
    setScrolled(current > 24);

    if (isAtTop || mobileOpen) {
      setVisible(true);
    } else if (current < prev) {
      setVisible(true);
    } else if (current > prev + 8 && current > 220) {
      setVisible(false);
    }
  });

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 150;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          if (pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
            current = item.id;
            break;
          }
        }
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <AnimatePresence mode="wait">
      <motion.header
        initial={false}
        animate={
          prefersReducedMotion
            ? { y: 0, opacity: 1 }
            : { y: visible ? 0 : -96, opacity: visible ? 1 : 0 }
        }
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6"
      >
        <div
          className={cn(
            "mx-auto flex max-w-5xl items-center justify-between rounded-xl border px-4 py-2.5 transition-colors duration-200 sm:px-5",
            scrolled
              ? "border-border bg-secondary-bg/85 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
              : "border-border/70 bg-secondary-bg/70 backdrop-blur-sm"
          )}
        >
          {/* Identity */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-foreground transition-colors hover:text-accent"
          >
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-calligraphy text-2xl leading-none tracking-normal text-accent">
              Shivrajsinh
            </span>
          </a>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-secondary hover:text-foreground"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : "floating-nav-pill"}
                      className="absolute inset-0 -z-10 rounded-lg border border-border bg-elevated"
                      transition={{ duration: 0.2 }}
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop External Links */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-secondary transition-colors hover:border-accent/50 hover:text-foreground"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-secondary transition-colors hover:border-accent-secondary/50 hover:text-foreground"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-accent/50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-5xl rounded-xl border border-border bg-secondary-bg/95 p-4 backdrop-blur-md shadow-2xl lg:hidden"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-xs font-medium transition-colors",
                      activeId === item.id
                        ? "border border-border bg-elevated text-accent"
                        : "text-secondary hover:bg-elevated/60 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-2 font-mono text-[11px] text-secondary hover:text-foreground"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-2 font-mono text-[11px] text-secondary hover:text-foreground"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </motion.header>
    </AnimatePresence>
  );
}

