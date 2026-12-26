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
  github: "https://github.com/boody224",
  linkedin: "https://www.linkedin.com/in/abd-el-rahmen-s-b28238340",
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
    slug: "mareo-marketplace",
    number: "01",
    title: "Mareo Marketplace",
    subtitle: "Arabic marketplace for ready-made digital projects",
    category: "Full-Stack SaaS",
    year: "2026",
    image: "/images/project-analytics.jpg",
    summary:
      "A responsive Arabic marketplace concept for buying and selling ready-made technical projects, with RTL-first layouts and dedicated marketplace flows.",
    challenge:
      "Present project listings and marketplace actions clearly for Arabic-speaking users across desktop and mobile screens.",
    solution:
      "Built a lightweight multi-page frontend in HTML, CSS, and JavaScript with RTL support, reusable visual patterns, and pages for projects, categories, developers, authentication, and selling.",
    metrics: [
      { label: "Repository", value: "Public" },
      { label: "Interface", value: "Arabic RTL" },
      { label: "Build", value: "HTML / CSS / JS" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "RTL", "Responsive UI"],
    liveUrl: "",
    repoUrl: "https://github.com/boody224/mareo",
    featured: true,
    projectType: "Personal Project",
    architecture: "Static multi-page frontend organized around shared CSS and JavaScript assets, with separate pages for marketplace flows.",
    features: ["Arabic RTL interface", "Project listings", "Categories and developer pages", "Login, register, and sell pages"],
    decisions: "Kept the project dependency-free so it can be opened directly or served with a simple static web server.",
    results: "A complete public frontend concept with the main marketplace journeys represented in the repository.",
  },
  {
    id: "p2",
    slug: "souq-ecommerce",
    number: "02",
    title: "Souq E-Commerce",
    subtitle: "Arabic storefront interface for an online shop",
    category: "E-Commerce",
    year: "2026",
    image: "/images/project-ecommerce.jpg",
    summary:
      "An Arabic e-commerce frontend with authentication screens, product-oriented layout, and a clean RTL shopping experience.",
    challenge:
      "Create a simple shopping interface that feels familiar to Arabic users while keeping the flow easy to extend.",
    solution:
      "Implemented the storefront as a lightweight HTML, CSS, and JavaScript project with reusable page styles and client-side interactions.",
    metrics: [
      { label: "Repository", value: "Public" },
      { label: "Interface", value: "Arabic RTL" },
      { label: "Build", value: "HTML / CSS / JS" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Arabic UI", "Responsive Design"],
    liveUrl: "",
    repoUrl: "https://github.com/boody224/ecommer",
    featured: true,
    projectType: "Personal Project",
    architecture: "Static storefront with separated CSS and JavaScript assets and a browser-first authentication screen.",
    features: ["Arabic RTL layout", "Storefront landing page", "Login and registration UI", "Responsive styling"],
    decisions: "Started with a focused frontend foundation that can later connect to a real product catalog and checkout backend.",
    results: "A public e-commerce interface foundation ready for backend integration.",
  },
  {
    id: "p3",
    slug: "sos-smart-emergency-system",
    number: "03",
    title: "SOS Smart Emergency System",
    subtitle: "Emergency assistance interface with location-aware flows",
    category: "Full-Stack SaaS",
    year: "2025",
    image: "/images/project-cloud.jpg",
    summary:
      "A responsive emergency-assistance web interface designed to help users identify their location and reach the nearest rescue service quickly.",
    challenge:
      "Make the most important emergency actions visible and understandable under stressful conditions.",
    solution:
      "Built a focused Arabic RTL interface with Leaflet map integration, prominent emergency actions, and a compact responsive layout.",
    metrics: [
      { label: "Repository", value: "Public" },
      { label: "Map", value: "Leaflet" },
      { label: "Interface", value: "Arabic RTL" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Leaflet", "Geolocation UI"],
    liveUrl: "",
    repoUrl: "https://github.com/boody224/SOS-system",
    featured: true,
    projectType: "Personal Project",
    architecture: "Static frontend with a JavaScript application layer, local data, and Leaflet loaded for map-based location context.",
    features: ["Emergency-first layout", "Location and map context", "Arabic RTL support", "Responsive interface"],
    decisions: "Prioritized clarity and speed of access over dense navigation, keeping the primary emergency path prominent.",
    results: "A public prototype that demonstrates an emergency-assistance user flow without presenting unverified operational claims.",
  },
  {
    id: "p4",
    slug: "furni-interior-store",
    number: "04",
    title: "Furni Interior Store",
    subtitle: "Modern furniture and interior design storefront",
    category: "E-Commerce",
    year: "2026",
    image: "/images/project-ecommerce.jpg",
    summary:
      "A multi-page furniture storefront for browsing products, services, blog content, cart, checkout, and customer support journeys.",
    challenge:
      "Give an interior brand a polished browsing experience that supports both inspiration and purchase-oriented pages.",
    solution:
      "Created a Bootstrap-based responsive frontend with reusable navigation, product pages, cart and checkout screens, and supporting service pages.",
    metrics: [
      { label: "Repository", value: "Public" },
      { label: "Pages", value: "Multi-page" },
      { label: "Framework", value: "Bootstrap" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Responsive UI"],
    liveUrl: "",
    repoUrl: "https://github.com/boody224/on-site13",
    featured: false,
    projectType: "Personal Project",
    architecture: "Static multi-page storefront using Bootstrap components, a shared stylesheet, and page-level HTML for shopping and content flows.",
    features: ["Home and shop pages", "Product browsing", "Cart and checkout screens", "Services, blog, and contact pages"],
    decisions: "Used a recognizable commerce structure so the visual system can be connected to a real catalog later.",
    results: "A complete public storefront concept with shopping and content pages represented in the repository.",
  },
  {
    id: "p5",
    slug: "pain-relief-guide",
    number: "05",
    title: "Pain Relief Guide",
    subtitle: "Educational guide for common pain and home exercises",
    category: "SEO & Analytics",
    year: "2025",
    image: "/images/project-analytics.jpg",
    summary:
      "An Arabic educational website organizing guidance around neck, back, knee, migraine, and jaw pain with a simple content-first interface.",
    challenge:
      "Structure health-related educational content so visitors can quickly find a relevant topic without a complex interface.",
    solution:
      "Built a responsive HTML, CSS, and JavaScript guide with topic navigation, visual sections, and mobile-friendly interactions.",
    metrics: [
      { label: "Repository", value: "Public" },
      { label: "Topics", value: "5 areas" },
      { label: "Build", value: "HTML / CSS / JS" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Arabic Content", "Responsive Design"],
    liveUrl: "",
    repoUrl: "https://github.com/boody224/Pain-Relief-Guide",
    featured: false,
    projectType: "Personal Project",
    architecture: "Content-first static page with separate styles and JavaScript files, supported by a local images directory.",
    features: ["Pain-topic navigation", "Neck, back, knee, migraine, and jaw sections", "Responsive layout", "Arabic page structure"],
    decisions: "Kept the content discoverable through direct topic links and avoided unsupported medical performance claims.",
    results: "A public educational frontend prototype; medical content should be reviewed by a qualified professional before production use.",
  },
  {
    id: "p6",
    slug: "boody-portfolio",
    number: "06",
    title: "BOODY Portfolio",
    subtitle: "Personal portfolio and project showcase",
    category: "Full-Stack SaaS",
    year: "2026",
    image: "/images/hero-macro-pad.jpg",
    summary:
      "An earlier public portfolio website with dedicated about, projects, contact, and presentation pages for showcasing development work.",
    challenge:
      "Organize personal information and project work into a clear, visual website that is easy to browse.",
    solution:
      "Built a multi-page portfolio using HTML, CSS, JavaScript, Bootstrap, and reusable visual assets with separate sections for work and contact.",
    metrics: [
      { label: "Repository", value: "Public" },
      { label: "Pages", value: "5+" },
      { label: "Build", value: "HTML / CSS / JS" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Font Awesome"],
    liveUrl: "",
    repoUrl: "https://github.com/boody224/Portfolio",
    featured: false,
    projectType: "Personal Project",
    architecture: "Static multi-page portfolio with shared CSS, JavaScript, Bootstrap, and local image assets.",
    features: ["Home page", "About page", "Projects page", "Contact page", "Presentation page"],
    decisions: "Used a straightforward static structure to keep the portfolio easy to host and update.",
    results: "An earlier public portfolio implementation that documents the evolution of the current site.",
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
