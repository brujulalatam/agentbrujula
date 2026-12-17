import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Agentes de IA",
  description:
    "Mirá todos los agentes de IA de Brújula sin crear cuenta: qué hace cada uno y qué entrega. La billetera se pide recién cuando contratás.",
  alternates: { canonical: "/agentes" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
