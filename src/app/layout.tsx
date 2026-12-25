import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import { DEVELOPER } from "@/data/portfolio";
import { UmamiAnalytics } from "@/components/UmamiAnalytics";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#063B22",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(DEVELOPER.siteUrl),
  title: {
    default: `${DEVELOPER.fullName} — ${DEVELOPER.role}`,
    template: `%s · ${DEVELOPER.fullName}`,
  },
  description:
    "Full-stack web developer specializing in Next.js, Supabase, Firebase, Cloudflare R2, Cloudflare, Paddle, Resend, Railway, Sentry, Umami, Google Auth, Open SEO, and Google Search.",
  keywords: [
    "Abdelrahman Sameh",
    "Full-Stack Web Developer",
    "Next.js Developer",
    "Supabase",
    "Firebase",
    "Cloudflare R2",
    "Paddle",
    "Resend",
    "Railway",
    "Sentry",
    "Umami",
    "Google Auth",
    "Open SEO",
    "Google Search",
  ],
  authors: [{ name: DEVELOPER.fullName, url: DEVELOPER.siteUrl }],
  creator: DEVELOPER.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: DEVELOPER.siteUrl,
    siteName: `${DEVELOPER.fullName} Portfolio`,
    title: `${DEVELOPER.fullName} — ${DEVELOPER.role}`,
    description:
      "Fast, scalable full-stack web platforms built with Next.js, Supabase, Cloudflare R2, Paddle, Resend, Railway, Sentry, Umami, and Open SEO.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEVELOPER.fullName} — ${DEVELOPER.role}`,
    description:
      "Full-stack web developer crafting modern SaaS, e-commerce, and cloud platforms.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: DEVELOPER.fullName,
        jobTitle: DEVELOPER.role,
        url: DEVELOPER.siteUrl,
        email: `mailto:${DEVELOPER.email}`,
        sameAs: [DEVELOPER.github, DEVELOPER.linkedin, DEVELOPER.twitter],
        knowsAbout: [
          "Next.js",
          "Supabase",
          "Firebase",
          "Cloudflare R2",
          "Cloudflare",
          "Paddle",
          "Resend",
          "Railway",
          "Sentry",
          "Umami",
          "Google Auth",
          "Open SEO",
          "Google Search",
        ],
      },
      {
        "@type": "WebSite",
        name: `${DEVELOPER.fullName} Portfolio`,
        url: DEVELOPER.siteUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${DEVELOPER.siteUrl}/api/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-canvas text-ink-900 antialiased selection:bg-pine-900 selection:text-lime-400">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <UmamiAnalytics />
      </body>
    </html>
  );
}
