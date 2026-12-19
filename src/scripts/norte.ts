export {};

/** Feedback only. The composer owns validation, the selected task and navigation. */
function setupNorte(root: HTMLElement): void {
  const guide = root.querySelector<HTMLButtonElement>('[data-norte]');
  const message = root.querySelector<HTMLElement>('[data-norte-message]');
  const motion = root.querySelector<HTMLButtonElement>('[data-motion]');
  const gaze = root.querySelector<SVGGElement>('.gaze');
  if (!guide || !message || !motion || !gaze) return;

  const initial = message.textContent;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let reset = 0;
  type Mood = 'idle' | 'attentive' | 'thinking' | 'ready' | 'error' | 'wink';
  const show = (mood: Mood, text = initial): void => {
    clearTimeout(reset);
    guide.dataset.state = mood;
    gaze.style.translate = '';
    message.textContent = text;
  };

  guide.addEventListener('click', () => {
    if (guide.dataset.state === 'wink') show('idle');
    else show('wink', message.dataset.tip);
  });
  for (const field of document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-composer-input]')) {
    field.addEventListener('focus', () => show('attentive'));
    field.addEventListener('input', () => {
      if (guide.dataset.state !== 'attentive') show('attentive');
    });
    field.addEventListener('blur', () => show('idle'));
  }
  for (const chip of root.querySelectorAll('[data-chip]')) {
    chip.addEventListener('click', () => {
      show('ready');
      reset = window.setTimeout(() => show('idle'), 950);
    });
  }
  document.addEventListener('composer:empty', () => show('error', message.dataset.empty));
  document.addEventListener('composer:open', () => show('thinking'));
  window.addEventListener('pageshow', () => show('idle'));

  const syncMotion = (): void => {
    gaze.style.translate = '';
    motion.setAttribute('aria-label', (root.hasAttribute('data-paused') ? motion.dataset.resume : motion.dataset.pause) ?? '');
    root.querySelector('form')?.dispatchEvent(new Event('composer:motion'));
  };
  motion.addEventListener('click', () => {
    root.toggleAttribute('data-paused');
    syncMotion();
  });
  reduced.addEventListener('change', syncMotion);
  root.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || reduced.matches || root.hasAttribute('data-paused')) return;
    if (guide.dataset.state !== 'idle' && guide.dataset.state !== 'attentive') return;
    const box = guide.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) / 230;
    const y = (event.clientY - box.top - box.height / 2) / 180;
    gaze.style.translate = Math.tanh(x) * 4 + 'px ' + Math.tanh(y) * 4 + 'px';
  });
  root.addEventListener('pointerleave', () => { gaze.style.translate = ''; });
}

for (const root of document.querySelectorAll<HTMLElement>('[data-cosmos]')) setupNorte(root);
