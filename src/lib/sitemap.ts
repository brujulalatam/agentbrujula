/**
 * /sitemap.xml and /robots.txt: the public pages only.
 *
 * The landing, the three reading pages and the Lyzard page, each in Spanish
 * and English with hreflang alternates. The catalogue and the sign-in pages
 * live on the dashboard's origin; a sitemap may only list URLs of its own
 * host, so they belong in the dashboard's sitemap.
 */

import { DEFAULT_LANG, LANGS, localePath } from '@/i18n/lang';
import { SITE_URL, absolute } from '@/lib/seo';

export type SitemapPage = { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' };

export const SITEMAP_PAGES: SitemapPage[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/empezar', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/preguntas', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/ofrecer', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/lyzard', priority: 0.6, changeFrequency: 'monthly' },
];

const escapeXml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function sitemapXml(lastModified: Date): string {
  const date = lastModified.toISOString();
  const urls = SITEMAP_PAGES.flatMap(({ path, priority, changeFrequency }) => {
    const alternates = [
      ...LANGS.map((l) => ({ hreflang: l, href: absolute(localePath(l, path)) })),
      { hreflang: 'x-default', href: absolute(localePath(DEFAULT_LANG, path)) },
    ]
      .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeXml(alt.href)}"/>`)
      .join('\n');
    return LANGS.map(
      (lang) => `  <url>
    <loc>${escapeXml(absolute(localePath(lang, path)))}</loc>
${alternates}
    <lastmod>${date}</lastmod>
    <changefreq>${changeFrequency}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`,
    );
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

/** Everything on this host is public. */
export function robotsTxt(): string {
  return `User-agent: *
Allow: /

Host: ${SITE_URL}
Sitemap: ${absolute('/sitemap.xml')}
`;
}
