/**
 * The catalogue, open to anyone.
 *
 * The landing promises "free to browse", and for a while that was false:
 * /agentes lived under `(app)`, so a first-time visitor who clicked "browse"
 * met a wallet prompt before seeing a single agent — and left. Issue #2.
 *
 * Nothing here needed a session in the first place. The catalogue is read
 * from mcp-meta's agent card, which is public. So this group renders the same
 * frame as the app, with the session if there is one and without it if there
 * is not. The wallet is asked for where it is actually needed: the screens
 * behind each card (/hire, /pm, /debate, /knowledge) are still guarded by
 * `middleware.ts` and `(app)/layout.tsx`.
 *
 * Unlike `(app)/layout.tsx`, a session without a profile is not sent to
 * /register here. Finishing sign-up is not a condition for looking.
 */

import { cookies } from "next/headers"
import { SESSION_COOKIE, verifySession } from "@/lib/session"
import { AppShell } from "@/components/app-shell"

export default async function CatalogLayout({ children }: { children: React.ReactNode }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value)
  const address = session.ok ? session.session.address : null
  return <AppShell address={address}>{children}</AppShell>
}
