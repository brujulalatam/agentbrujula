# Agent guide: Brújula landing

Static Astro site for `https://agentbrujula.com`. Read `README.md` for what it is and how it is deployed.

## Rules

- **Imports use the `@/` alias** (→ `src/`), never relative paths (`./x`, `../x`). ESLint enforces it with
  `no-restricted-imports` in `src/` and `test/`.
- **Everything technical is in English**: code, identifiers, comments, log and error messages, scripts, commit
  messages, pull requests and docs.
- **Spanish only appears in user-facing copy**: the dictionaries and page copy in `src/i18n/`. Every user-facing
  string exists in both Spanish and English with the same keys.
- **App screens live on the dashboard.** Never hardcode an app route as a plain `href`; build it with `siteLink()` or
  `dashboardUrl()` from `@/lib/links` so it points at `PUBLIC_DASHBOARD_URL`.
- **No new claims in copy.** Only say what the product does today. The Lyzard page never names the model or its
  vendor.
- **Keep client JavaScript small.** Prefer static Astro markup; interactive parts are small modules in
  `src/scripts/`. No UI framework unless there is no other way.
- **Secrets never live in the repo.** This site has none; only `PUBLIC_*` build-time variables.
- **Before finishing**, run `npm run check` (typecheck + lint + test + build) and fix what it reports.
