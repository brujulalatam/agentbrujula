/**
 * Brújula in two languages, without a library.
 *
 * Pages are rendered at build time once per language, so a translator is
 * just a function bound to one dictionary. Keys are flat and dotted
 * (`faq.q1`) so `en` can be typed as `typeof es`.
 */

import { en } from '@/i18n/en';
import { es, type Dict } from '@/i18n/es';
import { DEFAULT_LANG, type Lang } from '@/i18n/lang';

export type Key = keyof Dict;
export type Vars = Record<string, string | number>;

const DICTS: Record<Lang, Dict> = { es, en };

export function interpolate(text: string, vars?: Vars): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}

export type Translator = {
  lang: Lang;
  /** A single string. A list is joined with spaces. */
  t: (key: Key, vars?: Vars) => string;
  /** A list of strings, for bulleted content. */
  tl: (key: Key, vars?: Vars) => string[];
};

export function translator(lang: Lang): Translator {
  const dict = DICTS[lang] ?? DICTS[DEFAULT_LANG];
  return {
    lang,
    t: (key, vars) => {
      const found = dict[key];
      return interpolate(Array.isArray(found) ? found.join(' ') : found, vars);
    },
    tl: (key, vars) => {
      const found = dict[key];
      return (Array.isArray(found) ? found : [found]).map((item) => interpolate(item, vars));
    },
  };
}

export function dictionary(lang: Lang): Dict {
  return DICTS[lang];
}
