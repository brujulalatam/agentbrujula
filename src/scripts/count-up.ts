/* The guarantees' figures: when the row scrolls into view the numbers count
   up and the bars under them rise (from the 21st "Bento Features", Caliper
   UI). Under reduced motion the numbers are set at once. */

function countUp(el: HTMLElement, to: number, reduced: boolean): void {
  if (reduced) {
    el.textContent = String(to);
    return;
  }
  const t0 = performance.now();
  const tick = (t: number): void => {
    const p = Math.min(1, (t - t0) / 1200);
    el.textContent = String(Math.round(to * (1 - (1 - p) ** 4)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

for (const root of document.querySelectorAll<HTMLElement>('[data-facts]')) {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      for (const el of root.querySelectorAll<HTMLElement>('[data-count-to]')) countUp(el, Number(el.dataset.countTo), reduced);
      for (const bar of root.querySelectorAll<HTMLElement>('[data-fact-bar]')) bar.style.transform = 'scaleY(1)';
    },
    { threshold: 0.3 },
  );
  io.observe(root);
}
