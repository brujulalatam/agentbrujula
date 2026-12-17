/**
 * The Lyzard product page, in both languages.
 *
 * Built from Lyzard's own words: the signed-out page (`src/web/views.ts`
 * `signInPage`, copy in `src/i18n/web.ts`), the tips its pull request
 * dashboard shows (`src/i18n/messages.ts`) and the feature list of its
 * README. Product decision: the marketing copy never names the model or its
 * maker; Lyzard is the one who reviews.
 */

import type { IconName } from '@/components/ui/icons';
import type { Lang } from '@/i18n/lang';

export type Severity = 'critical' | 'major' | 'minor' | 'nit';

const es = {
  meta: {
    title: "Lyzard, revisión de código",
    description:
      "Lyzard revisa tus pull requests y proyectos completos, en los repositorios donde está instalado. Arreglos en un clic, análisis de fallas de CI y un registro en Stellar.",
  },
  label: "revisión de código",
  tagline: "Lyzard revisa tus pull requests y proyectos completos, en los repositorios donde está instalado.",
  signIn: "Entrar con GitHub",
  signInNote: "Lyzard solo ve los repositorios donde está instalada su GitHub App, y solo los que ya podés abrir.",
  severityLabel: "Gravedad de los hallazgos",
  severity: { critical: "Crítico", major: "Importante", minor: "Menor", nit: "Detalle" } as Record<Severity, string>,
  features: {
    label: "Qué hace",
    a: "Una revisión en cada",
    b: "pull request.",
    items: [
      {
        icon: "eye",
        title: "Revisión de código",
        body: "En cada pull request que se abre o se actualiza, Lyzard lee el diff, la versión nueva completa de los archivos que cambiaron y las reglas de tu repositorio, y reporta solo problemas accionables, ordenados por gravedad.",
      },
      {
        icon: "list",
        title: "Un solo panel por pull request",
        body: "Un único comentario con secciones plegables: análisis de fallas de CI, revisión de código, chequeos y automatizaciones, y consejos. Se edita en el lugar.",
      },
      {
        icon: "check",
        title: "Arreglos en un clic",
        body: "Cada hallazgo con arreglo trae la casilla «Aplicar este arreglo», y otra para aplicarlos todos en un solo commit. Al marcarla, el arreglo se sube a la rama del pull request, sin force push.",
      },
      {
        icon: "bolt",
        title: "Análisis de fallas de CI",
        body: "Cuando el CI falla, Lyzard lee los logs, agrupa las fallas que tienen la misma causa, distingue entre código, tests inestables e infraestructura, y ofrece un arreglo o volver a correr los jobs.",
      },
      {
        icon: "chat",
        title: "Chat en el pull request",
        body: "Mencioná a @lyzard en un comentario o en un hilo del código para hacer una pregunta o pedir un cambio. Los cambios se suben como un commit nuevo.",
      },
      {
        icon: "shield",
        title: "Freno al merge",
        body: "El check «Lyzard» falla cuando hay hallazgos bloqueantes (los críticos, por defecto). Hacelo obligatorio para bloquear los merges.",
      },
      {
        icon: "doc",
        title: "Revisión del proyecto completo",
        body: "Lyzard lee los archivos más importantes de una rama y escribe un informe de seguridad, bugs, arquitectura y mantenimiento, con cada hallazgo enlazado a sus líneas. Tarda unos minutos.",
      },
      {
        icon: "lock",
        title: "Registro en Stellar",
        body: "La huella de cada estado del panel y de cada informe queda en un contrato de Soroban que solo Lyzard puede escribir. Un panel editado, viejo o copiado de otro pull request se descarta.",
      },
    ] as { icon: IconName; title: string; body: string }[],
  },
  ask: {
    label: "Pedir una revisión",
    a: "Desde GitHub,",
    b: "sin salir del pull request.",
    body: "Lyzard revisa solo cada pull request que se abre o se actualiza. Para pedirle otra revisión desde la web de GitHub:",
    steps: [
      "Agregá la etiqueta lyzard-review desde la barra lateral del pull request.",
      "Marcá «Volver a revisar este pull request» al pie del panel de Lyzard.",
      "Tocá «Revisar de nuevo» en el check de Lyzard, en la pestaña Checks.",
    ],
    commandsLabel: "Comandos",
    commands: [
      ["@lyzard review", "vuelve a revisar el último commit."],
      ["@lyzard fix ci", "analiza el CI que falla y sube un arreglo si la causa está en el código."],
      ["@lyzard pause", "pausa las revisiones automáticas en este pull request."],
      ["@lyzard resume", "las vuelve a activar."],
      ["lyzard-skip", "una etiqueta para saltear un pull request."],
    ] as [command: string, description: string][],
  },
  close: {
    label: "Lyzard",
    a: "Tus repositorios,",
    b: "revisados.",
    body: "Entrá con GitHub para ver los repositorios donde está instalado Lyzard, pedir la revisión de un pull request abierto o de un proyecto completo, y leer sus informes.",
  },
};

