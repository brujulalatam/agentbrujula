/**
 * The pages, rendered the way the build renders them.
 *
 * Ported from the Next.js landing test: text is read from the copy modules
 * rather than written out, so a wording change does not break these. What
 * they pin is what the redesign kept: the catalogue is reachable without a
 * wallet, Spanish by default with a language switch, the check is explained
 * with what it does not cover, the technical words sit in "verify it
 * yourself", nothing in the background moves, and every app screen is a link
 * to the dashboard.
 */

import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, test } from 'vitest';
import Home from '@/pages/[...lang]/index.astro';
import LyzardPage from '@/pages/[...lang]/lyzard.astro';
import Faq from '@/pages/[...lang]/preguntas.astro';
import Start from '@/pages/[...lang]/empezar.astro';
import Offer from '@/pages/[...lang]/ofrecer.astro';
import NotFound from '@/pages/404.astro';
import NotFoundEn from '@/pages/en/404.astro';
import { landingCopy } from '@/i18n/landing';
import { lyzardCopy } from '@/i18n/lyzard';
import type { Lang } from '@/i18n/lang';

type Page = Parameters<AstroContainer['renderToString']>[0];

const DASHBOARD = 'https://app.agentbrujula.com';
let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

async function render(page: Page, lang: Lang): Promise<Document> {
  const html = await container.renderToString(page, {
    partial: false,
    props: { lang },
    params: { lang: lang === 'es' ? undefined : lang },
  });
  const window = new Window({ url: 'https://agentbrujula.com/' });
  window.document.write(html);
  return window.document as unknown as Document;
}

const hrefs = (doc: Document): string[] => Array.from(doc.querySelectorAll('a')).map((a) => a.getAttribute('href') ?? '');
const text = (doc: Document): string => doc.body.textContent?.replace(/\s+/g, ' ') ?? '';

