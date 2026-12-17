"use client";

/**
 * The landing.
 *
 * Rewritten for issue #2, a first-time visitor's account of what stopped
 * them. What changed and why:
 *
 *   - It speaks through the dictionary now (`landing.*`), in Spanish by
 *     default with the same ES / EN switch as every other page. It used to be
 *     the one page in English with no switch.
 *   - It tells one story — hire AI agents, get your money back if they do not
 *     deliver — the same one the sign-in pages tell.
 *   - "Browse" means browse: the catalogue is public, so both calls to action
 *     go to /agentes, and the wallet is asked for only when hiring.
 *   - Plain words up top ("protected payment"); Soroban, x402, keypairs and
 *     contract addresses moved down to "verify it yourself".
 *   - It says what the check before payment does and does not look at.
 *
 * Left as they were, on purpose, until they are decided separately: the agent
 * count in the agents heading and the price on the showcase card.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { getSessionAddress } from "@/lib/account";
import { getAgentCard } from "@/lib/api";
import { useI18n, type Key } from "@/lib/i18n";
import { NeuralCanvas } from "@/components/neural-bg/NeuralCanvas";
import { CompassScroll } from "@/components/compass/CompassScroll";
import { PublicFooter, PublicHeader } from "@/components/public-frame";

/** Price unchanged for now — see the note at the top of the file. */
const SHOWCASE_PRICE = "0.10";

const STEPS: { num: string; title: Key; desc: Key }[] = [
  { num: "01", title: "landing.how.s1.title", desc: "landing.how.s1.desc" },
  { num: "02", title: "landing.how.s2.title", desc: "landing.how.s2.desc" },
  { num: "03", title: "landing.how.s3.title", desc: "landing.how.s3.desc" },
  { num: "04", title: "landing.how.s4.title", desc: "landing.how.s4.desc" },
  { num: "05", title: "landing.how.s5.title", desc: "landing.how.s5.desc" },
];

const ONCHAIN_CONTRACTS: { label: Key; desc: Key; address: string }[] = [
  {
    label: "landing.verify.c1.label",
    desc: "landing.verify.c1.desc",
    address: "CAMPNA3TNE23UYM5WSTXHQWA5HGU7HL6M2T64R5VNQT5PJS6UBIXOCCO",
  },
  {
    label: "landing.verify.c2.label",
    desc: "landing.verify.c2.desc",
    address: "CARJRAXMYOM7TNNCR2K4OVZTO6BYUTUIW5AB2ZHDSF5UZXBSWU7YZQBW",
  },
  {
    label: "landing.verify.c3.label",
    desc: "landing.verify.c3.desc",
    address: "CA6CNNWPEP7CIOQA2YOQ425O6BVU6JUVY4375MBCO6D4FRXGN2ZCPHD2",
  },
];

const H2 = {
  fontSize: 38,
  fontWeight: 700,
  letterSpacing: -1.3,
  color: "var(--text)",
  lineHeight: 1.15,
} as const;

const BODY = {
  fontSize: 14,
  color: "var(--muted)",
  maxWidth: 620,
  lineHeight: 1.7,
  textAlign: "justify",
  hyphens: "none",
  wordBreak: "normal",
  overflowWrap: "normal",
} as const;

const CARD = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  padding: 18,
} as const;

