/* Plays the landing's pipeline: a request travels through the four steps,
   each logs what it does, and the run ends with the agent paid or, when
   "the agent doesn't deliver" is ticked, the money refunded. */

import {
  LOG_LINE,
  LOG_STEP,
  LOG_STEP_SYSTEM,
  LOG_TEXT,
  LOG_TIME,
  NODE_BADGE,
  NODE_BADGE_BASE,
  NODE_BOX_BASE,
  NODE_TONE,
  OUTCOME,
  OUTCOME_BASE,
  RUN_DOT,
  RUN_DOT_BASE,
  RUN_PILL,
  RUN_PILL_BASE,
  cx,
} from '@/components/landing/classes';
import { iconSvg, type IconName } from '@/components/ui/icons';
import { count } from '@/lib/text';
import { linesOf, packetLeft, toneOf, type LogTone, type NodeStatus, type PipelineWords, type RunState } from '@/scripts/pipeline-model';

const SYSTEM = 'brújula';
const wait = (ms: number): Promise<void> => new Promise((resolve) => window.setTimeout(resolve, ms));

function setup(root: HTMLElement): void {
  const words = JSON.parse(root.dataset.words ?? '{}') as PipelineWords;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-node]'));
  const wires = Array.from(root.querySelectorAll<SVGElement>('[data-wire]'));
  const packet = root.querySelector<HTMLElement>('[data-packet]');
  const pill = root.querySelector<HTMLElement>('[data-run-pill]');
  const dot = root.querySelector<HTMLElement>('[data-run-dot]');
  const runWord = root.querySelector<HTMLElement>('[data-run-word]');
  const outcome = root.querySelector<HTMLElement>('[data-outcome]');
  const outcomeIcon = root.querySelector<HTMLElement>('[data-outcome-icon]');
  const outcomeText = root.querySelector<HTMLElement>('[data-outcome-text]');
  const log = root.querySelector<HTMLElement>('[data-log]');
  const logCount = root.querySelector<HTMLElement>('[data-log-count]');
  const button = root.querySelector<HTMLButtonElement>('[data-run]');
  const label = root.querySelector<HTMLElement>('[data-run-label]');
  const fail = root.querySelector<HTMLInputElement>('[data-fail]');
  if (!packet || !pill || !dot || !runWord || !outcome || !outcomeIcon || !outcomeText || !log || !logCount || !button || !label || !fail) return;

  if (reduced) packet.style.transition = 'none';

  let run: RunState = 'idle';
  let runId = 0;
  let events = 0;

  const setNode = (i: number, status: NodeStatus): void => {
    const node = nodes[i];
    if (!node) return;
    node.querySelector<HTMLElement>('[data-node-ring]')?.toggleAttribute('hidden', status !== 'active');
    const box = node.querySelector<HTMLElement>('[data-node-box]');
    if (box) box.className = cx(NODE_BOX_BASE, NODE_TONE[status]);
    for (const badge of node.querySelectorAll<HTMLElement>('[data-node-badge]')) {
      const kind = badge.dataset.nodeBadge as 'done' | 'error';
      badge.hidden = kind !== status;
      badge.className = cx(NODE_BADGE_BASE, NODE_BADGE[kind]);
    }
    const word = node.querySelector<HTMLElement>('[data-node-word]');
    if (word) word.textContent = words.node[status];
  };

  const setWire = (i: number, state: 'idle' | 'travel' | 'done'): void => {
    const wire = wires[i];
    if (!wire) return;
    const travel = wire.querySelector('[data-wire-travel]');
    const done = wire.querySelector('[data-wire-done]');
    if (state === 'travel') travel?.removeAttribute('display');
    else travel?.setAttribute('display', 'none');
    if (state === 'done') done?.removeAttribute('display');
    else done?.setAttribute('display', 'none');
  };

  const setRun = (next: RunState): void => {
    run = next;
    pill.className = cx(RUN_PILL_BASE, RUN_PILL[next]);
    dot.className = cx(RUN_DOT_BASE, RUN_DOT[next]);
    runWord.textContent = words.run[next];
    outcome.className = cx(OUTCOME_BASE, OUTCOME[next]);
    const icon: IconName = next === 'paid' ? 'check' : next === 'refunded' ? 'back' : 'eye';
    outcomeIcon.innerHTML = iconSvg(icon, 13);
    outcomeText.textContent = words.status[next];
    packet.style.opacity = next === 'running' ? '1' : '0';
    button.disabled = next === 'running';
    fail.disabled = next === 'running';
    label.textContent = next === 'running' ? words.button.running : next === 'idle' ? words.button.idle : words.button.again;
    for (const icon of button.querySelectorAll<HTMLElement>('[data-run-icon]')) {
      icon.hidden = (icon.dataset.runIcon === 'right') !== (next === 'idle');
    }
  };

  const setProgress = (progress: number): void => {
    packet.style.left = packetLeft(progress);
  };

  const clearLog = (): void => {
    events = 0;
    log.replaceChildren();
    logCount.textContent = count(words.events, 0);
  };

  const addLog = (started: number, step: string, text: string, tone: LogTone): void => {
    const line = document.createElement('p');
    line.className = LOG_LINE;
    const time = document.createElement('span');
    time.className = LOG_TIME;
    time.textContent = `+${((performance.now() - started) / 1000).toFixed(1)}s`;
    const who = document.createElement('span');
    who.className = step === SYSTEM ? LOG_STEP_SYSTEM : LOG_STEP;
    who.textContent = step;
    const what = document.createElement('span');
    what.className = tone === 'bad' ? LOG_TEXT.bad : tone === 'ok' ? LOG_TEXT.ok : LOG_TEXT.plain;
    what.textContent = text;
    line.append(time, who, what);
    log.append(line);
    events += 1;
    logCount.textContent = count(words.events, events);
    log.scrollTo({ top: log.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  };

  const simulate = async (): Promise<void> => {
    if (run === 'running') return;
    const id = ++runId;
    const alive = (): boolean => runId === id;
    const started = performance.now();
    const pause = (ms: number): Promise<void> => wait(reduced ? Math.min(ms, 160) : ms);
    const willFail = fail.checked;
    const steps = words.steps;

    setRun('running');
    steps.forEach((_, i) => setNode(i, 'pending'));
    wires.forEach((_, i) => setWire(i, 'idle'));
    setProgress(0);
    clearLog();
    addLog(started, SYSTEM, words.received, undefined);
    await pause(400);

    for (let i = 0; i < steps.length; i++) {
      if (!alive()) return;
      const step = steps[i];
      if (!step) continue;
      if (i > 0) {
        setWire(i - 1, 'travel');
        setProgress(i / (steps.length - 1));
        await pause(900);
        if (!alive()) return;
      }
      setNode(i, 'active');
      // A wire is drawn solid once the node after it has started.
      if (i > 0) setWire(i - 1, 'done');
      for (const line of linesOf(step, willFail)) {
        addLog(started, step.label, line, toneOf(line));
        await pause(560);
        if (!alive()) return;
      }
      const failed = willFail && !!step.failLogs;
      setNode(i, failed ? 'error' : 'done');
      await pause(180);
      if (failed) {
        addLog(started, SYSTEM, words.refund, 'ok');
        setRun('refunded');
        return;
      }
    }
    if (!alive()) return;
    addLog(started, SYSTEM, words.pay, 'ok');
    setRun('paid');
  };

  button.addEventListener('click', () => void simulate());
}

for (const root of document.querySelectorAll<HTMLElement>('[data-pipeline]')) setup(root);
