export type HiddenWordLevelId = "facil" | "medio" | "dificil";

export type HiddenWordLevel = {
  id: HiddenWordLevelId;
  title: string;
  description: string;
  chances: number;
};

export type HiddenWord = {
  id: string;
  level: HiddenWordLevelId;
  /** Palavra exibida ao final, com acentos. */
  word: string;
  category: string;
  /**
   * Trecho copiado da Almeida 1819 (Bíblia Livre), mesma tradução do leitor
   * bíblico do site. O validador confere se o trecho existe na referência e
   * se contém a palavra, que fica oculta enquanto a rodada está em andamento.
   */
  hintText: string;
  reference: string;
  explanation: string;
};

export const HIDDEN_WORD_ROUND_SIZE = 5;
export const HIDDEN_WORD_HINT_THRESHOLD = 2;

export const hiddenWordLevels: HiddenWordLevel[] = [
  {
    id: "facil",
    title: "Fácil",
    description: "Palavras curtas e conhecidas, como personagens, lugares e objetos das histórias mais lembradas.",
    chances: 7,
  },
  {
    id: "medio",
    title: "Médio",
    description: "Nomes e termos um pouco mais longos, presentes em parábolas, viagens e encontros com Jesus.",
    chances: 6,
  },
  {
    id: "dificil",
    title: "Difícil",
    description: "Palavras longas ou menos lembradas, de cidades, festas, objetos e personagens das cartas e dos profetas.",
    chances: 5,
  },
];

