import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * /robots.txt — everything public is open; the screens behind the login and
 * the API are not. They have nothing a search result could send someone to.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/hire",
          "/pm",
          "/escrows",
          "/verify",
          "/explore",
          "/knowledge",
          "/debate",
          "/deploy",
          "/test/",
          "/auth/",
          "/task/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
