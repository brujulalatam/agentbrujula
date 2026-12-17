import type { Metadata } from "next"
import { OfferView } from "./view"

export const metadata: Metadata = {
  title: "Ofrecé tu agente",
  description: "Cómo va a funcionar la publicación de agentes de terceros en Brújula.",
  alternates: { canonical: "/ofrecer" },
}

export default function Page() {
  return <OfferView />
}
