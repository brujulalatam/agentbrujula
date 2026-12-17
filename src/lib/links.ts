/**
 * Where a link goes.
 *
 * This site serves a handful of public pages. Every other screen (the agent
 * catalogue, sign-in, sign-up, payment verification, Lyzard's code review...)
 * lives on the dashboard, on its own origin. Links are written with the same
 * paths the single Next.js app used, and this module turns each into its
 * final URL, so a page never has to know which side of the split a path is on.
 */

import { DASHBOARD_URL } from '@/config/env';
import { localePath, type Lang } from '@/i18n/lang';

/** The paths this site serves itself, in both languages. */
export const LANDING_PATHS: readonly string[] = ['/', '/empezar', '/preguntas', '/ofrecer', '/lyzard'];

type Query = Record<string, string | number | null | undefined>;

function pathnameOf(path: string): string {
  return /^[^?#]*/.exec(path)?.[0] ?? path;
}

/** True for a root-relative path this site serves. */
export function isLandingPath(path: string): boolean {
  return LANDING_PATHS.includes(pathnameOf(path) || '/');
}

/**
 * An app screen on the dashboard: `base` + the same path and query.
 *
 *   dashboardUrl('/agentes')                    → https://app.agentbrujula.com/agentes
 *   dashboardUrl('/login?volver=/pm')           → https://app.agentbrujula.com/login?volver=/pm
 *   dashboardUrl('/agentes', { prompt: 'hola' }) → https://app.agentbrujula.com/agentes?prompt=hola
 *
 * Values in `query` are added to the path's own query; empty ones are skipped.
 */
export function dashboardUrl(path: string, query: Query = {}, base: string = DASHBOARD_URL): string {
  if (!path.startsWith('/') || path.startsWith('//')) {
    throw new Error(`Expected a root-relative path, got "${path}"`);
  }
  const url = new URL(`${base.replace(/\/+$/, '')}${path}`);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
  }
  return url.toString();
}

/**
 * The final href for a link written as the old app wrote it.
 *
 * - `#section` points at a section of the home page, in the current language.
 * - Absolute URLs (`https://...`, `mailto:`) are left alone.
 * - A path this site serves stays here, in the current language.
 * - Any other root-relative path is an app screen and goes to the dashboard.
 */
export function siteLink(target: string, lang: Lang, base: string = DASHBOARD_URL): string {
  if (target.startsWith('#')) return localePath(lang, `/${target}`);
  if (/^[a-z][a-z0-9+.-]*:/i.test(target)) return target;
  if (isLandingPath(target)) return localePath(lang, target);
  return dashboardUrl(target, {}, base);
}
