import { Landing } from "@/components/landing/landing";
import { landingJsonLd } from "@/components/landing/json-ld";

/**
 * The landing.
 *
 * Mobile first, on the brand: brand black, white, the B, the BRÚJULA
 * lettering and the hairline arcs, square corners. The words live in
 * components/landing/copy.ts, in Spanish and English, and follow the
 * language switch like the rest of the site. The fonts come from the root
 * layout.
 *
 * It never redirects: a public page you cannot look at while signed in is
 * a page you cannot show anyone. A session only changes "Sign in" into
 * "My account".
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Structured data for search: who we are, the site, and the FAQ that
        // the page itself shows. Built from the same Spanish copy.
        dangerouslySetInnerHTML={{ __html: landingJsonLd() }}
      />
      <Landing />
    </>
  );
}
