# Brújula landing

The public marketing site of [Agent Brújula](https://agentbrujula.com): the landing page, the getting-started guide
(`/empezar`), the FAQ (`/preguntas`), the offer-your-agent page (`/ofrecer`) and the Lyzard code review product page
(`/lyzard`). Spanish is served at the root and English under `/en` with the same slugs.

It is a static [Astro](https://astro.build) site (`output: 'static'`) with strict TypeScript and Tailwind CSS 4. There
is no UI framework: the few interactive parts (the composer, the agent filter, the payment simulation, the FAQ
accordion, the mobile menu and the stat counters) are small TypeScript modules in `src/scripts/`.

Every app screen (sign-in, the agent catalogue, payment verification, code review, ...) lives on the dashboard, a
separate origin. Links to those screens are built from `PUBLIC_DASHBOARD_URL` + the same path and query
(`src/lib/links.ts`).

## Environment

Both variables are read at build time and inlined into the HTML, so changing one means a new build. See
`.env.example`.

| Variable               | Default                        | Used for                                               |
| ---------------------- | ------------------------------ | ------------------------------------------------------ |
| `PUBLIC_SITE_URL`      | `https://agentbrujula.com`     | Canonical URLs, hreflang, sitemap, robots, JSON-LD, OG |
| `PUBLIC_DASHBOARD_URL` | `https://app.agentbrujula.com` | Every link or form that opens an app screen            |

A malformed value (not http(s), or with a query or fragment) fails the build.

## Run and build

Requires Node 22 (`.nvmrc`; Astro 7 needs `>=22.23.4`).

```sh
npm install
npm run dev        # dev server with hot reload on http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serves dist/ locally
npm run check      # typecheck (astro check) + lint (eslint) + test (vitest) + build
```

## Contracts with the dashboard

- **Composer.** The landing composer opens `${PUBLIC_DASHBOARD_URL}/agentes?prompt=<text>&chip=<chip label>`. Both
  parameters are omitted when the text is empty. (The single Next.js app passed the same two fields through
  `sessionStorage`, which cannot cross origins.)
- **Language.** The ES / EN choice is stored in the `lang` cookie (`es` or `en`, one year). When the site is served
  from its own domain the cookie is set on that domain, so `app.` subdomains can read it. A returning visitor is sent
  to the language they picked.
- **Account link.** The header always shows "Entrar" (sign in) linking to `${PUBLIC_DASHBOARD_URL}/login`; the
  session lives on the dashboard origin, so this site cannot tell whether a visitor is signed in.

## Deployment

`npm run build` writes a self-contained static site to `dist/`. Serve it with nginx (or any static file server) at
`https://agentbrujula.com`:

- Pages are files without a trailing slash: `/preguntas` is `dist/preguntas.html`, `/en` is `dist/en.html`. Use
  `try_files $uri $uri.html $uri/index.html =404`.
- `dist/404.html` and `dist/en/404.html` are the not-found pages.
- Files under `/_astro/` are content-hashed and can be cached forever.
- `www` redirects to the apex. Paths of app screens that used to live on this host (`/login`, `/agentes`, `/verify`,
  ...) redirect to the dashboard with the same path and query.

`deploy/nginx.conf.example` has a complete server block with all of the above.

## Layout

```
src/
  components/   Astro components (landing sections, reading pages, logo, UI primitives)
  config/       environment (site and dashboard origins)
  i18n/         dictionaries and page copy, Spanish and English
  layouts/      the HTML shell: meta tags, fonts, JSON-LD
  lib/          link builder, SEO, sitemap, structured data, brand images
  pages/        routes; [...lang]/ builds each page at / and /en
  scripts/      client-side TypeScript
  styles/       global CSS and design tokens
test/           Vitest suites
```

## License

Apache-2.0, see `LICENSE`.
