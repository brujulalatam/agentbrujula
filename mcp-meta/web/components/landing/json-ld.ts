/**
 * Structured data for the landing, as one JSON-LD graph.
 *
 * Three nodes, each describing something the page itself shows:
 *   - the organisation (name, logo, site),
 *   - the website,
 *   - the questions and answers of the FAQ section — the same ten, in the
 *     same Spanish words, read from the dictionary the page renders from.
 *     Marking up answers that are not on the page is against the search
 *     engines' rules, so this never invents one.
 */

import { es } from "@/lib/i18n/es";
import { SITE_NAME, SITE_URL, DESCRIPTION, absolute } from "@/lib/seo";

const FAQ_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

type Dict = Record<string, string | string[]>;

function text(key: string): string | null {
  const value = (es as unknown as Dict)[key];
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.join(" ");
  return null;
}

export function landingJsonLd(): string {
  const faq = FAQ_IDS.flatMap((n) => {
    const q = text(`faq.q${n}`);
    const a = text(`faq.a${n}`);
    return q && a
      ? [{ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }]
      : [];
  });

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absolute("/apple-icon"),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: DESCRIPTION,
        inLanguage: "es",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      ...(faq.length
        ? [{ "@type": "FAQPage", "@id": `${SITE_URL}/#faq`, inLanguage: "es", mainEntity: faq }]
        : []),
    ],
  };

  // `<` is escaped so a stray "</script>" in an answer can never close the tag.
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
