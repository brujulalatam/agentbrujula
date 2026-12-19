/**
 * Structured data for the landing, as one JSON-LD graph.
 *
 * Three nodes, each describing something the page itself shows:
 *   - the organisation (name, logo, site),
 *   - the website,
 *   - the questions and answers of the FAQ section: the same ten, in the
 *     same words, read from the dictionary the page renders from. Marking up
 *     answers that are not on the page is against the search engines' rules,
 *     so this never invents one, and the English page gets the English ones.
 */

import { dictionary } from '@/i18n';
import { localePath, type Lang } from '@/i18n/lang';
import { APPLE_ICON_PATH, DESCRIPTION, SITE_NAME, SITE_URL, absolute } from '@/lib/seo';

export const FAQ_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

type FaqKey = `faq.${'q' | 'a'}${(typeof FAQ_IDS)[number]}`;

export function landingJsonLd(lang: Lang): string {
  const dict = dictionary(lang);
  const text = (key: FaqKey): string => dict[key];
  const faq = FAQ_IDS.map((n) => ({
    '@type': 'Question',
    name: text(`faq.q${n}`),
    acceptedAnswer: { '@type': 'Answer', text: text(`faq.a${n}`) },
  }));
  const page = absolute(localePath(lang, '/'));

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absolute(APPLE_ICON_PATH),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: DESCRIPTION[lang],
        inLanguage: lang,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      { '@type': 'FAQPage', '@id': `${page}#faq`, url: page, inLanguage: lang, mainEntity: faq },
    ],
  };

  // `<` is escaped so a stray "</script>" in an answer can never close the tag.
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
