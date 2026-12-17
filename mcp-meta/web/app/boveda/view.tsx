"use client"

import { useCallback, useEffect, useState } from "react"
import { PublicPage } from "@/components/public-frame"
import { connectWallet, getWalletNetwork } from "@/lib/wallet"
import {
  EXPERT,
  VaultError,
  claim,
  fundWithFriendbot,
  isFunded,
  vaultId,
  vaultState,
  type VaultState,
} from "@/lib/boveda"

const EXTERNAL = { target: "_blank", rel: "noreferrer noopener" } as const
const BTN =
  "inline-flex h-11 items-center justify-center gap-2 bg-[var(--lb-ink)] px-5 text-[14px] font-medium text-white hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
const BTN_GHOST =
  "inline-flex h-11 items-center justify-center gap-2 border border-[var(--lb-ink)]/25 px-5 text-[14px] text-[var(--lb-ink)] hover:border-[var(--lb-ink)] disabled:cursor-not-allowed disabled:opacity-40"
const LINK = "lb-mono break-all text-[12.5px] underline underline-offset-4 hover:no-underline"
const short = (s: string) => `${s.slice(0, 6)}…${s.slice(-6)}`

const MESSAGES: Record<VaultError["kind"], string> = {
  unfunded: "Tu wallet todavía no existe en testnet: necesita XLM de prueba para pagar la comisión. Fondeala con Friendbot y probá de nuevo.",
  claimed: "Esta bóveda ya fue reclamada.",
  wrong_code: "Código incorrecto.",
  invalid_code: "Escribí un código (hasta 64 caracteres).",
  rejected: "Rechazaste la firma en la wallet. No se envió nada.",
  failed: "La transacción no se pudo completar. Probá de nuevo.",
}

function Box({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[var(--lb-ink)]/15 py-7">
      <p className="lb-mono text-[11px] uppercase tracking-[0.16em] text-black/45">
        <span className="text-[var(--lb-ink)]">[{n}]</span> {title}
      </p>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export function VaultView() {
  const [id, setId] = useState<string | null | undefined>(undefined)
  const [vault, setVault] = useState<VaultState | null>(null)
  const [address, setAddress] = useState<string | null>(null)
  const [funded, setFunded] = useState<boolean | null>(null)
  const [mainnet, setMainnet] = useState(false)
  const [code, setCode] = useState("")
  const [busy, setBusy] = useState<"connect" | "fund" | "claim" | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hash, setHash] = useState<string | null>(null)

  const refresh = useCallback(async (vid: string) => {
    try {
      setVault(await vaultState(vid))
    } catch {
      setVault(null)
    }
  }, [])

  useEffect(() => {
    const vid = vaultId(window.location.search)
    setId(vid)
    if (vid) void refresh(vid)
  }, [refresh])

  async function connect() {
    setError(null)
    setBusy("connect")
    try {
      const { publicKey } = await connectWallet()
      setAddress(publicKey)
      setMainnet((await getWalletNetwork()) === "PUBLIC")
      setFunded(await isFunded(publicKey))
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo conectar la wallet.")
    } finally {
      setBusy(null)
    }
  }

  async function fund() {
    if (!address) return
    setError(null)
    setBusy("fund")
    try {
      await fundWithFriendbot(address)
      setFunded(true)
    } catch {
      setError("Friendbot no respondió. Probá de nuevo en unos segundos.")
    } finally {
      setBusy(null)
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!id || !address) return
    setError(null)
    setHash(null)
    setBusy("claim")
    try {
      setHash(await claim(id, address, code.trim()))
    } catch (e) {
      if (e instanceof VaultError) {
        setError(MESSAGES[e.kind])
        if (e.kind === "unfunded") setFunded(false)
      } else {
        setError(e instanceof Error ? e.message : MESSAGES.failed)
      }
    } finally {
      setBusy(null)
      void refresh(id)
    }
  }

  return (
    <PublicPage
      label="Reto · La Bóveda"
      title="La Bóveda"
      intro="5555 XLM de prueba guardados en un contrato de Stellar testnet. Se los lleva quien escriba el código correcto, una sola vez."
    >
      {id === null && (
        <p className="border-l-2 border-[var(--lb-ink)] pl-3 text-[15px]">
          Falta el contrato. Abrí el link completo de la bóveda (termina en <span className="lb-mono">?c=C…</span>).
        </p>
      )}

      {id && (
        <>
          <Box n="01" title="La bóveda">
            <p className="text-[40px] font-medium leading-none tracking-[-0.03em] md:text-[52px]">
              {vault ? `${vault.balance.toLocaleString("es-AR")} XLM` : "…"}
            </p>
            <p className="mt-2 text-[14px] text-black/60">
              {vault ? (vault.claimed ? "Ya fue reclamada." : "Lista para reclamar.") : "Leyendo el contrato…"}
            </p>
            <p className="mt-4">
              <a href={`${EXPERT}/contract/${id}`} {...EXTERNAL} className={LINK}>
                {id} ↗
              </a>
            </p>
          </Box>

          <Box n="02" title="Conectá tu wallet de testnet">
            {!address ? (
              <button className={BTN} onClick={connect} disabled={busy !== null}>
                {busy === "connect" ? "Conectando…" : "Conectar wallet"}
              </button>
            ) : (
              <div className="space-y-3 text-[15px]">
                <p>
                  Conectada: <span className="lb-mono">{short(address)}</span>
                </p>
                {mainnet && (
                  <p className="border-l-2 border-[var(--lb-ink)] pl-3">
                    Tu wallet está en Mainnet. Cambiala a <strong>Testnet</strong> antes de reclamar.
                  </p>
                )}
                {funded === false && (
                  <div className="space-y-3">
                    <p className="border-l-2 border-[var(--lb-ink)] pl-3">
                      Tu wallet no tiene XLM de prueba para pagar la comisión.
                    </p>
                    <button className={BTN_GHOST} onClick={fund} disabled={busy !== null}>
                      {busy === "fund" ? "Fondeando…" : "Fondear mi wallet con Friendbot"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </Box>

          <Box n="03" title="Escribí el código y reclamá">
            <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="code">Código</label>
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Código"
                autoComplete="off"
                className="h-11 flex-1 border border-[var(--lb-ink)]/25 bg-white px-3 text-[15px] outline-none focus:border-[var(--lb-ink)]"
              />
              <button className={BTN} type="submit" disabled={!address || !code.trim() || busy !== null}>
                {busy === "claim" ? "Reclamando…" : "Reclamar"}
              </button>
            </form>
            {!address && <p className="mt-3 text-[13px] text-black/55">Primero conectá tu wallet.</p>}

            {error && (
              <p role="alert" className="mt-5 border-l-2 border-[var(--lb-ink)] pl-3 text-[15px]">
                {error}
              </p>
            )}
            {hash && (
              <div className="mt-5 border border-[var(--lb-ink)] bg-white p-4 text-[15px]">
                <p className="font-medium">¡Listo! Los 5555 XLM van a tu wallet.</p>
                <p className="mt-2">
                  <a href={`${EXPERT}/tx/${hash}`} {...EXTERNAL} className={LINK}>
                    {hash} ↗
                  </a>
                </p>
              </div>
            )}
          </Box>
        </>
      )}
    </PublicPage>
  )
}
