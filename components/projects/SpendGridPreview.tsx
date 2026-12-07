"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  Plus,
  ShieldCheck,
  Database,
  ReceiptIndianRupee,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Category =
  | "food"
  | "transport"
  | "utilities"
  | "shopping"
  | "health"
  | "entertainment"
  | "others";

interface IllustrativeExpense {
  id: string;
  title: string;
  description: string;
  category: Category;
  amount: number;
  date: string;
}

const CATEGORIES: Category[] = [
  "food",
  "transport",
  "utilities",
  "shopping",
  "health",
  "entertainment",
  "others",
];

const INITIAL_EXPENSES: IllustrativeExpense[] = [
  {
    id: "exp-1",
    title: "Utilities Category Sample",
    description: "Sample category item",
    category: "utilities",
    amount: 500,
    date: "Sample",
  },
  {
    id: "exp-2",
    title: "Transport Category Sample",
    description: "Sample category item",
    category: "transport",
    amount: 250,
    date: "Sample",
  },
  {
    id: "exp-3",
    title: "Food Category Sample",
    description: "Sample category item",
    category: "food",
    amount: 800,
    date: "Sample",
  },
  {
    id: "exp-4",
    title: "Shopping Category Sample",
    description: "Sample category item",
    category: "shopping",
    amount: 600,
    date: "Sample",
  },
  {
    id: "exp-5",
    title: "Health Category Sample",
    description: "Sample category item",
    category: "health",
    amount: 400,
    date: "Sample",
  },
];

const AUTH_STEPS = [
  {
    step: "01",
    title: "POST /api/v2/user/login",
    badge: "bcrypt.CompareHashAndPassword",
    detail:
      "Validator checks input struct. Service verifies bcrypt password hash and issues HS256 Access (15m) + Refresh (72h) tokens as HTTP-only cookies.",
    cookies: [
      "SpendGrid_AccessToken · HttpOnly · Secure · SameSite=None · 15m",
      "SpendGrid_RefreshToken · HttpOnly · Secure · SameSite=None · 72h",
    ],
  },
  {
    step: "02",
    title: "GET /api/v2/expense/ (Valid Token)",
    badge: "c.Locals('userID')",
    detail:
      "Frontend Axios sends credentialed request. Authenticate middleware extracts userID into Fiber context and scopes all SQL queries to that user.",
    cookies: ["Tokens remain strictly in HTTP-only cookies — never in localStorage"],
  },
  {
    step: "03",
    title: "Access Expired → Silent Rotation",
    badge: "Middleware Fallback",
    detail:
      "When SpendGrid_AccessToken expires, Authenticate verifies SpendGrid_RefreshToken and rotates both cookies transparently in the same response.",
    cookies: [
      "Rotated SpendGrid_AccessToken (+15m)",
      "Rotated SpendGrid_RefreshToken (+72h)",
    ],
  },
];

function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

type PreviewTab = "ledger" | "auth" | "schema";

