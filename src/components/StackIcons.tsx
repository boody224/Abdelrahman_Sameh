import {
  Activity,
  BarChart3,
  Braces,
  Cloud,
  Code2,
  CreditCard,
  Database,
  Flame,
  Globe,
  HardDrive,
  Mail,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export function StackIcon({ id, className = "h-4 w-4" }: { id: string; className?: string }) {
  switch (id) {
    case "nextjs":
      return <Globe className={className} />;
    case "react":
      return <Sparkles className={className} />;
    case "typescript":
      return <Code2 className={className} />;
    case "javascript":
      return <Braces className={className} />;
    case "nodejs":
      return <Server className={className} />;
    case "laravel":
      return <Flame className={className} />;
    case "php":
      return <Code2 className={className} />;
    case "postgresql":
      return <Database className={className} />;
    case "supabase":
      return <Database className={className} />;
    case "firebase":
      return <Flame className={className} />;
    case "google-auth":
      return <ShieldCheck className={className} />;
    case "cloudflare-r2":
      return <HardDrive className={className} />;
    case "cloudflare":
      return <Cloud className={className} />;
    case "paddle":
      return <CreditCard className={className} />;
    case "resend":
      return <Mail className={className} />;
    case "railway":
      return <Server className={className} />;
    case "sentry":
      return <Activity className={className} />;
    case "umami":
      return <BarChart3 className={className} />;
    case "open-seo":
      return <Sparkles className={className} />;
    case "google-search":
      return <Search className={className} />;
    default:
      return <Globe className={className} />;
  }
}

export function StarburstAccent({ className = "h-20 w-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1="50"
          y1="8"
          x2="50"
          y2="34"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
    </svg>
  );
}

export function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
