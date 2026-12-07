import { JourneyMilestone } from "@/types/portfolio";

export const DEVELOPMENT_JOURNEY: JourneyMilestone[] = [
  {
    index: "01",
    phase: "Computer Science Foundations",
    title: "Core Systems, C++ & Relational Theory",
    focus: "C++ · Data Structures · Algorithms · DBMS · Networks",
    summary:
      "Built a foundation in Computer Science fundamentals—studying data structures and algorithms with C++, relational database design (DBMS), object-oriented design, and computer networking.",
    artifacts: ["C++ (DSA)", "DBMS", "Computer Networks", "OOP"],
  },
  {
    index: "02",
    phase: "Initial Backend & Full-Stack Systems",
    title: "SpendGrid V1 & NoteItDown — First Production APIs",
    focus: "Go · Fiber v2 · GORM · PostgreSQL · Next.js 15 · MongoDB",
    summary:
      "Built SpendGrid V1 as an early Go, Fiber v2, and PostgreSQL expense API before Lattice V1, alongside NoteItDown for practicing protected routing, Server Actions, and Zod validation.",
    artifacts: ["SpendGrid V1", "Go + Fiber v2", "NoteItDown", "Schema Validation"],
  },
  {
    index: "03",
    phase: "Collaborative Go Backend",
    title: "Lattice V1 — Multi-Service Showcase & OAuth Integration",
    focus: "Go · Fiber v2 · GORM · Neon PostgreSQL · Redis · Goth",
    summary:
      "Following SpendGrid V1, co-engineered Lattice V1 with Nikunj—owning backend architecture, bcrypt + Google OAuth authentication, Upstash Redis sessions, Cloudinary uploads, and Swagger docs.",
    artifacts: ["Lattice V1", "Goth OAuth", "Upstash Redis", "Swagger Docs"],
  },
  {
    index: "04",
    phase: "V2 Architectural Upgrade",
    title: "SpendGrid V2 — Layered Financial REST API & Cookie Rotation",
    focus: "Go 1.27.4 · Fiber v3 · pgx/v5 · pgxpool · OpenAPI 3.0.3",
    summary:
      "Rebuilt SpendGrid from V1 into V2 with a strict handler–service–repository architecture, parameterized pgxpool SQL, composite B-tree indexes, silent HTTP-only JWT cookie rotation, and a React 19 client.",
    artifacts: ["SpendGrid V2 (Live)", "Handler–Service–Repo", "pgxpool SQL", "OpenAPI 3.0.3"],
  },
  {
    index: "05",
    phase: "Current Engineering Work",
    title: "Lattice V2 Upgrade & Backend Craft",
    focus: "Lattice V2 · Architecture Refactoring · PostgreSQL · Go",
    summary:
      "Currently working on upgrading Lattice to V2—applying the architectural lessons from SpendGrid V2 to improve service boundaries, code quality, and maintainability.",
    artifacts: ["Lattice V2 (In Progress)", "PostgreSQL Tuning", "Go Practices", "Docker"],
  },
];
