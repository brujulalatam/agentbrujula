/**
 * The two public origins this site knows about, read once at build time.
 *
 * Both are inlined into the static HTML by Vite, so changing either means a
 * new build. A malformed value fails the build instead of shipping links that
 * point nowhere.
 */

export const DEFAULT_SITE_URL = 'https://agentbrujula.com';
export const DEFAULT_DASHBOARD_URL = 'https://app.agentbrujula.com';

/**
 * An http(s) origin (optionally with a base path) without the trailing slash.
 * Empty or missing values fall back to `fallback`.
 */
export function normaliseBaseUrl(value: string | undefined, fallback: string): string {
  const raw = (value ?? '').trim() || fallback;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`Invalid URL: "${raw}"`);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`URL must use http or https: "${raw}"`);
  }
  if (url.search || url.hash) {
    throw new Error(`URL must not carry a query or a fragment: "${raw}"`);
  }
  return `${url.origin}${url.pathname}`.replace(/\/+$/, '');
}

/** Public origin of this site (canonical URLs, sitemap, JSON-LD). */
export const SITE_URL = normaliseBaseUrl(import.meta.env.PUBLIC_SITE_URL, DEFAULT_SITE_URL);

/** Public origin of the dashboard, where every app screen lives. */
export const DASHBOARD_URL = normaliseBaseUrl(import.meta.env.PUBLIC_DASHBOARD_URL, DEFAULT_DASHBOARD_URL);
