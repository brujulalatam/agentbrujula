/**
 * The `lang` cookie: the visitor's ES / EN choice.
 *
 * Set when the switch is used and read by the tiny script in the page head,
 * which sends a returning visitor to the language they picked. When the page
 * is served from the site's own domain (or a subdomain), the cookie is set on
 * that domain so the dashboard on `app.` can read the same choice.
 */

import { LANG_COOKIE, type Lang } from '@/i18n/lang';

const ONE_YEAR = 60 * 60 * 24 * 365;

/** The cookie domain for `hostname`, or null to keep the cookie host-only. */
export function cookieDomain(hostname: string, siteHost: string): string | null {
  const host = hostname.toLowerCase();
  const site = siteHost.toLowerCase();
  if (!site || site === 'localhost' || /^[\d.]+$/.test(site) || site.includes(':')) return null;
  return host === site || host.endsWith(`.${site}`) ? site : null;
}

/** The `document.cookie` assignment for a language choice. */
export function langCookie(lang: Lang, hostname: string, siteHost: string): string {
  const domain = cookieDomain(hostname, siteHost);
  return [
    `${LANG_COOKIE}=${lang}`,
    'path=/',
    `max-age=${ONE_YEAR}`,
    'SameSite=Lax',
    ...(domain ? [`domain=${domain}`] : []),
  ].join('; ');
}
