/* Class strings that change with state. The markup renders the initial
   state with them and the browser scripts swap them, so both sides always
   agree on what "selected" or "running" looks like. */

/* Shared button looks. Square, as in the references. */
export const BTN =
  "lb-mono inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lb-accent)]";
export const BTN_SOLID = BTN + " bg-[var(--lb-accent)] text-[var(--lb-on-accent)] hover:opacity-90";
export const BTN_LINE = BTN + " border border-white/15 text-white/80 hover:border-white/40 hover:text-white";

/* The composer's task chips. */
export const CHIP_BASE = "lb-mono inline-flex h-8 items-center gap-1.5 border px-3 text-[12px] transition-colors";
export const CHIP_ON = "border-white bg-white text-[var(--lb-ink)]";
export const CHIP_OFF = "border-white/12 text-white/60 hover:border-white/30 hover:text-white";

/* The agents section's filters and their counts. */
export const FILTER_BASE = "lb-mono h-9 shrink-0 border px-3.5 text-[12px] transition-colors";
export const FILTER_ON = "border-[var(--lb-ink)] bg-[var(--lb-ink)] text-white";
export const FILTER_OFF = "border-black/12 bg-white/60 text-black/65 hover:bg-white";
export const FILTER_COUNT_BASE = "tabular-nums";
export const FILTER_COUNT_ON = "text-white/55";
export const FILTER_COUNT_OFF = "text-black/35";

/* The pipeline. */
export const NODE_BOX_BASE = "relative grid size-full place-items-center border transition-colors duration-300";
export const NODE_TONE = {
  active: "border-white bg-white text-[var(--lb-ink)]",
  done: "border-white/60 bg-white/[0.08] text-white",
  error: "border-dashed border-white/60 text-white/80",
  pending: "border-white/10 bg-white/[0.03] text-white/45",
} as const;
export const NODE_BADGE_BASE = "absolute -right-1.5 -top-1.5 grid size-5 place-items-center ring-2 ring-[var(--lb-card)]";
export const NODE_BADGE = {
  done: "bg-white text-[var(--lb-ink)]",
  error: "border border-white bg-[var(--lb-ink)] text-white",
} as const;

export const RUN_PILL_BASE = "lb-mono inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[11px]";
export const RUN_PILL = {
  running: "border-white/30 text-white",
  paid: "border-white bg-white text-[var(--lb-ink)]",
  refunded: "border-white text-white",
  idle: "border-white/10 bg-white/[0.04] text-white/50",
} as const;
export const RUN_DOT_BASE = "size-1.5";
export const RUN_DOT = {
  running: "lb-pulse bg-white",
  paid: "bg-[var(--lb-ink)]",
  refunded: "bg-white",
  idle: "bg-white/40",
} as const;

export const OUTCOME_BASE = "lb-mono mt-5 flex min-h-11 items-center gap-2 border px-3 text-[12.5px]";
export const OUTCOME = {
  paid: "border-white bg-white text-[var(--lb-ink)]",
  refunded: "border-white text-white",
  running: "border-white/10 bg-white/[0.03] text-white/45",
  idle: "border-white/10 bg-white/[0.03] text-white/45",
} as const;

export const LOG_LINE = "lb-in flex gap-2";
export const LOG_TIME = "shrink-0 tabular-nums text-white/30";
export const LOG_STEP_SYSTEM = "shrink-0 text-white/45";
export const LOG_STEP = "shrink-0 text-white/75";
export const LOG_TEXT = {
  bad: "min-w-0 text-white underline decoration-dashed underline-offset-4",
  ok: "min-w-0 font-medium text-white",
  plain: "min-w-0 text-white/70",
} as const;
export const LOG_EMPTY = "text-white/35";

/** Joins class fragments, skipping empty ones. */
export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}
