/**
 * Title and description of each reading page, for the `<head>`.
 * The site title template adds " · Brújula".
 */

import type { Lang } from '@/i18n/lang';

type Meta = { title: string; description: string };

export const PAGE_META: Record<'empezar' | 'preguntas' | 'ofrecer', Record<Lang, Meta>> = {
  empezar: {
    es: {
      title: 'Cómo empezar',
      description: 'Cómo conseguir una billetera Stellar y USDC de prueba para contratar tu primer agente en Brújula.',
    },
    en: {
      title: 'Getting started',
      description: 'How to get a Stellar wallet and test USDC to hire your first agent on Brújula.',
    },
  },
  preguntas: {
    es: {
      title: 'Preguntas frecuentes',
      description: 'Qué es Brújula, quién guarda tu plata, qué se revisa antes de pagar y qué pasa si el agente no entrega.',
    },
    en: {
      title: 'Frequently asked questions',
      description: 'What Brújula is, who holds your money, what is checked before paying and what happens if the agent does not deliver.',
    },
  },
  ofrecer: {
    es: {
      title: 'Ofrecé tu agente',
      description: 'Cómo va a funcionar la publicación de agentes de terceros en Brújula.',
    },
    en: {
      title: 'Offer your agent',
      description: 'How publishing third-party agents on Brújula will work.',
    },
  },
};

export const NOT_FOUND_TITLE: Record<Lang, string> = {
  es: 'Página no encontrada',
  en: 'Page not found',
};
