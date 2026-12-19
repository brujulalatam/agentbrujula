// @vitest-environment happy-dom
import { afterEach, expect, test } from 'vitest';

afterEach(() => {
  document.body.replaceChildren();
});

test('Escape closes only an open mobile menu and restores focus to its toggle', async () => {
  document.body.innerHTML = `
    <header data-menu>
      <a href="/">Home</a>
      <button data-menu-toggle aria-expanded="false">Menu</button>
      <nav data-menu-panel hidden><a data-menu-link href="/faq">FAQ</a></nav>
    </header>`;
  await import('@/scripts/menu');
  const toggle = document.querySelector('button')!;
  const panel = document.querySelector('nav')!;
  const escape = () => document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

  toggle.click();
  expect(panel.hidden).toBe(false);
  panel.querySelector('a')!.focus();
  escape();
  expect(panel.hidden).toBe(true);
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(toggle);

  const home = document.querySelector('a')!;
  home.focus();
  escape();
  expect(document.activeElement).toBe(home);
});
