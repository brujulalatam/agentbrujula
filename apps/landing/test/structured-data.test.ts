import { describe, expect, test } from 'vitest';
import { dictionary } from '@/i18n';
import { FAQ_IDS, landingJsonLd } from '@/lib/json-ld';
import { SITEMAP_PAGES, robotsTxt, sitemapXml } from '@/lib/sitemap';

type Node = { '@type': string; inLanguage?: string; url?: string; mainEntity?: { name: string }[] };
const graph = (lang: 'es' | 'en'): Node[] => JSON.parse(landingJsonLd(lang))['@graph'];

describe('JSON-LD', () => {
  test('describes the organisation, the website and the FAQ', () => {
    expect(graph('es').map((n) => n['@type'])).toEqual(['Organization', 'WebSite', 'FAQPage']);
  });

  test('the FAQ is the one the page shows, in its language', () => {
    for (const lang of ['es', 'en'] as const) {
      const faq = graph(lang).find((n) => n['@type'] === 'FAQPage');
      expect(faq?.inLanguage).toBe(lang);
      expect(faq?.mainEntity?.map((q) => q.name)).toEqual(FAQ_IDS.map((n) => dictionary(lang)[`faq.q${n}`]));
    }
    expect(graph('en').find((n) => n['@type'] === 'FAQPage')?.url).toBe('https://agentbrujula.com/en');
  });

  test('uses the apex domain and cannot close its script tag', () => {
    const text = landingJsonLd('es');
    expect(text).toContain('"url":"https://agentbrujula.com"');
    expect(text).not.toContain('<');
  });
});

describe('sitemap and robots', () => {
  const xml = sitemapXml(new Date('2026-12-17T00:00:00Z'));

  test('lists every public page in both languages on the apex', () => {
    for (const { path } of SITEMAP_PAGES) {
      const es = `https://agentbrujula.com${path === '/' ? '/' : path}`;
      const en = `https://agentbrujula.com/en${path === '/' ? '' : path}`;
      expect(xml).toContain(`<loc>${es}</loc>`);
      expect(xml).toContain(`<loc>${en}</loc>`);
    }
    expect(xml.match(/<url>/g)).toHaveLength(SITEMAP_PAGES.length * 2);
    expect(xml).toContain('<loc>https://agentbrujula.com/lyzard</loc>');
  });

  test('marks the language alternates', () => {
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="en" href="https://agentbrujula.com/en/preguntas"/>');
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://agentbrujula.com/preguntas"/>');
  });

  test('only lists URLs of this host', () => {
    for (const loc of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) expect(loc[1]).toMatch(/^https:\/\/agentbrujula\.com\//);
  });

  test('robots allows everything and points at the sitemap', () => {
    const robots = robotsTxt();
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://agentbrujula.com/sitemap.xml');
  });
});
