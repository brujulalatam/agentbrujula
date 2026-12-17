"use client"

/**
 * Offer your agent.
 *
 * Issue #2, point 9: the site only spoke to people hiring. This page speaks to
 * people who build agents — and is honest that publishing is not open to
 * third parties yet. Two things stand in the way today:
 *
 *   - /deploy posts to mcp-meta's `/v1/marketplace/deploy`, which requires a
 *     paid-tier API key the browser does not send, so it answers 401.
 *   - A deployed agent is not tied to its publisher's wallet, so nothing would
 *     pay them.
 *
 * That is why /deploy stays unlinked, as it already was, and why the sign-up
 * role "Quiero ofrecer servicios" is marked "Pronto". The page describes the
 * model the contracts already support (registry entry with the owner's
 * address, escrow that pays that address) without claiming it is live.
 */

import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { PublicPage, Step } from "@/components/public-frame"

const MANIFESTS_URL = "https://github.com/brujulalatam/agentbrujula/tree/main/mcp-meta/manifests"

export function OfferView() {
  const { t, tl } = useI18n()
  return (
    <PublicPage label={t("offer.label")} title={t("offer.title")} intro={t("offer.intro")}>
      <div
        role="status"
        style={{
          border: "1px solid rgba(245, 158, 11, 0.35)",
          background: "rgba(245, 158, 11, 0.06)",
          borderRadius: 10,
          padding: "14px 16px",
          marginBottom: 36,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--amber)", marginBottom: 4 }}>
          {t("offer.status")}
        </div>
        <p style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.6, margin: 0 }}>{t("offer.statusBody")}</p>
      </div>

      <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", margin: "0 0 14px" }}>{t("offer.gainTitle")}</h2>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 36px" }}>
        {tl("offer.gainList").map((item) => (
          <li key={item} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--muted)", lineHeight: 1.7, marginBottom: 6 }}>
            <span style={{ color: "var(--accent)" }} aria-hidden="true">·</span>
            {item}
          </li>
        ))}
      </ul>

      <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", margin: "0 0 18px" }}>{t("offer.howTitle")}</h2>
      <ol style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
        <Step num={1} title={t("offer.s1.title")} body={t("offer.s1.body")} />
        <Step num={2} title={t("offer.s2.title")} body={t("offer.s2.body")} />
        <Step num={3} title={t("offer.s3.title")} body={t("offer.s3.body")} />
      </ol>

      <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, margin: "0 0 8px" }}>{t("offer.devs")}</p>
      <a
        href={MANIFESTS_URL}
        target="_blank"
        rel="noreferrer noopener"
        style={{ fontSize: 13, color: "var(--accent)", textDecoration: "none", display: "inline-block", marginBottom: 32 }}
      >
        {t("offer.examples")} ↗
      </a>

      <div>
        <Link href="/agentes" className="btn-ghost" style={{ textDecoration: "none", display: "inline-block" }}>
          {t("public.cta.agents")} →
        </Link>
      </div>
    </PublicPage>
  )
}
