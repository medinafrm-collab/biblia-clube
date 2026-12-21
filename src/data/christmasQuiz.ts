export type ChristmasQuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  reference: string;
};

export const CHRISTMAS_QUIZ_PATH = "/quiz-nascimento-de-jesus";

/**
 * Quiz especial de fim de ano: 12 perguntas sobre os relatos do nascimento de
 * Jesus em Mateus 1–2 e Lucas 1–2. As referências usam a mesma tradução do
 * leitor bíblico do site (Almeida 1819, Bíblia Livre). As respostas corretas
 * ficam distribuídas igualmente entre as posições A, B, C e D.
 */
export const christmasQuizQuestions: ChristmasQuizQuestion[] = [
  {
    id: "natal-cidade",
    question: "Em que cidade Jesus nasceu?",
    options: ["Nazaré", "Jerusalém", "Belém", "Cafarnaum"],
    correctAnswer: "Belém",
    explanation:
      "José e Maria moravam em Nazaré, na Galileia, mas subiram à Judeia, à cidade de Davi chamada Belém. Lucas registra que foi ali que se completaram os dias do parto. Mateus 2:1 confirma o mesmo lugar: Belém da Judeia.",
    reference: "Lucas 2:4-7",
  },
  {
    id: "natal-anjo",
    question: "Qual anjo foi enviado a Maria, em Nazaré, para anunciar o nascimento de Jesus?",
    options: ["Gabriel", "Miguel", "Elias", "Zacarias"],
    correctAnswer: "Gabriel",
    explanation:
      "Lucas identifica o mensageiro pelo nome: o anjo Gabriel foi enviado por Deus a uma cidade da Galileia chamada Nazaré, a uma virgem prometida em casamento a José. Elias é um profeta e Zacarias é o pai de João Batista, que também recebeu a visita de Gabriel no templo.",
    reference: "Lucas 1:26-31",
  },
  {
    id: "natal-manjedoura",
    question: "Onde Maria deitou o menino depois de envolvê-lo em panos?",
    options: ["Num berço de madeira", "Numa cesta de juncos", "Na casa de Isabel", "Numa manjedoura"],
    correctAnswer: "Numa manjedoura",
    explanation:
      "Lucas 2:7 diz que Maria envolveu o filho em panos e o deitou numa manjedoura, porque não havia lugar para eles na hospedaria. A cesta de juncos lembra outra história, a de Moisés no rio, em Êxodo 2.",
    reference: "Lucas 2:7",
  },
  {
    id: "natal-recenseamento",
    question: "Segundo Lucas, por que José e Maria viajaram a Belém?",
    options: [
      "Para se registrar no recenseamento ordenado por César Augusto",
      "Para fugir do rei Herodes",
      "Para celebrar a Páscoa em Jerusalém",
      "Para visitar a prima Isabel",
    ],
    correctAnswer: "Para se registrar no recenseamento ordenado por César Augusto",
    explanation:
      "Um decreto de César Augusto mandou que todos se registrassem, cada um em sua cidade. José era da casa e família de Davi, por isso foi a Belém, a cidade de Davi, com Maria. A fuga por causa de Herodes acontece depois do nascimento, em Mateus 2.",
    reference: "Lucas 2:1-5",
  },
  {
    id: "natal-pastores",
    question: "A quem um anjo anunciou o nascimento, durante a noite, no campo?",
    options: ["Aos magos do oriente", "Aos pastores que vigiavam o rebanho", "Aos sacerdotes do templo", "Ao rei Herodes"],
    correctAnswer: "Aos pastores que vigiavam o rebanho",
    explanation:
      "Os pastores estavam no campo vigiando o rebanho durante a noite quando o anjo lhes disse que na cidade de Davi havia nascido o Salvador. Os magos aparecem só em Mateus e foram guiados por uma estrela, não por um anúncio no campo.",
    reference: "Lucas 2:8-11",
  },
  {
    id: "natal-rei",
    question: "Segundo Mateus, nos dias de qual rei Jesus nasceu em Belém da Judeia?",
    options: ["Davi", "Salomão", "Herodes", "Acabe"],
    correctAnswer: "Herodes",
    explanation:
      "Mateus situa o nascimento \"nos dias do rei Herodes\". Davi e Salomão viveram séculos antes; Belém é chamada cidade de Davi porque Davi nasceu ali. Acabe foi rei de Israel, no norte, muito antes.",
    reference: "Mateus 2:1",
  },
  {
    id: "natal-presentes",
    question: "Quais presentes os magos ofereceram ao menino?",
    options: ["Ouro, prata e mirra", "Pão, vinho e azeite", "Ouro, incenso e mirra", "Incenso, linho e prata"],
    correctAnswer: "Ouro, incenso e mirra",
    explanation:
      "Ao entrarem na casa, os magos se prostraram, adoraram o menino e abriram seus tesouros: ouro, incenso e mirra. O texto lista três presentes, mas não diz quantos magos eram.",
    reference: "Mateus 2:11",
  },
  {
    id: "natal-estrela",
    question: "O que ia adiante dos magos e parou sobre o lugar onde o menino estava?",
    options: ["Um anjo", "A estrela", "Os pastores", "Uma coluna de fogo"],
    correctAnswer: "A estrela",
    explanation:
      "Herodes enviou os magos a Belém. No caminho, a estrela que tinham visto no oriente ia adiante deles até parar sobre onde o menino estava, e eles se alegraram muito. A coluna de fogo guiava Israel no deserto, em Êxodo.",
    reference: "Mateus 2:7-10",
  },
  {
    id: "natal-fuga",
    question: "Para onde José levou Maria e o menino para protegê-lo de Herodes?",
    options: ["Nazaré", "Babilônia", "Damasco", "Egito"],
    correctAnswer: "Egito",
    explanation:
      "Avisado em sonho por um anjo, José se levantou de noite, tomou o menino e sua mãe e foi para o Egito, onde ficaram até a morte de Herodes. Só depois a família foi morar em Nazaré.",
    reference: "Mateus 2:13-15",
  },
  {
    id: "natal-emanuel",
    question: "Qual nome, citado por Mateus a partir do profeta, significa \"Deus conosco\"?",
    options: ["Messias", "Emanuel", "Cristo", "Rabi"],
    correctAnswer: "Emanuel",
    explanation:
      "Mateus cita a profecia de Isaías 7:14: a virgem conceberá e dará à luz um filho, e chamarão seu nome Emanuel. O próprio evangelista traduz o nome: \"Deus conosco\". Messias e Cristo significam \"ungido\"; Rabi significa \"mestre\".",
    reference: "Mateus 1:22-23",
  },
  {
    id: "natal-simeao",
    question: "Quem, no templo, tomou o menino nos braços e disse que seus olhos tinham visto a salvação?",
    options: ["Simeão", "Zacarias", "Nicodemos", "José de Arimateia"],
    correctAnswer: "Simeão",
    explanation:
      "Simeão era um homem justo e devoto de Jerusalém. O Espírito Santo lhe revelara que não morreria antes de ver o Cristo. Quando José e Maria levaram Jesus ao templo, ele tomou o menino nos braços e louvou a Deus.",
    reference: "Lucas 2:25-32",
  },
  {
    id: "natal-ana",
    question: "Qual profetisa idosa, da tribo de Aser, falava do menino a todos que esperavam a redenção?",
    options: ["Isabel", "Débora", "Miriã", "Ana"],
    correctAnswer: "Ana",
    explanation:
      "Ana, filha de Fanuel, da tribo de Aser, não se afastava do templo e servia a Deus com jejuns e orações. Ao ver o menino, agradeceu ao Senhor e falava dele aos que esperavam a redenção em Jerusalém.",
    reference: "Lucas 2:36-38",
  },
];
