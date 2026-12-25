import type { MetadataRoute } from "next";
import { DEVELOPER } from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  const base = DEVELOPER.siteUrl.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
