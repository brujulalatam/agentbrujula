"use client"

/**
 * Frequently asked questions.
 *
 * Issue #2, point 8: the site had no FAQ, terms or contact. This covers the
 * questions whose answers are facts about the system today. Contact and terms
 * are not here because they need decisions (which channel, what terms) that
 * have not been made yet; inventing either would be worse than leaving it out.
 *
 * Answers about the check mirror `verify_delivery` in
 * agent/src/research_agent/evidence.py. If that changes, so must these.
 */

import Link from "next/link"
import { useI18n, type Key } from "@/lib/i18n"
import { PublicPage } from "@/components/public-frame"

const QUESTIONS: { q: Key; a: Key; more?: string }[] = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2", more: "/agentes" },
  { q: "faq.q3", a: "faq.a3", more: "/empezar" },
  { q: "faq.q4", a: "faq.a4" },
  { q: "faq.q5", a: "faq.a5", more: "/#que-revisamos" },
  { q: "faq.q6", a: "faq.a6" },
  { q: "faq.q7", a: "faq.a7" },
  { q: "faq.q8", a: "faq.a8", more: "/empezar" },
  { q: "faq.q9", a: "faq.a9", more: "/ofrecer" },
  { q: "faq.q10", a: "faq.a10", more: "/#verificar" },
]

export function FaqView() {
  const { t } = useI18n()
  return (
    <PublicPage label={t("faq.label")} title={t("faq.title")} intro={t("faq.intro")}>
      <div className="border-b border-[var(--lb-ink)]/10">
        {QUESTIONS.map(({ q, a, more }, i) => (
          <details key={q} className="group border-t border-[var(--lb-ink)]/10" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start gap-4 py-5 [&::-webkit-details-marker]:hidden">
              <span className="lb-mono mt-1 w-7 shrink-0 text-[11px] tabular-nums text-[var(--lb-ink)]/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="flex-1 text-[17px] font-medium leading-snug tracking-[-0.01em]">{t(q)}</h2>
              <span className="lb-mono mt-0.5 text-[16px] leading-none text-[var(--lb-ink)]/50 group-open:hidden" aria-hidden="true">+</span>
              <span className="lb-mono mt-0.5 hidden text-[16px] leading-none text-[var(--lb-ink)]/50 group-open:inline" aria-hidden="true">−</span>
            </summary>
            <div className="pb-6 pl-11 pr-8">
              <p className="text-[15px] leading-[1.7] text-[var(--lb-ink)]/70">{t(a)}</p>
              {more && (
                <Link href={more} className="lb-mono mt-3 inline-block text-[12.5px] underline underline-offset-4 hover:no-underline">
                  {t("faq.more")} →
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </PublicPage>
  )
}
