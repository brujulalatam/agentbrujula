import type { Metadata } from "next"
import { FaqView } from "./view"

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Qué es Brújula, quién guarda tu plata, qué se revisa antes de pagar y qué pasa si el agente no entrega.",
  alternates: { canonical: "/preguntas" },
}

export default function Page() {
  return <FaqView />
}
