import { ProjectCaseStudy } from "@/types/portfolio";
import { VERIFIED_PROJECT_URLS } from "./social";

export const PROJECTS_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: "01",
    slug: "spendgrid",
    index: "CASE_01",
    name: "SpendGrid",
    subtitle: "V2 · Layered Personal Finance & Expense Management Platform",
    category: "Personal Finance / Backend Financial API",
    status: "Live",
    summary:
      "Recently upgraded from V1 to V2: a personal finance platform built around a layered Go 1.27.4 & Fiber v3 REST API, PostgreSQL via pgxpool, HTTP-only JWT cookie rotation, and a React 19 client.",
    purpose:
      "Provide authenticated, user-scoped expense tracking, category filtering, exact-amount and fuzzy search, and aggregated lifetime spending summaries without exposing JWTs to browser storage.",
    engineeringProblem:
      "Financial records require strict user-isolation at the query boundary, resilient short-lived session credentials across cross-origin deployments, deterministic integer currency storage, and clean separation between HTTP transport and database SQL.",
    architectureSummary:
      "SpendGrid follows a strict Handler → Service → Repository architecture wired in internal/app. Repositories accept a pgxpool.Pool and expose interfaces to services, which enforce ownership and aggregation rules before returning structured responses through Fiber v3 handlers.",
    requestFlow: [
      {
        layer: "01 · Edge & Middleware",
        component: "Fiber v3 Global Pipeline",
        detail:
          "Credentialed CORS for the Vercel origin, X-Request-ID correlation, structured slog request logging, panic recovery, 5 MiB body limit, and a 60 req/min rate limiter.",
      },
      {
        layer: "02 · Auth Boundary",
        component: "JWT Cookie + Silent Rotation",
        detail:
          "Authenticate middleware validates the 15-minute SpendGrid_AccessToken HTTP-only cookie; if expired, it verifies the 72-hour SpendGrid_RefreshToken and rotates both cookies transparently.",
      },
      {
        layer: "03 · Transport & Validation",
        component: "Handlers + go-playground/validator",
        detail:
          "Fiber's StructValidator validates payloads before handlers delegate to service interfaces; errors normalize into JSON with request_id.",
      },
      {
        layer: "04 · Domain & Data Access",
        component: "Service → pgx/v5 Repository → PostgreSQL",
        detail:
          "User-scoped parameterized SQL queries over pgxpool backed by composite B-tree indexes on (user_id, category) and (user_id, created_at DESC).",
      },
    ],
    decisions: [
      {
        title: "pgx/v5 & pgxpool over an ORM",
        challenge:
          "Expense aggregations, user-scoped filtering, and exact integer amount matching benefit from predictable SQL execution without ORM reflection overhead.",
        decision:
          "Used pgx/v5 and pgxpool directly with parameterized SQL queries, dbmate migrations, and a 10-second startup connectivity bound with OnPostShutdown pool draining.",
        outcome:
          "Explicit control over query plans, composite B-tree indexes, and connection lifecycle during graceful server shutdown.",
      },
      {
        title: "HTTP-Only Cookie Pair with Silent Rotation",
        challenge:
          "Storing JWTs in localStorage exposes credentials to XSS, while separate frontend/backend origins require cross-site cookie delivery.",
        decision:
          "Issued HS256 access (15m) and refresh (72h) tokens in HTTPOnly, Secure, SameSite=None cookies, silently rotating both inside the Authenticate middleware.",
        outcome:
          "The React 19 client sends credentialed Axios requests without touching raw tokens in JavaScript storage.",
      },
      {
        title: "Positive Integer Currency & Dual-Mode Search",
        challenge:
          "Floating-point rounding introduces ledger drift, and users search by both keywords and exact Rupee amounts.",
        decision:
          "Constrained expenses.amount to positive bigint (CHECK amount > 0) formatted as INR on the client; backend /expense/search matches substrings or exact integer amounts, complemented by client-side fuzzy matching.",
        outcome:
          "Zero floating-point discrepancies across lifetime totals, category breakdowns, and transaction averages.",
      },
    ],
    stackGroups: [
      {
        category: "Backend & API",
        items: [
          "Go 1.27.4",
          "Fiber v3",
          "pgx/v5 & pgxpool",
          "PostgreSQL",
          "JWT (HS256)",
          "HTTP-only Cookies",
          "bcrypt",
          "go-playground/validator",
          "OpenAPI 3.0.3 / Swagger UI",
        ],
      },
      {
        category: "Frontend Client",
        items: [
          "React 19",
          "React Router v7",
          "Vite 6",
          "Tailwind CSS v4",
          "Axios (withCredentials)",
          "lucide-react",
        ],
      },
      {
        category: "Infrastructure",
        items: ["Render (API)", "Vercel (SPA)", "dbmate Migrations"],
      },
    ],
    highlights: [
      "Handler–service–repository architecture with interface-injected dependencies",
      "Dual HTTP-only JWT cookie authentication with automatic refresh rotation",
      "Indexed PostgreSQL schema with CHECK constraints and cascade ownership",
      "Complete OpenAPI 3.0.3 specification served via Swagger UI at /api/v2/docs/",
    ],
    links: [
      {
        label: "Live Application",
        href: VERIFIED_PROJECT_URLS.spendgrid.frontend,
        kind: "live",
      },
      {
        label: "API Docs (Swagger)",
        href: VERIFIED_PROJECT_URLS.spendgrid.docs,
        kind: "docs",
      },
      {
        label: "Source Repository",
        href: VERIFIED_PROJECT_URLS.spendgrid.source,
        kind: "source",
      },
    ],
  },
  {
    id: "02",
    slug: "lattice",
    index: "CASE_02",
    name: "Lattice",
    subtitle: "Developer Project Showcase Network",
    category: "Developer Platform / Project Discovery",
    status: "V1 Live · V2 Upgrade in Progress",
    summary:
      "A full-stack showcase platform where developers authenticate locally or via Google OAuth, publish projects with media assets, and share public developer profiles.",
    purpose:
      "Give developers a dedicated network to publish project case cards, filter community work, and maintain a shareable public profile backed by an authenticated REST API.",
    engineeringProblem:
      "Coordinating dual authentication (local credentials and third-party Google OAuth), session state caching, multipart image uploads, and ownership enforcement so authors can only mutate their own published projects.",
    collaboration: {
      text: "Co-engineered with Nikunj, who led frontend UI/UX development while I focused on backend architecture, REST APIs, data modeling, and deployment.",
      collaboratorName: "Nikunj",
      collaboratorUrl: VERIFIED_PROJECT_URLS.lattice.collaborator,
    },
    architectureSummary:
      "Lattice V1 operates as a monorepo pairing a Go + Fiber v2 backend (server/) with a Next.js 16 App Router client (client/). The server separates router, handler, service, repository, cache, and domain packages while delegating media storage to Cloudinary.",
    requestFlow: [
      {
        layer: "01 · Client Proxy & Feed",
        component: "Next.js 16 App Router",
        detail:
          "Public discovery feed, /profile/[userId] views, in-memory profile caching, and credentialed Axios calls.",
      },
      {
        layer: "02 · Auth & OAuth Handshake",
        component: "Fiber v2 + Goth + Redis",
        detail:
          "Supports bcrypt email/password signup/login alongside Google OAuth via Goth, backed by Upstash Redis session storage and rate limiting.",
      },
      {
        layer: "03 · Ownership & Domain Logic",
        component: "Service & Repository Layers",
        detail:
          "Enforces authenticated ownership checks on PUT/DELETE /api/v1/projects/:id while keeping public feed and profile queries open.",
      },
      {
        layer: "04 · Persistence & Media",
        component: "GORM + Neon PostgreSQL + Cloudinary",
        detail:
          "Relational user/project schemas migrated in PostgreSQL with Cloudinary handling project cover images and user avatars.",
      },
    ],
    decisions: [
      {
        title: "Dual Auth Strategy (Local + Goth Google OAuth)",
        challenge:
          "Developers expect both frictionless OAuth sign-in and standard email/password credentials sharing one unified user identity model.",
        decision:
          "Integrated Goth (goth_fiber) for Google OAuth callbacks alongside bcrypt-hashed local accounts, mapping both into a single user record and session layer.",
        outcome:
          "Seamless login across providers without fragmenting project ownership or public profile URLs.",
      },
      {
        title: "Redis Session Layer + Cloudinary Media Offloading",
        challenge:
          "Keeping Go API instances stateless for Render deployments while serving image-heavy project feeds efficiently.",
        decision:
          "Backed session lookups with Upstash Redis and offloaded image uploads/transformations to Cloudinary via dedicated update routes.",
        outcome:
          "Lightweight API server memory footprint and decoupled media delivery.",
      },
      {
        title: "Recognizing V1 Technical Debt & Planning V2",
        challenge:
          "V1 relied on GORM coupling and Fiber v2 patterns that made fine-grained SQL control, testability, and richer validation harder to evolve.",
        decision:
          "Kept V1 live and documented via Swagger while initiating a V2 engineering upgrade focused on cleaner architecture and stronger implementation rigor.",
        outcome:
          "Clear boundary between stable V1 production delivery and ongoing V2 architectural improvements.",
      },
    ],
    stackGroups: [
      {
        category: "V1 Backend & Data",
        items: [
          "Go",
          "Fiber v2",
          "GORM",
          "PostgreSQL (Neon)",
          "Redis (Upstash)",
          "bcrypt",
          "Goth (Google OAuth)",
          "Cloudinary",
          "Swagger (swaggo)",
        ],
      },
      {
        category: "V1 Frontend",
        items: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "Axios",
          "Lucide React",
        ],
      },
    ],
    highlights: [
      "V1 deployed end-to-end across Vercel (client) and Render (Go API)",
      "Local bcrypt authentication + Google OAuth via Goth",
      "Upstash Redis session handling and Cloudinary media pipeline",
      "Documented Swagger contract served at /swagger/",
    ],
    v2Evolution: {
      note: "Lattice V1 is live and functional. A V2 engineering upgrade is in progress—planned improvements are listed separately below and are not presented as completed.",
      completedInV1: [
        "Public project discovery feed and shareable /profile/[userId] pages",
        "Email/password (bcrypt) + Google OAuth authentication flows",
        "Authenticated project CRUD with strict author ownership checks",
        "Cloudinary image uploads and Swagger API documentation",
      ],
      inProgressOrPlannedV2: [
        "Architectural refactoring toward cleaner service/repository boundaries",
        "Stronger validation, error semantics, and code maintainability",
        "Expanded platform capabilities (stack to be finalized and documented as implemented)",
      ],
    },
    links: [
      {
        label: "Lattice V1 Live",
        href: VERIFIED_PROJECT_URLS.lattice.frontend,
        kind: "live",
      },
      {
        label: "V1 Swagger Docs",
        href: VERIFIED_PROJECT_URLS.lattice.docs,
        kind: "docs",
      },
      {
        label: "Source Repository",
        href: VERIFIED_PROJECT_URLS.lattice.source,
        kind: "source",
      },
      {
        label: "Co-engineer: Nikunj",
        href: VERIFIED_PROJECT_URLS.lattice.collaborator,
        kind: "collaborator",
      },
    ],
  },
  {
    id: "03",
    slug: "noteitdown",
    index: "CASE_03",
    name: "NoteItDown",
    subtitle: "Protected Notes Workspace with Schema-First Validation",
    category: "Productivity / Full-Stack Next.js",
    status: "Completed",
    summary:
      "A full-stack notes workspace built on Next.js 15 App Router, Server Actions, Clerk middleware protection, Zod validation, and MongoDB via Mongoose.",
    purpose:
      "Provide a focused, crash-resilient notes workspace featuring category filtering (Starred, Important, Normal), title search, and master-detail editing.",
    engineeringProblem:
      "Preventing malformed payloads and unauthenticated mutations across server-action boundaries while keeping search reset transitions instantaneous.",
    architectureSummary:
      "Uses Next.js 15 Server Actions for CRUD and search logic, guarded by Clerk route middleware and validated through shared Zod schemas before Mongoose persistence in MongoDB Atlas.",
    requestFlow: [
      {
        layer: "01 · Auth Middleware",
        component: "Clerk Route Protection",
        detail: "Verifies user sessions prior to accessing /notes and /profile routes.",
      },
      {
        layer: "02 · Validation Gate",
        component: "Zod Schemas",
        detail: "Validates titles, descriptions, and categories on both client feedback and server actions.",
      },
      {
        layer: "03 · Server Execution",
        component: "Next.js 15 Server Actions",
        detail: "Executes user-scoped CRUD and title search queries directly on the server.",
      },
      {
        layer: "04 · Document Store",
        component: "MongoDB Atlas + Mongoose",
        detail: "Persists categorized note documents with defensive UI loading states.",
      },
    ],
    decisions: [
      {
        title: "Dual-State Search & Master List",
        challenge:
          "Issuing a fresh server round-trip whenever a user clears search input adds unnecessary latency.",
        decision:
          "Mirrored the full fetched list alongside server-action search results so clearing search restores the master view immediately.",
        outcome:
          "Responsive search and category filtering without redundant server requests.",
      },
    ],
    stackGroups: [
      {
        category: "Application Stack",
        items: [
          "Next.js 15 (App Router)",
          "Server Actions",
          "MongoDB Atlas",
          "Mongoose",
          "Clerk Auth",
          "Zod",
          "Shadcn UI",
          "Tailwind CSS",
        ],
      },
    ],
    highlights: [
      "Clerk middleware-protected routes and server-side CRUD",
      "Zod schema-first validation at both client and server boundaries",
      "Category filtering (Starred, Important, Normal) and master-detail editing",
    ],
    links: [
      {
        label: "Live Demo",
        href: VERIFIED_PROJECT_URLS.noteitdown.live,
        kind: "live",
      },
      {
        label: "Source Repository",
        href: VERIFIED_PROJECT_URLS.noteitdown.source,
        kind: "source",
      },
    ],
  },
];

