/**
 * The two languages and how they map to URLs.
 *
 * The site is static, so the language cannot come from a cookie read on the
 * server the way the old Next.js layout did. Each page is built twice instead:
 * Spanish at the root (`/preguntas`) and English under `/en` (`/en/preguntas`),
 * with the same slugs. The ES / EN switch is a pair of links, and the choice
 * is remembered in the `lang` cookie (see `@/scripts/lang`).
 */

export type Lang = 'es' | 'en';

export const LANGS: readonly Lang[] = ['es', 'en'];

/** Spanish first: the public is Latin America. */
export const DEFAULT_LANG: Lang = 'es';

/** Same cookie name the old app used, so a choice made there still counts. */
export const LANG_COOKIE = 'lang';

/** BCP 47 tags for `og:locale` and friends. */
export const OG_LOCALE: Record<Lang, string> = { es: 'es_419', en: 'en_US' };

/** Anything that is not a language we have falls back to Spanish. */
export function normaliseLang(value: string | undefined | null): Lang {
  return value === 'en' ? 'en' : DEFAULT_LANG;
}

/** The URL prefix of a language: none for Spanish, `/en` for English. */
export function langPrefix(lang: Lang): string {
  return lang === DEFAULT_LANG ? '' : `/${lang}`;
}

/**
 * A site path in the given language. Keeps the query and the fragment.
 *
 *   localePath('es', '/preguntas')        → '/preguntas'
 *   localePath('en', '/preguntas')        → '/en/preguntas'
 *   localePath('en', '/')                 → '/en'
 *   localePath('en', '/#como-funciona')   → '/en#como-funciona'
 */
export function localePath(lang: Lang, path: string): string {
  if (!path.startsWith('/')) throw new Error(`Expected a root-relative path, got "${path}"`);
  const match = /^([^?#]*)(.*)$/.exec(path);
  const pathname = match?.[1] ?? path;
  const rest = match?.[2] ?? '';
  const prefix = langPrefix(lang);
  if (pathname === '/' || pathname === '') return `${prefix || '/'}${rest}`;
  return `${prefix}${pathname}${rest}`;
}

/** Splits a pathname into its language and the language-free path. */
export function splitLocale(pathname: string): { lang: Lang; path: string } {
  const match = /^\/(en)(\/.*)?$/.exec(pathname);
  if (match) return { lang: 'en', path: match[2] ?? '/' };
  return { lang: DEFAULT_LANG, path: pathname || '/' };
}

/**
 * `getStaticPaths` for a page under `src/pages/[...lang]/`: Spanish at the
 * root (the rest parameter is empty) and English under `/en`.
 */
export function langStaticPaths(): { params: { lang: string | undefined }; props: { lang: Lang } }[] {
  return LANGS.map((lang) => ({
    params: { lang: lang === DEFAULT_LANG ? undefined : lang },
    props: { lang },
  }));
}
