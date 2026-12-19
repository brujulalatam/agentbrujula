/* The agents section's filters: one pressed at a time, the grid narrowed to
   its category and the count announced to screen readers. */

import { FILTER_BASE, FILTER_COUNT_BASE, FILTER_COUNT_OFF, FILTER_COUNT_ON, FILTER_OFF, FILTER_ON, cx } from '@/components/landing/classes';
import { count } from '@/lib/text';

for (const root of document.querySelectorAll<HTMLElement>('[data-agents]')) {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-cat]'));
  const live = root.querySelector<HTMLElement>('[data-agents-live]');
  const template = root.dataset.shown ?? '{n}';

  // Keep the indicator in the scroll container's coordinate system.
  const tabs = root.querySelector<HTMLElement>('.agent-tabs');
  const align = (): void => {
    const active = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
    if (!tabs || !active) return;
    tabs.style.setProperty('--pill-x', active.offsetLeft + 'px');
    tabs.style.setProperty('--pill-width', active.offsetWidth + 'px');
    tabs.dataset.enhanced = '';
  };
  const observer = new ResizeObserver(align);
  for (const button of buttons) observer.observe(button);

  const select = (filter: string): void => {
    for (const button of buttons) {
      const on = button.dataset.filter === filter;
      button.setAttribute('aria-pressed', String(on));
      button.className = cx(FILTER_BASE, on ? FILTER_ON : FILTER_OFF);
      const badge = button.querySelector<HTMLElement>('[data-filter-count]');
      if (badge) badge.className = cx(FILTER_COUNT_BASE, on ? FILTER_COUNT_ON : FILTER_COUNT_OFF);
    }
    align();
    let shown = 0;
    for (const item of items) {
      const visible = filter === 'all' || item.dataset.cat === filter;
      item.hidden = !visible;
      if (!visible) continue;
      shown++;
      // Replay the card's entrance, as a freshly rendered card would.
      const card = item.firstElementChild;
      if (card instanceof HTMLElement) {
        card.classList.remove('lb-in');
        void card.offsetWidth;
        card.classList.add('lb-in');
      }
    }
    if (live) live.textContent = count(template, shown);
  };

  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.filter ?? 'all'));
}
