"use client";

/* An order, run end to end, that the visitor plays.
   Adapted from two 21st components: "AI Automation Agency Hero with
   Interactive Agent Pipeline" (nodes, travelling packet, execution log, run
   button) and "Interactive AI Agent Workflow Node Card" (the "make the last
   step fail" switch and the error state). framer-motion and lucide are
   replaced by CSS transitions and pixel icons. Brand board colours only:
   white on brand black, square corners; state is told by fill, line and words. */

import { Fragment, useEffect, useRef, useState } from "react";
import { useCopy, type LandingCopy } from "./copy";
import { Px, type IconName } from "./ui";

type Status = "pending" | "active" | "done" | "error";
type Run = "idle" | "running" | "paid" | "refunded";

type Step = { id: string; label: string; icon: IconName; logs: readonly string[]; failLogs?: readonly string[] };

/* The four steps; their words come from the language file. */
const STEP_IDS: { id: string; icon: IconName }[] = [
  { id: "order", icon: "doc" },
  { id: "lock", icon: "lock" },
  { id: "agent", icon: "search" },
  { id: "check", icon: "shield" },
];
const stepsOf = (c: LandingCopy): Step[] => STEP_IDS.map((s, i) => ({ ...s, ...c.pipeline.steps[i] }));

const NODE = 64; // one node column; the packet is placed with this number

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

function Node({ step, status, words }: { step: Step; status: Status; words: LandingCopy["pipeline"]["node"] }) {
  const tone =
    status === "active"
      ? "border-white bg-white text-[var(--lb-ink)]"
      : status === "done"
        ? "border-white/60 bg-white/[0.08] text-white"
        : status === "error"
          ? "border-dashed border-white/60 text-white/80"
          : "border-white/10 bg-white/[0.03] text-white/45";
  return (
    <div style={{ width: NODE }} className="flex shrink-0 flex-col items-center gap-2 text-center">
      <div className="relative size-12 md:size-14">
        {status === "active" && <span aria-hidden="true" className="lb-ring absolute inset-0 border border-white" />}
        <div className={"relative grid size-full place-items-center border transition-colors duration-300 " + tone}>
          <Px name={step.icon} size={18} />
        </div>
        {(status === "done" || status === "error") && (
          <span className={"absolute -right-1.5 -top-1.5 grid size-5 place-items-center ring-2 ring-[var(--lb-card)] " + (status === "done" ? "bg-white text-[var(--lb-ink)]" : "border border-white bg-[var(--lb-ink)] text-white")}>
            <Px name={status === "done" ? "check" : "cross"} size={10} />
          </span>
        )}
      </div>
      <div>
        <p className="lb-mono text-[11px] font-medium leading-4 text-white/90">{step.label}</p>
        <p className="lb-mono mt-0.5 text-[10px] text-white/40">
          {words[status]}
        </p>
      </div>
    </div>
  );
}

