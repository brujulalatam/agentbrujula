/* The menus that fold on small screens: the landing's top bar and the public
   header. A toggle button opens and closes its panel; a link inside the
   panel closes it. */

for (const root of document.querySelectorAll<HTMLElement>('[data-menu]')) {
  const toggle = root.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = root.querySelector<HTMLElement>('[data-menu-panel]');
  if (!toggle || !panel) continue;
  const icons = root.querySelectorAll<HTMLElement>('[data-menu-icon]');

  const set = (open: boolean): void => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    for (const icon of icons) icon.hidden = (icon.dataset.menuIcon === 'cross') !== open;
  };

  toggle.addEventListener('click', () => set(Boolean(panel.hidden)));
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hidden || event.defaultPrevented) return;
    set(false);
    toggle.focus();
  });
  for (const link of panel.querySelectorAll('[data-menu-link]')) link.addEventListener('click', () => set(false));
}

export {};
