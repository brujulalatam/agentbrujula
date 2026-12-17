/**
 * The two raster images drawn from the brand paths at build time.
 *
 *   - The OpenGraph image (1200×630): what Slack, X, LinkedIn or WhatsApp
 *     show when someone shares a link. It is the brand board: the B over
 *     BRÚJULA, the hairline arcs in two corners, on the brand black, plus the
 *     one-line promise.
 *   - The Apple touch icon (180×180): iOS only accepts raster images.
 *
 * Same layout the Next.js app drew with `next/og`, which is Satori and resvg
 * underneath; here the two are called directly. Satori turns the text into
 * paths with Geist, the font `next/og` used (Satori reads woff, not woff2).
 */

import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { LINES, MARK, MARK_LINE, WORD } from '@/components/logo/brand-paths';
import { SITE_URL } from '@/config/env';
import { OG_IMAGE, THEME_COLOR } from '@/lib/seo';

const INK = THEME_COLOR;

type Node = { type: string; props: Record<string, unknown> & { children?: Node | string | (Node | string)[] } };

const h = (type: string, props: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { ...props, children: children.length === 1 ? children[0] : children },
});

/** The OpenGraph image's tagline: the landing's promise, in Spanish. */
export const OG_TAGLINE = 'Contratá agentes de IA.';

export function ogImageTree(host: string = new URL(SITE_URL).hostname): Node {
  const bH = 170;
  const bW = (bH * MARK.w) / MARK.h;
  // on the board the lettering is 1.63 times as wide as the B is tall
  const wordW = bH * 1.63;
  const wordH = (wordW * WORD.h) / WORD.w;
  const line = { fill: 'none', stroke: '#ffffff', strokeWidth: '1.4', strokeOpacity: '0.55' };

  return h(
    'div',
    {
      style: {
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: INK,
        color: '#ffffff',
      },
    },
    // the board's lines, board frame 1672x941 cropped to 1200x630
    h(
      'svg',
      { viewBox: '0 31 1672 878', width: OG_IMAGE.width, height: OG_IMAGE.height, style: { position: 'absolute', top: 0, left: 0 } },
      h('path', { ...line, d: 'M251.5 31V560' }),
      h('path', { ...line, d: 'M0 194H470' }),
      h('path', { ...line, d: LINES.topLeftArc }),
      h('path', { ...line, d: 'M1535.5 330V909' }),
      h('path', { ...line, d: LINES.bottomRightArcA }),
      h('path', { ...line, d: LINES.bottomRightArcB }),
    ),
    h(
      'svg',
      { viewBox: `0 0 ${MARK.w} ${MARK.h}`, width: bW, height: bH },
      h('path', { d: MARK.d, fill: '#ffffff', fillRule: 'evenodd', stroke: '#ffffff', strokeWidth: '14', strokeLinejoin: 'round' }),
    ),
    h(
      'svg',
      { viewBox: `0 0 ${WORD.w} ${WORD.h}`, width: wordW, height: wordH, style: { marginTop: 15 } },
      h('path', { d: WORD.d, fill: '#ffffff', fillRule: 'evenodd' }),
    ),
    h('div', { style: { marginTop: 48, fontSize: 52, fontWeight: 400, letterSpacing: -1.5, lineHeight: 1.1 } }, OG_TAGLINE),
    h('div', { style: { marginTop: 16, fontSize: 24, letterSpacing: 2, color: 'rgba(255,255,255,0.55)' } }, host),
  );
}

export function appleIconTree(): Node {
  const bHeight = 112;
  // keep the outline at least 2.5px thick at this size
  const extra = Math.max(0, (2.5 * MARK.h) / bHeight - MARK_LINE);
  const pad = extra / 2;
  return h(
    'div',
    { style: { width: '100%', height: '100%', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' } },
    h(
      'svg',
      {
        viewBox: `${-pad} ${-pad} ${MARK.w + extra} ${MARK.h + extra}`,
        width: (bHeight * (MARK.w + extra)) / (MARK.h + extra),
        height: bHeight,
      },
      h('path', { d: MARK.d, fill: '#ffffff', fillRule: 'evenodd', stroke: '#ffffff', strokeWidth: String(extra), strokeLinejoin: 'round' }),
    ),
  );
}

async function geist(): Promise<Buffer> {
  const require = createRequire(pathToFileURL(`${process.cwd()}/package.json`));
  return readFile(require.resolve('@fontsource/geist/files/geist-latin-400-normal.woff'));
}

async function renderPng(tree: Node, width: number, height: number): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(tree, {
    width,
    height,
    fonts: [{ name: 'Geist', data: await geist(), weight: 400, style: 'normal' }],
  });
  return new Uint8Array(new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng());
}

export function renderOgImage(): Promise<Uint8Array<ArrayBuffer>> {
  return renderPng(ogImageTree(), OG_IMAGE.width, OG_IMAGE.height);
}

export function renderAppleIcon(): Promise<Uint8Array<ArrayBuffer>> {
  return renderPng(appleIconTree(), 180, 180);
}
