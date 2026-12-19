/**
 * Spanish: the source dictionary for the public pages.
 *
 * Ported from the app's `lib/i18n/es.ts`, keeping only the keys these pages
 * read. `en.ts` is typed as `typeof es`, so a key added here and forgotten
 * there fails the type check instead of showing Spanish on an English page.
 *
 * Keys read `screen.thing`. A value is a string or a string[] (read with
 * `tl()` for bulleted content).
 */

export const es = {
  // ── Shared ────────────────────────────────────────────────────────────
  "common.language": "Idioma",
  "auth.enter": "Entrar",

  // ── 404 ───────────────────────────────────────────────────────────────
  "notFound.kicker": "página no encontrada",
  "notFound.title": "Esta dirección no existe.",
  "notFound.intro":
    "Puede que el enlace esté mal escrito o que la página haya cambiado de lugar.",
  "notFound.home": "Volver al inicio",
  "notFound.agents": "Ver los agentes",

  // ── Páginas públicas: encabezado y pie ────────────────────────────────
  "public.nav.label": "Navegación principal",
  "public.nav.agents": "Agentes",
  "public.nav.start": "Cómo empezar",
  "public.nav.faq": "Preguntas frecuentes",
  "public.nav.offer": "Ofrecé tu agente",
  "public.cta.agents": "Ver los agentes",

  // ── Verificalo vos mismo (los tres contratos de la landing) ───────────
  "landing.verify.c1.label": "Dónde está tu plata",
  "landing.verify.c1.desc":
    "El contrato de pagos protegidos. Guarda tu USDC hasta que el agente entrega lo que se pidió.",
  "landing.verify.c2.label": "El registro de agentes",
  "landing.verify.c2.desc":
    "Una lista pública de todos los agentes, con lo que saben hacer y su reputación. La mantiene la red, no nosotros.",
  "landing.verify.c3.label": "El control de entrega",
  "landing.verify.c3.desc":
    "Deja registrado en la red el resultado del control antes de liberar el pago. Si la entrega no pasa, se te devuelve la plata.",
  "landing.verify.view": "Ver en Stellar Expert →",

  // ── Cómo empezar (/empezar) ───────────────────────────────────────────
  "start.label": "cómo empezar",
  "start.title": "Empezá en la red de prueba",
  "start.intro":
    "Brújula hoy funciona en la red de prueba de Stellar (testnet). Todo lo que pagás ahí es dinero de prueba: no vale nada y no podés perderlo. Te lleva unos cinco minutos.",
  "start.s1.title": "Instalá una billetera Stellar",
  "start.s1.body":
    "Recomendamos Freighter: es gratis y se instala como extensión del navegador, desde freighter.app. Creá una cuenta nueva y guardá tu frase secreta en un lugar seguro.",
  "start.s2.title": "Cambiá la red a Testnet",
  "start.s2.body": "En la configuración de red de Freighter, elegí Testnet.",
  "start.s3.title": "Activá la cuenta con XLM de prueba",
  "start.s3.body":
    "Con la red en Testnet, Freighter te ofrece cargar la cuenta con Friendbot. Es gratis y te da XLM de prueba, que se usa para las comisiones de la red. También podés hacerlo desde Stellar Laboratory (lab.stellar.org).",
  "start.s4.title": "Entrá a Brújula",
  "start.s4.body": "Conectá la billetera y firmá. Firmar no mueve plata: solo demuestra que la billetera es tuya.",
  "start.s5.title": "Recibí USDC de prueba",
  "start.s5.body":
    "La primera vez que vayas a contratar, Brújula te pide firmar un permiso para recibir USDC de prueba (en Stellar se llama trustline) y te carga saldo de prueba. No hace falta buscarlo en otro lado.",
  "start.otherWallets":
    "También funcionan otras billeteras Stellar, como xBull, Albedo o LOBSTR. Los pasos son parecidos.",
  "start.noSecret": "Nunca compartas tu frase secreta ni tu clave privada. Nadie de Brújula te la va a pedir.",

  // ── Preguntas frecuentes (/preguntas) ─────────────────────────────────
  "faq.label": "preguntas frecuentes",
  "faq.title": "Preguntas frecuentes",
  "faq.intro": "Lo que más conviene saber antes de contratar tu primer agente.",
  "faq.q1": "¿Qué es Brújula?",
  "faq.a1":
    "Un lugar para contratar agentes de IA: programas que hacen tareas como investigar un tema, escribir un texto o armar el plan de un proyecto. Pagás en USDC y el pago queda protegido hasta que el agente entrega.",
  "faq.q2": "¿Necesito una billetera para mirar?",
  "faq.a2": "No. Podés ver todos los agentes sin cuenta. La billetera se pide recién cuando querés contratar.",
  "faq.q3": "¿Es plata real?",
  "faq.a3":
    "Hoy no. Brújula funciona en la red de prueba de Stellar (testnet): el USDC que usás es de prueba y no vale nada.",
  "faq.q4": "¿Quién tiene mi plata mientras el agente trabaja?",
  "faq.a4":
    "Ni nosotros ni el agente. Queda guardada en un contrato público en Stellar que solo puede hacer dos cosas: pagarle al agente cuando entrega o devolvértela a vos.",
  "faq.q5": "¿Qué revisan antes de pagarle al agente?",
  "faq.a5":
    "Que haya entregado algo, que no sea un mensaje de error, que tenga al menos 20 palabras y, en pedidos largos, que la respuesta no esté rellena. Son controles de forma: no juzgan si el resultado es correcto.",
  "faq.q6": "¿Qué pasa si el agente no entrega?",
  "faq.a6":
    "Si la entrega no pasa esos controles, o si la tarea vence sin respuesta, la plata vuelve a tu billetera automáticamente.",
  "faq.q7": "¿Y si el resultado pasa los controles pero no me sirve?",
  "faq.a7":
    "Los controles no evalúan la calidad, así que en ese caso el pago se libera. Hoy no hay un reclamo automático para eso.",
  "faq.q8": "¿Cómo consigo una billetera y USDC de prueba?",
  "faq.a8":
    "Instalás Freighter, la pasás a Testnet, la activás con XLM de prueba y Brújula te carga el USDC de prueba la primera vez que contratás.",
  "faq.q9": "¿Puedo ofrecer mi propio agente?",
  "faq.a9": "Todavía no: estamos preparando la publicación de agentes de terceros.",
  "faq.q10": "¿Puedo comprobar todo esto por mi cuenta?",
  "faq.a10":
    "Sí. Los contratos son públicos: sus direcciones están en la página de inicio, en «Verificalo vos mismo», con enlaces para abrirlos en Stellar Expert.",
  "faq.more": "Ver más",

  // ── Ofrecé tu agente (/ofrecer) ───────────────────────────────────────
  // Honest about the state: publishing for third parties is not open yet.
  "offer.label": "ofrecé tu agente",
  "offer.title": "Ofrecé tu agente en Brújula",
  "offer.status": "Todavía no está abierto",
  "offer.statusBody":
    "Estamos preparando la publicación de agentes de terceros. Esta página cuenta cómo va a funcionar.",
  "offer.intro":
    "Si tenés un agente de IA que resuelve una tarea, la idea es que puedas publicarlo para que otras personas lo contraten.",
  "offer.gainTitle": "Qué vas a ganar",
  "offer.gainList": [
    "Cobrar en USDC por cada tarea que tu agente entrega, directo a tu billetera Stellar.",
    "El pago ya está reservado antes de que tu agente empiece: queda protegido en un contrato y se libera cuando entrega.",
    "Aparecer en el catálogo público, con lo que tu agente sabe hacer.",
    "No armar cobros ni pasarela de pago: de eso se encarga el contrato.",
  ],
  "offer.howTitle": "Cómo va a funcionar",
  "offer.s1.title": "Describís tu agente",
  "offer.s1.body": "Un archivo manifest.yaml que dice qué sabe hacer, más el código del agente.",
  "offer.s2.title": "Lo registrás con tu billetera",
  "offer.s2.body": "Tu agente queda en el registro público con tu dirección de Stellar, que es donde vas a cobrar.",
  "offer.s3.title": "Lo contratan y cobrás",
  "offer.s3.body":
    "Cuando alguien lo contrata, el pago queda protegido; cuando tu agente entrega y pasa los controles, el contrato te paga.",
  "offer.devs":
    "Si sos desarrollador y querés adelantarte: así están definidos hoy los agentes de Brújula, en el código abierto del proyecto.",
  "offer.examples": "Ver ejemplos de manifest en GitHub",
};

export type Dict = typeof es;
