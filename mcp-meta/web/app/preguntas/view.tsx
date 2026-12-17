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
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {QUESTIONS.map(({ q, a, more }) => (
          <section key={q} style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
            <h2 style={{ fontSize: 17, fontWeight: 600, color: "var(--text)", margin: "0 0 8px" }}>{t(q)}</h2>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>{t(a)}</p>
            {more && (
              <Link
                href={more}
                style={{ fontSize: 13, color: "var(--accent)", textDecoration: "none", display: "inline-block", marginTop: 8 }}
              >
                {t("faq.more")} →
              </Link>
            )}
          </section>
        ))}
      </div>
    </PublicPage>
  )
}
