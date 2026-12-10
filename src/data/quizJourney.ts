// Tipos e funções leves sobre as jornadas do quiz. Ficam fora de
// quizQuestions.ts para que componentes do navegador (como o aviso
// "Continue de onde parou" na página inicial) não carreguem o banco
// inteiro de perguntas só para validar o progresso salvo.

export type QuizTopicId =
  | "geral"
  | "antigo-testamento"
  | "jesus-evangelhos"
  | "personagens"
  | "mulheres-da-biblia"
  | "parabolas-de-jesus"
  | "lugares-da-biblia"
  | "igreja-primitiva";

export type QuizJourney = 1 | 2 | 3 | 4 | 5;

export function getQuizContentRevision(topic: QuizTopicId, journey: QuizJourney) {
  return topic === "geral" && journey === 1 ? 2 : 1;
}

export function isQuizJourney(value: unknown): value is QuizJourney {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}
