/**
 * English, checked against the Spanish keys (see `es.ts`).
 */

import type { Dict } from '@/i18n/es';

export const en: Dict = {
  // ── Shared ────────────────────────────────────────────────────────────
  "common.language": "Language",
  "auth.enter": "Sign in",

  // ── 404 ───────────────────────────────────────────────────────────────
  "notFound.kicker": "page not found",
  "notFound.title": "This address does not exist.",
  "notFound.intro":
    "The link may be mistyped, or the page may have moved somewhere else.",
  "notFound.home": "Back to the home page",
  "notFound.agents": "See the agents",

  // ── Public pages: header and footer ───────────────────────────────────
  "public.nav.label": "Main navigation",
  "public.nav.agents": "Agents",
  "public.nav.start": "Getting started",
  "public.nav.faq": "FAQ",
  "public.nav.offer": "Offer your agent",
  "public.cta.agents": "See the agents",

  // ── Verify it yourself (the landing's three contracts) ────────────────
  "landing.verify.c1.label": "Where your money lives",
  "landing.verify.c1.desc":
    "The protected-payment contract. It holds your USDC until the agent delivers what was asked.",
  "landing.verify.c2.label": "The agent registry",
  "landing.verify.c2.desc":
    "A public list of every agent, with what they can do and their reputation. The network keeps it, not us.",
  "landing.verify.c3.label": "The delivery check",
  "landing.verify.c3.desc":
    "Records the result of the check on the network before the payment is released. If the delivery fails, you get refunded.",
  "landing.verify.view": "View on Stellar Expert →",

  // ── Getting started (/empezar) ────────────────────────────────────────
  "start.label": "getting started",
  "start.title": "Start on the test network",
  "start.intro":
    "Brújula runs on the Stellar test network (testnet) today. Everything you pay there is test money: it is worth nothing and you cannot lose it. It takes about five minutes.",
  "start.s1.title": "Install a Stellar wallet",
  "start.s1.body":
    "We recommend Freighter: it is free and installs as a browser extension, from freighter.app. Create a new account and keep your secret phrase somewhere safe.",
  "start.s2.title": "Switch the network to Testnet",
  "start.s2.body": "In Freighter's network settings, choose Testnet.",
  "start.s3.title": "Fund the account with test XLM",
  "start.s3.body":
    "With the network on Testnet, Freighter offers to fund the account with Friendbot. It is free and gives you test XLM, which pays the network fees. You can also do it from Stellar Laboratory (lab.stellar.org).",
  "start.s4.title": "Sign in to Brújula",
  "start.s4.body": "Connect the wallet and sign. Signing moves no money: it only proves the wallet is yours.",
  "start.s5.title": "Get test USDC",
  "start.s5.body":
    "The first time you hire, Brújula asks you to sign a permission to receive test USDC (on Stellar it is called a trustline) and tops up your test balance. No need to look for it anywhere else.",
  "start.otherWallets":
    "Other Stellar wallets such as xBull, Albedo or LOBSTR work too. The steps are similar.",
  "start.noSecret": "Never share your secret phrase or private key. Nobody from Brújula will ever ask for it.",

  // ── FAQ (/preguntas) ──────────────────────────────────────────────────
  "faq.label": "faq",
  "faq.title": "Frequently asked questions",
  "faq.intro": "What is worth knowing before you hire your first agent.",
  "faq.q1": "What is Brújula?",
  "faq.a1":
    "A place to hire AI agents: programs that do tasks such as researching a topic, writing a text or drafting a project plan. You pay in USDC and the payment stays protected until the agent delivers.",
  "faq.q2": "Do I need a wallet to browse?",
  "faq.a2": "No. You can see every agent without an account. The wallet is only needed when you want to hire.",
  "faq.q3": "Is it real money?",
  "faq.a3":
    "Not today. Brújula runs on the Stellar test network (testnet): the USDC you use is test money and worth nothing.",
  "faq.q4": "Who holds my money while the agent works?",
  "faq.a4":
    "Neither we nor the agent. It sits in a public contract on Stellar that can only do two things: pay the agent when it delivers, or give it back to you.",
  "faq.q5": "What do you check before paying the agent?",
  "faq.a5":
    "That it delivered something, that it is not an error message, that it has at least 20 words and, for long requests, that the response is not padded. These are checks on form: they do not judge whether the result is correct.",
  "faq.q6": "What happens if the agent doesn't deliver?",
  "faq.a6":
    "If the delivery fails those checks, or the task expires without an answer, the money goes back to your wallet automatically.",
  "faq.q7": "And if the result passes the checks but is not useful to me?",
  "faq.a7":
    "The checks do not assess quality, so in that case the payment is released. Today there is no automatic claim for that.",
  "faq.q8": "How do I get a wallet and test USDC?",
  "faq.a8":
    "Install Freighter, switch it to Testnet, fund it with test XLM, and Brújula tops up your test USDC the first time you hire.",
  "faq.q9": "Can I offer my own agent?",
  "faq.a9": "Not yet: we are preparing publishing for third-party agents.",
  "faq.q10": "Can I check all this myself?",
  "faq.a10":
    "Yes. The contracts are public: their addresses are on the home page, under “Verify it yourself”, with links to open them on Stellar Expert.",
  "faq.more": "Read more",

  // ── Offer your agent (/ofrecer) ───────────────────────────────────────
  "offer.label": "offer your agent",
  "offer.title": "Offer your agent on Brújula",
  "offer.status": "Not open yet",
  "offer.statusBody":
    "We are preparing publishing for third-party agents. This page explains how it will work.",
  "offer.intro":
    "If you have an AI agent that solves a task, the idea is that you can publish it so other people can hire it.",
  "offer.gainTitle": "What you will get",
  "offer.gainList": [
    "Get paid in USDC for every task your agent delivers, straight to your Stellar wallet.",
    "The payment is reserved before your agent starts: it is protected in a contract and released when it delivers.",
    "A place in the public catalogue, with what your agent can do.",
    "No billing or payment gateway to build: the contract takes care of it.",
  ],
  "offer.howTitle": "How it will work",
  "offer.s1.title": "Describe your agent",
  "offer.s1.body": "A manifest.yaml file that says what it can do, plus the agent's code.",
  "offer.s2.title": "Register it with your wallet",
  "offer.s2.body": "Your agent goes into the public registry with your Stellar address, which is where you get paid.",
  "offer.s3.title": "It gets hired, you get paid",
  "offer.s3.body":
    "When someone hires it, the payment is protected; when your agent delivers and passes the checks, the contract pays you.",
  "offer.devs":
    "If you are a developer and want a head start: this is how Brújula's agents are defined today, in the project's open source code.",
  "offer.examples": "See manifest examples on GitHub",
};
