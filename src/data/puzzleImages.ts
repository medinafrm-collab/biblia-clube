export type PuzzleDifficulty = "easy" | "medium" | "hard";

export type PuzzleDifficultyOption = {
  id: PuzzleDifficulty;
  label: string;
  grid: number;
  description: string;
};

export const puzzleDifficulties: PuzzleDifficultyOption[] = [
  {
    id: "easy",
    label: "Fácil",
    grid: 3,
    description: "9 peças, com marcação das peças no lugar certo.",
  },
  {
    id: "medium",
    label: "Médio",
    grid: 4,
    description: "16 peças, com marcação das peças no lugar certo.",
  },
  {
    id: "hard",
    label: "Difícil",
    grid: 5,
    description: "25 peças, sem marcação de acerto.",
  },
];

export type PuzzleImage = {
  id: string;
  title: string;
  image: string;
  alt: string;
  reference: string;
  summary: string;
  detail: string;
};

/*
 * Ilustrações próprias do Bíblia Clube, desenhadas em SVG para este jogo.
 * Cada objeto aponta para uma passagem que pode ser aberta no leitor bíblico.
 */
export const puzzleImages: PuzzleImage[] = [
  {
    id: "arca-de-noe",
    title: "Arca de Noé",
    image: "/images/quebra-cabeca/arca-de-noe.svg",
    alt: "Ilustração da arca de Noé sobre as águas, com arco-íris e uma pomba levando um ramo de oliveira",
    reference: "Gênesis 6:14-16",
    summary:
      "Deus orientou Noé a construir uma arca de madeira, com aposentos, uma janela e uma porta lateral.",
    detail:
      "A pomba com a folha de oliveira aparece em Gênesis 8:11 e indica a Noé que as águas haviam baixado.",
  },
  {
    id: "arca-da-alianca",
    title: "Arca da Aliança",
    image: "/images/quebra-cabeca/arca-da-alianca.svg",
    alt: "Ilustração da arca da aliança dourada, com dois querubins sobre a tampa e varas para o transporte",
    reference: "Êxodo 25:10-22",
    summary:
      "Uma arca de madeira de acácia coberta de ouro, com dois querubins sobre a tampa e varas para ser carregada.",
    detail:
      "As varas passavam por argolas nos cantos e não deviam ser retiradas (Êxodo 25:15).",
  },
  {
    id: "templo",
    title: "Templo de Salomão",
    image: "/images/quebra-cabeca/templo.svg",
    alt: "Ilustração de um templo de pedra com duas colunas de bronze na entrada, escadaria e palmeiras",
    reference: "1 Reis 6:1-14",
    summary:
      "Salomão começou a construir a casa do Senhor em Jerusalém no quarto ano do seu reinado.",
    detail:
      "As duas colunas do pórtico receberam os nomes de Jaquim e Boaz (1 Reis 7:21).",
  },
  {
    id: "vaso-do-oleiro",
    title: "Vaso do oleiro",
    image: "/images/quebra-cabeca/vaso-do-oleiro.svg",
    alt: "Ilustração de um vaso de barro sobre a roda do oleiro, em uma oficina com prateleiras de jarros",
    reference: "Jeremias 18:1-6",
    summary:
      "Na casa do oleiro, Jeremias viu um vaso ser refeito na roda e ouviu que o povo estava nas mãos de Deus como o barro.",
    detail:
      "O vaso que se estragou não foi descartado: o oleiro fez dele outro vaso (Jeremias 18:4).",
  },
  {
    id: "pergaminho",
    title: "Rolo das Escrituras",
    image: "/images/quebra-cabeca/pergaminho.svg",
    alt: "Ilustração de um rolo de pergaminho aberto sobre uma mesa de madeira, iluminado por uma lamparina",
    reference: "Lucas 4:16-21",
    summary:
      "Na sinagoga de Nazaré, Jesus recebeu o livro do profeta Isaías, leu uma passagem e depois o devolveu.",
    detail:
      "Na época, os livros eram escritos em rolos, que eram abertos até o trecho desejado.",
  },
  {
    id: "harpa",
    title: "Harpa de Davi",
    image: "/images/quebra-cabeca/harpa.svg",
    alt: "Ilustração de uma harpa de madeira em um campo ao entardecer, com ovelhas e notas musicais",
    reference: "1 Samuel 16:23",
    summary:
      "Davi tocava harpa para o rei Saul, que encontrava alívio quando ouvia a música.",
    detail:
      "Antes de servir a Saul, Davi cuidava das ovelhas da família (1 Samuel 16:11).",
  },
  {
    id: "funda-de-davi",
    title: "Funda de Davi",
    image: "/images/quebra-cabeca/funda-de-davi.svg",
    alt: "Ilustração de uma funda de couro, cinco pedras lisas à beira de um riacho e uma bolsa de pastor",
    reference: "1 Samuel 17:40",
    summary:
      "Davi escolheu cinco pedras lisas do ribeiro, guardou-as na bolsa de pastor e levou a funda na mão.",
    detail:
      "A funda era um instrumento comum entre pastores, usado para proteger o rebanho.",
  },
  {
    id: "candelabro",
    title: "Candelabro de ouro",
    image: "/images/quebra-cabeca/candelabro.svg",
    alt: "Ilustração de um candelabro de ouro com sete lâmpadas acesas diante de uma cortina",
    reference: "Êxodo 25:31-37",
    summary:
      "O candelabro do tabernáculo era de ouro puro, com seis braços saindo da haste central e sete lâmpadas.",
    detail:
      "Os braços tinham copos em forma de flor de amendoeira, com botões e flores (Êxodo 25:33).",
  },
  {
    id: "paes-e-peixes",
    title: "Cinco pães e dois peixes",
    image: "/images/quebra-cabeca/paes-e-peixes.svg",
    alt: "Ilustração de um cesto com cinco pães e dois peixes em um gramado à beira de um lago",
    reference: "João 6:9-13",
    summary:
      "Um menino tinha cinco pães de cevada e dois peixinhos; Jesus deu graças e alimentou a multidão.",
    detail:
      "Depois da refeição, os discípulos recolheram doze cestos com os pedaços que sobraram (João 6:13).",
  },
  {
    id: "lampada",
    title: "Lâmpada de azeite",
    image: "/images/quebra-cabeca/lampada.svg",
    alt: "Ilustração de uma lâmpada de barro acesa à noite, iluminando um caminho",
    reference: "Salmos 119:105",
    summary:
      "O salmista compara a palavra de Deus a uma lâmpada para os pés e a uma luz para o caminho.",
    detail:
      "Lâmpadas de barro com azeite eram comuns nas casas e aparecem também na parábola de Mateus 25:1-13.",
  },
];
