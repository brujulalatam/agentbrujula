import type { MetadataRoute } from "next";
import { absolute } from "@/lib/seo";

/**
 * /sitemap.xml — the public pages only.
 *
 * The landing, the catalogue (public since issue #2), the three reading
 * pages, and the two doors. Screens behind the login are left out: a crawler
 * would only meet the sign-in page there.
 */
const PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/agentes", priority: 0.9, changeFrequency: "weekly" },
  { path: "/empezar", priority: 0.7, changeFrequency: "monthly" },
  { path: "/preguntas", priority: 0.7, changeFrequency: "monthly" },
  { path: "/ofrecer", priority: 0.6, changeFrequency: "monthly" },
  { path: "/register", priority: 0.5, changeFrequency: "monthly" },
  { path: "/login", priority: 0.4, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.map(({ path, priority, changeFrequency }) => ({
    url: absolute(path),
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
