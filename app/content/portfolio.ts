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
    dates: "Jun 2024 – Oct 2026",
    promotion: "Promoted May 2026",
  },
  kingpin: {
    company: "KingpiN Vision Forge",
    title: "Freelance Software Engineer",
    dates: "Jan 2024 – Present · Project-based",
  },
} as const;

export const caseStudies = [
  {
    id: "booking",
    title: "High-Volume Booking & Scheduling System",
    context: "CodeHaste · Production booking domain",
    metric: bookingScale.label,
    problem: "Concurrent booking requests, recurring appointments and timezone boundaries made reliability a business-critical concern.",
    approach: "Owned the core NestJS/PostgreSQL booking domain. Combined UTC normalization, transactional locking, database constraints and idempotent retries. Used Kafka and Redis/BullMQ to decouple background work.",
    result: "Built and scaled the core system for the platform’s franchisee footprint; promoted to Technical Lead in May 2026.",
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Kafka", "Redis", "AWS"],
  },
  {
    id: "cloud",
    title: "AWS Cloud-Native SaaS Architecture",
    context: "Slotline · Personal, AI-assisted portfolio project",
    metric: "8 local tests passed at initial milestone",
    problem: "Design a multi-tenant booking service that prevents conflicts across API replicas and remains safe when clients retry requests.",
    approach: "TypeScript APIs and a working dashboard, PostgreSQL exclusion constraints, Redis rate limiting, CI, Docker and Kubernetes manifests. Terraform defines the target AWS VPC, EKS, ECR and data services.",
    result: "Verified locally against PostgreSQL and Redis, including simultaneous requests. AWS deployment, Helm, SQS/DLQ and tracing are planned and not represented as production experience.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Terraform"],
    link: "https://github.com/LuC1f3-r/cloud-native-saas-platform",
  },
  {
    id: "school",
    title: "Multi-Tenant School Management Platform",
    context: "KingpiN Vision Forge · Freelance engineering",
    metric: "Multi-tenant SaaS",
    problem: "Give educational institutions and their users scoped access to a shared school management platform.",
    approach: "Led backend architecture, database schema, REST APIs and role-based access control with NestJS, PostgreSQL and Prisma. Supported AWS deployment and product integration.",
    result: "Delivered a live platform with tenant-aware data and permissions, without publishing customer data or unverified adoption metrics.",
    stack: ["NestJS", "PostgreSQL", "Prisma", "React", "RBAC", "AWS"],
  },
  {
    id: "vye",
    title: "Vye Backend & Payment Integrations",
    context: "Personal project · Backend MVP",
    metric: "RevenueCat webhooks",
    problem: "Support offline-first mobile cycle tracking, authenticated data synchronization and premium content access.",
    approach: "Built the NestJS/Prisma backend around JWT authentication, installation-scoped anonymous accounts, batch log sync, billing webhooks and documented APIs.",
    result: "Explore the implemented MVP modules and Swagger setup in the repository. Separately integrated Stripe-hosted checkout, payment webhooks and refunds for a US hospitality booking client in development; that work is not attributed to Vye.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "JWT", "RevenueCat", "Swagger"],
    link: "https://github.com/LuC1f3-r/vye-backend",
  },
  {
    id: "performance",
    title: "API Performance Engineering & Load Testing",
    context: "Zluri · Enterprise SaaS integrations",
    metric: "20% lower API latency",
    problem: "Integration and synchronization workflows needed more predictable performance and reliability.",
    approach: "Profiled and refactored integration code, improved data handling, and investigated production failures. For portfolio benchmarks, measure baseline and revised p95/p99 latency, throughput and error rates under identical workloads.",
    result: "Reduced API latency by 20% at Zluri. The load-test methodology is a proposed reproducible portfolio exercise, not an additional measured throughput claim.",
    stack: ["REST APIs", "Profiling", "SQL", "Load Testing", "Reliability"],
  },
] as const;

export const featuredRepositories = [
  { name: "Vye Backend", description: "A NestJS and Prisma backend MVP for mobile sync, JWT authentication, premium access and RevenueCat webhook handling.", link: "https://github.com/LuC1f3-r/vye-backend", tags: ["NestJS", "PostgreSQL", "Prisma"] },
  { name: "Slotline", description: "A locally tested multi-tenant booking platform with concurrency protection, retry safety and cloud infrastructure templates.", link: "https://github.com/LuC1f3-r/cloud-native-saas-platform", tags: ["TypeScript", "PostgreSQL", "Redis", "Terraform"] },
  { name: "Serpico", description: "A Python data-extraction and analytics framework.", link: "https://github.com/LuC1f3-r/Serpico-TK", tags: ["Python", "Data Pipeline", "Analytics"] },
  { name: "URL Shortener", description: "A Node.js URL-shortening project; explore the source for its implementation.", link: "https://github.com/LuC1f3-r/url-shortener", tags: ["Node.js", "API"] },
] as const;
