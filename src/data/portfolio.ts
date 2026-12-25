export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: "Full-Stack SaaS" | "E-Commerce" | "Cloud & DevOps" | "SEO & Analytics";
  year: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string; delta?: string }[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  projectType?: "Personal Project" | "Client Project" | "Concept / Prototype";
  architecture?: string;
  features?: string[];
  decisions?: string;
  results?: string;
}

export interface ServicePackage {
  id: string;
  number: string;
  title: string;
  tagline: string;
  price: number;
  billing: string;
  priceIdEnv: string;
  delivery: string;
  popular?: boolean;
  features: string[];
  tools: string[];
}

export interface StackTool {
  id: string;
  name: string;
  shortName: string;
  layer: "Core Technologies" | "Backend & Database" | "Infrastructure & DevOps" | "Integrations & Analytics";
  role: string;
  usedFor: string;
  envKey: string;
  statusKey: keyof ServiceHealth;
  docsUrl: string;
  primary?: boolean;
}

export interface JourneyStage {
  id: string;
  number: string;
  label: string;
  href: string;
}

export interface PhotoMoment {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export interface ServiceHealth {
  react: boolean;
  typescript: boolean;
  javascript: boolean;
  nodejs: boolean;
  laravel: boolean;
  php: boolean;
  postgresql: boolean;
  nextjs: boolean;
  supabase: boolean;
  firebase: boolean;
  cloudflareR2: boolean;
  cloudflare: boolean;
  paddle: boolean;
  resend: boolean;
  gmail: boolean;
  railway: boolean;
  sentry: boolean;
  umami: boolean;
  googleAuth: boolean;
  openSeo: boolean;
  googleSearch: boolean;
}

export const DEVELOPER = {
  brand: "Abdelrahman®",
  firstName: "ABDELRAHMAN",
  lastName: "SAMEH",
  fullName: "Abdelrahman Sameh",
  role: "Full-Stack Web Developer",
  shortRole: "Full-Stack Engineer",
  year: "2026",
  location: "Cairo, Egypt · Remote Worldwide",
  email: "samehboody2@gmail.com",
  phone: "01220037270",
  phoneIntl: "+201220037270",
  whatsappUrl: "https://wa.me/201220037270",
  availability: "Available for Select Projects",
  heroTagline:
    "I BUILD MODERN WEB APPLICATIONS AND SAAS PRODUCTS, TURNING IDEAS INTO FUNCTIONAL, SCALABLE DIGITAL EXPERIENCES.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://abdelrahmansameh.dev",
  github: "https://github.com/abdelrahmansameh",
  linkedin: "https://linkedin.com/in/abdelrahmansameh",
  twitter: "https://x.com/abdelrahmansameh",
};

export const JOURNEY_STAGES: JourneyStage[] = [
  { id: "home", number: "01", label: "Intro", href: "#home" },
  { id: "about", number: "02", label: "About & Approach", href: "#about" },
  { id: "work", number: "03", label: "Selected Work", href: "#work" },
  { id: "services", number: "04", label: "Services", href: "#services" },
  { id: "stack", number: "06", label: "Tech Stack", href: "#stack" },
  { id: "contact", number: "07", label: "Contact", href: "#contact" },
];

export const PHOTO_MOMENTS: PhotoMoment[] = [
  {
    id: "m1",
    src: "/images/abdelrahman-hero.jpg",
    alt: "Abdelrahman Sameh smiling portrait",
    caption: "Focused on clean architecture & craft",
    tag: "01 · Portrait",
  },
  {
    id: "m2",
    src: "/images/abdelrahman-profile.jpg",
    alt: "Abdelrahman Sameh outdoor side profile",
    caption: "Thinking through systems & product flows",
    tag: "02 · Perspective",
  },
  {
    id: "m3",
    src: "/images/abdelrahman-candid.jpg",
    alt: "Abdelrahman Sameh candid moment",
    caption: "Collaborating with founders & teams",
    tag: "03 · Energy",
  },
  {
    id: "m4",
    src: "/images/abdelrahman-walk.jpg",
    alt: "Abdelrahman Sameh walking forward",
    caption: "Always shipping the next iteration",
    tag: "04 · Momentum",
  },
];

export const ENGINEERING_APPROACH = [
  { number: "01", title: "Problem Solving", description: "Turning complex requirements into practical solutions.", tone: "dark" as const },
  { number: "02", title: "Full-Stack Development", description: "Building complete applications from frontend to backend.", tone: "light" as const },
  { number: "03", title: "Continuous Learning", description: "Exploring modern technologies and improving through real projects.", tone: "light" as const },
];

export const DEVELOPMENT_JOURNEY = [
  { label: "How I Started", text: "I started by turning curiosity into small experiments, then learned by shipping useful interfaces and APIs." },
  { label: "What I’m Building", text: "Modern web applications and SaaS products that make real workflows simpler." },
  { label: "What I’m Learning", text: "AI integration, SaaS architecture, and cloud infrastructure." },
  { label: "Where I’m Heading", text: "Towards thoughtful product engineering with reliable systems and clear user experiences." },
];

export const TELEMETRY_BARS = [
  { month: "Jan", builds: 24, shipped: 41 },
  { month: "Feb", builds: 36, shipped: 17 },
  { month: "Mar", builds: 24, shipped: 29 },
  { month: "Apr", builds: 14, shipped: 10 },
  { month: "May", builds: 23, shipped: 40 },
  { month: "Jun", builds: 35, shipped: 16 },
];

export const STACK_DONUT = [
  { label: "Next.js & UI", value: 42, color: "#063B22", delta: "+14%" },
  { label: "Supabase & APIs", value: 28, color: "#00B25A", delta: "+21%" },
  { label: "Cloudflare & Ops", value: 18, color: "#11663F", delta: "+18%" },
  { label: "SEO & Growth", value: 12, color: "#4EE61C", delta: "+32%" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "p1",
    slug: "pinen-analytics-saas",
    number: "01",
    title: "PinenMetrics SaaS",
    subtitle: "Multi-tenant revenue & product analytics dashboard",
    category: "Full-Stack SaaS",
    year: "2026",
    image: "/images/project-analytics.jpg",
    summary:
      "Real-time SaaS analytics workspace with Supabase Row-Level Security, Paddle subscription billing, Resend digests, and privacy-first Umami event tracking.",
    challenge:
      "Growing SaaS teams needed unified revenue, retention, and conversion metrics without exposing customer PII to third-party trackers.",
    solution:
      "Engineered a Next.js App Router dashboard backed by Supabase PostgreSQL materialized views, Google OAuth SSO, Paddle webhooks, and automated Sentry alerts.",
    metrics: [
      { label: "Tracked Revenue", value: "$148K+", delta: "+18.4%" },
      { label: "Active Users", value: "24,580", delta: "+6.2%" },
      { label: "Median TTFB", value: "86ms", delta: "-42%" },
    ],
    stack: ["Next.js", "Supabase", "Google Auth", "Paddle", "Resend", "Umami", "Sentry"],
    liveUrl: "https://abdelrahmansameh.dev",
    repoUrl: "https://github.com/abdelrahmansameh",
    featured: true,
  },
  {
    id: "p2",
    slug: "arche-headless-commerce",
    number: "02",
    title: "Arche Headless Store",
    subtitle: "Editorial luxury storefront & global media edge",
    category: "E-Commerce",
    year: "2025",
    image: "/images/project-ecommerce.jpg",
    summary:
      "Ultra-fast headless commerce platform delivering high-res lookbooks from Cloudflare R2, structured Open SEO metadata, and zero-friction Paddle checkout.",
    challenge:
      "Heavy studio product photography slowed mobile conversions and created costly egress fees across legacy cloud storage.",
    solution:
      "Migrated all media to Cloudflare R2 with edge caching rules, implemented dynamic JSON-LD product schema for Google Search, and built instant search indexing.",
    metrics: [
      { label: "Lighthouse SEO", value: "100/100", delta: "+24 pts" },
      { label: "Egress Savings", value: "74%", delta: "R2 Edge" },
      { label: "Conversion Lift", value: "+31%", delta: "MoM" },
    ],
    stack: ["Next.js", "Cloudflare R2", "Cloudflare", "Paddle", "Open SEO", "Google Search"],
    liveUrl: "https://abdelrahmansameh.dev",
    repoUrl: "https://github.com/abdelrahmansameh",
    featured: true,
  },
  {
    id: "p3",
    slug: "deployflow-cloud-ops",
    number: "03",
    title: "DeployFlow Console",
    subtitle: "CI/CD pipeline observability & container control plane",
    category: "Cloud & DevOps",
    year: "2025",
    image: "/images/project-cloud.jpg",
    summary:
      "Developer operations dashboard monitoring Railway service deployments, real-time Firebase log streams, and Sentry error budgets across production clusters.",
    challenge:
      "Engineering teams juggled separate tabs for build status, runtime errors, and container health checks during high-traffic releases.",
    solution:
      "Built a unified control plane with streaming status widgets, Firebase Realtime updates, automated Resend incident alerts, and role-based Google Auth.",
    metrics: [
      { label: "Uptime SLA", value: "99.99%", delta: "30 Days" },
      { label: "Avg Deploy", value: "32s", delta: "-58%" },
      { label: "MTTR", value: "4m 12s", delta: "-61%" },
    ],
    stack: ["Next.js", "Railway", "Firebase", "Sentry", "Resend", "Google Auth"],
    liveUrl: "https://abdelrahmansameh.dev",
    repoUrl: "https://github.com/abdelrahmansameh",
    featured: true,
  },
  {
    id: "p4",
    slug: "kora-seo-intelligence",
    number: "04",
    title: "Kora Open SEO Suite",
    subtitle: "Technical SEO crawler & Google Search Console hub",
    category: "SEO & Analytics",
    year: "2026",
    image: "/images/project-analytics.jpg",
    summary:
      "Automated technical SEO auditing platform combining Core Web Vitals checks, structured schema generators, Umami funnels, and Search Console visibility.",
    challenge:
      "Content teams shipped pages without canonical checks, OpenGraph previews, or structured JSON-LD data, hurting organic discovery.",
    solution:
      "Shipped an edge-powered audit suite with live sitemap validation, automated meta audits, and clean executive PDF/email digests via Resend.",
    metrics: [
      { label: "Organic Clicks", value: "+142%", delta: "90 Days" },
      { label: "Indexed URLs", value: "12.4K", delta: "99.2%" },
      { label: "Core Vitals", value: "98/100", delta: "Green" },
    ],
    stack: ["Next.js", "Open SEO", "Google Search", "Umami", "Supabase", "Resend"],
    liveUrl: "https://abdelrahmansameh.dev",
    repoUrl: "https://github.com/abdelrahmansameh",
    featured: false,
  },
  {
    id: "p5",
    slug: "vaultdrop-r2-studio",
    number: "05",
    title: "VaultDrop Asset Hub",
    subtitle: "Presigned media delivery workspace on Cloudflare R2",
    category: "Cloud & DevOps",
    year: "2025",
    image: "/images/project-cloud.jpg",
    summary:
      "Zero-egress media library allowing creative teams to upload, tag, and share brand assets globally using S3-compatible Cloudflare R2 presigned URLs.",
    challenge:
      "Agency teams needed fast client asset portals with strict access permissions and instant shareable links without soaring AWS S3 bills.",
    solution:
      "Combined Next.js Route Handlers with AWS SDK presigned R2 URLs, Supabase metadata indexing, Firebase push notifications, and Google OAuth.",
    metrics: [
      { label: "Files Served", value: "1.8M+", delta: "Global" },
      { label: "Upload Speed", value: "4.2×", delta: "Direct R2" },
      { label: "Storage Cost", value: "-81%", delta: "vs S3" },
    ],
    stack: ["Cloudflare R2", "Cloudflare", "Supabase", "Firebase", "Google Auth", "Next.js"],
    liveUrl: "https://abdelrahmansameh.dev",
    repoUrl: "https://github.com/abdelrahmansameh",
    featured: false,
  },
  {
    id: "p6",
    slug: "mintpay-subscription-os",
    number: "06",
    title: "MintPay Billing OS",
    subtitle: "Global SaaS licensing & Paddle webhook portal",
    category: "Full-Stack SaaS",
    year: "2026",
    image: "/images/project-ecommerce.jpg",
    summary:
      "End-to-end subscription management starter powering global tax compliance, license provisioning, invoice emails, and Sentry-verified webhooks.",
    challenge:
      "Indie founders lost weeks wiring VAT compliance, webhook signature checks, and upgrade/downgrade state machines for global customers.",
    solution:
      "Architected a reusable Next.js + Paddle + Supabase billing engine with idempotent HMAC webhook verification and instant Resend receipts.",
    metrics: [
      { label: "Checkout Time", value: "18s", delta: "One-Click" },
      { label: "Webhook SLA", value: "100%", delta: "Verified" },
      { label: "Markets Live", value: "40+", delta: "Global Tax" },
    ],
    stack: ["Next.js", "Paddle", "Supabase", "Resend", "Sentry", "Railway"],
    liveUrl: "https://abdelrahmansameh.dev",
    repoUrl: "https://github.com/abdelrahmansameh",
    featured: false,
  },
];

export const SERVICES: ServicePackage[] = [
  {
    id: "s-saas",
    number: "01",
    title: "SaaS Development",
    tagline: "Building complete SaaS platforms with authentication, databases, subscriptions, and a production-ready handoff.",
    price: 2400,
    billing: "Starting project",
    priceIdEnv: "NEXT_PUBLIC_PADDLE_PRICE_SAAS",
    delivery: "3–5 weeks",
    popular: true,
    features: [
      "Next.js App Router + TypeScript architecture",
      "Supabase PostgreSQL + RLS + Google Auth SSO",
      "Paddle subscriptions, webhooks & customer portal",
      "Resend transactional emails & Sentry monitoring",
    ],
    tools: ["Next.js", "Supabase", "Paddle", "Resend", "Sentry"],
  },
  {
    id: "s-commerce",
    number: "02",
    title: "E-Commerce Development",
    tagline: "Building modern online stores with responsive product flows and optimized shopping experiences.",
    price: 1650,
    billing: "Starting project",
    priceIdEnv: "NEXT_PUBLIC_PADDLE_PRICE_COMMERCE",
    delivery: "2–3 weeks",
    features: [
      "Editorial product pages & instant search UX",
      "Cloudflare R2 direct uploads & edge CDN caching",
      "Global checkout via Paddle with tax handling",
      "Responsive mobile-first design & animations",
    ],
    tools: ["Next.js", "Cloudflare R2", "Cloudflare", "Paddle"],
  },
  {
    id: "s-cloud",
    number: "03",
    title: "API & Backend Development",
    tagline: "Creating secure APIs, database systems, and backend integrations that support the product end to end.",
    price: 950,
    billing: "Fixed sprint",
    priceIdEnv: "NEXT_PUBLIC_PADDLE_PRICE_CLOUD",
    delivery: "1–2 weeks",
    features: [
      "Railway Docker / standalone deployment config",
      "Cloudflare DNS, WAF rules & security headers",
      "Firebase realtime triggers & storage integration",
      "Sentry error budgets & automated uptime alerts",
    ],
    tools: ["Railway", "Cloudflare", "Firebase", "Sentry"],
  },
  {
    id: "s-seo",
    number: "04",
    title: "Full-Stack Web Development",
    tagline: "Developing responsive websites and web applications around clear user journeys and maintainable code.",
    price: 680,
    billing: "Fixed audit",
    priceIdEnv: "NEXT_PUBLIC_PADDLE_PRICE_SEO",
    delivery: "5–7 days",
    features: [
      "Dynamic OpenGraph cards, sitemap & robots rules",
      "JSON-LD structured data for Google Search",
      "Google Search Console verification & audit",
      "Umami cookie-free analytics & conversion goals",
    ],
    tools: ["Open SEO", "Google Search", "Umami", "Next.js"],
  },
];

export const STACK_TOOLS: StackTool[] = [
  {
    id: "react",
    name: "React",
    shortName: "React",
    layer: "Core Technologies",
    role: "Component UI",
    usedFor: "Building reusable interfaces, interactive states, and responsive product experiences.",
    envKey: "",
    statusKey: "react",
    docsUrl: "https://react.dev",
    primary: true,
  },
  {
    id: "typescript",
    name: "TypeScript",
    shortName: "TypeScript",
    layer: "Core Technologies",
    role: "Typed JavaScript",
    usedFor: "Keeping frontend and backend code predictable, maintainable, and safe to refactor.",
    envKey: "",
    statusKey: "typescript",
    docsUrl: "https://www.typescriptlang.org",
    primary: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortName: "JavaScript",
    layer: "Core Technologies",
    role: "Web Language",
    usedFor: "Creating browser interactions, API logic, and dynamic web application behavior.",
    envKey: "",
    statusKey: "javascript",
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    id: "nextjs",
    name: "Next.js",
    shortName: "Next.js",
    layer: "Core Technologies",
    role: "App Router, RSC & APIs",
    usedFor: "Core full-stack framework powering pages, SSR metadata, OG images, and route handlers.",
    envKey: "NEXT_PUBLIC_SITE_URL",
    statusKey: "nextjs",
    docsUrl: "https://nextjs.org",
    primary: true,
  },
  {
    id: "nodejs",
    name: "Node.js",
    shortName: "Node.js",
    layer: "Backend & Database",
    role: "Backend Runtime",
    usedFor: "Building server-side APIs, route handlers, integrations, and background workflows.",
    envKey: "",
    statusKey: "nodejs",
    docsUrl: "https://nodejs.org",
    primary: true,
  },
  {
    id: "laravel",
    name: "Laravel",
    shortName: "Laravel",
    layer: "Backend & Database",
    role: "PHP Framework",
    usedFor: "Developing structured PHP applications, REST APIs, authentication, and admin workflows.",
    envKey: "",
    statusKey: "laravel",
    docsUrl: "https://laravel.com",
  },
  {
    id: "php",
    name: "PHP",
    shortName: "PHP",
    layer: "Backend & Database",
    role: "Server-side Language",
    usedFor: "Supporting backend applications and practical web solutions with the PHP ecosystem.",
    envKey: "",
    statusKey: "php",
    docsUrl: "https://www.php.net",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    shortName: "PostgreSQL",
    layer: "Backend & Database",
    role: "Relational Database",
    usedFor: "Modeling application data, relationships, permissions, and reliable production queries.",
    envKey: "",
    statusKey: "postgresql",
    docsUrl: "https://www.postgresql.org",
    primary: true,
  },
  {
    id: "supabase",
    name: "Supabase",
    shortName: "Supabase",
    layer: "Backend & Database",
    role: "PostgreSQL & RLS",
    usedFor: "Primary relational database for contact messages, projects, testimonials, and orders.",
    envKey: "NEXT_PUBLIC_SUPABASE_URL",
    statusKey: "supabase",
    docsUrl: "https://supabase.com",
    primary: true,
  },
  {
    id: "cloudflare-r2",
    name: "Cloudflare R2",
    shortName: "Cloudflare R2",
    layer: "Infrastructure & DevOps",
    role: "S3 Zero-Egress Storage",
    usedFor: "Presigned uploads and fast delivery of case-study media via /api/upload.",
    envKey: "R2_BUCKET_NAME",
    statusKey: "cloudflareR2",
    docsUrl: "https://developers.cloudflare.com/r2",
    primary: true,
  },
  {
    id: "paddle",
    name: "Paddle",
    shortName: "Paddle",
    layer: "Integrations & Analytics",
    role: "Merchant of Record",
    usedFor: "Global checkout modal and HMAC-verified webhook handler for service bookings.",
    envKey: "NEXT_PUBLIC_PADDLE_CLIENT_TOKEN",
    statusKey: "paddle",
    docsUrl: "https://www.paddle.com",
    primary: true,
  },
  {
    id: "resend",
    name: "Resend",
    shortName: "Resend",
    layer: "Integrations & Analytics",
    role: "Transactional Email",
    usedFor: "Backup transactional email pipeline alongside Gmail SMTP / Gmail API OAuth2.",
    envKey: "RESEND_API_KEY",
    statusKey: "resend",
    docsUrl: "https://resend.com",
    primary: true,
  },
];

export const STACK_LAYERS = [
  "All",
  "Core Technologies",
  "Backend & Database",
  "Infrastructure & DevOps",
] as const;
