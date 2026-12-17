import { describe, expect, test } from 'vitest';
import { DASHBOARD_URL } from '@/config/env';
import { LANDING_PATHS, dashboardUrl, isLandingPath, siteLink } from '@/lib/links';

const BASE = 'https://app.example.test';

describe('dashboardUrl', () => {
  test('defaults to the dashboard origin from the environment', () => {
    expect(DASHBOARD_URL).toBe('https://app.agentbrujula.com');
    expect(dashboardUrl('/agentes')).toBe('https://app.agentbrujula.com/agentes');
  });

  test('keeps the same path and query on the given base', () => {
    expect(dashboardUrl('/login', {}, BASE)).toBe(`${BASE}/login`);
    expect(dashboardUrl('/login?volver=/pm', {}, BASE)).toBe(`${BASE}/login?volver=/pm`);
    expect(dashboardUrl('/verify#escrow', {}, BASE)).toBe(`${BASE}/verify#escrow`);
    expect(dashboardUrl('/code-review', {}, BASE)).toBe(`${BASE}/code-review`);
  });

  test('works with a base that has a path and a trailing slash', () => {
    expect(dashboardUrl('/agentes', {}, 'https://example.test/app/')).toBe('https://example.test/app/agentes');
  });

  test('adds query values and skips empty ones', () => {
    const url = new URL(dashboardUrl('/agentes', { prompt: 'un informe', chip: '', n: 2, gone: undefined, nil: null }, BASE));
    expect(url.pathname).toBe('/agentes');
    expect(url.searchParams.get('prompt')).toBe('un informe');
    expect(url.searchParams.get('n')).toBe('2');
    expect(url.searchParams.has('chip')).toBe(false);
    expect(url.searchParams.has('gone')).toBe(false);
    expect(url.searchParams.has('nil')).toBe(false);
  });

  test('rejects anything that is not a root-relative path', () => {
    expect(() => dashboardUrl('agentes', {}, BASE)).toThrow();
    expect(() => dashboardUrl('//evil.test/x', {}, BASE)).toThrow();
    expect(() => dashboardUrl('https://evil.test', {}, BASE)).toThrow();
  });
});

describe('siteLink', () => {
  test('the public pages stay on this site, in the current language', () => {
    for (const path of LANDING_PATHS) expect(isLandingPath(path)).toBe(true);
    expect(siteLink('/', 'es', BASE)).toBe('/');
    expect(siteLink('/', 'en', BASE)).toBe('/en');
    expect(siteLink('/preguntas', 'es', BASE)).toBe('/preguntas');
    expect(siteLink('/preguntas', 'en', BASE)).toBe('/en/preguntas');
    expect(siteLink('/lyzard', 'en', BASE)).toBe('/en/lyzard');
  });

  test('a section anchor points at the home page section in the current language', () => {
    expect(siteLink('#como-funciona', 'es', BASE)).toBe('/#como-funciona');
    expect(siteLink('#como-funciona', 'en', BASE)).toBe('/en#como-funciona');
  });

  test('every app route goes to the dashboard with the same path and query', () => {
    const routes = ['/login', '/register', '/entrar', '/agentes', '/hire', '/pm', '/explore', '/escrows', '/verify', '/debate', '/deploy', '/knowledge', '/code-review'];
    for (const route of routes) {
      expect(isLandingPath(route)).toBe(false);
      expect(siteLink(route, 'es', BASE)).toBe(`${BASE}${route}`);
      expect(siteLink(route, 'en', BASE)).toBe(`${BASE}${route}`);
    }
    expect(siteLink('/login?volver=%2Fpm', 'es', BASE)).toBe(`${BASE}/login?volver=%2Fpm`);
  });

  test('absolute URLs are left alone', () => {
    expect(siteLink('https://stellar.expert/explorer/testnet', 'es', BASE)).toBe('https://stellar.expert/explorer/testnet');
    expect(siteLink('mailto:hola@example.test', 'en', BASE)).toBe('mailto:hola@example.test');
  });
});
