/**
 * La Bóveda: a Soroban contract on testnet that holds 5555 XLM and hands
 * them, once, to whoever presents the code (contracts/boveda).
 *
 * Everything here talks to Soroban RPC from the browser: reads are
 * simulations, and the claim is simulated, assembled, signed by the
 * connected wallet and sent, then polled until it lands.
 */

import {
  Account,
  Address,
  Contract,
  Networks,
  StrKey,
  TransactionBuilder,
  nativeToScVal,
  rpc,
  scValToNative,
  type xdr,
} from "@stellar/stellar-sdk"
import { signTransaction } from "@/lib/wallet"

export const RPC_URL = process.env.NEXT_PUBLIC_SOROBAN_RPC_URL || "https://soroban-testnet.stellar.org"
export const PASSPHRASE = Networks.TESTNET
export const EXPERT = "https://stellar.expert/explorer/testnet"

/** The vault: `?c=<contract id>` in the link, else the build's default. */
export function vaultId(search: string): string | null {
  const fromLink = new URLSearchParams(search).get("c")?.trim()
  const id = fromLink || process.env.NEXT_PUBLIC_BOVEDA_CONTRACT?.trim() || ""
  return StrKey.isValidContract(id) ? id : null
}

const server = () => new rpc.Server(RPC_URL)
// Simulations need a source account but never touch it.
const READER = "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF"

async function read(id: string, method: string): Promise<unknown> {
  const tx = new TransactionBuilder(new Account(READER, "0"), { fee: "100", networkPassphrase: PASSPHRASE })
    .addOperation(new Contract(id).call(method))
    .setTimeout(30)
    .build()
  const sim = await server().simulateTransaction(tx)
  if (rpc.Api.isSimulationError(sim)) throw new Error(sim.error)
  const ret = (sim as rpc.Api.SimulateTransactionSuccessResponse).result?.retval as xdr.ScVal
  return scValToNative(ret)
}

export type VaultState = { balance: number; claimed: boolean }

/** Balance in XLM and whether it was already claimed. */
export async function vaultState(id: string): Promise<VaultState> {
  const [stroops, claimed] = await Promise.all([read(id, "balance"), read(id, "claimed")])
  return { balance: Number(stroops as bigint) / 1e7, claimed: Boolean(claimed) }
}

export class VaultError extends Error {
  constructor(public kind: "unfunded" | "claimed" | "wrong_code" | "invalid_code" | "rejected" | "failed", detail = "") {
    super(detail || kind)
  }
}

/** Whether the account exists on testnet (it needs XLM to pay the fee). */
export async function isFunded(address: string): Promise<boolean> {
  try {
    await server().getAccount(address)
    return true
  } catch {
    return false
  }
}

export async function fundWithFriendbot(address: string): Promise<void> {
  const res = await fetch(`https://friendbot.stellar.org/?addr=${encodeURIComponent(address)}`)
  // A second request for an account that already exists answers 400: fine.
  if (!res.ok && !(await isFunded(address))) throw new Error(`Friendbot: ${res.status}`)
}

/**
 * The status of a sent transaction, read raw: this SDK cannot decode the
 * result meta that testnet returns now, and only the status is needed.
 */
async function txStatus(hash: string): Promise<string | undefined> {
  const res = await fetch(RPC_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getTransaction", params: { hash } }),
  })
  const body = (await res.json()) as { result?: { status?: string } }
  return body.result?.status
}

function contractError(message: string): VaultError | null {
  const m = /Error\(Contract, #(\d+)\)/.exec(message)
  if (!m) return null
  if (m[1] === "1") return new VaultError("claimed")
  if (m[1] === "2") return new VaultError("wrong_code")
  if (m[1] === "3") return new VaultError("invalid_code")
  return null
}

/**
 * Claims the vault for `to` with `code`. Resolves with the transaction hash.
 * `sign` defaults to the connected wallet.
 */
export async function claim(
  id: string,
  to: string,
  code: string,
  sign: (xdr: string) => Promise<string> = signTransaction,
): Promise<string> {
  const s = server()
  let account
  try {
    account = await s.getAccount(to)
  } catch {
    throw new VaultError("unfunded")
  }
  const tx = new TransactionBuilder(account, { fee: "100000", networkPassphrase: PASSPHRASE })
    .addOperation(
      new Contract(id).call("claim", new Address(to).toScVal(), nativeToScVal(code, { type: "string" })),
    )
    .setTimeout(120)
    .build()

  const sim = await s.simulateTransaction(tx)
  if (rpc.Api.isSimulationError(sim)) throw contractError(sim.error) ?? new VaultError("failed", sim.error)
  const prepared = rpc.assembleTransaction(tx, sim).build()

  let signed: string
  try {
    signed = await sign(prepared.toXDR())
  } catch (e) {
    throw new VaultError("rejected", e instanceof Error ? e.message : String(e))
  }

  const sent = await s.sendTransaction(TransactionBuilder.fromXDR(signed, PASSPHRASE))
  if (sent.status === "ERROR") throw new VaultError("failed", JSON.stringify(sent.errorResult ?? sent))

  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 2000))
    const status = await txStatus(sent.hash)
    if (status === "SUCCESS") return sent.hash
    if (status === "FAILED") throw new VaultError("failed", sent.hash)
  }
  throw new VaultError("failed", `sin confirmar: ${sent.hash}`)
}
