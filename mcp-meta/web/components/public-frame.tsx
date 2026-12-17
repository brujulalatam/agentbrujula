"use client"

/**
 * Header and footer for the reading pages: /empezar, /preguntas, /ofrecer.
 *
 * The landing's own frame, so moving between them does not change the site:
 * an ink band with the BRÚJULA lettering, mono links and the ES / EN switch
 * on top; the reading column on paper; the landing's footer, with the large
 * lettering, at the bottom. Square everywhere.
 */

import Link from "next/link"
import { useState, type ReactNode } from "react"
import { BrujulaWordmark } from "@/components/logo/BrujulaWordmark"
import { BrandLines } from "@/components/logo/BrandLines"
import { LangSwitch } from "@/components/lang-switch"
import { Footer } from "@/components/landing/footer"
import { LB_CSS } from "@/components/landing/landing"
import { Px } from "@/components/landing/ui"
import { useI18n, type Key } from "@/lib/i18n"

const LINKS: { href: string; key: Key }[] = [
  { href: "/agentes", key: "public.nav.agents" },
  { href: "/empezar", key: "public.nav.start" },
  { href: "/preguntas", key: "public.nav.faq" },
  { href: "/ofrecer", key: "public.nav.offer" },
]

export function PublicHeader() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  return (
    <header className="is-dark lb-dark relative z-10 border-b border-white/[0.07] bg-[var(--lb-ink)] text-white">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 md:border-x md:border-white/[0.07] md:px-10">
        <Link href="/" aria-label="Brújula" className="text-white">
          <BrujulaWordmark height={20} title="" />
        </Link>
        <nav
          aria-label={t("public.nav.label")}
          className="lb-mono hidden items-center gap-7 text-[11px] uppercase tracking-[0.16em] text-white/55 lg:flex"
        >
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch />
          <Link
            href="/login"
            className="lb-mono hidden h-9 items-center px-3.5 text-[12px] text-white/70 hover:text-white sm:inline-flex"
          >
            {t("auth.enter")}
          </Link>
          <Link
            href="/agentes"
            className="lb-mono hidden h-9 items-center bg-white px-4 text-[12px] text-[var(--lb-ink)] hover:opacity-90 sm:inline-flex"
          >
            {t("public.cta.agents")}
          </Link>
          <button
            type="button"
            aria-label={t("public.nav.label")}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center border border-white/15 text-white lg:hidden"
          >
            <Px name={open ? "cross" : "menu"} size={13} />
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label={t("public.nav.label")} className="grid border-t border-white/[0.07] lg:hidden">
          {[...LINKS, { href: "/login", key: "auth.enter" as Key }].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={
                "lb-mono flex h-12 items-center justify-between px-5 text-[13px] text-white/85 hover:bg-white/[0.06] " +
                (i ? "border-t border-white/[0.07]" : "")
              }
            >
              {t(l.key)} <Px name="right" size={10} className="text-white/35" />
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

/**
 * A reading page: the ink header, a title band, a narrow column on paper,
 * the footer. Used by /empezar, /preguntas and /ofrecer.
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
    <div className="lb-root min-h-screen bg-[var(--lb-paper)] text-[var(--lb-ink)]" style={{ fontFamily: "var(--lb-sans)" }}>
      <style>{LB_CSS}</style>
      <PublicHeader />
      <section className="lb-dark relative overflow-hidden bg-[var(--lb-ink)] text-white">
        <BrandLines corners="br" className="hidden text-white opacity-50 md:block" />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-12 md:border-x md:border-white/[0.07] md:px-10 md:pb-16 md:pt-20">
          <p className="lb-mono text-[11px] uppercase tracking-[0.16em] text-white/45">[ ] {label}</p>
          <h1
            className="lb-h1 mt-4 max-w-[760px] text-[30px] leading-[1.1] tracking-[-0.03em] md:text-[52px] md:leading-[1.04]"
            style={{ textWrap: "balance" }}
          >
            {title}
          </h1>
          {intro && <p className="mt-5 max-w-[620px] text-[15px] leading-[1.6] text-white/60 md:text-[17px]">{intro}</p>}
        </div>
      </section>
      <main className="mx-auto max-w-[1200px] md:border-x md:border-[var(--lb-ink)]/[0.08]">
        <div className="mx-auto max-w-[760px] px-5 py-12 md:py-16">{children}</div>
      </main>
      <Footer />
    </div>
  )
}

/** A numbered step, for the two how-to pages: a square number, a hairline. */
export function Step({ num, title, body, children }: { num: number; title: string; body: string; children?: ReactNode }) {
  return (
    <li className="grid grid-cols-[40px_1fr] gap-4 border-t border-[var(--lb-ink)]/10 py-6 first:border-t-0 first:pt-0">
      <span
        aria-hidden="true"
        className="lb-mono grid size-10 place-items-center bg-[var(--lb-ink)] text-[13px] tabular-nums text-white"
      >
        {String(num).padStart(2, "0")}
      </span>
      <div>
        <h2 className="text-[18px] font-medium leading-snug tracking-[-0.01em] text-[var(--lb-ink)]">{title}</h2>
        <p className="mt-2 text-[15px] leading-[1.65] text-[var(--lb-ink)]/65">{body}</p>
        {children}
      </div>
    </li>
  )
}

/** Kept for pages that only need the footer. */
export function PublicFooter() {
  return <Footer />
}
