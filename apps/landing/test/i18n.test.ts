import { describe, expect, test } from 'vitest';
import { dictionary, interpolate, translator } from '@/i18n';
import { landingCopy } from '@/i18n/landing';
import { lyzardCopy } from '@/i18n/lyzard';
import { count } from '@/lib/text';

const leaves = (value: unknown, path = ''): [string, unknown][] =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k))
    : [[path, value]];

describe('dictionaries', () => {
  test('English has every Spanish key, none of them empty', () => {
    const es = dictionary('es');
    const en = dictionary('en');
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
    for (const [key, value] of Object.entries(en)) expect(String(value).trim(), key).not.toBe('');
  });

  test('the landing and Lyzard copy have the same shape in both languages', () => {
    for (const copy of [landingCopy, lyzardCopy]) {
      const es = leaves(copy('es')).map(([k]) => k);
      const en = leaves(copy('en')).map(([k]) => k);
      expect(en).toEqual(es);
    }
  });

  test('the two languages actually differ', () => {
    expect(landingCopy('en').headline.h).not.toBe(landingCopy('es').headline.h);
    expect(translator('en').t('auth.enter')).not.toBe(translator('es').t('auth.enter'));
  });

  test('templates fill in their values', () => {
    expect(interpolate('{n} agentes', { n: 6 })).toBe('6 agentes');
    expect(interpolate('{missing}', {})).toBe('{missing}');
    expect(count('{n} eventos', 3)).toBe('3 eventos');
  });
});