describe('landing page', () => {
  test.each(['es', 'en'] as const)('previews each task before opening the catalogue in %s', async (lang) => {
    const doc = await render(Home, lang);
    const { requests } = landingCopy(lang).agents;
    expect(doc.querySelectorAll('[data-request]')).toHaveLength(6);
    for (const [id, request] of Object.entries(requests)) {
      const link = doc.querySelector(`[data-request="${id}"]`);
      expect(link?.closest('details')?.querySelector('p')?.textContent).toBe(request);
      const url = new URL(link!.getAttribute('href')!);
      expect(url.origin + url.pathname).toBe(DASHBOARD + '/agentes');
      expect(url.searchParams.get('prompt')).toBe(request);
    }
  });

  test('opens with the headline, in Spanish by default', async () => {
    const c = landingCopy('es');
    const doc = await render(Home, 'es');
    expect(doc.documentElement.getAttribute('lang')).toBe('es');
    const h1 = doc.querySelectorAll('h1');
    expect(h1).toHaveLength(1);
    expect(h1[0]?.textContent).toContain(c.headline.h);
    expect(h1[0]?.textContent).toContain(c.headline.h2);
  });

  test('the English page is in English', async () => {
    const c = landingCopy('en');
    const doc = await render(Home, 'en');
    expect(doc.documentElement.getAttribute('lang')).toBe('en');
    expect(doc.querySelector('h1')?.textContent).toContain(c.headline.h);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://agentbrujula.com/en');
  });

  test('has the ES / EN switch, linking to the same page in each language', async () => {
    const doc = await render(Home, 'es');
    const es = doc.querySelectorAll('a[data-lang-switch="es"]');
    const en = doc.querySelectorAll('a[data-lang-switch="en"]');
    expect(es.length).toBeGreaterThan(0);
    expect(en.length).toBeGreaterThan(0);
    for (const a of es) expect(a.getAttribute('href')).toBe('/');
    for (const a of en) expect(a.getAttribute('href')).toBe('/en');
    expect(doc.querySelector('a[data-lang-switch="es"]')?.getAttribute('aria-label')).toBe('Español');
    expect(doc.querySelector('a[data-lang-switch="en"]')?.getAttribute('aria-label')).toBe('English');
  });

  test('browsing needs no wallet: the main call to action opens the catalogue on the dashboard', async () => {
    const c = landingCopy('es');
    const doc = await render(Home, 'es');
    const browse = Array.from(doc.querySelectorAll('a')).filter((a) => a.textContent?.trim() === c.nav.browse);
    expect(browse.length).toBeGreaterThan(0);
    for (const link of browse) expect(link.getAttribute('href')).toBe(`${DASHBOARD}/agentes`);
  });

  test('the composer sends its request to the catalogue on the dashboard', async () => {
    const doc = await render(Home, 'es');
    const cards = doc.querySelectorAll('[data-composer="card"]');
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) expect(card.getAttribute('data-target')).toBe(`${DASHBOARD}/agentes`);
  });

  test.each(['es', 'en'] as const)('Norte guides both composer layouts in %s', async (lang) => {
    const doc = await render(Home, lang);
    const copy = landingCopy(lang);
    const guide = doc.querySelector('button[data-norte]');
    expect(guide?.getAttribute('aria-label')).toBe(copy.norte.label);
    expect(guide?.querySelectorAll('[data-face]')).toHaveLength(6);
    expect(doc.querySelector('[data-norte-message]')?.getAttribute('data-tip')).toBe(copy.norte.tip);
    expect(doc.querySelector('[data-motion]')?.getAttribute('aria-label')).toBe(copy.norte.pause);
    expect(doc.querySelector('[data-composer="bar"]')?.getAttribute('data-target')).toBe(`${DASHBOARD}/agentes`);
    expect(doc.querySelectorAll('[data-composer="card"] [data-chip]')).toHaveLength(4);
  });

  test.each(['es', 'en'] as const)('shows the delivery and cost before sign-in in %s', async (lang) => {
    const doc = await render(Home, lang);
    const { example, chips } = landingCopy(lang);
    expect(doc.querySelector('a[href="#example"]')?.textContent).toContain(example.link);
    const card = doc.querySelector('#example');
    expect(card?.textContent).toContain(example.request);
    expect(card?.querySelector('blockquote')?.textContent).toBe(example.result);
    expect(card?.textContent).toContain(example.time);
    expect(card?.textContent).toContain(example.note);
    const values = Array.from(card!.querySelectorAll('dd'), (el) => el.textContent);
    expect(values).toEqual(lang === 'es'
      ? ['0,45 USDC', '0,35 USDC', '0,10 USDC']
      : ['0.45 USDC', '0.35 USDC', '0.10 USDC']);
    const link = new URL(card!.querySelector('a')!.getAttribute('href')!);
    expect(link.origin + link.pathname).toBe(DASHBOARD + '/agentes');
    expect(link.searchParams.get('prompt')).toBe(example.request);
    expect(link.searchParams.get('chip')).toBe(chips.write);
  });

  test('renders every step of how it works', async () => {
    const c = landingCopy('es');
    const body = text(await render(Home, 'es'));
    for (const step of c.how.steps) expect(body).toContain(step);
  });

  test('says what the check before payment looks at, and what it does not', async () => {
    const c = landingCopy('es');
    const body = text(await render(Home, 'es'));
    for (const check of c.trust.checks) expect(body).toContain(check);
    expect(body).toContain(c.trust.notBody);
    expect(body).toContain(c.trust.notNote);
  });

  test("technical vocabulary stays out of the hero and lives in 'verify it yourself'", async () => {
    const c = landingCopy('es');
    const doc = await render(Home, 'es');
    const h1 = doc.querySelector('h1')?.textContent ?? '';
    for (const word of ['Soroban', 'escrow', 'x402', 'keypair', 'on-chain']) expect(h1).not.toMatch(new RegExp(word, 'i'));
    expect(text(doc)).toContain(c.trust.verify);
  });

  test('links to the getting-started guide, the FAQ, the offer page and Lyzard', async () => {
    expect(hrefs(await render(Home, 'es'))).toEqual(expect.arrayContaining(['/empezar', '/ofrecer', '/preguntas', '/lyzard']));
    expect(hrefs(await render(Home, 'en'))).toEqual(expect.arrayContaining(['/en/empezar', '/en/ofrecer', '/en/preguntas', '/en/lyzard']));
  });

  test('proof section links each contract to Stellar Expert', async () => {
    const explorer = hrefs(await render(Home, 'es')).filter((h) => h.startsWith('https://stellar.expert/explorer/'));
    expect(explorer.length).toBeGreaterThanOrEqual(3);
  });

  test('draws no moving background', async () => {
    const doc = await render(Home, 'es');
    expect(doc.querySelector('canvas')).toBeNull();
    expect(doc.querySelector('video')).toBeNull();
  });

  test('no link points to routes that are not open to visitors', async () => {
    const links = hrefs(await render(Home, 'es'));
    for (const route of ['/explore', '/knowledge', '/debate', '/deploy', '/hire', '/coming-soon', '/demo']) {
      expect(links).not.toContain(route);
      expect(links).not.toContain(`${DASHBOARD}${route}`);
    }
  });

  test('every link is a page of this site, a dashboard screen, an anchor or an external site', async () => {
    const own = /^(\/en(\/(empezar|preguntas|ofrecer|lyzard))?|\/(empezar|preguntas|ofrecer|lyzard)?)(#[\w-]+)?$/;
    for (const lang of ['es', 'en'] as const) {
      for (const href of hrefs(await render(Home, lang))) {
        const ok = own.test(href) || href.startsWith(`${DASHBOARD}/`) || href.startsWith('https://stellar.expert/') || href.startsWith('#');
        expect(ok, href).toBe(true);
      }
    }
  });

  test('tells search engines what the page is, in its language', async () => {
    for (const lang of ['es', 'en'] as const) {
      const doc = await render(Home, lang);
      const ld = doc.querySelector('script[type="application/ld+json"]');
      expect(ld).not.toBeNull();
      const graph = JSON.parse(ld?.textContent ?? '{}')['@graph'] as { '@type': string; inLanguage?: string }[];
      expect(graph.map((n) => n['@type'])).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'FAQPage']));
      expect(graph.find((n) => n['@type'] === 'WebSite')?.inLanguage).toBe(lang);
    }
  });
});