function Wire({ state }: { state: "idle" | "travel" | "done" }) {
  return (
    <svg className="mt-[23px] h-2 min-w-5 flex-1 md:mt-[27px]" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="2" x2="100" y2="2" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" stroke="rgba(255,255,255,.14)" />
      {state === "travel" && <line className="lb-dash" x1="0" y1="2" x2="100" y2="2" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" stroke="#fff" />}
      {state === "done" && <line x1="0" y1="2" x2="100" y2="2" strokeWidth="1" vectorEffect="non-scaling-stroke" stroke="#fff" />}
    </svg>
  );
}

export function Pipeline() {
  const c = useCopy();
  const p = c.pipeline;
  const STEPS = stepsOf(c);
  const count = STEPS.length;
  const [run, setRun] = useState<Run>("idle");
  const [statuses, setStatuses] = useState<Status[]>(STEP_IDS.map(() => "pending"));
  const [travelling, setTravelling] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<{ id: number; t: number; step: string; text: string; tone?: "ok" | "bad" }[]>([]);
  const [fail, setFail] = useState(false);
  const [reduced, setReduced] = useState(false);
  const runId = useRef(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => void (runId.current += 1);
  }, []);

  useEffect(() => {
    const b = box.current;
    if (b) b.scrollTo({ top: b.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [logs, reduced]);

  const simulate = async () => {
    if (run === "running") return;
    const id = ++runId.current;
    const alive = () => runId.current === id;
    const started = performance.now();
    let n = 0;
    const log = (step: string, text: string, tone?: "ok" | "bad") =>
      setLogs((l) => [...l, { id: n++, t: performance.now() - started, step, text, tone }]);
    const pause = (ms: number) => wait(reduced ? Math.min(ms, 160) : ms);
    const willFail = fail;

    setRun("running");
    setStatuses(STEPS.map(() => "pending"));
    setTravelling(null);
    setProgress(0);
    setLogs([]);
    log("brújula", p.received);
    await pause(400);

    for (let i = 0; i < count; i++) {
      if (!alive()) return;
      if (i > 0) {
        setTravelling(i - 1);
        setProgress(i / (count - 1));
        await pause(900);
        if (!alive()) return;
        setTravelling(null);
      }
      const step = STEPS[i];
      setStatuses((s) => s.map((v, k) => (k === i ? "active" : v)));
      const lines = willFail && step.failLogs ? step.failLogs : step.logs;
      for (const line of lines) {
        log(step.label, line, line.endsWith("✗") ? "bad" : undefined);
        await pause(560);
        if (!alive()) return;
      }
      const failed = willFail && !!step.failLogs;
      setStatuses((s) => s.map((v, k) => (k === i ? (failed ? "error" : "done") : v)));
      await pause(180);
      if (failed) {
        log("brújula", p.refund, "ok");
        setRun("refunded");
        return;
      }
    }
    if (!alive()) return;
    log("brújula", p.pay, "ok");
    setRun("paid");
  };

  const label = run === "running" ? p.button.running : run === "idle" ? p.button.idle : p.button.again;

  return (
    <div className="border border-white/10 bg-[var(--lb-card)] p-4 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center bg-white text-[var(--lb-ink)]">
            <Px name="bars" size={14} />
          </span>
          <p className="lb-mono truncate text-[13px] text-white">{p.title}</p>
        </div>
        <span
          className={
            "lb-mono inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[11px] " +
            (run === "running"
              ? "border-white/30 text-white"
              : run === "paid"
                ? "border-white bg-white text-[var(--lb-ink)]"
                : run === "refunded"
                  ? "border-white text-white"
                  : "border-white/10 bg-white/[0.04] text-white/50")
          }
        >
          <span className={"size-1.5 " + (run === "running" ? "lb-pulse bg-white" : run === "paid" ? "bg-[var(--lb-ink)]" : run === "refunded" ? "bg-white" : "bg-white/40")} />
          {p.run[run]}
        </span>
      </div>

      {/* nodes, wires and the packet */}
      <div className="relative mt-6 flex items-start px-0.5">
        {STEPS.map((s, i) => (
          <Fragment key={s.id}>
            <Node step={s} status={statuses[i]} words={p.node} />
            {i < count - 1 && <Wire state={statuses[i + 1] !== "pending" ? "done" : travelling === i ? "travel" : "idle"} />}
          </Fragment>
        ))}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[21px] -ml-1.5 size-3 bg-white md:top-[25px]"
          style={{
            left: `calc(${NODE / 2}px + (100% - ${NODE}px) * ${progress})`,
            opacity: run === "running" ? 1 : 0,
            boxShadow: "0 0 0 4px rgba(255,255,255,.12)",
            transition: reduced ? "none" : "left .9s cubic-bezier(.65,0,.35,1), opacity .25s",
          }}
        />
      </div>

      {/* the outcome, in words */}
      <div
        role="status"
        aria-live="polite"
        className={
          "lb-mono mt-5 flex min-h-11 items-center gap-2 border px-3 text-[12.5px] " +
          (run === "paid"
            ? "border-white bg-white text-[var(--lb-ink)]"
            : run === "refunded"
              ? "border-white text-white"
              : "border-white/10 bg-white/[0.03] text-white/45")
        }
      >
        <Px name={run === "paid" ? "check" : run === "refunded" ? "back" : "eye"} size={13} />
        {p.status[run]}
      </div>

      {/* execution log */}
      <div className="mt-3 overflow-hidden border border-white/10 bg-[var(--lb-ink)]">
        <div className="lb-mono flex items-center justify-between border-b border-white/10 px-3 py-2 text-[10.5px] uppercase tracking-[0.12em] text-white/40">
          <span>{p.log}</span>
          <span className="tabular-nums">{p.events(logs.length)}</span>
        </div>
        <div ref={box} role="log" aria-label={p.logLabel} className="lb-mono h-36 overflow-y-auto px-3 py-2.5 text-[11.5px] leading-5">
          {logs.length === 0 && <p className="text-white/35">{p.empty}</p>}
          {logs.map((e) => (
            <p key={e.id} className="lb-in flex gap-2">
              <span className="shrink-0 tabular-nums text-white/30">+{(e.t / 1000).toFixed(1)}s</span>
              <span className={"shrink-0 " + (e.step === "brújula" ? "text-white/45" : "text-white/75")}>{e.step}</span>
              <span className={"min-w-0 " + (e.tone === "bad" ? "text-white underline decoration-dashed underline-offset-4" : e.tone === "ok" ? "font-medium text-white" : "text-white/70")}>{e.text}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={simulate}
          disabled={run === "running"}
          className="lb-mono inline-flex h-11 flex-1 items-center justify-center gap-2 bg-white text-[13px] font-medium text-[var(--lb-ink)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-50"
        >
          <Px name={run === "idle" ? "right" : "back"} size={12} />
          {label}
        </button>
        <label className="lb-mono flex min-h-11 cursor-pointer items-center gap-2.5 text-[12px] text-white/55">
          <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} disabled={run === "running"} className="size-4 accent-white" />
          {p.fail}
        </label>
      </div>
    </div>
  );
}
