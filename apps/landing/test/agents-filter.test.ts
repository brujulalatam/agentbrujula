// @vitest-environment happy-dom
import { expect, test } from 'vitest';

test('task search combines words, accents and categories and can be reset', async () => {
  document.body.innerHTML = `
    <section data-agents data-shown="Results: {n}">
      <div data-search-controls hidden><input data-search><button data-reset></button></div>
      <button data-filter="all"><span data-filter-count></span></button>
      <button data-filter="write"><span data-filter-count></span></button>
      <div data-cat="research" data-terms="Precios de café"></div>
      <div data-cat="write" data-terms="Redacción de artículos"></div>
      <div data-agents-live></div><p data-empty hidden></p>
    </section>`;
  await import('@/scripts/agents-filter');
  const el = (selector: string) => document.querySelector<HTMLElement>(selector)!;
  const input = document.querySelector('input')!;
  expect(el('[data-search-controls]').hidden).toBe(false);
  input.value = ' CAFE   precios ';
  input.dispatchEvent(new Event('input'));
  expect(el('[data-cat="research"]').hidden).toBe(false);
  expect(el('[data-cat="write"]').hidden).toBe(true);
  expect(el('[data-agents-live]').textContent).toBe('Results: 1');
  expect(el('[data-filter="write"] span').textContent).toBe('0');
  el('[data-filter="write"]').click();
  expect(el('[data-empty]').hidden).toBe(false);
  el('[data-reset]').click();
  expect(input.value).toBe('');
  expect(document.activeElement).toBe(input);
  expect(el('[data-empty]').hidden).toBe(true);
  expect(document.querySelectorAll('[data-cat]:not([hidden])')).toHaveLength(2);
  expect(el('[data-filter="all"]').getAttribute('aria-pressed')).toBe('true');
});
