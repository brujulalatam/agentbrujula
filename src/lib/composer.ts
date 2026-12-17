/**
 * Where the composer sends a request.
 *
 * In the single Next.js app the request was kept in `sessionStorage`
 * (`brujula:pedido`, `{ prompt, chip }`) and the visitor was taken to the
 * catalogue. The catalogue now lives on the dashboard, another origin that
 * cannot read this site's storage, so the same two fields travel in the
 * query instead: `/agentes?prompt=...&chip=...`. An empty prompt opens the
 * catalogue as it is.
 */

import { dashboardUrl } from '@/lib/links';

export const COMPOSER_ROUTE = '/agentes';

/** The dashboard URL a request opens, from the composer's base target. */
export function composerTarget(target: string, prompt: string, chip?: string): string {
  const url = new URL(target);
  const text = prompt.trim();
  if (text) {
    url.searchParams.set('prompt', text);
    if (chip) url.searchParams.set('chip', chip);
  }
  return url.toString();
}

/** The base target the composer forms carry, built at build time. */
export function composerBase(base?: string): string {
  return dashboardUrl(COMPOSER_ROUTE, {}, base);
}
