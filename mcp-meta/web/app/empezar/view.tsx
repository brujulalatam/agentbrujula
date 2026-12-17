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
const LINK = { fontSize: 13, color: "var(--accent)", textDecoration: "none", display: "inline-block", marginTop: 8 } as const

export function StartView() {
  const { t } = useI18n()
  return (
    <PublicPage label={t("start.label")} title={t("start.title")} intro={t("start.intro")}>
      <ol style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
        <Step num={1} title={t("start.s1.title")} body={t("start.s1.body")}>
          <a href="https://www.freighter.app" {...EXTERNAL} style={LINK}>freighter.app ↗</a>
        </Step>
        <Step num={2} title={t("start.s2.title")} body={t("start.s2.body")} />
        <Step num={3} title={t("start.s3.title")} body={t("start.s3.body")}>
          <a href="https://lab.stellar.org/account/fund" {...EXTERNAL} style={LINK}>
            Stellar Laboratory ↗
          </a>
        </Step>
        <Step num={4} title={t("start.s4.title")} body={t("start.s4.body")} />
        <Step num={5} title={t("start.s5.title")} body={t("start.s5.body")} />
      </ol>

      <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, margin: "0 0 18px" }}>
        {t("start.otherWallets")}
      </p>

      <div
        role="note"
        style={{
          border: "1px solid rgba(245, 158, 11, 0.35)",
          background: "rgba(245, 158, 11, 0.06)",
          borderRadius: 10,
          padding: "14px 16px",
          fontSize: 13,
          color: "var(--text)",
          lineHeight: 1.6,
          marginBottom: 32,
        }}
      >
        {t("start.noSecret")}
      </div>

      <Link href="/agentes" className="btn-primary" style={{ textDecoration: "none", display: "inline-block" }}>
        {t("public.cta.agents")} →
      </Link>
    </PublicPage>
  )
}