export type LyzardCopy = typeof es;

const en: LyzardCopy = {
  meta: {
    title: "Lyzard, code review",
    description:
      "Lyzard reviews your pull requests and whole projects, on the repositories where it is installed. One-click fixes, CI failure analysis and a record on Stellar.",
  },
  label: "code review",
  tagline: "Lyzard reviews your pull requests and whole projects, on the repositories where it is installed.",
  signIn: "Sign in with GitHub",
  signInNote: "Lyzard only sees repositories where its GitHub App is installed, and only the ones you can already open.",
  severityLabel: "Severity of the findings",
  severity: { critical: "Critical", major: "Major", minor: "Minor", nit: "Nit" },
  features: {
    label: "What it does",
    a: "A review on every",
    b: "pull request.",
    items: [
      {
        icon: "eye",
        title: "Code review",
        body: "On every opened or updated pull request, Lyzard reads the diff, the full new version of the changed files and your repository rules, and reports only actionable problems, ranked by severity.",
      },
      {
        icon: "list",
        title: "One dashboard per pull request",
        body: "A single comment with collapsible sections: CI failure analysis, code review, checks and automations, and tips. It is edited in place.",
      },
      {
        icon: "check",
        title: "One-click fixes",
        body: "Each finding with a fix has an “Apply this fix” checkbox, plus one to apply them all in a single commit. Ticking it pushes the fix to the pull request's branch, never force-pushing.",
      },
      {
        icon: "bolt",
        title: "CI failure analysis",
        body: "When CI fails, Lyzard reads the logs, groups failures with the same root cause, tells code apart from flaky tests and infrastructure, and offers a fix or a re-run of the failed jobs.",
      },
      {
        icon: "chat",
        title: "Chat on the pull request",
        body: "Mention @lyzard in a comment or an inline thread to ask a question or request a change. Requests for changes are pushed as a new commit.",
      },
      {
        icon: "shield",
        title: "Merge gate",
        body: "The “Lyzard” check fails when there are blocking findings (critical ones, by default). Make it a required check to block merges.",
      },
      {
        icon: "doc",
        title: "Whole-project review",
        body: "Lyzard reads the most important files of a branch and writes a report on security, bugs, architecture and maintenance, with every finding linked to its lines. It takes a few minutes.",
      },
      {
        icon: "lock",
        title: "A record on Stellar",
        body: "The digest of every dashboard state and every report is kept in a Soroban contract that only Lyzard can write. An edited, replayed or copied dashboard is discarded instead of being trusted.",
      },
    ],
  },
  ask: {
    label: "Ask for a review",
    a: "From GitHub,",
    b: "without leaving the pull request.",
    body: "Lyzard reviews every pull request on its own when it is opened or updated. To ask for another review from GitHub's web UI:",
    steps: [
      "Add the lyzard-review label from the pull request sidebar.",
      "Tick “Review this pull request again” at the bottom of Lyzard's dashboard.",
      "Press “Review again” on the Lyzard check, in the Checks tab.",
    ],
    commandsLabel: "Commands",
    commands: [
      ["@lyzard review", "reviews the latest commit again."],
      ["@lyzard fix ci", "analyzes the failing CI and pushes a fix when the cause is in the code."],
      ["@lyzard pause", "stops automatic reviews on this pull request."],
      ["@lyzard resume", "turns them back on."],
      ["lyzard-skip", "a label that skips a pull request."],
    ],
  },
  close: {
    label: "Lyzard",
    a: "Your repositories,",
    b: "reviewed.",
    body: "Sign in with GitHub to see the repositories where Lyzard is installed, ask for a review of an open pull request or of a whole project, and read its reports.",
  },
};

const COPY: Record<Lang, LyzardCopy> = { es, en };

export function lyzardCopy(lang: Lang): LyzardCopy {
  return COPY[lang] ?? es;
}

/** The sample skin of the signed-out page: the scales a review's findings later get. */
export const SAMPLE_SEVERITIES: readonly Severity[] = ['critical', 'major', 'major', 'minor', 'minor', 'minor', 'nit', 'nit', 'nit', 'nit'];
