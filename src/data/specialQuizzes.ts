import type { GameId } from "@/lib/analytics";
import { CHRISTMAS_QUIZ_PATH, christmasQuizQuestions } from "./christmasQuiz";
import { NEW_YEAR_QUIZ_PATH, newYearQuizQuestions } from "./newYearQuiz";

export type SpecialQuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  reference: string;
};

export type SpecialQuizId = "nascimento" | "ano-novo";

export type SpecialQuizConfig = {
  game: GameId;
  path: string;
  questions: SpecialQuizQuestion[];
  /** Nome completo, usado depois de "no": "acertei 12 de 12 no ...". */
  name: string;
  shortName: string;
  themeClass: string;
  badge: {
    name: string;
    /** Com artigo, depois de "Ganhei": "a Estrela de Belém". */
    withArticle: string;
    /** Depois de "Geramos uma imagem": "da sua Estrela de Belém". */
    ofYours: string;
    filename: string;
    scene: "estrela" | "amanhecer";
    /** Céu da imagem compartilhada, de cima para baixo. */
    sky: [string, string, string];
    ground: string;
    headerClass: string;
  };
  perfectText: string;
  message: { image: string; alt: string };
  perfectGroupIntro: string;
  resultGroupIntro: string;
  nextLink: { href: string; label: string };
  feedbackLabel: string;
};

export const specialQuizzes: Record<SpecialQuizId, SpecialQuizConfig> = {
  nascimento: {
    game: "quiz-natal",
    path: CHRISTMAS_QUIZ_PATH,
    questions: christmasQuizQuestions,
    name: "Quiz do Nascimento de Jesus",
    shortName: "Quiz do Nascimento",
    themeClass: "theme-natal",
    badge: {
      name: "Estrela de Belém",
      withArticle: "a Estrela de Belém",
      ofYours: "da sua Estrela de Belém",
      filename: "conquista-estrela-de-belem.png",
      scene: "estrela",
      sky: ["#4a1f18", "#7a3328", "#8f4233"],
      ground: "#341410",
      headerClass: "bg-[linear-gradient(180deg,#4a1f18_0%,#7a3328_70%,#8f4233_100%)]",
    },
    perfectText: "Como os magos, seguiu cada pista até o fim!",
    message: {
      image: "/images/games/parabens-fim-de-ano-bibliaclube.webp",
      alt: "Mensagem do Bíblia Clube: Parabéns! Você acertou todas as perguntas do Quiz do Nascimento de Jesus. Boas festas e um abençoado Ano Novo!",
    },
    perfectGroupIntro: "Desafie sua célula, sua família ou a classe da EBD a conquistar a Estrela de Belém nestas festas de fim de ano.",
    resultGroupIntro: "Use o Quiz do Nascimento no encontro de fim de ano da célula ou da família e siga com um roteiro pronto.",
    nextLink: { href: "/palavra-escondida#jogo", label: "Palavra Escondida: edição especial" },
    feedbackLabel: "quiz_natal_result",
  },
  "ano-novo": {
    game: "quiz-ano-novo",
    path: NEW_YEAR_QUIZ_PATH,
    questions: newYearQuizQuestions,
    name: "Quiz de Ano Novo",
    shortName: "Quiz de Ano Novo",
    themeClass: "",
    badge: {
      name: "Novo Começo",
      withArticle: "a conquista Novo Começo",
      ofYours: "da sua conquista Novo Começo",
      filename: "conquista-novo-comeco.png",
      scene: "amanhecer",
      sky: ["#0e2a37", "#26566b", "#c98a4b"],
      ground: "#0b202a",
      headerClass: "bg-[linear-gradient(180deg,#0e2a37_0%,#173c4d_65%,#26566b_100%)]",
    },
    perfectText: "Que as misericórdias do Senhor, novas a cada manhã, acompanhem você neste novo ano!",
    message: {
      image: "/images/games/parabens-ano-novo-bibliaclube.webp",
      alt: "Mensagem do Bíblia Clube: Parabéns! Você acertou todas as perguntas do Quiz de Ano Novo. Um abençoado Ano Novo! Lamentações 3:23: Elas são novas a cada manhã; grande é a tua fidelidade.",
    },
    perfectGroupIntro: "Desafie sua célula, sua família ou a classe da EBD a começar o ano com a conquista Novo Começo.",
    resultGroupIntro: "Use o Quiz de Ano Novo no primeiro encontro do ano da célula ou da família e siga com um roteiro pronto.",
    nextLink: { href: "/quiz-biblico#quiz", label: "Jogar o Quiz Bíblico" },
    feedbackLabel: "quiz_ano_novo_result",
  },
};
