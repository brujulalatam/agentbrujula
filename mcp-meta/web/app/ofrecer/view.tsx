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
      <div role="status" className="mb-12 border border-dashed border-[var(--lb-ink)]/40 bg-white px-4 py-3.5">
        <p className="lb-mono text-[11px] uppercase tracking-[0.14em]">
          <span aria-hidden="true">□ </span>
          {t("offer.status")}
        </p>
        <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--lb-ink)]/75">{t("offer.statusBody")}</p>
      </div>

      <h2 className="mb-4 text-[22px] font-medium tracking-[-0.015em]">{t("offer.gainTitle")}</h2>
      <ul className="mb-12 grid list-none border-y border-[var(--lb-ink)]/10 p-0">
        {tl("offer.gainList").map((item, i) => (
          <li
            key={item}
            className={"flex gap-3 py-3 text-[15px] leading-[1.6] text-[var(--lb-ink)]/70 " + (i ? "border-t border-[var(--lb-ink)]/10" : "")}
          >
            <span className="lb-mono text-[var(--lb-ink)]" aria-hidden="true">+</span>
            {item}
          </li>
        ))}
      </ul>

      <h2 className="mb-6 text-[22px] font-medium tracking-[-0.015em]">{t("offer.howTitle")}</h2>
      <ol className="mb-10 list-none p-0">
        <Step num={1} title={t("offer.s1.title")} body={t("offer.s1.body")} />
        <Step num={2} title={t("offer.s2.title")} body={t("offer.s2.body")} />
        <Step num={3} title={t("offer.s3.title")} body={t("offer.s3.body")} />
      </ol>

      <p className="mb-2 text-[14px] leading-[1.6] text-[var(--lb-ink)]/60">{t("offer.devs")}</p>
      <a
        href={MANIFESTS_URL}
        target="_blank"
        rel="noreferrer noopener"
        className="lb-mono mb-10 inline-block text-[12.5px] underline underline-offset-4 hover:no-underline"
      >
        {t("offer.examples")} ↗
      </a>

      <div>
        <Link
          href="/agentes"
          className="lb-mono inline-flex h-12 items-center gap-2 border border-[var(--lb-ink)] px-6 text-[13px] hover:bg-[var(--lb-ink)] hover:text-white"
        >
          {t("public.cta.agents")} →
        </Link>
      </div>
    </PublicPage>
  )
}
