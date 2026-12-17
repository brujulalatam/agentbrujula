"use client"

/**
 * Getting started on testnet.
 *
 * Issue #2, point 7: the landing said "STELLAR TESTNET" and nothing else, so
 * a visitor without a wallet or USDC had no way in.
 *
 * Note what this does NOT tell people to do: get USDC from a public faucet.
 * Brújula's test USDC is its own asset, issued by the orchestrator, and
 * `/api/prepare-wallet` adds the trustline and mints it the first time someone
 * hires. Circle's testnet USDC would not work here.
 */

import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { PublicPage, Step } from "@/components/public-frame"

const EXTERNAL = { target: "_blank", rel: "noreferrer noopener" } as const
const LINK = "lb-mono mt-3 inline-flex items-center gap-1.5 text-[12.5px] text-[var(--lb-ink)] underline underline-offset-4 hover:no-underline"

export function StartView() {
  const { t } = useI18n()
  return (
    <PublicPage label={t("start.label")} title={t("start.title")} intro={t("start.intro")}>
      <ol className="mb-10 list-none p-0">
        <Step num={1} title={t("start.s1.title")} body={t("start.s1.body")}>
          <a href="https://www.freighter.app" {...EXTERNAL} className={LINK}>freighter.app ↗</a>
        </Step>
        <Step num={2} title={t("start.s2.title")} body={t("start.s2.body")} />
        <Step num={3} title={t("start.s3.title")} body={t("start.s3.body")}>
          <a href="https://lab.stellar.org/account/fund" {...EXTERNAL} className={LINK}>
            Stellar Laboratory ↗
          </a>
        </Step>
        <Step num={4} title={t("start.s4.title")} body={t("start.s4.body")} />
        <Step num={5} title={t("start.s5.title")} body={t("start.s5.body")} />
      </ol>

      <p className="mb-5 text-[14px] leading-[1.6] text-[var(--lb-ink)]/60">{t("start.otherWallets")}</p>

      <div role="note" className="mb-10 border border-[var(--lb-ink)] border-l-4 bg-white px-4 py-3.5 text-[14px] leading-[1.6]">
        <span className="lb-mono mr-2 text-[11px] uppercase tracking-[0.14em]">■</span>
        {t("start.noSecret")}
      </div>

      <Link
        href="/agentes"
        className="lb-mono inline-flex h-12 items-center gap-2 bg-[var(--lb-ink)] px-6 text-[13px] text-white hover:opacity-90"
      >
        {t("public.cta.agents")} →
      </Link>
    </PublicPage>
  )
}
