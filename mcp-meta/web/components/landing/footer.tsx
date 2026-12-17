/* The footer: description, status line, link columns that fold on phones,
   and the BRÚJULA lettering of the brand board set very large at the bottom.
   Adapted from the 21st "Footer with Big Wordmark" (Midnight Lite, MIT).
   The original fades the wordmark with a gradient; here it is solid, cut off
   by the bottom edge instead. clsx, tailwind-merge and lucide are not needed. */

"use client";

import { BrujulaWordmark } from "@/components/logo/BrujulaWordmark";
import { useCopy } from "./copy";
import { Px } from "./ui";

export function Footer() {
  const c = useCopy();
  const COLUMNS = c.footer.columns;
  return (
    <footer className="lb-dark relative overflow-hidden border-t border-white/[0.07] bg-[var(--lb-ink)] pb-[84px] text-white md:pb-0">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 pb-8 pt-14 md:grid-cols-12 md:border-x md:border-white/[0.07] md:px-10 md:pt-20">
        <div className="md:col-span-5">
          <BrujulaWordmark height={30} />
          <p className="mt-6 max-w-[320px] text-[14px] leading-[1.6] text-white/55">{c.footer.about}</p>
          <p className="lb-mono mt-6 inline-flex items-center gap-2 text-[12px] text-white/50">
            <span className="size-2 bg-white" aria-hidden="true" />
            {c.footer.status}
          </p>
        </div>

        {/* desktop: columns */}
        <nav aria-label={c.footer.nav} className="hidden grid-cols-3 gap-8 md:col-span-6 md:col-start-7 md:grid">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="lb-mono text-[11px] uppercase tracking-[0.16em] text-white/40">{col.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-[14px] text-white/60 transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* phones: each column folds; tap a heading to open it */}
        <nav aria-label={c.footer.nav} className="grid border-y border-white/[0.07] md:hidden">
          {COLUMNS.map((col, i) => (
            <details key={col.title} className={"group " + (i ? "border-t border-white/[0.07]" : "")}>
              <summary className="flex h-14 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                <span className="lb-mono text-[12px] uppercase tracking-[0.16em] text-white/55">{col.title}</span>
                <span className="text-white/45 transition-transform duration-300 group-open:rotate-45">
                  <Px name="plus" size={11} />
                </span>
              </summary>
              <ul className="pb-3">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="block py-3 text-[15px] text-white/65">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>

      <div className="lb-mono mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-5 pb-8 text-[12px] text-white/35 sm:flex-row sm:items-center sm:justify-between md:border-x md:border-white/[0.07] md:px-10">
        <p className="tabular-nums">© 2026 Brújula</p>
        <p>{c.footer.rail}</p>
      </div>

      {/* the board's lettering, edge to edge, cut by the bottom edge */}
      <div className="mx-auto max-w-[1200px] overflow-hidden px-5 md:border-x md:border-white/[0.07] md:px-10">
        <BrujulaWordmark mark={false} title="" className="-mb-[1.2%] h-auto w-full" style={{ height: "auto" }} />
      </div>
    </footer>
  );
}
