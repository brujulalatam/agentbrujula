// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { landingCopy } from '@/i18n/landing';

const copy = landingCopy('es');
const mood = () => document.querySelector<HTMLElement>('[data-norte]')?.dataset.state;

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  document.body.innerHTML = `
    <div data-cosmos>
      <button data-norte><svg><g class="gaze"></g></svg></button>
      <p data-norte-message data-tip="${copy.norte.tip}" data-empty="${copy.norte.empty}">${copy.headline.sub}</p>
      <button data-motion data-pause="${copy.norte.pause}" data-resume="${copy.norte.resume}"></button>
      <form data-composer="card">
        <textarea data-composer-input></textarea>
        <span data-composer-placeholder><span data-composer-typed></span><i data-composer-caret></i></span>
        <button type="button" data-chip="a"></button>
        <button data-composer-send></button>
      </form>
    </div>
    <form data-composer="bar"><input data-composer-input /></form>`;
  await import('@/scripts/composer');
  await import('@/scripts/norte');
});

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

test('a tip never submits, and error feedback clears on input', () => {
  document.querySelector('button')!.click();
  expect(mood()).toBe('wink');
  expect(document.querySelector('p')!.textContent).toBe(copy.norte.tip);
  document.querySelector('form')!.requestSubmit();
  expect(mood()).toBe('error');
  expect(document.querySelector('p')!.textContent).toBe(copy.norte.empty);
  const field = document.querySelector('textarea')!;
  field.value = 'abc';
  field.dispatchEvent(new Event('input'));
  expect(mood()).toBe('attentive');
  expect(document.querySelector('p')!.textContent).toBe(copy.headline.sub);
});

test('chip feedback cannot overwrite a subsequent mobile focus', () => {
  document.querySelector<HTMLButtonElement>('[data-chip]')!.click();
  expect(mood()).toBe('ready');
  document.querySelector('input')!.focus();
  vi.advanceTimersByTime(1100);
  expect(mood()).toBe('attentive');
});

test('motion controls switch labels and pause the hero', () => {
  const motion = document.querySelector<HTMLButtonElement>('[data-motion]')!;
  motion.click();
  expect(motion.getAttribute('aria-label')).toBe(copy.norte.resume);
  expect(document.querySelector('[data-paused]')).not.toBeNull();
  motion.click();
  expect(motion.getAttribute('aria-label')).toBe(copy.norte.pause);
  expect(document.querySelector('[data-paused]')).toBeNull();
});
