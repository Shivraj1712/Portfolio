import { CapabilityGroup } from "@/types/portfolio";

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    index: "01",
    title: "Languages",
    subtitle: "Backend & CS foundations",
    items: [
      {
        name: "Go (Primary Backend)",
        context: "REST APIs, layered services, interfaces, middleware, and concurrent server lifecycles.",
      },
      {
        name: "C++ (CS Foundation)",
        context: "Data structures, algorithms, memory-conscious problem solving, and core CS coursework.",
      },
      {
        name: "TypeScript & SQL",
        context: "Typed frontend API integration and relational PostgreSQL queries and migrations.",
      },
    ],
  },
  {
    index: "02",
    title: "Backend Engineering",
    subtitle: "API structure & contracts",
    items: [
      {
        name: "Fiber (v2 & v3)",
        context: "Routing, middleware chains, request IDs, panic recovery, rate limiting, and custom error handling.",
      },
      {
        name: "Layered Architecture",
        context: "Handler–service–repository boundaries with interface-based dependency wiring.",
      },
      {
        name: "Validation & API Docs",
        context: "go-playground/validator, Zod schemas, OpenAPI 3.0.3, and Swagger documentation.",
      },
    ],
  },
  {
    index: "03",
    title: "Databases & Storage",
    subtitle: "Persistence & caching",
    items: [
      {
        name: "PostgreSQL (pgx / pgxpool / GORM)",
        context: "Parameterized SQL, connection pooling, composite B-tree indexes, and CHECK/FK constraints.",
      },
      {
        name: "Redis (Upstash)",
        context: "Session storage and caching integration in Lattice V1.",
      },
      {
        name: "MongoDB & Mongoose",
        context: "Document persistence paired with server-side validation in NoteItDown.",
      },
    ],
  },
  {
    index: "04",
    title: "Security & Auth",
    subtitle: "Access boundaries",
    items: [
      {
        name: "JWT & Refresh Tokens",
        context: "Short-lived HS256 access tokens with 72h refresh rotation in SpendGrid.",
      },
      {
        name: "HTTP-Only Cookies & bcrypt",
        context: "Cross-origin Secure/SameSite=None cookies and adaptive password hashing.",
      },
      {
        name: "Google OAuth (Goth)",
        context: "Unified third-party OAuth callback flow alongside local credential accounts.",
      },
    ],
  },
  {
    index: "05",
    title: "Frontend Integration",
    subtitle: "End-to-end delivery",
    items: [
      {
        name: "React 19 & Next.js (15 / 16)",
        context: "App Router, Server Actions, protected routes, and SPA dashboards with Vite 6.",
      },
      {
        name: "TypeScript, Tailwind CSS & Axios",
        context: "Credentialed HTTP clients, typed API helpers, and responsive component UIs.",
      },
    ],
  },
  {
    index: "06",
    title: "Developer Tools",
    subtitle: "Workflow & deployment",
    items: [
      {
        name: "Git, GitHub & Docker",
        context: "Monorepo version control, containerized services, and branching workflows.",
      },
      {
        name: "Linux, Postman & VS Code",
        context: "CLI development environment, API endpoint testing, and Render/Vercel deployments.",
      },
    ],
  },
];
