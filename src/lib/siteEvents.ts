"use client";

import {
  trackGoogleAnalyticsEvent,
  type GoogleAnalyticsParameters,
} from "@/lib/googleAnalytics";

/**
 * Catálogo dos eventos de navegação enviados ao GA4 (fora dos jogos).
 * Os eventos dos jogos continuam em `@/lib/analytics` (trackGameEvent).
 * A lista completa, com parâmetros, está em docs/monitoramento-eventos.md.
 */
export type SiteEventName =
  | "article_read"
  | "scripture_open"
  | "material_print"
  | "home_link_click"
  | "outbound_click";

export type ContentType =
  | "home"
  | "artigo"
  | "guia"
  | "dinamica"
  | "material"
  | "quiz-tema"
  | "jogo"
  | "outro";

const GAME_PATHS = new Set([
  "/quiz-biblico",
  "/modo-grupo",
  "/ligue-os-pares",
  "/complete-a-frase",
  "/palavra-escondida",
  "/quem-sou-eu",
  "/jogo-da-memoria-biblico",
  "/quebra-cabeca-biblico",
]);

export function contentTypeForPath(pathname: string): ContentType {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/biblioteca/")) return "artigo";
  if (pathname.startsWith("/guias/")) return "guia";
  if (pathname.startsWith("/dinamicas-para-celulas/")) return "dinamica";
  if (pathname.startsWith("/materiais/")) return "material";
  if (pathname.startsWith("/quiz-biblico/")) return "quiz-tema";
  if (GAME_PATHS.has(pathname)) return "jogo";
  return "outro";
}

/** Páginas de leitura em que medimos se a pessoa chegou perto do fim. */
export function isReadingPath(pathname: string) {
  const type = contentTypeForPath(pathname);
  return type === "artigo" || type === "guia" || type === "dinamica" || type === "material";
}

export function trackSiteEvent(
  name: SiteEventName,
  parameters: GoogleAnalyticsParameters = {},
) {
  try {
    trackGoogleAnalyticsEvent(name, parameters);
  } catch {
    // A medição nunca deve atrapalhar a navegação.
  }
}
