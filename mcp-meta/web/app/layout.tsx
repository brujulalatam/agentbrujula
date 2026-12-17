import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { I18nProvider } from "@/lib/i18n";
import { LANG_COOKIE, normaliseLang } from "@/lib/i18n/lang";
import { LANDING_FONTS } from "@/components/landing/fonts";
import { SITE_URL, SITE_NAME, TITLE, DESCRIPTION, KEYWORDS } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  // metadataBase makes every relative image/url in OG, Twitter, and canonical
  // resolve against the production domain — required for unfurls to work
  // when someone shares the link on Slack, X, WhatsApp, LinkedIn, etc.
  metadataBase: new URL(SITE_URL),

  // Spanish first: the public is Latin America, and the page is Spanish by
  // default. One canonical language is what search and unfurls want; the
  // English version lives behind the switch on the same URLs.
  title: {
    default: TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: KEYWORDS,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    locale: "es_419",
    alternateLocale: ["en_US"],
    // Next.js auto-detects app/opengraph-image.tsx and adds it here at
    // build time. Listing it explicitly is defensive — guarantees the
    // image is present in production HTML even if file lookup misses.
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  formatDetection: { telephone: false, email: false, address: false },

  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#00000b",
  width: "device-width",
  initialScale: 1,
};

/**
 * The language is read here, on the server, from a cookie.
 *
 * `<html lang>` has to be right in the first byte of HTML: it is what screen
 * readers switch voice on and what the browser's own translation prompt
 * reads. Taking it from localStorage instead would mean rendering one
 * language, hydrating, and swapping — a flicker on every load.
 *
 * The brand's two typefaces are set here, on <html>, so every screen —
 * landing, sign-in and the app — reads the same --lb-sans and --lb-mono.
 *
 * `metadata` above stays in Spanish. Translating it would mean replacing it
 * with an async `generateMetadata`, and a single canonical language is the
 * right answer for OpenGraph and search anyway.
 */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = normaliseLang((await cookies()).get(LANG_COOKIE)?.value);

  return (
    <html lang={lang} className={LANDING_FONTS}>
      {/* No chrome here on purpose.
          There are three kinds of page now and they do not share a frame: the
          public landing has its own header, the sign-in screen has none, and
          the application has a sidebar. A header rendered here would appear
          on all three and belong to none. Each supplies its own. */}
      <body style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh" }}>
        <I18nProvider initial={lang}>{children}</I18nProvider>
      </body>
    </html>
  );
}
