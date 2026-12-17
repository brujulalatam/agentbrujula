/* The landing's FAQ: one panel open at a time, arrow keys / Home / End move
   between questions, closed panels are inert. */

const KEYS: Record<string, 'next' | 'prev' | 'first' | 'last'> = {
  ArrowDown: 'next',
  ArrowUp: 'prev',
  Home: 'first',
  End: 'last',
};

for (const root of document.querySelectorAll<HTMLElement>('[data-accordion]')) {
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-accordion-item]'));
  const heads = items.map((item) => item.querySelector<HTMLButtonElement>('[data-accordion-head]'));

  const render = (open: number | null): void => {
    items.forEach((item, i) => {
      const on = i === open;
      heads[i]?.setAttribute('aria-expanded', String(on));
      const q = item.querySelector<HTMLElement>('[data-accordion-q]');
      q?.classList.toggle('text-[var(--lb-ink)]', on);
      q?.classList.toggle('text-black/75', !on);
      item.querySelector<HTMLElement>('[data-accordion-plus]')?.classList.toggle('rotate-45', on);
      const rows = item.querySelector<HTMLElement>('[data-accordion-rows]');
      if (rows) rows.style.gridTemplateRows = on ? '1fr' : '0fr';
      const panel = item.querySelector<HTMLElement>('[data-accordion-panel]');
      if (panel) panel.inert = !on;
    });
  };

  heads.forEach((head, i) => {
    if (!head) return;
    head.addEventListener('click', () => render(head.getAttribute('aria-expanded') === 'true' ? null : i));
    head.addEventListener('keydown', (event) => {
      const to = KEYS[event.key];
      if (!to) return;
      event.preventDefault();
      const n = heads.length;
      const next = to === 'first' ? 0 : to === 'last' ? n - 1 : (i + (to === 'next' ? 1 : -1) + n) % n;
      heads[next]?.focus();
    });
  });
}
