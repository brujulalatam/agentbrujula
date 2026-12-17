/**
 * The landing, after issue #2.
 *
 * Text is read from the dictionary rather than written out, so a wording
 * change does not break these and they hold in either language. What they
 * pin is the behaviour the issue asked for: the catalogue is reachable
 * without a wallet, the page speaks Spanish by default with a language
 * switch, the check is explained, and the technical vocabulary sits in
 * "verify it yourself" rather than up top.
 */

import { render, screen, within } from "@testing-library/react";
import { es } from "@/lib/i18n/es";
import { en } from "@/lib/i18n/en";
import { I18nProvider } from "@/lib/i18n";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => "/",
}));

jest.mock("@/lib/api", () => ({
  getAgentCard: jest.fn().mockResolvedValue({ skills: [] }),
}));

jest.mock("@/lib/account", () => ({
  getSessionAddress: jest.fn().mockResolvedValue(null),
}));

jest.mock("next/link", () => {
  return function MockLink({ href, children, ...props }: any) {
    return <a href={href} {...props}>{children}</a>;
  };
});

// NeuralCanvas uses HTMLCanvasElement and CompassScroll uses Remotion Player;
// jsdom can't render either, so mock both to keep tests fast and stable.
jest.mock("@/components/neural-bg/NeuralCanvas", () => ({
  NeuralCanvas: () => <div data-testid="neural-canvas" />,
}));

jest.mock("@/components/compass/CompassScroll", () => ({
  CompassScroll: () => <div data-testid="compass-scroll" />,
}));

import HomePage from "./page";

const hrefs = () => Array.from(document.querySelectorAll("a")).map((a) => a.getAttribute("href") || "");

describe("Landing page", () => {
  test("tells the one promise, in Spanish by default", () => {
    render(<HomePage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(es["landing.heroA"]);
    expect(h1).toHaveTextContent(es["landing.heroB"]);
    expect(h1).toHaveTextContent(es["landing.heroC"]);
  });

  test("the sign-in pages tell the same promise as the landing", () => {
    expect(es["auth.heroA"]).toBe(es["landing.heroA"]);
    expect(es["auth.heroB"]).toBe(es["landing.heroB"]);
    expect(es["auth.heroC"]).toBe(es["landing.heroC"]);
    expect(en["auth.heroA"]).toBe(en["landing.heroA"]);
  });

  test("switches to English with the provider", () => {
    render(
      <I18nProvider initial="en">
        <HomePage />
      </I18nProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(en["landing.heroA"]);
  });

  test("has the ES / EN switch, like every other page", () => {
    render(<HomePage />);
    expect(screen.getAllByRole("button", { name: "Español" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "English" }).length).toBeGreaterThan(0);
  });

  test("browsing needs no wallet: the main CTAs go to the catalogue, not to sign-in", () => {
    render(<HomePage />);
    const ctas = screen.getAllByRole("link", { name: es["landing.ctaBrowse"] });
    expect(ctas.length).toBeGreaterThanOrEqual(2);
    for (const cta of ctas) expect(cta).toHaveAttribute("href", "/agentes");
    expect(hrefs()).not.toContain("/login");
  });

  test("secondary CTA scrolls to #how-it-works", () => {
    render(<HomePage />);
    expect(screen.getByRole("link", { name: es["landing.ctaHow"] })).toHaveAttribute("href", "#how-it-works");
  });

  test("the browse-agents link points at the catalogue", () => {
    render(<HomePage />);
    const browseAll = screen.getByText(es["landing.agents.browseAll"]).closest("a");
    expect(browseAll).toHaveAttribute("href", "/agentes");
  });

  test("renders the five plain-language steps", () => {
    render(<HomePage />);
    for (const n of [1, 2, 3, 4, 5]) {
      expect(screen.getByText(es[`landing.how.s${n}.title` as keyof typeof es] as string)).toBeInTheDocument();
    }
  });

  test("says what the check before payment looks at, and what it does not", () => {
    render(<HomePage />);
    const section = document.getElementById("que-revisamos") as HTMLElement;
    expect(section).toBeTruthy();
    for (const item of es["landing.check.list"]) {
      expect(within(section).getByText(item)).toBeInTheDocument();
    }
    expect(within(section).getByText(es["landing.check.not"])).toBeInTheDocument();
    expect(within(section).getByText(es["landing.check.refund"])).toBeInTheDocument();
  });

  test("technical vocabulary stays out of the hero and lives in 'verify it yourself'", () => {
    render(<HomePage />);
    const hero = screen.getByRole("heading", { level: 1 }).closest("section") as HTMLElement;
    expect(hero.textContent).not.toMatch(/soroban|escrow|keypair|x402|on-chain|markdown/i);

    const verify = document.getElementById("verificar") as HTMLElement;
    expect(within(verify).getByText(es["landing.verify.tech"])).toBeInTheDocument();
  });

  test("links to the getting-started guide and the offer-your-agent page", () => {
    render(<HomePage />);
    expect(hrefs()).toContain("/empezar");
    expect(hrefs()).toContain("/ofrecer");
    expect(hrefs()).toContain("/preguntas");
  });

  test("proof section links each contract to Stellar Expert", () => {
    render(<HomePage />);
    expect(screen.getByText(es["landing.verify.c1.label"])).toBeInTheDocument();
    expect(screen.getByText(es["landing.verify.c2.label"])).toBeInTheDocument();
    expect(screen.getByText(es["landing.verify.c3.label"])).toBeInTheDocument();
    const expert = hrefs().filter((h) => h.includes("stellar.expert"));
    expect(expert.length).toBeGreaterThanOrEqual(3);
    expect(expert.some((h) => h.includes("CAMPNA3TNE23UYM5WSTXHQWA5HGU7HL6M2T64R5VNQT5PJS6UBIXOCCO"))).toBe(true);
  });

  test("renders the team, with real names", () => {
    render(<HomePage />);
    expect(screen.getByText(es["landing.team.title"])).toBeInTheDocument();
    expect(screen.getByText("Andrea Junes")).toBeInTheDocument();
    expect(screen.getByText("Adrián Nájera")).toBeInTheDocument();
    expect(screen.getAllByText(/Nebula/i).length).toBeGreaterThan(0);
  });

  test("renders only the safe animated bits (NeuralCanvas + CompassScroll)", () => {
    render(<HomePage />);
    expect(screen.getByTestId("neural-canvas")).toBeInTheDocument();
    expect(screen.getByTestId("compass-scroll")).toBeInTheDocument();
  });

  test("no link points to routes that are not open to visitors", () => {
    render(<HomePage />);
    for (const route of ["/explore", "/knowledge", "/debate", "/deploy", "/hire", "/coming-soon"]) {
      expect(hrefs()).not.toContain(route);
    }
  });
});
