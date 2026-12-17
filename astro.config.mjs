// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), 'PUBLIC_');
const site = (env.PUBLIC_SITE_URL || 'https://agentbrujula.com').replace(/\/+$/, '');

// Geist and Geist Mono, self-hosted from Fontsource. Only the latin range:
// the copy is Spanish and English, and every character it uses is in it.
const LATIN =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';

/**
 * The variable latin file of a Fontsource package.
 * @param {string} pkg
 * @param {string} file
 */
const latin = (pkg, file) => ({
  src: /** @type {[string]} */ ([`${pkg}/files/${file}-latin-wght-normal.woff2`]),
  weight: '100 900',
  style: /** @type {const} */ ('normal'),
  unicodeRange: /** @type {[string]} */ ([LATIN]),
});

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'never',
  build: {
    // /preguntas is written as preguntas.html; nginx serves it with try_files.
    format: 'file',
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Geist',
      cssVariable: '--lb-sans',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: { variants: [latin('@fontsource-variable/geist', 'geist')] },
    },
    {
      provider: fontProviders.local(),
      name: 'Geist Mono',
      cssVariable: '--lb-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: { variants: [latin('@fontsource-variable/geist-mono', 'geist-mono')] },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
