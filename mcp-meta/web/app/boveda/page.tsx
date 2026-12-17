import type { Metadata } from "next"
import { VaultView } from "./view"

export const metadata: Metadata = {
  title: "La Bóveda",
  description: "5555 XLM de prueba en un contrato de Stellar testnet. Se los lleva quien escriba el código, una sola vez.",
  alternates: { canonical: "/boveda" },
}

export default function Page() {
  return <VaultView />
}