export function SpendGridPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("ledger");
  const [expenses, setExpenses] = useState<IllustrativeExpense[]>(INITIAL_EXPENSES);
  const [selectedCategory, setSelectedCategory] = useState<"all" | Category>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("food");
  const [newAmount, setNewAmount] = useState("");
  const [formError, setFormError] = useState("");
  const [authStepIdx, setAuthStepIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const filteredExpenses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return expenses.filter((item) => {
      const catMatch = selectedCategory === "all" || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        String(item.amount).includes(q)
      );
    });
  }, [expenses, selectedCategory, searchQuery]);

  const stats = useMemo(() => {
    const lifetimeTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
    const average = expenses.length > 0 ? Math.round(lifetimeTotal / expenses.length) : 0;
    const byCategory = new Map<Category, number>();
    for (const e of expenses) {
      byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + e.amount);
    }
    const sortedCats = Array.from(byCategory.entries()).sort((a, b) => b[1] - a[1]);
    return {
      lifetimeTotal,
      count: expenses.length,
      average,
      topCategory: sortedCats[0]?.[0] ?? "—",
      breakdown: sortedCats,
    };
  }, [expenses]);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    const parsedAmount = Number.parseInt(newAmount, 10);
    if (!trimmed || trimmed.length >= 100) {
      setFormError("Title must be 1–99 characters (enforced by PostgreSQL check constraint).");
      return;
    }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setFormError("Amount must be a positive integer INR (CHECK amount > 0).");
      return;
    }

    const entry: IllustrativeExpense = {
      id: `exp-${Date.now()}`,
      title: trimmed,
      description: "Illustrative sandbox entry",
      category: newCategory,
      amount: parsedAmount,
      date: "Today",
    };

    setExpenses((prev) => [entry, ...prev]);
    setNewTitle("");
    setNewAmount("");
    setFormError("");
    setShowAddForm(false);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary-bg px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-semibold text-foreground">SpendGrid · Interactive Model</span>
          <span className="hidden text-muted sm:inline">· Illustrative Data</span>
        </div>

        <div
          role="tablist"
          aria-label="SpendGrid Preview Views"
          className="flex flex-wrap gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em]"
        >
          {[
            { id: "ledger" as const, label: "Expense Dashboard", icon: ReceiptIndianRupee },
            { id: "auth" as const, label: "Cookie Auth", icon: ShieldCheck },
            { id: "schema" as const, label: "Schema & API", icon: Database },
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
          {activeTab === "ledger" ? (
            <motion.div
              key="sg-ledger"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Summary Strip */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-lg border border-border bg-secondary-bg p-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Lifetime Spend
                  </div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">
                    {formatInr(stats.lifetimeTotal)}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-secondary-bg p-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Transactions
                  </div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">
                    {stats.count}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-secondary-bg p-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Average Entry
                  </div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">
                    {formatInr(stats.average)}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-secondary-bg p-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Top Category
                  </div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-wider text-accent-secondary">
                    {stats.topCategory}
                  </div>
                </div>
              </div>

              {/* Search + Add */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Fuzzy search title, category, or exact INR amount..."
                    aria-label="Search illustrative expenses"
                    className="w-full rounded-lg border border-border bg-background py-2 pr-3 pl-9 font-mono text-xs text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddForm((v) => !v)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-accent/40 bg-accent/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-accent transition-colors hover:bg-accent/25 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  {showAddForm ? "Cancel" : "Add Entry"}
                </button>
              </div>

              {showAddForm ? (
                <form
                  onSubmit={handleAddExpense}
                  className="space-y-3 rounded-lg border border-accent/30 bg-elevated p-3.5"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                    Simulated POST /api/v2/expense/ (positive bigint INR)
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Expense title"
                      aria-label="Expense title"
                      className="rounded-md border border-border bg-background px-3 py-1.5 text-xs text-foreground sm:col-span-5"
                    />
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as Category)}
                      aria-label="Expense category"
                      className="rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground sm:col-span-4"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      step={1}
                      value={newAmount}
                      onChange={(e) => setNewAmount(e.target.value)}
                      placeholder="INR (e.g. 350)"
                      aria-label="Expense amount in INR"
                      className="rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground sm:col-span-3"
                    />
                  </div>
                  {formError ? (
                    <p className="font-mono text-[11px] text-accent-secondary">
                      {formError}
                    </p>
                  ) : null}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="rounded-md bg-accent px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-background hover:opacity-90 cursor-pointer"
                    >
                      Save Entry
                    </button>
                  </div>
                </form>
              ) : null}

              {/* Category Chips */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer",
                    selectedCategory === "all"
                      ? "bg-accent text-background font-semibold"
                      : "border border-border bg-secondary-bg text-secondary hover:text-foreground"
                  )}
                >
                  all
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer",
                      selectedCategory === cat
                        ? "bg-accent text-background font-semibold"
                        : "border border-border bg-secondary-bg text-secondary hover:text-foreground"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Ledger + Category Allocation */}
              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
                <div className="overflow-hidden rounded-lg border border-border bg-background lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-border bg-secondary-bg px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    <span>User-Scoped Expenses ({filteredExpenses.length})</span>
                    <span>INR</span>
                  </div>
                  <div className="max-h-[225px] divide-y divide-border/70 overflow-y-auto">
                    {filteredExpenses.length === 0 ? (
                      <div className="px-4 py-8 text-center font-mono text-xs text-muted">
                        No matching entries in current filter.
                      </div>
                    ) : (
                      filteredExpenses.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-xs font-medium text-foreground">
                              {item.title}
                            </div>
                            <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-muted">
                              <span className="uppercase text-accent-secondary">
                                {item.category}
                              </span>
                              <span>·</span>
                              <span>{item.date}</span>
                            </div>
                          </div>
                          <div className="shrink-0 font-mono text-xs font-semibold text-foreground">
                            {formatInr(item.amount)}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-background p-3.5 lg:col-span-5">
                  <div className="border-b border-border pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    Category Totals
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {stats.breakdown.map(([cat, amt]) => {
                      const pct =
                        stats.lifetimeTotal > 0
                          ? Math.round((amt / stats.lifetimeTotal) * 100)
                          : 0;
                      return (
                        <div key={cat}>
                          <div className="flex items-center justify-between font-mono text-[10px]">
                            <span className="uppercase text-secondary">{cat}</span>
                            <span className="text-foreground">
                              {formatInr(amt)} ({pct}%)
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-elevated">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "auth" ? (
            <motion.div
              key="sg-auth"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  internal/middleware/middleware.go · Silent Cookie Rotation
                </span>
                <button
                  type="button"
                  onClick={() => setAuthStepIdx((prev) => (prev + 1) % AUTH_STEPS.length)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-elevated px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground hover:border-accent/50 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3 text-accent" aria-hidden="true" />
                  Next Step
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {AUTH_STEPS.map((item, idx) => (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setAuthStepIdx(idx)}
                    className={cn(
                      "rounded-lg border p-3 text-left transition-colors cursor-pointer",
                      authStepIdx === idx
                        ? "border-accent/60 bg-elevated"
                        : "border-border bg-secondary-bg hover:border-border/80"
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                      Step {item.step}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-foreground">
                      {item.title}
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-lg border border-border bg-background p-4 font-mono text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5 text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-accent-secondary">
                    {AUTH_STEPS[authStepIdx].title}
                  </span>
                  <span className="text-muted">{AUTH_STEPS[authStepIdx].badge}</span>
                </div>
                <p className="mt-3 font-sans text-xs leading-relaxed text-secondary">
                  {AUTH_STEPS[authStepIdx].detail}
                </p>
                <div className="mt-3 space-y-1 border-t border-border pt-3 text-[11px] text-accent">
                  {AUTH_STEPS[authStepIdx].cookies.map((cookie) => (
                    <div key={cookie}>→ {cookie}</div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "schema" ? (
            <motion.div
              key="sg-schema"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-3.5 lg:grid-cols-2"
            >
              <div className="overflow-x-auto rounded-lg border border-border bg-background p-4 font-mono text-[11px] leading-relaxed text-secondary">
                <div className="mb-2 border-b border-border pb-2 text-[10px] uppercase tracking-[0.12em] text-accent-secondary">
                  db/schema.sql (PostgreSQL + pgxpool)
                </div>
                <pre className="whitespace-pre font-mono text-[11px] text-foreground/90">
{`CREATE TABLE public.expenses (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL CHECK (length(trim(title)) > 0 AND length(title) < 100),
  description text DEFAULT '' NOT NULL,
  category text DEFAULT 'others' NOT NULL,
  amount bigint NOT NULL CHECK (amount > 0),
  created_at timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX idx_expense_userid_category
  ON public.expenses (user_id, category);
CREATE INDEX idx_expense_userid_created_at
  ON public.expenses (user_id, created_at DESC);`}
                </pre>
              </div>

              <div className="rounded-lg border border-border bg-background p-4">
                <div className="mb-3 border-b border-border pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  /api/v2 Routes (OpenAPI 3.0.3)
                </div>
                <div className="space-y-2 font-mono text-[11px]">
                  {[
                    ["POST", "/user/register", "Register & issue cookie"],
                    ["POST", "/user/login", "Verify bcrypt & issue tokens"],
                    ["GET", "/user/profile", "Profile + spending stats"],
                    ["GET/POST", "/expense/", "List or create expense"],
                    ["PUT/DEL", "/expense/:id", "User-scoped update/delete"],
                    ["GET", "/expense/search?search=", "Text or exact amount"],
                    ["GET", "/expense/filter?category=", "Category query"],
                  ].map(([method, path, desc]) => (
                    <div
                      key={path}
                      className="flex items-baseline justify-between gap-2 border-b border-border/60 pb-1.5"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-accent">{method}</span>
                        <span className="text-foreground">{path}</span>
                      </div>
                      <span className="text-right text-[10px] text-muted">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
