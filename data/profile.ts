import { SOCIAL_LINKS } from "./social";

export const PROFILE_DATA = {
  name: "Shivrajsinh Maharaul",
  shortName: "Shivrajsinh",
  role: "Computer Science Student",
  positioning: "Backend Engineer | Go | C++ | Computer Science",
  primaryLanguage: "Go",
  secondaryLanguage: "C++",
  location: SOCIAL_LINKS.location,
  email: SOCIAL_LINKS.email,
  heroEyebrow: "BACKEND ENGINEERING / COMPUTER SCIENCE",
  heroIntro:
    "Computer Science student focused on backend engineering with Go — designing REST APIs, relational data models, and authentication flows while grounding my systems thinking in C++ and CS fundamentals.",
  aboutNarrative: [
    "I am a Computer Science student developing practical backend engineering experience by building complete, deployed web applications from database schema to documented HTTP contracts.",
    "My primary backend work is in Go—structuring layered services, working directly with PostgreSQL, and designing cookie and OAuth authentication boundaries—while C++ anchors my study of data structures, algorithms, and core Computer Science foundations.",
  ],
  pillars: [
    {
      index: "01",
      title: "Backend Architecture & APIs",
      description:
        "Separating request handling, domain services, and data access so validation, ownership checks, and business rules stay predictable.",
    },
    {
      index: "02",
      title: "Data Integrity & Persistence",
      description:
        "Designing relational schemas, indexes, and connection pools in PostgreSQL alongside Redis and MongoDB where workloads call for them.",
    },
    {
      index: "03",
      title: "Security & Authentication",
      description:
        "Implementing HTTP-only JWT access/refresh rotation, bcrypt credential hashing, Google OAuth flows, and user-scoped query boundaries.",
    },
  ],
  interests: {
    primary: [
      "Backend development with Go",
      "REST API design and OpenAPI documentation",
      "Application architecture and separation of concerns",
      "Database design, indexing, and connection pooling",
      "Authentication, cookies, and application security",
      "Maintainable code and end-to-end system clarity",
    ],
    exploring: [
      "PostgreSQL query optimization and transactions",
      "Go concurrency and runtime internals",
      "Data structures and algorithms in C++",
      "Caching patterns and Dockerized deployments",
    ],
  },
} as const;
