"use client"

/**
 * Header and footer for the public pages: the landing, /empezar, /preguntas
 * and /ofrecer.
 *
 * Issue #2 found the language changing from page to page — the landing in
 * English with no switch, sign-in in Spanish with one. Every public page now
 * carries the same header, so the ES / EN switch is in the same place
 * wherever someone arrives.
 */

import Link from "next/link"
import type { ReactNode } from "react"
import { BrujulaWordmark } from "@/components/logo/BrujulaWordmark"
import { LangSwitch } from "@/components/lang-switch"
import { useI18n, type Key } from "@/lib/i18n"

const LINKS: { href: string; key: Key }[] = [
  { href: "/agentes", key: "public.nav.agents" },
  { href: "/empezar", key: "public.nav.start" },
  { href: "/preguntas", key: "public.nav.faq" },
  { href: "/ofrecer", key: "public.nav.offer" },
]

export function PublicHeader() {
  const { t } = useI18n()
  return (
    <header
      className="app-topbar"
      style={{
        position: "relative",
        zIndex: 2,
        background: "transparent",
        flexWrap: "wrap",
        gap: 12,
        height: "auto",
        minHeight: 68,
      }}
    >
      <Link href="/" aria-label="Brújula" style={{ textDecoration: "none", color: "inherit" }}>
        <BrujulaWordmark height={24} />
      </Link>
      <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
        <nav aria-label={t("public.nav.label")} style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="t-small"
              style={{ color: "var(--muted)", textDecoration: "none" }}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <LangSwitch />
      </div>
    </header>
  )
}

/**
 * A reading page: header, a narrow column with a kicker and a title, footer.
 * Used by /empezar, /preguntas and /ofrecer.
 */
export function PublicPage({
  label,
  title,
  intro,
  children,
}: {
  label: string
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <>
      <PublicHeader />
      <main style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto", padding: "48px 24px 24px" }}>
        <div className="section-label">{`// ${label}`}</div>
        <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1.2, lineHeight: 1.15, color: "var(--text)", margin: "0 0 16px" }}>
          {title}
        </h1>
        {intro && (
          <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.7, margin: "0 0 36px" }}>{intro}</p>
        )}
        {children}
      </main>
      <PublicFooter />
    </>
  )
}

/** A numbered step, for the two how-to pages. */
export function Step({ num, title, body, children }: { num: number; title: string; body: string; children?: ReactNode }) {
  return (
    <li style={{ display: "flex", gap: 16, marginBottom: 26 }}>
      <span
        aria-hidden="true"
        style={{
          flexShrink: 0,
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "2px solid var(--accent)",
          color: "var(--accent)",
          fontFamily: "var(--mono)",
          fontSize: 12,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {num}
      </span>
      <div>
        <h2 style={{ fontSize: 17, fontWeight: 600, color: "var(--text)", margin: "2px 0 6px" }}>{title}</h2>
        <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>{body}</p>
        {children}
      </div>
    </li>
  )
}

export function PublicFooter() {
  const { t } = useI18n()
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        borderTop: "1px solid var(--border)",
        marginTop: 40,
        padding: "28px 24px 40px",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: 18,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <nav aria-label={t("public.nav.label")} style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="t-small"
              style={{ color: "var(--muted)", textDecoration: "none" }}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <p className="t-small" style={{ margin: 0, color: "var(--dim)", maxWidth: 420 }}>
          {t("public.footer.testnet")}
        </p>
      </div>
    </footer>
  )
}
