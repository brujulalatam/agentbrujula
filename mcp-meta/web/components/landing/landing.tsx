"use client";

/* The landing. Mobile first: a black panel with a dot globe, a terminal
   prompt, chips, light cards and a bar pinned to the bottom; from md up a
   framed grid with numbered sections, a light band with pixel seams and the
   lettering set large. Brand black #00000B, white, the B, the BRÚJULA
   lettering and the hairline arcs. Every corner is square. The copy lives,
   in Spanish and English, in ./copy. */

import { useEffect, useState } from "react";
import { getSessionAddress } from "@/lib/account";
import { LANGS, useI18n, type Lang } from "@/lib/i18n";
import { BrandLines } from "@/components/logo/BrandLines";
import { BrujulaMark } from "@/components/logo/BrujulaMark";
import { BrujulaWordmark } from "@/components/logo/BrujulaWordmark";
import { ComposerBar, ComposerCard, type Chip } from "./composer";
import { useCopy, type LandingCopy } from "./copy";
import { Faq } from "./faq";
import { Footer } from "./footer";
import { Pipeline } from "./pipeline";
import { Count, Dither, Heading, HalftoneGlobe, Label, Noise, Px, useInView, type IconName } from "./ui";

const chipsOf = (c: LandingCopy): Chip[] => [
  { label: c.chips.research, icon: "search" },
  { label: c.chips.write, icon: "pen" },
  { label: c.chips.rivals, icon: "eye" },
  { label: c.chips.decide, icon: "scale" },
];

/* The six agents that are live in the catalogue today, by what they do. */
type Cat = "research" | "write" | "decide" | "organize";
type AgentId = keyof LandingCopy["agents"]["list"];
type Agent = { n: string; id: AgentId; icon: IconName; cat: Cat; tag?: "start" | "experimental"; featured?: boolean };
const AGENTS: Agent[] = [
  { n: "01", id: "research", icon: "search", cat: "research", featured: true, tag: "start" },
  { n: "02", id: "rivals", icon: "eye", cat: "research" },
  { n: "03", id: "writing", icon: "pen", cat: "write" },
  { n: "04", id: "trends", icon: "bars", cat: "research" },
  { n: "05", id: "decisions", icon: "scale", cat: "decide" },
  { n: "06", id: "memory", icon: "brain", cat: "organize", tag: "experimental" },
];
const FILTERS: ("all" | Cat)[] = ["all", "research", "write", "decide", "organize"];

/* ES / EN, square, in the brand's two colours. */
const LANG_NAME: Record<Lang, string> = { es: "Español", en: "English" };
function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  const c = useCopy();
  return (
    <div role="group" aria-label={c.nav.language} className={"lb-mono flex border border-white/15 " + className}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-label={LANG_NAME[l]}
          aria-pressed={l === lang}
          onClick={() => setLang(l)}
          className={"h-8 px-2.5 text-[11px] uppercase transition-colors " + (l === lang ? "bg-white text-[var(--lb-ink)]" : "text-white/55 hover:text-white")}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

/* Signed-in visitors see "My account" where the others see "Sign in". */
function useSignedIn() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    let cancelled = false;
    getSessionAddress()
      .then((address) => !cancelled && setSignedIn(!!address))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return signedIn;
}

/* Shared button looks. Square, as in the references. */
const BTN = "lb-mono inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lb-accent)]";
const BTN_SOLID = BTN + " bg-[var(--lb-accent)] text-[var(--lb-on-accent)] hover:opacity-90";
const BTN_LINE = BTN + " border border-white/15 text-white/80 hover:border-white/40 hover:text-white";

/* Section frame: a black band. From md up it keeps thin vertical rules on
   both sides of the content. */
function Dark({ id, children, className = "", first = false }: { id?: string; children: React.ReactNode; className?: string; first?: boolean }) {
  return (
    <section id={id} className={"lb-dark relative bg-[var(--lb-ink)] text-white " + (first ? "" : "border-t border-white/[0.07] ") + className}>
      <div className="relative mx-auto max-w-[1200px] md:border-x md:border-white/[0.07]">{children}</div>
    </section>
  );
}

