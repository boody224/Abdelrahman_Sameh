import type { ServiceHealth } from "@/data/portfolio";

/**
 * Returns safe boolean readiness flags only — never exposes secret values.
 */
export function getServiceHealth(): ServiceHealth {
  return {
    react: true,
    typescript: true,
    javascript: true,
    nodejs: true,
    laravel: true,
    php: true,
    postgresql: true,
    nextjs: true,
    supabase: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
    firebase: Boolean(
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
        process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    ),
    cloudflareR2: Boolean(
      process.env.R2_ACCOUNT_ID &&
        process.env.R2_ACCESS_KEY_ID &&
        process.env.R2_SECRET_ACCESS_KEY &&
        process.env.R2_BUCKET_NAME
    ),
    cloudflare: Boolean(
      process.env.CLOUDFLARE_ZONE_ID ||
        process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY ||
        process.env.CF_PAGES
    ),
    paddle: Boolean(process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN),
    resend: Boolean(process.env.RESEND_API_KEY),
    gmail: Boolean(
      (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) ||
        (process.env.GMAIL_USER &&
          process.env.GMAIL_CLIENT_ID &&
          process.env.GMAIL_CLIENT_SECRET &&
          process.env.GMAIL_REFRESH_TOKEN)
    ),
    railway: Boolean(
      process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_PROJECT_ID
    ),
    sentry: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
    umami: Boolean(process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID),
    googleAuth: Boolean(
      process.env.GOOGLE_CLIENT_ID ||
        (process.env.NEXT_PUBLIC_SUPABASE_URL &&
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) ||
        process.env.NEXT_PUBLIC_FIREBASE_API_KEY
    ),
    openSeo: true,
    googleSearch: Boolean(process.env.GOOGLE_SITE_VERIFICATION),
  };
}