describe('Lyzard page', () => {
  test('presents Lyzard and its call to action opens code review on the dashboard', async () => {
    for (const lang of ['es', 'en'] as const) {
      const c = lyzardCopy(lang);
      const doc = await render(LyzardPage, lang);
      expect(doc.querySelector('h1')?.textContent).toContain('Lyzard');
      expect(text(doc)).toContain(c.tagline);
      const cta = Array.from(doc.querySelectorAll('a')).filter((a) => a.textContent?.includes(c.signIn));
      expect(cta.length).toBeGreaterThan(0);
      for (const a of cta) expect(a.getAttribute('href')).toBe(`${DASHBOARD}/code-review`);
      expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
        lang === 'es' ? 'https://agentbrujula.com/lyzard' : 'https://agentbrujula.com/en/lyzard',
      );
    }
  });

  test('never names the model or its maker', async () => {
    for (const lang of ['es', 'en'] as const) {
      const doc = await render(LyzardPage, lang);
      // What visitors and crawlers read: the text, the title, the meta tags and every link and label.
      // (Script `src` attributes are left out: in tests they carry this checkout's file path.)
      const attrs = Array.from(doc.querySelectorAll('meta[content], a[href], [aria-label], [title], [alt]')).flatMap((el) =>
        ['content', 'href', 'aria-label', 'title', 'alt'].map((name) => el.getAttribute(name) ?? ''),
      );
      const seen = [doc.title, text(doc), ...attrs].join('\n');
      expect(seen).toContain('Lyzard');
      for (const name of ['Claude', 'Anthropic', 'Opus', 'Sonnet', 'Haiku', 'GPT', 'OpenAI', 'Gemini', 'LLM']) {
        expect(seen).not.toMatch(new RegExp(`\\b${name}\\b`, 'i'));
      }
      expect(JSON.stringify(lyzardCopy(lang))).not.toMatch(/claude|anthropic/i);
    }
  });
});

describe('reading pages and 404', () => {
  test('each reading page renders in both languages with its own canonical URL', async () => {
    const pages: [Page, string][] = [
      [Faq, '/preguntas'],
      [Start, '/empezar'],
      [Offer, '/ofrecer'],
    ];
    for (const [page, path] of pages) {
      for (const lang of ['es', 'en'] as const) {
        const doc = await render(page, lang);
        expect(doc.documentElement.getAttribute('lang')).toBe(lang);
        expect(doc.querySelectorAll('h1')).toHaveLength(1);
        expect(doc.title).toMatch(/· Brújula$/);
        expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
          `https://agentbrujula.com${lang === 'en' ? '/en' : ''}${path}`,
        );
      }
    }
  });

  test('the 404 pages are kept out of search results', async () => {
    for (const [page, lang] of [
      [NotFound, 'es'],
      [NotFoundEn, 'en'],
    ] as const) {
      const doc = await render(page, lang);
      expect(doc.documentElement.getAttribute('lang')).toBe(lang);
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow');
      expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
    }
  });
});
