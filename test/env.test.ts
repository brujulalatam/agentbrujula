import { describe, expect, test } from 'vitest';
import { DEFAULT_DASHBOARD_URL, DEFAULT_SITE_URL, normaliseBaseUrl } from '@/config/env';

describe('normaliseBaseUrl', () => {
  test('falls back when the value is missing or blank', () => {
    expect(normaliseBaseUrl(undefined, DEFAULT_SITE_URL)).toBe('https://agentbrujula.com');
    expect(normaliseBaseUrl('  ', DEFAULT_DASHBOARD_URL)).toBe('https://app.agentbrujula.com');
  });

  test('strips the trailing slash and keeps a base path', () => {
    expect(normaliseBaseUrl('https://agentbrujula.com/', DEFAULT_SITE_URL)).toBe('https://agentbrujula.com');
    expect(normaliseBaseUrl('http://localhost:4321/', DEFAULT_SITE_URL)).toBe('http://localhost:4321');
    expect(normaliseBaseUrl('https://example.test/landing/', DEFAULT_SITE_URL)).toBe('https://example.test/landing');
  });

  test('rejects values that cannot be a public origin', () => {
    expect(() => normaliseBaseUrl('agentbrujula.com', DEFAULT_SITE_URL)).toThrow();
    expect(() => normaliseBaseUrl('ftp://agentbrujula.com', DEFAULT_SITE_URL)).toThrow();
    expect(() => normaliseBaseUrl('https://agentbrujula.com/?x=1', DEFAULT_SITE_URL)).toThrow();
    expect(() => normaliseBaseUrl('https://agentbrujula.com/#top', DEFAULT_SITE_URL)).toThrow();
  });
});
