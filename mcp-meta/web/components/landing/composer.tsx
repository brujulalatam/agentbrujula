"use client";

/* Where the visitor writes what they need.
   Adapted from the 21st "AI Prompt Input Box" (Mosaic Kit): the placeholder
   that types example requests, the chips as a radio group, Enter to send and
   Shift + Enter for a new line, the shake when it is sent empty. gsap, the
   glass sheen and the fake "build" are gone; sending keeps the request and
   opens the catalogue. Two shapes: a card (hero, desktop) and a bar pinned
   to the bottom of the phone. */

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCopy } from "./copy";
import { Px, type IconName } from "./ui";

export type Chip = { label: string; icon: IconName };

function useTyped(active: boolean, examples: readonly string[]) {
  const [typed, setTyped] = useState(examples[0]);
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let n = 0;
    let back = false;
    let id = 0;
    const tick = () => {
      const full = examples[i % examples.length];
      if (!back) {
        n++;
        setTyped(full.slice(0, n));
        if (n >= full.length) {
          back = true;
          id = window.setTimeout(tick, 2200);
          return;
        }
        id = window.setTimeout(tick, 28 + Math.random() * 36);
      } else {
        n = Math.max(0, n - 3);
        setTyped(full.slice(0, n));
        if (n === 0) {
          back = false;
          i++;
          id = window.setTimeout(tick, 380);
          return;
        }
        id = window.setTimeout(tick, 14);
      }
    };
    n = 0;
    setTyped(examples[0]);
    id = window.setTimeout(tick, 900);
    return () => window.clearTimeout(id);
  }, [active, examples]);
  return typed;
}

function useSend() {
  const router = useRouter();
  return (prompt: string, chip?: string) => {
    try {
      sessionStorage.setItem("brujula:pedido", JSON.stringify({ prompt, chip }));
    } catch {
      /* private mode: the request is simply not kept */
    }
    router.push("/agentes");
  };
}

/* `onSend` keeps the request on the page (the app); without it the request opens the catalogue. */
export function ComposerCard({ chips, onSend }: { chips: Chip[]; onSend?: (prompt: string, chip?: string) => void }) {
  const id = useId();
  const input = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [chip, setChip] = useState(0);
  const [focused, setFocused] = useState(false);
  const [nudge, setNudge] = useState(false);
  const c = useCopy();
  const typed = useTyped(!focused && !text, c.composer.examples);
  const send = useSend();

  const submit = (e?: { preventDefault: () => void }) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t) {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 450);
      input.current?.focus();
      return;
    }
    if (onSend) {
      onSend(t, chips[chip]?.label);
      setText("");
      return;
    }
    send(t, chips[chip]?.label);
  };

  return (
    <form
      onSubmit={submit}
      aria-label={c.composer.form}
      className={"border border-white/12 bg-[var(--lb-card)] p-4 transition-colors focus-within:border-white/35 md:p-5 " + (nudge ? "lb-nudge" : "")}
    >
      <div className="relative">
        <label htmlFor={id} className="sr-only">
          {c.composer.field}
        </label>
        <textarea
          ref={input}
          id={id}
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
          }}
          className="lb-mono block min-h-[52px] w-full resize-none bg-transparent text-[15px] leading-[1.55] text-white outline-none"
        />
        {!text && (
          <span aria-hidden="true" className="lb-mono pointer-events-none absolute inset-0 line-clamp-2 text-[15px] leading-[1.55] text-white/35">
            {focused ? c.composer.focused : typed}
            {!focused && <i className="lb-caret ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[3px] bg-white/70" />}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div role="radiogroup" aria-label={c.composer.kind} className="flex flex-wrap gap-1.5">
          {chips.map((chipItem, i) => (
            <button
              key={chipItem.label}
              type="button"
              role="radio"
              aria-checked={chip === i}
              onClick={() => setChip(i)}
              className={
                "lb-mono inline-flex h-8 items-center gap-1.5 border px-3 text-[12px] transition-colors " +
                (chip === i ? "border-white bg-white text-[var(--lb-ink)]" : "border-white/12 text-white/60 hover:border-white/30 hover:text-white")
              }
            >
              <Px name={chipItem.icon} size={11} />
              {chipItem.label}
            </button>
          ))}
        </div>
        <button
          type="submit"
          aria-label={c.composer.send}
          className={"grid size-10 shrink-0 place-items-center bg-white text-[var(--lb-ink)] transition-opacity hover:opacity-90 active:opacity-75 " + (text ? "" : "opacity-70")}
        >
          <Px name="up" size={14} />
        </button>
      </div>
    </form>
  );
}

/* The bottom bar, pinned to the bottom of the phone. Square, in brand black. */
export function ComposerBar() {
  const id = useId();
  const [text, setText] = useState("");
  const send = useSend();
  const c = useCopy();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send(text.trim() || "");
      }}
      className="fixed inset-x-3 bottom-3 z-40 flex h-[60px] items-center gap-2 border border-white/12 bg-[var(--lb-ink)] px-2 shadow-[0_12px_32px_rgba(0,0,11,.3)] md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href="/agentes" aria-label={c.composer.allAgents} className="grid size-11 shrink-0 place-items-center border border-white/10 bg-white/[0.05] text-white">
        <Px name="plus" size={13} />
      </a>
      <label htmlFor={id} className="sr-only">
        {c.composer.form}
      </label>
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={c.composer.bar}
        className="lb-mono min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-white/40"
      />
      <button type="submit" aria-label={c.composer.sendShort} className="grid size-11 shrink-0 place-items-center bg-white text-[var(--lb-ink)]">
        <Px name="up" size={14} />
      </button>
    </form>
  );
}
