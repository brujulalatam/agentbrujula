/* The agents section's filters: one pressed at a time, the grid narrowed to
   its category and the count announced to screen readers. */

import { FILTER_BASE, FILTER_COUNT_BASE, FILTER_COUNT_OFF, FILTER_COUNT_ON, FILTER_OFF, FILTER_ON, cx } from '@/components/landing/classes';
import { count } from '@/lib/text';

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

for (const root of document.querySelectorAll<HTMLElement>('[data-agents]')) {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-cat]'));
  const live = root.querySelector<HTMLElement>('[data-agents-live]');
  const template = root.dataset.shown ?? '{n}';

  const search = root.querySelector<HTMLInputElement>('[data-search]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const controls = root.querySelector<HTMLElement>('[data-search-controls]');
  const index = items.map((item) => ({ item, text: normalize(item.dataset.terms ?? '') }));
  let activeFilter = 'all';

  // Keep the indicator in the scroll container's coordinate system.
  const tabs = root.querySelector<HTMLElement>('.agent-tabs');
  const align = (): void => {
    const active = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
    if (!tabs || !active) return;
    tabs.style.setProperty('--pill-x', active.offsetLeft + 'px');
    tabs.style.setProperty('--pill-width', active.offsetWidth + 'px');
    tabs.dataset.enhanced = '';
  };
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(align);
    for (const button of buttons) observer.observe(button);
  }

  const select = (filter: string): void => {
    activeFilter = filter;
    const words = normalize(search?.value ?? '').split(/\s+/).filter(Boolean);
    const matches = index.filter(({ text }) => words.every((word) => text.includes(word)));
    for (const item of items) item.hidden = true;
    for (const button of buttons) {
      const on = button.dataset.filter === filter;
      button.setAttribute('aria-pressed', String(on));
      button.className = cx(FILTER_BASE, on ? FILTER_ON : FILTER_OFF);
      const badge = button.querySelector<HTMLElement>('[data-filter-count]');
      if (badge) {
        badge.className = cx(FILTER_COUNT_BASE, on ? FILTER_COUNT_ON : FILTER_COUNT_OFF);
        badge.textContent = String(matches.filter(({ item }) => button.dataset.filter === 'all' || item.dataset.cat === button.dataset.filter).length);
      }
    }
    align();
    let shown = 0;
    for (const { item } of matches) {
      const visible = filter === 'all' || item.dataset.cat === filter;
      item.hidden = !visible;
      if (!visible) continue;
      shown++;
      // Replay the card's entrance, as a freshly rendered card would.
      if (words.length) continue;
      const card = item.firstElementChild;
      if (card instanceof HTMLElement) {
        card.classList.remove('lb-in');
        void card.offsetWidth;
        card.classList.add('lb-in');
      }
    }
    if (empty) empty.hidden = shown > 0;
    if (live) live.textContent = count(template, shown);
  };

  if (controls) controls.hidden = false;
  search?.addEventListener('input', () => select(activeFilter));
  root.querySelector('[data-reset]')?.addEventListener('click', () => {
    if (search) search.value = '';
    select('all');
    search?.focus();
  });
  if (search?.value) select('all');
  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.filter ?? 'all'));
}
