import type { SpecialQuizQuestion } from "./specialQuizzes";

export const NEW_YEAR_QUIZ_PATH = "/quiz-de-ano-novo";

/**
 * Quiz de Ano Novo: 12 perguntas sobre recomeços na Bíblia, na ordem dos
 * livros. As referências usam a mesma tradução do leitor bíblico do site
 * (Almeida 1819, Bíblia Livre). As respostas corretas ficam distribuídas
 * igualmente entre as posições A, B, C e D.
 */
export const newYearQuizQuestions: SpecialQuizQuestion[] = [
  {
    id: "ano-novo-noe",
    question: "Depois do dilúvio, o que Noé edificou ao sair da arca?",
    options: ["Uma torre", "Um altar ao Senhor", "Uma cidade", "Um celeiro"],
    correctAnswer: "Um altar ao Senhor",
    explanation:
      "Ao sair da arca com a família e os animais, Noé edificou um altar ao Senhor e ofereceu holocaustos. É o primeiro gesto dele registrado em terra firme. A torre pertence a outra história, a de Babel, em Gênesis 11.",
    reference: "Gênesis 8:18-20",
  },
  {
    id: "ano-novo-primeiro-mes",
    question: "Em Êxodo 12, Deus estabelece qual mês será o primeiro do ano para Israel. Que celebração acontece nesse mês?",
    options: ["A Páscoa", "O Pentecostes", "A Festa dos Tabernáculos", "O Dia da Expiação"],
    correctAnswer: "A Páscoa",
    explanation:
      "Ainda no Egito, Deus disse a Moisés e Arão que aquele mês seria o princípio dos meses. Nele o povo comeria o cordeiro, já pronto para partir: era a Páscoa do Senhor. O calendário de Israel passava a começar pela lembrança da libertação.",
    reference: "Êxodo 12:1-11",
  },
  {
    id: "ano-novo-josue",
    question: "Depois da morte de Moisés, quem ouviu de Deus \"esforça-te e sê valente\" para conduzir o povo?",
    options: ["Calebe", "Gideão", "Samuel", "Josué"],
    correctAnswer: "Josué",
    explanation:
      "Josué, filho de Num, tinha sido assistente de Moisés. Deus o mandou atravessar o Jordão com todo o povo e prometeu estar com ele, assim como tinha estado com Moisés. Calebe é da mesma geração, mas a ordem foi dada a Josué.",
    reference: "Josué 1:1-9",
  },
  {
    id: "ano-novo-neemias",
    question: "Em quantos dias o muro de Jerusalém foi terminado no tempo de Neemias?",
    options: ["Em 7 dias", "Em 40 dias", "Em 52 dias", "Em 365 dias"],
    correctAnswer: "Em 52 dias",
    explanation:
      "Neemias encontrou Jerusalém arruinada e animou o povo a reconstruir o muro. Apesar da oposição, a obra terminou em cinquenta e dois dias, e até os inimigos reconheceram que Deus a tinha feito.",
    reference: "Neemias 6:15-16",
  },
  {
    id: "ano-novo-salmo-90",
    question: "No Salmo 90, o que se pede a Deus que ensine, para alcançar um coração sábio?",
    options: ["A contar os nossos dias", "A tocar a harpa", "A vencer os inimigos", "A construir o templo"],
    correctAnswer: "A contar os nossos dias",
    explanation:
      "O salmo compara a vida breve das pessoas com a eternidade de Deus. Por isso pede: ensina-nos a contar nossos dias, de tal maneira que alcancemos um coração sábio. É uma oração que combina com a virada do ano.",
    reference: "Salmos 90:10-12",
  },
  {
    id: "ano-novo-isaias",
    question: "Em Isaías 43, ao anunciar \"uma coisa nova\", o que Deus promete pôr no deserto?",
    options: ["Uma muralha", "Um palácio", "Uma vinha", "Um caminho"],
    correctAnswer: "Um caminho",
    explanation:
      "Deus diz ao povo para não ficar preso às coisas passadas, porque fará uma coisa nova: um caminho no deserto e rios na terra vazia. A imagem lembra a saída do Egito e aponta para uma nova libertação.",
    reference: "Isaías 43:18-19",
  },
  {
    id: "ano-novo-lamentacoes",
    question: "Segundo Lamentações 3, o que é novo a cada manhã?",
    options: ["O maná", "As misericórdias do Senhor", "Os sacrifícios", "As forças do guerreiro"],
    correctAnswer: "As misericórdias do Senhor",
    explanation:
      "Em meio à dor pela queda de Jerusalém, o autor encontra esperança: as misericórdias do Senhor não têm fim e são novas a cada manhã. O maná também aparecia de manhã, mas essa história está em Êxodo 16.",
    reference: "Lamentações 3:21-23",
  },
  {
    id: "ano-novo-ezequiel",
    question: "Em Ezequiel 36, Deus promete trocar o coração de pedra por um coração de quê?",
    options: ["Ouro", "Fogo", "Carne", "Barro"],
    correctAnswer: "Carne",
    explanation:
      "Deus promete um novo coração e um novo espírito: tira o coração de pedra e dá um coração de carne. A promessa continua com o Espírito de Deus, que leva o povo a andar nos seus estatutos.",
    reference: "Ezequiel 36:26-27",
  },
  {
    id: "ano-novo-pedro",
    question: "Depois da ressurreição, a quem Jesus perguntou três vezes \"tu me amas?\"",
    options: ["Tomé", "João", "Pedro", "Tiago"],
    correctAnswer: "Pedro",
    explanation:
      "Pedro tinha negado Jesus três vezes. Depois de uma refeição à beira do mar, Jesus lhe pergunta três vezes se o ama e, a cada resposta, confia a ele o cuidado das suas ovelhas. É um recomeço depois da queda.",
    reference: "João 21:15-17",
  },
  {
    id: "ano-novo-nova-criatura",
    question: "Segundo Paulo, em 2 Coríntios 5, o que é quem está em Cristo?",
    options: ["Uma nova criatura", "Um rei coroado", "Um servo do templo", "Um juiz das nações"],
    correctAnswer: "Uma nova criatura",
    explanation:
      "Paulo escreve que, se alguém está em Cristo, é uma nova criatura: as coisas velhas já passaram e tudo se fez novo. No trecho, ele liga essa mudança à reconciliação com Deus por meio de Cristo.",
    reference: "2 Coríntios 5:17",
  },
  {
    id: "ano-novo-filipenses",
    question: "Em Filipenses 3, o que Paulo diz fazer com as coisas que ficam para trás?",
    options: ["Ele as escreve", "Ele as lamenta", "Ele as repete", "Ele as esquece"],
    correctAnswer: "Ele as esquece",
    explanation:
      "Paulo reconhece que ainda não chegou ao fim da caminhada. Por isso esquece as coisas que ficam para trás, avança para as que estão adiante e prossegue para o alvo, como quem corre em busca do prêmio.",
    reference: "Filipenses 3:12-14",
  },
  {
    id: "ano-novo-apocalipse",
    question: "Complete a frase de Apocalipse 21: \"Eis que eu faço novas todas as...\"",
    options: ["Nações", "Coisas", "Estrelas", "Cidades"],
    correctAnswer: "Coisas",
    explanation:
      "João vê um novo céu e uma nova terra, e ouve que Deus limpará toda lágrima dos olhos do seu povo. Então, quem está sentado no trono declara: \"Eis que eu faço novas todas as coisas\".",
    reference: "Apocalipse 21:1-5",
  },
];
