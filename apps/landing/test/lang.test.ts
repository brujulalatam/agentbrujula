import { describe, expect, test } from 'vitest';
import { langStaticPaths, localePath, normaliseLang, splitLocale } from '@/i18n/lang';
import { cookieDomain, langCookie } from '@/lib/lang-cookie';

describe('localePath', () => {
  test('Spanish lives at the root and English under /en, with the same slugs', () => {
    expect(localePath('es', '/')).toBe('/');
    expect(localePath('en', '/')).toBe('/en');
    expect(localePath('es', '/preguntas')).toBe('/preguntas');
    expect(localePath('en', '/preguntas')).toBe('/en/preguntas');
  });

  test('keeps the query and the fragment', () => {
    expect(localePath('en', '/#como-funciona')).toBe('/en#como-funciona');
    expect(localePath('es', '/#como-funciona')).toBe('/#como-funciona');
    expect(localePath('en', '/empezar?x=1#y')).toBe('/en/empezar?x=1#y');
  });

  test('only takes root-relative paths', () => {
    expect(() => localePath('en', 'preguntas')).toThrow();
  });
});

describe('splitLocale and normaliseLang', () => {
  test('reads the language back from a pathname', () => {
    expect(splitLocale('/en')).toEqual({ lang: 'en', path: '/' });
    expect(splitLocale('/en/ofrecer')).toEqual({ lang: 'en', path: '/ofrecer' });
    expect(splitLocale('/ofrecer')).toEqual({ lang: 'es', path: '/ofrecer' });
    expect(splitLocale('/english')).toEqual({ lang: 'es', path: '/english' });
  });

  test('anything unknown is Spanish', () => {
    expect(normaliseLang('en')).toBe('en');
    expect(normaliseLang('pt')).toBe('es');
    expect(normaliseLang(undefined)).toBe('es');
  });

  test('every page is built once per language', () => {
    expect(langStaticPaths()).toEqual([
      { params: { lang: undefined }, props: { lang: 'es' } },
      { params: { lang: 'en' }, props: { lang: 'en' } },
    ]);
  });
});

describe('lang cookie', () => {
  test('is shared with the dashboard when served from the site domain', () => {
    expect(cookieDomain('agentbrujula.com', 'agentbrujula.com')).toBe('agentbrujula.com');
    expect(cookieDomain('www.agentbrujula.com', 'agentbrujula.com')).toBe('agentbrujula.com');
    expect(langCookie('en', 'agentbrujula.com', 'agentbrujula.com')).toBe(
      'lang=en; path=/; max-age=31536000; SameSite=Lax; domain=agentbrujula.com',
    );
  });

  test('stays host-only anywhere else', () => {
    expect(cookieDomain('localhost', 'localhost')).toBeNull();
    expect(cookieDomain('127.0.0.1', '127.0.0.1')).toBeNull();
    expect(cookieDomain('preview.example.test', 'agentbrujula.com')).toBeNull();
    expect(cookieDomain('evilagentbrujula.com', 'agentbrujula.com')).toBeNull();
    expect(langCookie('es', 'localhost', 'localhost')).toBe('lang=es; path=/; max-age=31536000; SameSite=Lax');
  });
});
