import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Crear cuenta",
  description:
    "Creá tu cuenta en Brújula en un minuto, con Google, GitHub, tu correo o tu billetera Stellar, y contratá tu primer agente de IA.",
  alternates: { canonical: "/register" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
