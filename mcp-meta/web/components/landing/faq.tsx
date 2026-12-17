"use client";

/* Questions, answered.
   Adapted from the 21st "Accordion" (ddoemonn): one panel open at a time,
   arrow keys / Home / End move between questions, closed panels are inert.
   The spring from motion/react becomes a CSS grid-rows transition, and the
   panel takes the light band's colours. The answers are the real ones from
   /preguntas (lib/i18n), so nothing here is invented. */

import { useId, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useCopy } from "./copy";
import { Heading, Label, Px } from "./ui";

const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function Faq() {
  const { t } = useI18n();
  const c = useCopy();
  const base = useId();
  const [open, setOpen] = useState<number | null>(1);
  const heads = useRef(new Map<number, HTMLButtonElement>());

  const move = (from: number, to: "next" | "prev" | "first" | "last") => {
    const at = IDS.indexOf(from);
    const n = to === "first" ? 0 : to === "last" ? IDS.length - 1 : (at + (to === "next" ? 1 : -1) + IDS.length) % IDS.length;
    heads.current.get(IDS[n])?.focus();
  };

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-4">
        <Label n="05" tone="light">
          {c.faq.label}
        </Label>
        <Heading a={c.faq.a} b={c.faq.b} tone="light" className="mt-4" />
        <p className="mt-4 max-w-xs text-[14px] leading-[1.6] text-black/55">{c.faq.body}</p>
        <a href="/preguntas" className="lb-mono mt-6 inline-flex h-9 items-center gap-2 border border-black/15 bg-white px-3.5 text-[12px] text-black/75 hover:border-[var(--lb-ink)]">
          <span className="text-[var(--lb-ink)]">$</span> {c.faq.all}
          <Px name="right" size={10} />
        </a>
      </div>

      <div className="divide-y divide-black/10 border border-black/10 bg-white md:col-span-8">
        {IDS.map((n) => {
          const on = open === n;
          const hid = `${base}-h${n}`;
          const pid = `${base}-p${n}`;
          return (
            <div key={n}>
              <h3>
                <button
                  ref={(el) => {
                    if (el) heads.current.set(n, el);
                    else heads.current.delete(n);
                  }}
                  id={hid}
                  type="button"
                  aria-expanded={on}
                  aria-controls={pid}
                  onClick={() => setOpen(on ? null : n)}
                  onKeyDown={(e) => {
                    const k = { ArrowDown: "next", ArrowUp: "prev", Home: "first", End: "last" } as const;
                    const to = k[e.key as keyof typeof k];
                    if (to) {
                      e.preventDefault();
                      move(n, to);
                    }
                  }}
                  className="flex w-full items-center gap-4 px-4 py-4 text-left outline-none transition-colors hover:bg-black/[0.025] focus-visible:bg-black/[0.05] md:px-5"
                >
                  <span className="lb-mono w-6 shrink-0 text-[11px] tabular-nums text-black/35">{String(n).padStart(2, "0")}</span>
                  <span className={"min-w-0 flex-1 text-[14.5px] leading-snug " + (on ? "text-[var(--lb-ink)]" : "text-black/75")} style={{ fontFamily: "var(--lb-sans)", fontWeight: 500 }}>
                    {t(`faq.q${n}` as never)}
                  </span>
                  <span className={"grid size-6 shrink-0 place-items-center text-black/50 transition-transform duration-300 " + (on ? "rotate-45" : "")}>
                    <Px name="plus" size={11} />
                  </span>
                </button>
              </h3>
              <div className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.23,1,.32,1)]" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                <div id={pid} role="region" aria-labelledby={hid} inert={!on} className="overflow-hidden">
                  <p className="px-4 pb-5 pl-14 text-[13.5px] leading-[1.65] text-black/60 md:px-5 md:pl-[60px]">{t(`faq.a${n}` as never)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
