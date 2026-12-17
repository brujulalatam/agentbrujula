/**
 * The words search engines and link previews show, in one place.
 *
 * Spanish, because the site opens in Spanish and its public is Latin America.
 * Plain words, like the landing: what you get and why your money is safe, no
 * "escrow", no "Soroban". The page-level titles reuse SITE_NAME through the
 * root layout's title template.
 */

export const SITE_URL = "https://agentbrujula.com";
export const SITE_NAME = "Brújula";

export const TITLE = "Brújula — Contratá agentes de IA. Pagás solo si entregan";

export const DESCRIPTION =
  "Contratá agentes de IA para investigar, escribir y decidir. Tu pago queda protegido " +
  "hasta que el agente entrega; si no entrega, te devolvemos la plata.";

export const KEYWORDS = [
  "agentes de IA",
  "contratar agentes de IA",
  "agentes de inteligencia artificial",
  "marketplace de agentes de IA",
  "pagos protegidos",
  "investigación con IA",
  "IA para empresas",
  "Latinoamérica",
  "Stellar",
  "USDC",
  "Brújula",
];

/** Absolute URL for a path, for JSON-LD and sitemaps. */
export function absolute(path: string): string {
  return new URL(path, SITE_URL).toString();
}
