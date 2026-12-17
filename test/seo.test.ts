/**
 * Metadata is what shows up in the browser tab, when someone shares the link
 * and when search engines index the page. Ported from the Next.js app's
 * layout test: the public identity stays "Brújula" on the agentbrujula.com
 * apex, and the old "mcp-meta" name never comes back.
 */

import { describe, expect, test } from 'vitest';
import { DESCRIPTION, SITE_URL, TITLE, TITLE_TEMPLATE, absolute, documentTitle, pageMeta } from '@/lib/seo';

const home = pageMeta({ lang: 'es', path: '/' });

describe('site metadata', () => {
  test('page title is Brújula (with accent)', () => {
    expect(TITLE.es).toMatch(/Brújula/);
    expect(TITLE.en).toMatch(/Brújula/);
    expect(home.title).toBe(TITLE.es);
  });

  test("sub-pages use the '%s · Brújula' template", () => {
    expect(TITLE_TEMPLATE).toMatch(/Brújula/);
    expect(TITLE_TEMPLATE).toMatch(/%s/);
    expect(documentTitle('es', 'Preguntas frecuentes')).toBe('Preguntas frecuentes · Brújula');
  });

  test('description mentions the value prop in user-facing language', () => {
    for (const text of Object.values(DESCRIPTION)) expect(text.toLowerCase()).toMatch(/usdc|stellar|agent/);
  });

  test('canonical URLs are on the agentbrujula.com apex', () => {
    expect(SITE_URL).toBe('https://agentbrujula.com');
    expect(home.canonical).toBe('https://agentbrujula.com/');
    expect(pageMeta({ lang: 'en', path: '/preguntas' }).canonical).toBe('https://agentbrujula.com/en/preguntas');
    expect(JSON.stringify(home)).not.toMatch(/www\.agentbrujula/);
  });

  test('every page lists both languages, with Spanish as x-default', () => {
    expect(pageMeta({ lang: 'en', path: '/ofrecer' }).alternates).toEqual([
      { hreflang: 'es', href: 'https://agentbrujula.com/ofrecer' },
      { hreflang: 'en', href: 'https://agentbrujula.com/en/ofrecer' },
      { hreflang: 'x-default', href: 'https://agentbrujula.com/ofrecer' },
    ]);
  });

  test('OpenGraph block exists for link unfurls', () => {
    expect(home.openGraph.siteName).toMatch(/Brújula/);
    expect(home.openGraph.image.url).toBe('https://agentbrujula.com/opengraph-image.png');
    expect(home.openGraph.image).toMatchObject({ width: 1200, height: 630 });
    expect(home.openGraph.locale).toBe('es_419');
    expect(pageMeta({ lang: 'en', path: '/' }).openGraph.locale).toBe('en_US');
  });

  test('Twitter card metadata renders the large image', () => {
    expect(home.twitter.card).toBe('summary_large_image');
    expect(home.twitter.image).toBe(home.openGraph.image.url);
  });

  test('robots allows indexing, except on pages that ask not to be', () => {
    expect(home.robots).toMatch(/^index, follow/);
    const missing = pageMeta({ lang: 'es', path: null, indexable: false });
    expect(missing.robots).toBe('noindex, follow');
    expect(missing.canonical).toBe('');
    expect(missing.alternates).toEqual([]);
  });

  test("no leftover 'mcp-meta' branding anywhere in metadata", () => {
    expect(JSON.stringify(home)).not.toMatch(/mcp-meta/i);
    expect(JSON.stringify(pageMeta({ lang: 'en', path: '/' }))).not.toMatch(/mcp-meta/i);
  });

  test('absolute() resolves paths against the site URL', () => {
    expect(absolute('/')).toBe('https://agentbrujula.com/');
    expect(absolute('/sitemap.xml')).toBe('https://agentbrujula.com/sitemap.xml');
  });
});
