import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abdelrahman Sameh — Full-Stack Web Developer",
    short_name: "Abdelrahman®",
    description:
      "Full-stack web developer building modern SaaS, e-commerce, and cloud platforms with Next.js, Supabase, Firebase, Cloudflare R2, Paddle, Resend, Railway, Sentry, Umami, and Open SEO.",
    start_url: "/",
    display: "standalone",
    background_color: "#ECEEEA",
    theme_color: "#063B22",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
