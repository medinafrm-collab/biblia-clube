"use client";

import { trackGoogleAnalyticsEvent } from "@/lib/googleAnalytics";

export type AnalyticsValue = string | number | boolean | null;

export type GameEventProperties = Record<string, AnalyticsValue>;

export type GameId =
  | "quiz"
  | "modo-grupo"
  | "ligue-os-pares"
  | "jogo-da-memoria"
  | "complete-a-frase"
  | "quem-sou-eu"
  | "quebra-cabeca"
  | "palavra-escondida"
  | "quiz-natal"
  | "quiz-ano-novo";

export function trackGameEvent(
  game: GameId,
  action: string,
  properties: GameEventProperties = {},
) {
  // Os eventos vão só para o GA4. O Vercel Analytics continua medindo as
  // visitas, mas no plano Hobby não permite ler eventos personalizados.
  try {
    trackGoogleAnalyticsEvent(`game_${action}`, {
      game,
      ...properties,
    });
  } catch {
    // Analytics should never interrupt the game experience.
  }
}