export const hiddenWords: HiddenWord[] = [
  // Fácil
  {
    id: "arca",
    level: "facil",
    word: "Arca",
    category: "Objeto",
    hintText: "Faze-te uma arca de madeira de gôfer: farás aposentos na arca e a selarás com betume por dentro e por fora.",
    reference: "Gênesis 6:14",
    explanation: "Deus orientou Noé a construir uma grande embarcação de madeira, com compartimentos e vedada com betume, para preservar sua família e os animais.",
  },
  {
    id: "pomba",
    level: "facil",
    word: "Pomba",
    category: "Animal",
    hintText: "Enviou também de si à pomba, para ver se as águas se haviam retirado de sobre a face da terra;",
    reference: "Gênesis 8:8",
    explanation: "Depois do dilúvio, Noé soltou a pomba para saber se a terra já estava seca. Mais tarde ela voltou com uma folha de oliveira no bico.",
  },
  {
    id: "pastor",
    level: "facil",
    word: "Pastor",
    category: "Imagem bíblica",
    hintText: "O SENHOR é meu pastor, nada me faltará.",
    reference: "Salmos 23:1",
    explanation: "O Salmo 23 usa a figura de quem conduz, protege e alimenta as ovelhas para falar do cuidado de Deus com o seu povo.",
  },
  {
    id: "mana",
    level: "facil",
    word: "Maná",
    category: "Alimento",
    hintText: "E a casa de Israel o chamou maná; e era como semente de coentro, branco, e seu sabor como de bolos com mel.",
    reference: "Êxodo 16:31",
    explanation: "Durante a caminhada pelo deserto, Israel recebia todas as manhãs um alimento que não conhecia. O texto descreve sua cor e seu sabor.",
  },
  {
    id: "jonas",
    level: "facil",
    word: "Jonas",
    category: "Personagem",
    hintText: "Mas o SENHOR havia preparado um grande peixe para que tragasse a Jonas; e Jonas esteve três dias e três noites no ventre do peixe.",
    reference: "Jonas 1:17",
    explanation: "O profeta tentou fugir da missão de ir a Nínive. No ventre do grande peixe, ele orou, e depois recebeu uma segunda oportunidade de obedecer.",
  },
  {
    id: "estrela",
    level: "facil",
    word: "Estrela",
    category: "Sinal no céu",
    hintText: "Dizendo: Onde está o Rei nascido dos Judeus? Porque vimos sua estrela no oriente, e viemos adorá-lo.",
    reference: "Mateus 2:2",
    explanation: "Os magos vieram do oriente a Jerusalém perguntando pelo rei recém-nascido, porque tinham visto um sinal no céu.",
  },
  {
    id: "davi",
    level: "facil",
    word: "Davi",
    category: "Personagem",
    hintText: "E Samuel tomou o chifre do azeite, e ungiu-o dentre seus irmãos: e desde aquele dia em diante o espírito do SENHOR tomou a Davi.",
    reference: "1 Samuel 16:13",
    explanation: "O filho mais novo de Jessé cuidava das ovelhas quando foi ungido por Samuel, diante dos irmãos, como futuro rei de Israel.",
  },
  {
    id: "pedro",
    level: "facil",
    word: "Pedro",
    category: "Personagem",
    hintText: "Enquanto Jesus andava junto ao mar da Galileia, viu dois irmãos: Simão, chamado Pedro, e seu irmão André, lançarem a rede ao mar, porque eram pescadores.",
    reference: "Mateus 4:18",
    explanation: "Simão era pescador no mar da Galileia quando foi chamado por Jesus, junto com seu irmão André, para segui-lo.",
  },
  {
    id: "jardim",
    level: "facil",
    word: "Jardim",
    category: "Lugar",
    hintText: "E havia o SENHOR Deus plantado um jardim em Éden ao oriente, e pôs ali ao homem que havia formado.",
    reference: "Gênesis 2:8",
    explanation: "O relato da criação descreve um lugar plantado por Deus no Éden, onde o primeiro homem foi colocado para cultivar e guardar.",
  },
  {
    id: "paes",
    level: "facil",
    word: "Pães",
    category: "Alimento",
    hintText: "Um menino está aqui que tem cinco pães de cevada e dois peixinhos; mas que é isto entre tantos?",
    reference: "João 6:9",
    explanation: "André apresentou a Jesus o pouco que um menino tinha. A partir dessa pequena oferta, a multidão foi alimentada.",
  },
  {
    id: "belem",
    level: "facil",
    word: "Belém",
    category: "Lugar",
    hintText: "E sendo Jesus já nascido em Belém da Judeia, nos dias do rei Herodes, eis que vieram uns magos do oriente a Jerusalém,",
    reference: "Mateus 2:1",
    explanation: "A pequena cidade da Judeia, ligada à família de Davi, é o lugar onde Jesus nasceu.",
  },
  {
    id: "luz",
    level: "facil",
    word: "Luz",
    category: "Criação",
    hintText: "E disse Deus: Haja luz; e houve luz.",
    reference: "Gênesis 1:3",
    explanation: "No primeiro dia do relato da criação, Deus fala e a primeira coisa criada aparece em meio às trevas.",
  },

  // Médio
  {
    id: "mostarda",
    level: "medio",
    word: "Mostarda",
    category: "Planta",
    hintText: "Ele lhes propôs outra parábola: O Reino dos céus é semelhante a um grão de mostarda que alguém tomou e semeou no seu campo.",
    reference: "Mateus 13:31",
    explanation: "Jesus compara o Reino a uma semente muito pequena que cresce e se torna uma planta grande, capaz de abrigar as aves.",
  },
  {
    id: "zaqueu",
    level: "medio",
    word: "Zaqueu",
    category: "Personagem",
    hintText: "E eis que havia ali um homem, chamado pelo nome de Zaqueu, e este era chefe dos publicanos, e era rico.",
    reference: "Lucas 19:2",
    explanation: "O chefe dos cobradores de impostos de Jericó subiu numa árvore para ver Jesus e, depois do encontro, decidiu reparar o que havia tirado das pessoas.",
  },
  {
    id: "nazare",
    level: "medio",
    word: "Nazaré",
    category: "Lugar",
    hintText: "E no sexto mês o anjo Gabriel foi enviado por Deus a uma cidade da Galileia, chamada Nazaré,",
    reference: "Lucas 1:26",
    explanation: "Foi nessa cidade da Galileia que Maria recebeu o anúncio do anjo Gabriel, e foi ali que Jesus cresceu.",
  },
  {
    id: "samaritano",
    level: "medio",
    word: "Samaritano",
    category: "Personagem de parábola",
    hintText: "Porém um certo samaritano, que ia pelo caminho, veio junto a ele, e vendo-o, teve compaixão",
    reference: "Lucas 10:33",
    explanation: "Na parábola contada por Jesus, um viajante de quem pouco se esperava para, cuida do homem ferido e paga por sua hospedagem.",
  },
  {
    id: "jordao",
    level: "medio",
    word: "Jordão",
    category: "Rio",
    hintText: "Então Jesus veio da Galileia ao Jordão até João para ser por ele batizado.",
    reference: "Mateus 3:13",
    explanation: "O principal rio da região é o lugar onde João batizava e onde Jesus foi batizado antes de iniciar seu ministério público.",
  },
  {
    id: "sinai",
    level: "medio",
    word: "Sinai",
    category: "Monte",
    hintText: "E desceu o SENHOR sobre o monte de Sinai, sobre o cume do monte: e chamou o SENHOR a Moisés ao cume do monte, e Moisés subiu.",
    reference: "Êxodo 19:20",
    explanation: "No deserto, Moisés subiu a esse monte para encontrar Deus. Ali Israel recebeu os mandamentos e a aliança.",
  },
  {
    id: "cordeiro",
    level: "medio",
    word: "Cordeiro",
    category: "Imagem bíblica",
    hintText: "O dia seguinte viu João a Jesus vir a ele, e disse: Eis o Cordeiro de Deus, que tira o pecado do mundo.",
    reference: "João 1:29",
    explanation: "João Batista apresenta Jesus com uma imagem ligada aos sacrifícios e à Páscoa de Israel.",
  },
  {
    id: "nicodemos",
    level: "medio",
    word: "Nicodemos",
    category: "Personagem",
    hintText: "E havia um homem dos fariseus, cujo nome era Nicodemos, chefe dos judeus.",
    reference: "João 3:1",
    explanation: "Esse fariseu procurou Jesus à noite e ouviu sobre a necessidade de nascer de novo. Mais tarde, ajudou a sepultar o corpo de Jesus.",
  },
  {
    id: "barnabe",
    level: "medio",
    word: "Barnabé",
    category: "Personagem",
    hintText: "E José, chamado pelos apóstolos pelo sobrenome de Barnabé (que traduzido é filho da consolação), levita, natural do Chipre,",
    reference: "Atos 4:36",
    explanation: "O apelido dado pelos apóstolos significa filho da consolação. Ele vendeu um campo para ajudar a igreja e depois acompanhou Paulo em viagens missionárias.",
  },
  {
    id: "tabita",
    level: "medio",
    word: "Tabita",
    category: "Personagem",
    hintText: "E havia em Jope uma certa discípula, de nome Tabita, que traduzido se diz Dorcas. Esta estava cheia de boas obras",
    reference: "Atos 9:36",
    explanation: "Essa discípula de Jope era conhecida por suas boas obras e pelas roupas que fazia para as viúvas da cidade.",
  },
  {
    id: "bartimeu",
    level: "medio",
    word: "Bartimeu",
    category: "Personagem",
    hintText: "E vieram a Jericó. E saindo ele, e seus discípulos, e uma grande multidão de Jericó, estava Bartimeu, um cego, filho de Timeu, sentado junto ao caminho.",
    reference: "Marcos 10:46",
    explanation: "O homem cego que pedia esmolas na saída de Jericó clamou por Jesus mesmo quando mandavam que se calasse, e voltou a ver.",
  },
  {
    id: "salomao",
    level: "medio",
    word: "Salomão",
    category: "Personagem",
    hintText: "Em uma noite, o SENHOR apareceu a Salomão em sonhos. E Deus lhe disse: Pede o que",
    reference: "1 Reis 3:5",
    explanation: "O filho de Davi recebeu de Deus a oportunidade de pedir o que quisesse e escolheu sabedoria para governar o povo.",
  },

  // Difícil
  {
    id: "melquisedeque",
    level: "dificil",
    word: "Melquisedeque",
    category: "Personagem",
    hintText: "Então Melquisedeque, rei de Salém, tirou pão e vinho; o qual era sacerdote do Deus altíssimo;",
    reference: "Gênesis 14:18",
    explanation: "Rei de Salém e sacerdote, ele abençoou Abrão. A carta aos Hebreus retoma sua figura ao falar do sacerdócio de Jesus.",
  },
  {
    id: "tessalonica",
    level: "dificil",
    word: "Tessalônica",
    category: "Cidade",
    hintText: "E viajando por Anfípolis e Apolônia, vieram a Tessalônica, onde havia uma sinagoga de judeus.",
    reference: "Atos 17:1",
    explanation: "Paulo e Silas pregaram nessa cidade da Macedônia. Mais tarde, Paulo escreveu duas cartas à igreja que se formou ali.",
  },
  {
    id: "filacterios",
    level: "dificil",
    word: "Filactérios",
    category: "Objeto",
    hintText: "E fazem todas as suas obras a fim de serem vistos pelas pessoas: por isso alargam seus filactérios,",
    reference: "Mateus 23:5",
    explanation: "Eram pequenas caixas com trechos da Lei, presas à testa e ao braço. Jesus criticou quem as ampliava apenas para ser admirado.",
  },
  {
    id: "pentecostes",
    level: "dificil",
    word: "Pentecostes",
    category: "Festa",
    hintText: "E ao se cumprir o dia de Pentecostes, estavam todos concordando no mesmo lugar.",
    reference: "Atos 2:1",
    explanation: "A festa celebrada cinquenta dias depois da Páscoa reunia peregrinos em Jerusalém. Nesse dia, os discípulos receberam o Espírito Santo.",
  },
  {
    id: "emanuel",
    level: "dificil",
    word: "Emanuel",
    category: "Nome profético",
    hintText: "eis que a virgem conceberá, e fará nascer um filho, e ela chamará seu nome Emanuel.",
    reference: "Isaías 7:14",
    explanation: "O nome anunciado por Isaías significa Deus conosco. Mateus retoma essa profecia ao narrar o nascimento de Jesus.",
  },
  {
    id: "zorobabel",
    level: "dificil",
    word: "Zorobabel",
    category: "Personagem",
    hintText: "veio a palavra do SENHOR, por meio do profeta Ageu, a Zorobabel filho de Sealtiel, governador de Judá,",
    reference: "Ageu 1:1",
    explanation: "Governador de Judá depois do exílio, ele foi encorajado pelo profeta Ageu a retomar a reconstrução do templo em Jerusalém.",
  },
  {
    id: "getsemani",
    level: "dificil",
    word: "Getsêmani",
    category: "Lugar",
    hintText: "Então Jesus veio com eles a um lugar chamado Getsêmani, e disse aos discípulos: Ficai sentados aqui, enquanto eu vou ali orar.",
    reference: "Mateus 26:36",
    explanation: "Nesse lugar ao pé do monte das Oliveiras, Jesus se afastou dos discípulos para orar na noite anterior à crucificação.",
  },
  {
    id: "cafarnaum",
    level: "dificil",
    word: "Cafarnaum",
    category: "Cidade",
    hintText: "E deixando Nazaré, veio a morar em Cafarnaum,",
    reference: "Mateus 4:13",
    explanation: "A cidade à beira do mar da Galileia serviu de base para boa parte do ministério de Jesus.",
  },
  {
    id: "epafrodito",
    level: "dificil",
    word: "Epafrodito",
    category: "Personagem",
    hintText: "Julguei necessário, porém, enviar-vos Epafrodito, meu irmão, cooperador,",
    reference: "Filipenses 2:25",
    explanation: "Enviado pela igreja de Filipos para ajudar Paulo, ele adoeceu gravemente, recuperou-se e foi mandado de volta para alegrar a igreja.",
  },
  {
    id: "arimateia",
    level: "dificil",
    word: "Arimateia",
    category: "Cidade",
    hintText: "E chegado o entardecer, veio um homem rico de Arimateia, por nome José, que também era discípulo de Jesus.",
    reference: "Mateus 27:57",
    explanation: "José, natural dessa cidade, era discípulo de Jesus e cedeu um túmulo novo para o sepultamento.",
  },
  {
    id: "tabernaculo",
    level: "dificil",
    word: "Tabernáculo",
    category: "Lugar de culto",
    hintText: "Então uma nuvem cobriu o tabernáculo do testemunho, e a glória do SENHOR encheu o tabernáculo.",
    reference: "Êxodo 40:34",
    explanation: "A tenda montada no deserto acompanhava Israel em suas viagens e era o lugar de encontro com Deus antes da construção do templo.",
  },
  {
    id: "pergaminhos",
    level: "dificil",
    word: "Pergaminhos",
    category: "Objeto",
    hintText: "Quando vieres, traz a capa que deixei em Trôade na casa de Carpo, e os livros, principalmente os pergaminhos.",
    reference: "2 Timóteo 4:13",
    explanation: "Ao final da vida, Paulo pede a Timóteo a capa e os escritos que havia deixado em Trôade, feitos de pele de animal preparada.",
  },
];
