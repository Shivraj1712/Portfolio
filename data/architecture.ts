import { MentalModelLayer } from "@/types/portfolio";

export const ARCHITECTURE_MODEL: MentalModelLayer[] = [
  {
    id: "clients",
    index: "01",
    name: "Clients & Transport",
    role: "Entry Points",
    description:
      "Web SPAs, SSR apps, or API consumers communicating over explicit HTTP contracts with credentialed requests and predictable JSON payloads.",
    responsibilities: [
      "Send credentialed requests without exposing sensitive tokens to browser storage",
      "Consume documented OpenAPI / Swagger schemas rather than ad-hoc endpoints",
      "Handle loading, validation, and authentication expiry states cleanly",
    ],
    concreteExamples: [
      {
        project: "SpendGrid",
        implementation:
          "React 19 + Vite 6 client using Axios with withCredentials: true against /api/v2",
      },
      {
        project: "Lattice V1",
        implementation:
          "Next.js 16 App Router client proxying authenticated requests to Go/Fiber APIs",
      },
    ],
  },
  {
    id: "api-layer",
    index: "02",
    name: "API & Request Handling",
    role: "Boundary & Cross-Cutting",
    description:
      "HTTP routers, middleware pipelines, and handlers that enforce rate limits, correlation IDs, authentication, and strict structural validation before touching domain logic.",
    responsibilities: [
      "Attach request correlation IDs, structured logs, panic recovery, and CORS",
      "Verify authentication credentials and enforce route-level authorization",
      "Validate request shapes and map errors into uniform HTTP responses",
    ],
    concreteExamples: [
      {
        project: "SpendGrid",
        implementation:
          "Fiber v3 middleware chain (CORS, requestid, slog, recover, 60/min rate limiter, silent JWT rotation) + go-playground/validator",
      },
      {
        project: "Lattice V1",
        implementation:
          "Fiber v2 route groups with Goth OAuth callbacks, rate limiting, and Swaggo documentation",
      },
    ],
  },
  {
    id: "business-logic",
    index: "03",
    name: "Application & Business Logic",
    role: "Core Domain Services",
    description:
      "Transport-agnostic Go services that coordinate invariants, ownership rules, password hashing, and domain aggregations through repository interfaces.",
    responsibilities: [
      "Enforce resource ownership (e.g., user-scoped expenses and author-only project edits)",
      "Coordinate multi-step operations like profile statistics or dual-provider auth",
      "Depend on repository interfaces rather than concrete database drivers",
    ],
    concreteExamples: [
      {
        project: "SpendGrid",
        implementation:
          "UserService & ExpenseService aggregating lifetime totals, averages, and category breakdowns",
      },
      {
        project: "Lattice V1",
        implementation:
          "ProjectService verifying author ownership before mutating or deleting published showcases",
      },
    ],
  },
  {
    id: "data-access",
    index: "04",
    name: "Data Access & Integrations",
    role: "Adapters",
    description:
      "Repositories, cache clients, and external service adapters selected per workload—whether raw parameterized SQL via pgx, ORM models, Redis namespaces, or object storage.",
    responsibilities: [
      "Execute parameterized queries with explicit context timeouts and clean error mapping",
      "Use caching or external media services where workload characteristics justify them",
      "Keep storage adapters replaceable without rewriting service rules",
    ],
    concreteExamples: [
      {
        project: "SpendGrid",
        implementation:
          "pgx/v5 repository queries over pgxpool with composite B-tree indexes",
      },
      {
        project: "Lattice V1",
        implementation:
          "GORM repository + Upstash Redis session cache + Cloudinary media adapter",
      },
    ],
  },
  {
    id: "infrastructure",
    index: "05",
    name: "Database & Infrastructure",
    role: "Persistence & Runtime",
    description:
      "Relational schemas, migrations, constraints, connection pools, and deployment boundaries tuned for data integrity and graceful lifecycle management.",
    responsibilities: [
      "Enforce relational integrity via foreign keys, UNIQUE, and CHECK constraints",
      "Manage schema evolution through versioned SQL migrations",
      "Bound startup health checks and drain connection pools on shutdown",
    ],
    concreteExamples: [
      {
        project: "SpendGrid",
        implementation:
          "PostgreSQL schema managed with dbmate; OnPostShutdown drains pgxpool gracefully",
      },
      {
        project: "NoteItDown",
        implementation:
          "MongoDB Atlas with Mongoose schemas backed by Clerk + Vercel serverless execution",
      },
    ],
  },
];

