/* What the pipeline needs to know, shared by its markup and its script. */

export type NodeStatus = 'pending' | 'active' | 'done' | 'error';
export type RunState = 'idle' | 'running' | 'paid' | 'refunded';

/** One node column; the packet is placed with this number. */
export const NODE_WIDTH = 64;

export type PipelineStepWords = { label: string; logs: string[]; failLogs?: string[] };

/** The words the script writes, in the page's language. */
export type PipelineWords = {
  steps: PipelineStepWords[];
  node: Record<NodeStatus, string>;
  run: Record<RunState, string>;
  status: Record<RunState, string>;
  received: string;
  refund: string;
  pay: string;
  /** `{n} eventos` */
  events: string;
  empty: string;
  button: { idle: string; running: string; again: string };
};

export type LogTone = 'ok' | 'bad' | undefined;

/** A log line that ends in ✗ is a failed check. */
export function toneOf(line: string): LogTone {
  return line.endsWith('✗') ? 'bad' : undefined;
}

/**
 * Where the packet sits, as the CSS `left` of a span inside the node row:
 * centred on the first node at 0, on the last at 1.
 */
export function packetLeft(progress: number): string {
  return `calc(${NODE_WIDTH / 2}px + (100% - ${NODE_WIDTH}px) * ${progress})`;
}

/** The lines a step logs: its failure lines when the run is set to fail and it has some. */
export function linesOf(step: PipelineStepWords, willFail: boolean): string[] {
  return willFail && step.failLogs ? step.failLogs : step.logs;
}
