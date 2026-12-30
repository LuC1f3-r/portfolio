/** Confirmed scale is the franchisee footprint of the booking platform.
 * Booking requests and completed booking transactions are different metrics;
 * do not publish a daily count until its measurement window is confirmed.
 */
export const bookingScale = {
  franchisees: 5500,
  label: "5,500+ franchisees",
} as const;

export const experience = {
  codeHaste: {
    company: "CodeHaste",
    title: "Senior Software Engineer & Technical Lead",
    dates: "Jun 2024 - Oct 2026",
    promotion: "Promoted May 2026",
  },
  kingpin: {
    company: "KingpiN Vision Forge",
    title: "Freelance Software Engineer",
    dates: "Jan 2024 - Present (project-based)",
  },
} as const;

export const caseStudies = [
  {
    id: "booking",
    title: "High-Volume Booking & Scheduling System",
    context: "CodeHaste | Production",
    metric: bookingScale.label,
    problem: "Stop duplicate and overlapping bookings while supporting recurring appointments across time zones.",
    approach: "I owned the booking backend. I handled time zones with UTC normalization, and used PostgreSQL transactions, locks and constraints to prevent booking conflicts. Idempotency keys made retries safe. Kafka and Redis/BullMQ handled background jobs.",
    result: "I was promoted to Technical Lead in May 2026.",
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Kafka", "Redis", "AWS"],
  },
  {
    id: "cloud",
    title: "AWS Cloud-Native SaaS Architecture",
    context: "Slotline | Personal project (AI-assisted)",
    metric: "8 local tests passed",
    problem: "How do you prevent two API replicas from accepting the same booking, even when clients retry?",
    approach: "The API uses PostgreSQL exclusion constraints for booking conflicts and Redis for rate limiting. The repo includes a dashboard, CI, Docker, Kubernetes manifests and Terraform for AWS.",
    result: "Tested concurrent requests against real PostgreSQL and Redis instances. AWS deployment, Helm, SQS/DLQ and tracing are next.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Terraform"],
    link: "https://github.com/LuC1f3-r/cloud-native-saas-platform",
  },
  {
    id: "school",
    title: "Multi-Tenant School Management Platform",
    context: "KingpiN Vision Forge | Freelance",
    metric: "Multi-tenant SaaS",
    problem: "Several schools need to use one platform without accessing each other's data.",
    approach: "I designed the backend, database schema, REST APIs and role-based access using NestJS, PostgreSQL and Prisma. I also helped deploy the application on AWS.",
    result: "We shipped a live school management platform with tenant-specific data and permissions.",
    stack: ["NestJS", "PostgreSQL", "Prisma", "React", "RBAC", "AWS"],
  },
  {
    id: "vye",
    title: "Vye Backend & Payment Integrations",
    context: "Personal project | Backend MVP",
    metric: "RevenueCat webhooks",
    problem: "Sync mobile cycle-tracking data after users come back online and manage access to premium features.",
    approach: "The NestJS and Prisma API supports JWT authentication, anonymous installation accounts, batch sync and RevenueCat billing webhooks.",
    result: "The Vye MVP includes Swagger documentation. On a separate US hospitality project, I integrated Stripe Checkout, webhooks and refunds in the development environment.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "JWT", "RevenueCat", "Swagger"],
    link: "https://github.com/LuC1f3-r/vye-backend",
  },
  {
    id: "performance",
    title: "API Performance Engineering & Load Testing",
    context: "Zluri | Enterprise SaaS integrations",
    metric: "20% lower API latency",
    problem: "Slow API calls and data synchronization issues affected enterprise integrations.",
    approach: "I profiled and refactored integration code and investigated production synchronization failures.",
    result: "API latency dropped by 20%. I plan to add a separate load-test benchmark measuring p95/p99 latency, throughput and error rates.",
    stack: ["REST APIs", "Profiling", "SQL", "Load Testing", "Reliability"],
  },
] as const;

export const featuredRepositories = [
  { name: "Vye Backend", description: "NestJS and Prisma API for mobile sync, JWT authentication and RevenueCat webhooks.", link: "https://github.com/LuC1f3-r/vye-backend", tags: ["NestJS", "PostgreSQL", "Prisma"] },
  { name: "Slotline", description: "Multi-tenant booking API with conflict prevention, idempotent retries and AWS infrastructure templates.", link: "https://github.com/LuC1f3-r/cloud-native-saas-platform", tags: ["TypeScript", "PostgreSQL", "Redis", "Terraform"] },
  { name: "Serpico", description: "A Python data-extraction and analytics framework.", link: "https://github.com/LuC1f3-r/Serpico-TK", tags: ["Python", "Data Pipeline", "Analytics"] },
  { name: "URL Shortener", description: "URL shortener built with Node.js.", link: "https://github.com/LuC1f3-r/url-shortener", tags: ["Node.js", "API"] },
] as const;
