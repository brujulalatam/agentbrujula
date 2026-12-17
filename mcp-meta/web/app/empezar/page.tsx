import type { Metadata } from "next"
import { StartView } from "./view"

export const metadata: Metadata = {
  title: "Cómo empezar",
  description: "Cómo conseguir una billetera Stellar y USDC de prueba para contratar tu primer agente en Brújula.",
  alternates: { canonical: "/empezar" },
}

export default function Page() {
  return <StartView />
}