function Hero() {
  const c = useCopy();
  const H = c.headline;
  const [menu, setMenu] = useState(false);
  const signedIn = useSignedIn();
  const account: [string, string] = signedIn ? [c.nav.myAccount, "/agentes"] : [c.nav.signIn, "/login"];
  const MENU: [string, string][] = [[c.nav.agents, "#agentes"], [c.nav.how, "#como-funciona"], [c.nav.faq, "#preguntas"], [c.nav.offer, "/ofrecer"], account];
  return (
    <Dark first>
      {/* phones: the top bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4 md:hidden">
        <button type="button" aria-label={c.nav.menu} aria-expanded={menu} onClick={() => setMenu((m) => !m)} className="grid size-12 place-items-center border border-white/10 bg-white/[0.05] text-white">
          <Px name={menu ? "cross" : "menu"} size={14} />
        </button>
        <a href="#" aria-label={c.nav.home} className="flex h-12 items-center gap-3 border border-white/10 bg-white/[0.05] pl-1.5 pr-4">
          <span className="grid size-9 place-items-center bg-white text-[var(--lb-ink)]">
            <BrujulaMark size={22} />
          </span>
          <span className="grid gap-1.5">
            <BrujulaWordmark height={9} mark={false} />
            <span className="lb-mono flex items-center gap-1.5 text-[10px] leading-none text-white/45">
              <i className="size-1.5 bg-white/70" aria-hidden="true" /> {c.nav.testMode}
            </span>
          </span>
        </a>
        <a href={account[1]} aria-label={account[0]} className="grid size-12 place-items-center border border-white/10 bg-white/[0.05] text-white">
          <Px name="user" size={14} />
        </a>
        {menu && (
          <nav aria-label={c.nav.menu} className="lb-in absolute inset-x-4 top-[72px] z-30 grid border border-white/12 bg-[var(--lb-card)]">
            {MENU.map(([l, h], i) => (
              <a key={h} href={h} onClick={() => setMenu(false)} className={"lb-mono flex h-12 items-center justify-between px-4 text-[13px] text-white/85 hover:bg-white/[0.06] " + (i ? "border-t border-white/[0.07]" : "")}>
                {l} <Px name="right" size={10} className="text-white/35" />
              </a>
            ))}
            <div className="flex h-14 items-center justify-between border-t border-white/[0.07] px-4">
              <span className="lb-mono text-[12px] text-white/45">{c.nav.language}</span>
              <LangToggle />
            </div>
          </nav>
        )}
      </div>

      {/* md up: the nav */}
      <nav aria-label={c.nav.main} className="relative z-10 hidden h-16 items-center justify-between gap-6 border-b border-white/[0.07] px-10 md:flex">
        <a href="#" aria-label={c.nav.home} className="text-white">
          <BrujulaWordmark height={24} title="" />
        </a>
        <div className="lb-mono hidden items-center gap-7 text-[11px] uppercase tracking-[0.16em] text-white/55 lg:flex">
          <a href="#agentes" className="hover:text-white">{c.nav.agents}</a>
          <a href="#como-funciona" className="hover:text-white">{c.nav.how}</a>
          <a href="#preguntas" className="hover:text-white">{c.nav.faq}</a>
          <a href="/ofrecer" className="hover:text-white">{c.nav.offer}</a>
        </div>
        <div className="flex items-center gap-2">
          <LangToggle className="mr-2" />
          <a href={account[1]} className={BTN + " h-9 px-3.5 text-[12px] text-white/70 hover:text-white"}>{account[0]}</a>
          <a href="/agentes" className={BTN_SOLID + " h-9 px-4 text-[12px]"}>{c.nav.browse}</a>
        </div>
      </nav>

      <div className="relative grid md:min-h-[600px] md:grid-cols-12">
        {/* the board's lines, kept off the words: top-left on phones, bottom-right from md up */}
        <BrandLines corners="tl" className="text-white opacity-60 md:hidden" />
        <BrandLines corners="br" className="hidden text-white opacity-60 md:block" />

        {/* the globe */}
        <div className="relative flex items-center justify-center px-6 pb-2 pt-6 md:col-span-5 md:order-2 md:border-l md:border-white/[0.07] md:p-10">
          <Noise seed={3} lines={11} className="absolute left-3 top-6 md:left-8 md:top-10" />
          <Noise seed={9} lines={11} className="absolute right-3 top-12 text-right md:right-8" />
          <HalftoneGlobe className="relative w-[78%] max-w-[300px] text-white md:w-full md:max-w-[400px]" dots={24} />
        </div>

        {/* the words */}
        <div className="relative px-5 pb-7 md:col-span-7 md:order-1 md:flex md:flex-col md:justify-end md:px-10 md:pb-12 md:pt-16">
          <p className="lb-mono text-[13px] uppercase tracking-[0.08em] text-white/50">
            &gt; {c.hero.hello}<span className="lb-caret">_</span>
          </p>
          <h1 className="lb-h1 mt-3 text-[33px] leading-[1.1] tracking-[-0.035em] md:mt-5 md:text-[60px] md:leading-[1.02]" style={{ textWrap: "balance" }}>
            {H.h} <span className="text-white/45 md:block">{H.h2}</span>
          </h1>
          <p className="mt-4 max-w-[520px] text-[15px] leading-[1.55] text-white/60 md:mt-6 md:text-[17px]">{H.sub}</p>

          {/* phones: chips that open the catalogue */}
          <div className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:hidden">
            {chipsOf(c).map((chip) => (
              <a key={chip.label} href="/agentes" className="lb-mono inline-flex h-11 shrink-0 items-center gap-2 border border-white/12 bg-white/[0.04] px-4 text-[13px] text-white/85">
                <Px name={chip.icon} size={12} /> {chip.label}
              </a>
            ))}
          </div>

          {/* md up: the request box */}
          <div className="mt-8 hidden max-w-[620px] md:block">
            <ComposerCard chips={chipsOf(c)} />
          </div>
        </div>
      </div>

      {/* md up: the three promises under the hero */}
      <div className="lb-mono relative hidden grid-cols-3 border-t border-white/[0.07] text-[12px] text-white/55 md:grid">
        {(["lock", "back", "globe"] as IconName[]).map((icon, i) => (
          <p key={icon} className={"flex items-center gap-3 px-10 py-5 " + (i ? "border-l border-white/[0.07]" : "")}>
            <Px name={icon} size={13} className="shrink-0 text-white" /> {c.hero.promises[i]}
          </p>
        ))}
      </div>
    </Dark>
  );
}

