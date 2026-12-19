/* The composer forms: the hero card (md up) and the phone's bottom bar.
   The card types example requests into its placeholder, keeps one task chip
   selected, sends on Enter (Shift + Enter is a new line) and shakes when it
   is sent empty. Both open the catalogue on the dashboard with the request. */

import { CHIP_BASE, CHIP_OFF, CHIP_ON, cx } from '@/components/landing/classes';
import { composerTarget } from '@/lib/composer';

const reducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

function go(form: HTMLFormElement, prompt: string, chip?: string): void {
  const target = form.dataset.target;
  if (!target) return;
  form.dispatchEvent(new Event('composer:open', { bubbles: true }));
  location.assign(composerTarget(target, prompt, chip));
}

/* Types the examples into the placeholder, one after another, and erases
   them three characters at a time. Returns a function that stops it. */
function typeExamples(out: HTMLElement, examples: string[]): () => void {
  let i = 0;
  let n = 0;
  let back = false;
  let id = 0;
  const tick = (): void => {
    const full = examples[i % examples.length] ?? '';
    if (!back) {
      n++;
      out.textContent = full.slice(0, n);
      if (n >= full.length) {
        back = true;
        id = window.setTimeout(tick, 2200);
        return;
      }
      id = window.setTimeout(tick, 28 + Math.random() * 36);
    } else {
      n = Math.max(0, n - 3);
      out.textContent = full.slice(0, n);
      if (n === 0) {
        back = false;
        i++;
        id = window.setTimeout(tick, 380);
        return;
      }
      id = window.setTimeout(tick, 14);
    }
  };
  out.textContent = examples[0] ?? '';
  id = window.setTimeout(tick, 900);
  return () => window.clearTimeout(id);
}

function setupCard(form: HTMLFormElement): void {
  const input = form.querySelector<HTMLTextAreaElement>('[data-composer-input]');
  const placeholder = form.querySelector<HTMLElement>('[data-composer-placeholder]');
  const typed = form.querySelector<HTMLElement>('[data-composer-typed]');
  const caret = form.querySelector<HTMLElement>('[data-composer-caret]');
  const send = form.querySelector<HTMLElement>('[data-composer-send]');
  const chips = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-chip]'));
  if (!input || !placeholder || !typed || !caret || !send) return;

  const words = JSON.parse(form.dataset.words ?? '{}') as { examples?: string[]; focused?: string };
  const examples = words.examples ?? [];
  let focused = false;
  let stop: (() => void) | null = null;

  /* The placeholder animates only while nobody is writing. */
  const render = (): void => {
    const empty = input.value === '';
    placeholder.hidden = !empty;
    send.classList.toggle('opacity-70', input.value.length === 0);
    const animate = empty && !focused && !reducedMotion() && !form.closest('[data-paused]');
    if (animate && !stop) stop = typeExamples(typed, examples);
    if (!animate && stop) {
      stop();
      stop = null;
    }
    if (focused) typed.textContent = words.focused ?? '';
    else if (!animate) typed.textContent = examples[0] ?? '';
    caret.hidden = focused;
  };

  input.addEventListener('focus', () => {
    focused = true;
    render();
  });
  input.addEventListener('blur', () => {
    focused = false;
    render();
  });
  input.addEventListener('input', render);
  form.addEventListener('composer:motion', render);

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      for (const other of chips) {
        const on = other === chip;
        other.setAttribute('aria-checked', String(on));
        other.className = cx(CHIP_BASE, on ? CHIP_ON : CHIP_OFF);
      }
    });
  });

  const submit = (): void => {
    const text = input.value.trim();
    if (!text) {
      form.classList.add('lb-nudge');
      window.setTimeout(() => form.classList.remove('lb-nudge'), 450);
      input.focus();
      form.dispatchEvent(new Event('composer:empty', { bubbles: true }));
      return;
    }
    const chip = chips.find((c) => c.getAttribute('aria-checked') === 'true')?.dataset.chip;
    go(form, text, chip);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submit();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      submit();
    }
  });

  render();
}

function setupBar(form: HTMLFormElement): void {
  const input = form.querySelector<HTMLInputElement>('[data-composer-input]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    go(form, input?.value ?? '');
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-composer]')) {
  if (form.dataset.composer === 'card') setupCard(form);
  else setupBar(form);
}
