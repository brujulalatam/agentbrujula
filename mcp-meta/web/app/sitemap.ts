import type { MetadataRoute } from "next";

// Generated as /sitemap.xml at the site root. Two public surfaces today:
// the landing (`/`) and the product (`/hire`). Hidden helpers do not belong
// in the sitemap so search engines don't waste crawl budget on them.

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: "https://agentbrujula.com/",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://agentbrujula.com/hire",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // Public since issue #2: the catalogue no longer needs a session, and the
    // three reading pages exist for people who have not signed in.
    ...["/agentes", "/empezar", "/preguntas", "/ofrecer"].map((path) => ({
      url: `https://agentbrujula.com${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "/agentes" ? 0.9 : 0.6,
    })),
  ];
}