function Agents() {
  const c = useCopy();
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const shown = filter === "all" ? AGENTS : AGENTS.filter((a) => a.cat === filter);
  return (
    <section id="agentes" className="px-4 pb-8 pt-9 md:px-0 md:py-20">
      <div className="mx-auto max-w-[1200px] md:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Label n="01" tone="light">
              {c.agents.label}
            </Label>
            <Heading a={c.agents.a} b={c.agents.b} tone="light" className="mt-3 hidden md:block" />
            <p className="lb-mono mt-2 text-[15px] font-medium text-[var(--lb-ink)] md:hidden">{c.agents.quick}</p>
          </div>
          <a href="/agentes" className="lb-mono inline-flex shrink-0 items-center gap-1.5 text-[12.5px] text-black/55 hover:text-black">
            {c.agents.all} <Px name="right" size={10} />
          </a>
        </div>

        {/* filters (from the 21st "Agent Roster": counts that filter the grid) */}
        <div role="group" aria-label={c.agents.filterLabel} className="-mx-4 mt-5 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:mt-8 md:px-0">
          {FILTERS.map((f) => {
            const n = f === "all" ? AGENTS.length : AGENTS.filter((a) => a.cat === f).length;
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={"lb-mono h-9 shrink-0 border px-3.5 text-[12px] transition-colors " + (on ? "border-[var(--lb-ink)] bg-[var(--lb-ink)] text-white" : "border-black/12 bg-white/60 text-black/65 hover:bg-white")}
              >
                {c.agents.filters[f]} <span className={"tabular-nums " + (on ? "text-white/55" : "text-black/35")}>{n}</span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="sr-only">
          {c.agents.shown(shown.length)}
        </p>

        {/* quick-action cards */}
        <ul className="mt-4 grid grid-cols-2 gap-2 md:mt-6 md:grid-cols-3 md:gap-3">
          {shown.map((a) => (
            <li key={a.n}>
              <a
                href="/agentes"
                className={
                  "lb-in group flex h-full min-h-[132px] flex-col justify-between border p-4 transition-colors md:min-h-[168px] md:p-5 " +
                  (a.featured ? "border-[var(--lb-ink)] bg-[var(--lb-ink)] text-white" : "border-black/[0.08] bg-white text-[var(--lb-ink)] hover:border-black/25")
                }
              >
                <span className="flex items-start justify-between gap-2">
                  <span className={"grid size-10 place-items-center " + (a.featured ? "bg-white text-[var(--lb-ink)]" : "bg-[var(--lb-ink)] text-white")}>
                    <Px name={a.icon} size={15} />
                  </span>
                  {a.tag ? (
                    <span className={"lb-mono px-1.5 py-0.5 text-[9.5px] tracking-[0.06em] " + (a.featured ? "bg-white text-[var(--lb-ink)]" : "bg-black/[0.06] text-black/55")}>
                      {a.tag === "start" ? c.agents.start : c.agents.experimental}
                    </span>
                  ) : (
                    <span className={"lb-mono text-[11px] " + (a.featured ? "text-white/40" : "text-black/30")}>{a.n}</span>
                  )}
                </span>
                <span className="mt-6 block">
                  <span className="lb-mono block text-[14px] font-semibold md:text-[16px]">{c.agents.list[a.id][0]}</span>
                  <span className={"lb-mono mt-1 block text-[11.5px] leading-snug md:text-[12.5px] " + (a.featured ? "text-white/55" : "text-black/50")}>{c.agents.list[a.id][1]}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function How() {
  const c = useCopy();
  const STEPS = c.how.steps.map((t, i) => ({ n: `/0${i + 1}`, t, hi: i === c.how.steps.length - 1 }));
  return (
    <Dark id="como-funciona">
      <div className="grid gap-10 px-5 py-12 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
        <div className="md:col-span-5">
          <Label n="02">{c.how.label}</Label>
          <Heading a={c.how.a} b={c.how.b} className="mt-4" />
          <p className="mt-5 max-w-sm text-[15px] leading-[1.6] text-white/55">{c.how.body}</p>
          <p className="lb-mono mt-8 flex max-w-sm items-start gap-3 border-l border-white pl-4 text-[12.5px] leading-[1.6] text-white/70">{c.how.note}</p>
        </div>
        <ol className="grid grid-cols-2 gap-2 md:col-span-7 md:gap-3">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className={
                "flex min-h-[156px] flex-col justify-between border p-4 md:min-h-[190px] md:p-5 " +
                (i % 2 === 1 ? "md:translate-y-8 " : "") +
                (s.hi ? "border-white bg-white text-[var(--lb-ink)]" : "border-white/10 bg-[var(--lb-card)]")
              }
            >
              <span className={"lb-mono text-[26px] tracking-[-0.04em] " + (s.hi ? "text-[var(--lb-ink)]" : "text-white/85")}>{s.n}</span>
              <span className={"text-[13px] leading-[1.45] md:text-[14.5px] md:leading-[1.5] " + (s.hi ? "text-[var(--lb-ink)]/80" : "text-white/60")}>{s.t}</span>
            </li>
          ))}
        </ol>
      </div>
    </Dark>
  );
}

function Try() {
  const c = useCopy();
  return (
    <Dark>
      <div className="grid gap-8 px-4 py-12 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
        <div className="px-1 md:col-span-5 md:px-0">
          <Label n="03">{c.try.label}</Label>
          <Heading a={c.try.a} b={c.try.b} className="mt-4" />
          <p className="mt-5 max-w-sm text-[15px] leading-[1.6] text-white/55">{c.try.body}</p>
        </div>
        <div className="md:col-span-7">
          <Pipeline />
        </div>
      </div>
    </Dark>
  );
}

/* The three public contracts, on the Stellar test network. */
const CONTRACTS = [
  { n: 1, address: "CAMPNA3TNE23UYM5WSTXHQWA5HGU7HL6M2T64R5VNQT5PJS6UBIXOCCO" },
  { n: 2, address: "CARJRAXMYOM7TNNCR2K4OVZTO6BYUTUIW5AB2ZHDSF5UZXBSWU7YZQBW" },
  { n: 3, address: "CA6CNNWPEP7CIOQA2YOQ425O6BVU6JUVY4375MBCO6D4FRXGN2ZCPHD2" },
] as const;

/* Four facts, each a rule the contracts follow rather than a statistic. */
const FACTS: { n?: number; suffix?: string; h: string; hi?: boolean }[] = [
  { n: 0, h: "h-[56px] md:h-[110px]" },
  { n: 4, h: "h-[84px] md:h-[170px]" },
  { n: 100, suffix: "%", h: "h-[112px] md:h-[230px]" },
  { h: "h-[140px] md:h-[290px]", hi: true },
];

function Trust() {
  const c = useCopy();
  const { t } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <Dark id="que-revisamos">
      <div className="px-5 py-12 md:px-10 md:py-24">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <Label n="04">{c.trust.label}</Label>
            <Heading a={c.trust.a} b={c.trust.b} className="mt-4" />
          </div>
          <p className="max-w-md text-[15px] leading-[1.6] text-white/55 md:col-span-6 md:col-start-7 md:self-end">{c.trust.body}</p>
        </div>

        <div ref={ref} className="mt-10 grid grid-cols-2 items-end gap-x-3 gap-y-8 md:mt-16 md:grid-cols-4 md:gap-3">
          {FACTS.map((f, i) => (
            <div key={i} className="flex flex-col">
              <p className="lb-mono text-[10.5px] uppercase tracking-[0.14em] text-white/40">
                / 0{i + 1} · {c.trust.facts[i][0]}
              </p>
              <p className="mt-2 text-[44px] leading-none tracking-[-0.04em] md:text-[56px]" style={{ fontFamily: "var(--lb-sans)", fontWeight: 400 }}>
                {f.n === undefined ? <Px name="check" size={40} className="text-white" /> : <Count to={f.n} seen={seen} suffix={f.suffix} />}
              </p>
              <p className="mt-2 min-h-[40px] text-[12.5px] leading-snug text-white/50">{c.trust.facts[i][1]}</p>
              <div
                className={"mt-4 hidden w-full origin-bottom border-t md:block transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] " + f.h + " " + (f.hi ? "border-white bg-white" : "border-white/30 bg-white/[0.05]")}
                style={{ transform: seen ? "scaleY(1)" : "scaleY(0.06)", transitionDelay: `${i * 90}ms` }}
              />
            </div>
          ))}
        </div>

        {/* honest about the check */}
        <div className="mt-10 grid gap-2 md:mt-14 md:grid-cols-2 md:gap-3">
          <div className="border border-white/10 bg-[var(--lb-card)] p-5 md:p-6">
            <p className="lb-mono flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-white">
              <Px name="check" size={11} /> {c.trust.checked}
            </p>
            <ul className="mt-4 grid gap-2.5 text-[14px] text-white/75">
              {c.trust.checks.map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <span className="lb-mono mt-[1px] text-white/40">—</span> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-dashed border-white/20 p-5 md:p-6">
            <p className="lb-mono flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-white/60">
              <Px name="cross" size={11} /> {c.trust.notChecked}
            </p>
            <p className="mt-4 text-[14px] leading-[1.6] text-white/75">{c.trust.notBody}</p>
            <p className="mt-3 text-[13px] leading-[1.6] text-white/45">{c.trust.notNote}</p>
          </div>
        </div>

        {/* verify it yourself, folded: the technical words live only here */}
        <details id="verificar" className="group mt-2 scroll-mt-6 border border-white/10 md:mt-3">
          <summary className="lb-mono flex h-14 cursor-pointer list-none items-center justify-between px-5 text-[12.5px] text-white/70 hover:text-white [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2.5">
              <Px name="code" size={12} className="text-white" /> {c.trust.verify}
            </span>
            <span className="transition-transform duration-300 group-open:rotate-45">
              <Px name="plus" size={11} />
            </span>
          </summary>
          <div className="grid gap-3 border-t border-white/10 p-5 text-[13px] leading-[1.6] text-white/55 md:grid-cols-3">
            {c.trust.verifyItems.map(([term, text], i) => (
              <p key={term}>
                <span className="lb-mono text-white/80">{term}</span> — {text}
                {i === c.trust.verifyItems.length - 1 && (
                  <>
                    {" "}
                    <a className="text-white underline underline-offset-4" href="/verify">
                      {c.trust.verifyLink}
                    </a>
                  </>
                )}
              </p>
            ))}
          </div>
          <ul className="grid border-t border-white/10 md:grid-cols-3">
            {CONTRACTS.map((k, i) => (
              <li key={k.address} className={"border-white/10 " + (i ? "border-t md:border-l md:border-t-0" : "")}>
                <a
                  href={`https://stellar.expert/explorer/testnet/contract/${k.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/c flex h-full flex-col gap-2 p-5 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="text-[14px] text-white/90">{t(`landing.verify.c${k.n}.label` as never)}</span>
                  <span className="text-[12.5px] leading-[1.55] text-white/50">{t(`landing.verify.c${k.n}.desc` as never)}</span>
                  <span className="lb-mono mt-auto pt-2 text-[11px] text-white/40" title={k.address}>
                    {k.address.slice(0, 6)}…{k.address.slice(-6)}
                  </span>
                  <span className="lb-mono text-[11.5px] text-white group-hover/c:underline group-hover/c:underline-offset-4">{t("landing.verify.view")}</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </Dark>
  );
}

function Light() {
  return (
    <section id="preguntas" className="relative">
      <Dither color="var(--lb-paper)" toward="bottom" className="hidden bg-[var(--lb-ink)] md:block" />
      <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-10 md:py-24">
        <Faq />
      </div>
      <Dither color="var(--lb-paper)" toward="top" seed={11} className="hidden bg-[var(--lb-ink)] md:block" />
    </section>
  );
}

function Close() {
  const c = useCopy();
  return (
    <Dark>
      <BrandLines corners="br" className="text-white opacity-50" />
      <div className="relative grid gap-10 px-5 py-14 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-7">
          <Label n="06">{c.close.label}</Label>
          <h2 className="mt-4 text-[34px] leading-[1.04] tracking-[-0.035em] md:text-[64px]" style={{ fontFamily: "var(--lb-sans)", fontWeight: 400 }}>
            {c.close.a}{" "}
            <span className="whitespace-nowrap">
              {c.close.b}
              <span className="ml-1.5 inline-block size-[0.5em] bg-white align-baseline" aria-hidden="true" />
            </span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.6] text-white/55">{c.close.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <a href="/agentes" className={BTN_SOLID + " h-12 px-6 text-[13px]"}>
              {c.nav.browse} <Px name="right" size={11} />
            </a>
            <a href="/empezar" className={BTN_LINE + " h-12 px-5 text-[13px]"}>
              <span className="text-white">$</span> {c.close.funds}
            </a>
          </div>
        </div>
        <ol className="grid gap-2 self-end md:col-span-5">
          {c.close.steps.map(([t, s], i) => (
            <li key={t} className="flex items-center gap-4 border border-white/10 bg-[var(--lb-card)] px-4 py-3.5">
              <span className="lb-mono text-[12px] text-white/35">0{i + 1}</span>
              <span>
                <span className="block text-[14px] text-white/90">{t}</span>
                <span className="lb-mono block text-[11.5px] text-white/40">{s}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center justify-between gap-4 border border-dashed border-white/20 bg-[var(--lb-ink)] px-4 py-3.5">
            <span>
              <span className="block text-[14px] text-white/90">{c.close.agentQ}</span>
              <span className="lb-mono block text-[11.5px] text-white/40">{c.close.agentSub}</span>
            </span>
            <a href="/ofrecer" className="lb-mono shrink-0 text-[12px] text-white underline-offset-4 hover:underline">
              {c.nav.offer} →
            </a>
          </li>
        </ol>
      </div>
    </Dark>
  );
}

export function Landing() {
  return (
    <div className="lb-root min-h-screen bg-[var(--lb-paper)] text-[var(--lb-ink)]" style={{ fontFamily: "var(--lb-sans)" }}>
      <style>{CSS}</style>
      <Hero />
      <Agents />
      <How />
      <Try />
      <Trust />
      <Light />
      <Close />
      <Footer />
      <ComposerBar />
    </div>
  );
}

/* Brand tokens. Accent is white on black bands and brand black on light ones. */
const CSS = `
.lb-root{--lb-ink:#00000b;--lb-card:#07071a;--lb-paper:#ececef;--lb-accent:#00000b;--lb-on-accent:#fff;-webkit-font-smoothing:antialiased}
.lb-dark{--lb-accent:#fff;--lb-on-accent:#00000b}
.lb-mono{font-family:var(--lb-mono),ui-monospace,monospace}
.lb-h1{font-family:var(--lb-mono),ui-monospace,monospace;font-weight:400}
@media (min-width:768px){.lb-h1{font-family:var(--lb-sans),system-ui,sans-serif;font-weight:400}}
.lb-caret{animation:lb-blink 1.1s steps(1) infinite}
@keyframes lb-blink{50%{opacity:0}}
.lb-ring{animation:lb-ring 1.1s ease-out infinite}
@keyframes lb-ring{from{transform:scale(1);opacity:.8}to{transform:scale(1.35);opacity:0}}
.lb-dash{animation:lb-dash .6s linear infinite}
@keyframes lb-dash{to{stroke-dashoffset:-16}}
.lb-pulse{animation:lb-pulse 1.2s ease-in-out infinite}
@keyframes lb-pulse{50%{opacity:.35}}
.lb-in{animation:lb-in .35s cubic-bezier(.22,1,.36,1) both}
@keyframes lb-in{from{opacity:0;transform:translateY(6px)}}
.lb-nudge{animation:lb-nudge .45s cubic-bezier(.36,.07,.19,.97)}
@keyframes lb-nudge{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(2px)}}
@media (prefers-reduced-motion:reduce){.lb-root *{animation:none!important;transition-duration:.01ms!important}}
`;

export { CSS as LB_CSS };