export default function HomePage() {
  const { t, tl } = useI18n();
  const [signedIn, setSignedIn] = useState(false);
  const [skillCount, setSkillCount] = useState(0);

  /**
   * The landing never redirects.
   *
   * It used to: if `localStorage` held a wallet address it replaced itself
   * with the app. Two things were wrong with that. The small one is that a
   * public page you cannot look at while signed in is a page you cannot
   * show anyone. The large one is that signing out left that key behind, so
   * the landing bounced you to the app, the app bounced you to sign-up, and
   * the way back here bounced you again — a loop with no exit.
   *
   * Now it only *asks* whether there is a session, and only to choose the
   * label on the button: both labels go to the same place.
   */
  useEffect(() => {
    let cancelled = false;
    getSessionAddress()
      .then((address) => !cancelled && setSignedIn(!!address))
      .catch(() => {});
    getAgentCard().then((c) => !cancelled && setSkillCount(c.skills?.length || 0)).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <NeuralCanvas />
      <PublicHeader />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        {/* HERO — two columns on desktop, the compass anchored on the right
            at its original size. No scroll-following: the compass belongs to
            the hero, not to the rest of the page. */}
        <section
          className="grid grid-cols-1 items-center gap-10 md:grid-cols-2"
          style={{ paddingTop: 72, paddingBottom: 96 }}
        >
          <div style={{ textAlign: "left" }}>
            {/* The badge says *test money*, not just "testnet": the second
                word means nothing to most visitors, and it links to the
                guide that explains it. */}
            <Link
              href="/empezar"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                background: "rgba(59, 130, 246, 0.08)",
                border: "1px solid rgba(59, 130, 246, 0.2)",
                borderRadius: 20,
                marginBottom: 24,
                textDecoration: "none",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--accent)",
                  animation: "pulse-dot 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "var(--mono)",
                  color: "var(--accent)",
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                }}
              >
                {t("landing.badge")}
              </span>
            </Link>

            {/* Sized so each of the three lines fits the ~406px column in
                both languages. Measured: the longest, "you get your money
                back.", is ~11.1 font-sizes wide, so 35px is the top; at 44px
                the Spanish "IA." fell onto a line of its own. */}
            <h1
              style={{
                fontSize: "clamp(24px, 7.4vw, 35px)",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.08,
                marginBottom: 20,
                color: "var(--text)",
              }}
            >
              {t("landing.heroA")}
              <br />
              {t("landing.heroB")}
              <br />
              {t("landing.heroC")}
            </h1>

            <p style={{ ...BODY, fontSize: 16, lineHeight: 1.6, marginBottom: 12, textJustify: "inter-word" }}>
              {t("landing.heroIntro")}
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              {/* Primary: the catalogue, for everyone. It used to send a
                  visitor with no session to sign in, which contradicted
                  "free to browse" one line below it. */}
              <Link
                href="/agentes"
                className="btn-primary"
                style={{ fontSize: 14, padding: "14px 36px", textDecoration: "none" }}
              >
                {signedIn ? t("landing.ctaApp") : t("landing.ctaBrowse")}
              </Link>
              <a
                href="#how-it-works"
                className="btn-ghost"
                style={{ fontSize: 14, padding: "14px 36px", textDecoration: "none" }}
              >
                {t("landing.ctaHow")}
              </a>
            </div>
            <p style={{ fontSize: 12, color: "var(--dim)", marginTop: 14, maxWidth: 460 }}>
              {t("landing.freeToBrowse")}
            </p>

            {skillCount > 0 && (
              <p style={{ fontSize: 12, fontFamily: "var(--mono)", color: "var(--dim)", marginTop: 20 }}>
                {t("landing.skillsAvailable", { count: skillCount })}
              </p>
            )}
          </div>

          <div>
            <CompassScroll />
          </div>
        </section>

        {/* PROBLEM */}
        <section style={{ paddingTop: 88, paddingBottom: 88 }}>
          <div className="section-label">{`// ${t("landing.problem.label")}`}</div>
          <h2 style={{ ...H2, marginBottom: 18 }}>
            {t("landing.problem.titleA")}{" "}
            <span className="text-gradient">{t("landing.problem.titleHighlight")}</span>{" "}
            {t("landing.problem.titleB")}
          </h2>
          <p style={{ ...BODY, lineHeight: 1.75 }}>{t("landing.problem.body")}</p>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" style={{ paddingTop: 88, paddingBottom: 88, scrollMarginTop: 80 }}>
          <div className="section-label">{`// ${t("landing.how.label")}`}</div>
          <h2 style={{ ...H2, marginBottom: 12 }}>
            {t("landing.how.titleA")}{" "}
            <span className="text-gradient">{t("landing.how.titleHighlight")}</span>.
          </h2>
          <p style={{ ...BODY, marginBottom: 40 }}>{t("landing.how.intro")}</p>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginTop: 28,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 12,
                left: 40,
                right: 40,
                height: 1,
                background: "var(--border)",
              }}
            />

            {STEPS.map((s) => (
              <div
                key={s.num}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  flex: 1,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: "var(--surface)",
                    border: "2px solid var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 10,
                    fontSize: 9,
                    fontWeight: 700,
                    fontFamily: "var(--mono)",
                    color: "var(--accent)",
                  }}
                >
                  {s.num}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)", marginBottom: 4, textAlign: "center" }}>
                  {t(s.title)}
                </div>
                <p
                  style={{
                    fontSize: 10,
                    color: "var(--dim)",
                    lineHeight: 1.5,
                    textAlign: "center",
                    maxWidth: 130,
                  }}
                >
                  {t(s.desc)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT WE CHECK — what the check before payment looks at, and what it
            does not. Mirrors `verify_delivery` in
            agent/src/research_agent/evidence.py. */}
        <section id="que-revisamos" style={{ paddingTop: 88, paddingBottom: 88, scrollMarginTop: 80 }}>
          <div className="section-label">{`// ${t("landing.check.label")}`}</div>
          <h2 style={{ ...H2, marginBottom: 18 }}>{t("landing.check.title")}</h2>
          <p style={{ ...BODY, marginBottom: 14 }}>{t("landing.check.intro")}</p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", maxWidth: 620 }}>
            {tl("landing.check.list").map((item) => (
              <li key={item} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--text)", lineHeight: 1.7 }}>
                <span style={{ color: "var(--green)" }} aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <div style={{ ...CARD, maxWidth: 620 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 6 }}>
              {t("landing.check.notTitle")}
            </div>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, margin: "0 0 10px" }}>
              {t("landing.check.not")}
            </p>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, margin: "0 0 10px" }}>
              {t("landing.check.refund")}
            </p>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>
              {t("landing.check.noClaim")}
            </p>
          </div>
        </section>

        {/* AGENTS */}
        <section style={{ paddingTop: 88, paddingBottom: 88 }}>
          <div className="section-label">{`// ${t("landing.agents.label")}`}</div>
          <h2 style={{ ...H2, marginBottom: 12 }}>
            <span className="text-gradient">{t("landing.agents.titleHighlight")}</span>
            {t("landing.agents.titleRest")}
          </h2>
          <p style={{ ...BODY, marginBottom: 32 }}>{t("landing.agents.intro")}</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12, maxWidth: 420 }}>
            <div style={CARD}>
              <div
                style={{
                  fontSize: 10,
                  fontFamily: "var(--mono)",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  color: "var(--accent)",
                  marginBottom: 8,
                }}
              >
                {t("landing.agents.researchType")}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 8 }}>
                {t("landing.agents.researchTitle")}
              </div>
              <p style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.6, marginBottom: 12 }}>
                {t("landing.agents.researchDesc")}
              </p>
              <div style={{ fontSize: 12, fontFamily: "var(--mono)", fontWeight: 600, color: "var(--text)" }}>
                {SHOWCASE_PRICE} USDC
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 28 }}>
            <Link
              href="/agentes"
              style={{
                fontSize: 13,
                fontFamily: "var(--mono)",
                color: "var(--accent)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {t("landing.agents.browseAll")}
              {skillCount > 0 && <span style={{ color: "var(--dim)" }}>({skillCount})</span>}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* GETTING STARTED + OFFER YOUR AGENT — the two questions the issue
            asked that the page had no answer for: "how do I start with no
            wallet and no USDC?" and "what if I want to offer my agent?". */}
        <section
          style={{
            paddingTop: 88,
            paddingBottom: 88,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          <div style={{ ...CARD, padding: 24 }}>
            <div className="section-label">{`// ${t("landing.start.label")}`}</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--text)", margin: "0 0 10px" }}>
              {t("landing.start.title")}
            </h3>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65, margin: "0 0 16px" }}>
              {t("landing.start.body")}
            </p>
            <Link href="/empezar" style={{ fontSize: 13, color: "var(--accent)", textDecoration: "none" }}>
              {t("landing.start.cta")} →
            </Link>
          </div>
          <div style={{ ...CARD, padding: 24 }}>
            <div className="section-label">{`// ${t("landing.offer.label")}`}</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--text)", margin: "0 0 10px" }}>
              {t("landing.offer.title")}
            </h3>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65, margin: "0 0 16px" }}>
              {t("landing.offer.body")}
            </p>
            <Link href="/ofrecer" style={{ fontSize: 13, color: "var(--accent)", textDecoration: "none" }}>
              {t("landing.offer.cta")} →
            </Link>
          </div>
        </section>

        {/* VERIFY IT YOURSELF — where the technical vocabulary lives now, for
            the people it actually helps. */}
        <section id="verificar" style={{ paddingTop: 88, paddingBottom: 88, scrollMarginTop: 80 }}>
          <div className="section-label">{`// ${t("landing.verify.label")}`}</div>
          <h2 style={{ ...H2, marginBottom: 12 }}>
            {t("landing.verify.titleA")}{" "}
            <span className="text-gradient">{t("landing.verify.titleHighlight")}</span>
            {t("landing.verify.titleB")}
          </h2>
          <p style={{ ...BODY, marginBottom: 12 }}>{t("landing.verify.body")}</p>
          <p style={{ ...BODY, fontSize: 12, color: "var(--dim)", fontFamily: "var(--mono)", marginBottom: 24 }}>
            {t("landing.verify.tech")}
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            {ONCHAIN_CONTRACTS.map((c) => (
              <a
                key={c.address}
                href={`https://stellar.expert/explorer/testnet/contract/${c.address}`}
                target="_blank"
                rel="noreferrer noopener"
                style={{ ...CARD, textDecoration: "none", display: "block", transition: "border-color 0.2s" }}
              >
                <div style={{ fontSize: 12, fontFamily: "var(--mono)", color: "var(--accent)", marginBottom: 6 }}>
                  {t(c.label)}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    fontFamily: "var(--mono)",
                    color: "var(--dim)",
                    marginBottom: 10,
                    wordBreak: "break-all",
                  }}
                >
                  {c.address.slice(0, 8)}…{c.address.slice(-6)}
                </div>
                <p style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.5, marginBottom: 10 }}>
                  {t(c.desc)}
                </p>
                <div style={{ fontSize: 11, color: "var(--accent)" }}>{t("landing.verify.view")}</div>
              </a>
            ))}
          </div>
        </section>

        {/* BUILT BY — names a human team behind the product. Sits between the
            on-chain proof block (trust through code) and the final CTA so the
            visitor leaves the page knowing both: there is real code AND real
            people, anchored in the Stellar Ambassador program. */}
        <section style={{ paddingTop: 88, paddingBottom: 88 }}>
          <div className="section-label">{`// ${t("landing.team.label")}`}</div>
          <h2 style={{ ...H2, marginBottom: 18 }}>{t("landing.team.title")}</h2>
          <p style={{ ...BODY, marginBottom: 28 }}>{t("landing.team.body")}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, maxWidth: 480 }}>
            {[
              { name: "Andrea Junes", role: t("landing.team.role1") },
              { name: "Adrián Nájera", role: t("landing.team.role2") },
            ].map((p) => (
              <div key={p.name} style={{ ...CARD, borderRadius: "var(--radius-md)" }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{p.name}</div>
                <div
                  style={{
                    fontSize: 11,
                    fontFamily: "var(--mono)",
                    color: "var(--accent)",
                    textTransform: "uppercase",
                    letterSpacing: 0.8,
                  }}
                >
                  {p.role}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 24,
              paddingTop: 16,
              borderTop: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 12,
              color: "var(--dim)",
              fontFamily: "var(--mono)",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />
            <span>Nebula Stellar Ambassador Chapter</span>
            <span style={{ color: "var(--border2)" }}>·</span>
            <span>{t("landing.team.city")}</span>
          </div>
        </section>

        {/* FINAL CTA */}
        <section style={{ textAlign: "center", paddingTop: 72, paddingBottom: 60 }}>
          <h2 style={{ ...H2, fontSize: 40, letterSpacing: -1.4, marginBottom: 16, lineHeight: 1.1 }}>
            {t("landing.final.titleA")}{" "}
            <span className="text-gradient">{t("landing.final.titleHighlight")}</span>
            {t("landing.final.titleB")}
          </h2>
          <p style={{ fontSize: 14, color: "var(--muted)", maxWidth: 460, margin: "0 auto 28px", lineHeight: 1.7 }}>
            {t("landing.final.body")}
          </p>
          <Link
            href="/agentes"
            className="btn-primary"
            style={{ fontSize: 14, padding: "14px 36px", textDecoration: "none", display: "inline-block" }}
          >
            {signedIn ? t("landing.ctaApp") : t("landing.ctaBrowse")}
          </Link>

          <p style={{ fontSize: 11, fontFamily: "var(--mono)", color: "var(--dim)", marginTop: 40, lineHeight: 1.6 }}>
            {"// Stellar + Soroban + x402."}
          </p>
        </section>
      </div>

      <PublicFooter />
    </>
  );
}
