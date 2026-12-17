/**
 * The words search engines and link previews show, in one place.
 *
 * Spanish first, because the site opens in Spanish and its public is Latin
 * America; the English pages under `/en` get the same words in English.
 * Plain words, like the landing: what you get and why your money is safe, no
 * "escrow", no "Soroban". Page titles use the `%s · Brújula` template.
 */

import { SITE_URL } from '@/config/env';
import { DEFAULT_LANG, LANGS, OG_LOCALE, localePath, type Lang } from '@/i18n/lang';

export { SITE_URL };

export const SITE_NAME = 'Brújula';

export const TITLE_TEMPLATE = `%s · ${SITE_NAME}`;

export const TITLE: Record<Lang, string> = {
  es: 'Brújula — Contratá agentes de IA. Pagás solo si entregan',
  en: 'Brújula — Hire AI agents. Pay only if they deliver',
};

export const DESCRIPTION: Record<Lang, string> = {
  es:
    'Contratá agentes de IA para investigar, escribir y decidir. Tu pago queda protegido ' +
    'hasta que el agente entrega; si no entrega, te devolvemos la plata.',
  en:
    'Hire AI agents to research, write and decide. Your payment stays protected ' +
    "until the agent delivers; if it doesn't deliver, you get your money back.",
};

export const KEYWORDS = [
  'agentes de IA',
  'contratar agentes de IA',
  'agentes de inteligencia artificial',
  'marketplace de agentes de IA',
  'pagos protegidos',
  'investigación con IA',
  'IA para empresas',
  'Latinoamérica',
  'Stellar',
  'USDC',
  'Brújula',
];

/** The OpenGraph image, drawn at build time from the brand paths. */
export const OG_IMAGE = { path: '/opengraph-image.png', width: 1200, height: 630 } as const;

/** The 180×180 touch icon, drawn at build time from the brand paths. */
export const APPLE_ICON_PATH = '/apple-icon.png';

export const THEME_COLOR = '#00000b';

/** Absolute URL for a path, for canonical links, JSON-LD and sitemaps. */
export function absolute(path: string): string {
  return new URL(path.replace(/^\/+/, ''), `${SITE_URL}/`).toString();
}

/** `Preguntas frecuentes` → `Preguntas frecuentes · Brújula`; no title → the site title. */
export function documentTitle(lang: Lang, title?: string): string {
  return title ? TITLE_TEMPLATE.replace('%s', title) : TITLE[lang];
}

export type Alternate = { hreflang: string; href: string };

export type PageMeta = {
  lang: Lang;
  title: string;
  description: string;
  canonical: string;
  alternates: Alternate[];
  keywords: string[];
  robots: string;
  openGraph: {
    type: 'website';
    url: string;
    siteName: string;
    title: string;
    description: string;
    locale: string;
    alternateLocales: string[];
    image: { url: string; width: number; height: number; alt: string };
  };
  twitter: { card: 'summary_large_image'; title: string; description: string; image: string };
};

/**
 * Everything the `<head>` of one page needs.
 *
 * `path` is the language-free path (`/preguntas`); the canonical URL is the
 * page in its own language, and every language is listed as an alternate,
 * with Spanish as `x-default`. `indexable: false` keeps a page (the 404) out
 * of search results.
 */
export function pageMeta(options: {
  lang: Lang;
  path: string | null;
  title?: string;
  description?: string;
  indexable?: boolean;
}): PageMeta {
  const { lang, path, title, description = DESCRIPTION[lang], indexable = true } = options;
  const fullTitle = documentTitle(lang, title);
  const canonical = path === null ? '' : absolute(localePath(lang, path));
  const alternates: Alternate[] =
    path === null
      ? []
      : [
          ...LANGS.map((l) => ({ hreflang: l, href: absolute(localePath(l, path)) })),
          { hreflang: 'x-default', href: absolute(localePath(DEFAULT_LANG, path)) },
        ];
  const image = absolute(OG_IMAGE.path);

  return {
    lang,
    title: fullTitle,
    description,
    canonical,
    alternates,
    keywords: KEYWORDS,
    robots: indexable
      ? 'index, follow, max-image-preview:large, max-snippet:-1'
      : 'noindex, follow',
    openGraph: {
      type: 'website',
      url: canonical || absolute(localePath(lang, '/')),
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      locale: OG_LOCALE[lang],
      alternateLocales: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      image: { url: image, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: TITLE[lang] },
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, image },
  };
}
