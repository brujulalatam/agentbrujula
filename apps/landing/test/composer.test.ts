import { describe, expect, test } from 'vitest';
import { COMPOSER_ROUTE, composerBase, composerTarget } from '@/lib/composer';

const BASE = 'https://app.example.test';

describe('composer', () => {
  test('sends requests to the same route the old app used', () => {
    expect(COMPOSER_ROUTE).toBe('/agentes');
    expect(composerBase(BASE)).toBe(`${BASE}/agentes`);
    expect(composerBase()).toBe('https://app.agentbrujula.com/agentes');
  });

  test('carries the text and the chosen chip in the query', () => {
    const url = new URL(composerTarget(composerBase(BASE), '  Un informe sobre litio  ', 'Investigar'));
    expect(url.origin + url.pathname).toBe(`${BASE}/agentes`);
    expect(url.searchParams.get('prompt')).toBe('Un informe sobre litio');
    expect(url.searchParams.get('chip')).toBe('Investigar');
  });

  test('an empty request opens the catalogue as it is', () => {
    expect(composerTarget(composerBase(BASE), '   ', 'Investigar')).toBe(`${BASE}/agentes`);
  });

  test('encodes what the visitor typed', () => {
    const target = composerTarget(composerBase(BASE), 'a&b=c #d?');
    expect(new URL(target).searchParams.get('prompt')).toBe('a&b=c #d?');
    expect(target).not.toContain('#d');
  });
});
