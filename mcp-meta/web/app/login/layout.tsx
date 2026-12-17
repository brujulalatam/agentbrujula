import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entrá a Brújula con Google, GitHub, tu correo o tu billetera Stellar.",
  alternates: { canonical: "/login" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
