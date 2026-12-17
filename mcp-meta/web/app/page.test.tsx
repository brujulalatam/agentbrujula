/**
 * The landing, rebuilt on the new brand.
 *
 * Text is read from the landing's own copy (`components/landing/copy.ts`)
 * rather than written out, so a wording change does not break these and they
 * hold in either language. What they pin is what issue #2 asked for and the
 * redesign kept: the catalogue is reachable without a wallet, the page speaks
 * Spanish by default with a language switch, the check is explained with
 * what it does not cover, the technical words sit in "verify it yourself",
 * and nothing in the background moves.
 */

import { render, screen } from "@testing-library/react";
import { es } from "@/lib/i18n/es";
import { en } from "@/lib/i18n/en";
import { I18nProvider } from "@/lib/i18n";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => "/",
}));

jest.mock("@/lib/account", () => ({
  getSessionAddress: jest.fn().mockResolvedValue(null),
}));

jest.mock("next/link", () => {
  return function MockLink({ href, children, ...props }: any) {
    return <a href={href} {...props}>{children}</a>;
  };
});

// jsdom has neither; the landing uses them for the scroll-in counters and to
// honour reduced motion. Reduced motion is on, so nothing animates here.
beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
    }),
  });
  (window as any).IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.scrollTo = function () {};
});

import HomePage from "./page";
import { useCopy, type LandingCopy } from "@/components/landing/copy";

// The copy module keeps both languages; read them the way the page does.
function copy(lang: "es" | "en"): LandingCopy {
  let captured: LandingCopy | undefined;
  function Probe() {
    captured = useCopy();
    return null;
  }
  const { unmount } = render(
    <I18nProvider initial={lang}>
      <Probe />
    </I18nProvider>,
  );
  unmount();
  return captured!;
}

const hrefs = () => Array.from(document.querySelectorAll("a")).map((a) => a.getAttribute("href") || "");

describe("Landing page", () => {
  test("opens with the headline, in Spanish by default", () => {
    const c = copy("es");
    render(<HomePage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(c.headline.h);
    expect(h1).toHaveTextContent(c.headline.h2);
  });

  test("switches to English with the provider", () => {
    const c = copy("en");
    render(
      <I18nProvider initial="en">
        <HomePage />
      </I18nProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(c.headline.h);
  });

  test("has the ES / EN switch, like every other page", () => {
    render(<HomePage />);
    expect(screen.getAllByRole("button", { name: "Español" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "English" }).length).toBeGreaterThan(0);
  });

  test("browsing needs no wallet: the main call to action opens the catalogue", () => {
    const c = copy("es");
    render(<HomePage />);
    const browse = screen.getAllByRole("link", { name: c.nav.browse });
    expect(browse.length).toBeGreaterThan(0);
    for (const link of browse) expect(link).toHaveAttribute("href", "/agentes");
  });

  test("the sign-in pages tell the same promise as the landing", () => {
    expect(es["auth.heroA"]).toBe(es["landing.heroA"]);
    expect(en["auth.heroA"]).toBe(en["landing.heroA"]);
  });

  test("renders every step of how it works", () => {
    const c = copy("es");
    render(<HomePage />);
    for (const step of c.how.steps) expect(screen.getAllByText(step).length).toBeGreaterThan(0);
  });

  test("says what the check before payment looks at, and what it does not", () => {
    const c = copy("es");
    render(<HomePage />);
    for (const check of c.trust.checks) expect(screen.getAllByText(check).length).toBeGreaterThan(0);
    expect(screen.getAllByText(c.trust.notBody).length).toBeGreaterThan(0);
    expect(screen.getAllByText(c.trust.notNote).length).toBeGreaterThan(0);
  });

  test("technical vocabulary stays out of the hero and lives in 'verify it yourself'", () => {
    const c = copy("es");
    render(<HomePage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    for (const word of ["Soroban", "escrow", "x402", "keypair", "on-chain"]) {
      expect(h1.textContent).not.toMatch(new RegExp(word, "i"));
    }
    expect(screen.getByText(c.trust.verify)).toBeInTheDocument();
  });

  test("links to the getting-started guide, the FAQ and the offer-your-agent page", () => {
    render(<HomePage />);
    expect(hrefs()).toContain("/empezar");
    expect(hrefs()).toContain("/ofrecer");
    expect(hrefs()).toContain("/preguntas");
  });

  test("proof section links each contract to Stellar Expert", () => {
    render(<HomePage />);
    const explorer = hrefs().filter((h) => h.startsWith("https://stellar.expert/explorer/"));
    expect(explorer.length).toBeGreaterThanOrEqual(3);
  });

  test("draws no moving background", () => {
    const { container } = render(<HomePage />);
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelector("video")).toBeNull();
  });

  test("no link points to routes that are not open to visitors", () => {
    render(<HomePage />);
    for (const route of ["/explore", "/knowledge", "/debate", "/deploy", "/hire", "/coming-soon", "/demo"]) {
      expect(hrefs()).not.toContain(route);
    }
  });

  test("tells search engines what the page is, in Spanish", () => {
    const { container } = render(<HomePage />);
    const ld = container.querySelector('script[type="application/ld+json"]');
    expect(ld).not.toBeNull();
    const graph = JSON.parse(ld!.textContent || "{}")["@graph"] as { "@type": string }[];
    expect(graph.map((n) => n["@type"])).toEqual(expect.arrayContaining(["Organization", "WebSite", "FAQPage"]));
  });
});
