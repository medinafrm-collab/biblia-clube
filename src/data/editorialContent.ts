export type EditorialSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  schedule?: { time: string; title: string; text: string }[];
  questions?: string[];
  note?: string;
  reference?: string;
  sources?: { title: string; href: string }[];
};

export type EditorialArticle = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  audience: string;
  category: string;
  readTime: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  imageSource: string;
  updatedAt: string;
  updatedAtISO?: string;
  isNew?: boolean;
  introduction: string[];
  sections: EditorialSection[];
  relatedPaths: string[];
  /** Conteúdo dirigido a crianças: fica sem anúncios (ECA Digital e políticas do AdSense). */
  forChildren?: boolean;
};

const discussionImage = {
  image: "/images/editorial/jovens-em-conversa.jpg",
  imageAlt: "Grupo de jovens sentado em roda durante uma conversa",
  imageCredit: "Foto: Caleb Oquendo / Pexels",
  imageSource:
    "https://www.pexels.com/photo/young-adults-engaged-in-group-discussion-34516196/",
};

const gamesImage = {
  image: "/images/editorial/amigos-jogando.jpg",
  imageAlt: "Amigos reunidos ao redor de uma mesa durante um jogo",
  imageCredit: "Foto: Pavel Danilyuk / Pexels",
  imageSource:
    "https://www.pexels.com/photo/friends-playing-a-board-game-together-8111352/",
};

const digitalGamesImage = {
  image: "/images/editorial/jogos-digitais-dispositivos-grupo-v3.webp",
  imageAlt: "Celular, tablet e laptop exibindo jogos bíblicos digitais ao lado de uma Bíblia",
  imageCredit: "Imagem criada para o Bíblia Clube",
  imageSource: "/como-produzimos-conteudos",
};

const familyImage = {
  image: "/images/editorial/familia-lendo.jpg",
  imageAlt: "Família reunida no sofá para uma leitura compartilhada",
  imageCredit: "Foto: Antoni Shkraba / Pexels",
  imageSource:
    "https://www.pexels.com/photo/family-reading-a-book-together-5571736/",
};

const coupleImage = {
  image: "/images/editorial/casal-conversando.jpg",
  imageAlt: "Casal conversando com atenção à mesa",
  imageCredit: "Foto: Andres Ayrton / Pexels",
  imageSource:
    "https://www.pexels.com/photo/black-couple-sitting-at-table-in-apartment-and-talking-6578997/",
};

const groupStudyImage = {
  image: "/images/editorial/grupo-estudo-mesa-preta.webp",
  imageAlt: "Grupo de diferentes idades reunido à mesa para estudar a Bíblia",
  imageCredit: "Imagem criada para o Bíblia Clube",
  imageSource: "/como-produzimos-conteudos",
};

const childrenGamesImage = {
  image: "/images/editorial/criancas-jogando-com-biblia-tablet.webp",
  imageAlt: "Crianças relacionando cartas em uma mesa com Bíblia e tablet",
  imageCredit: "Imagem criada para o Bíblia Clube",
  imageSource: "/como-produzimos-conteudos",
};

const planningImage = {
  image: "/images/editorial/roteiro-folhas.webp",
  imageAlt: "Folhas impressas com um roteiro de encontro ao lado de uma Bíblia",
  imageCredit: "Imagem criada para o Bíblia Clube",
  imageSource: "/como-produzimos-conteudos",
};

const couplesGroupImage = {
  image: "/images/editorial/casal-encontro-noturno.webp",
  imageAlt: "Casal conduzindo uma conversa bíblica com adultos reunidos à mesa em um encontro noturno",
  imageCredit: "Imagem criada para o Bíblia Clube",
  imageSource: "/como-produzimos-conteudos",
};

const editorialArticleDrafts: EditorialArticle[] = [
  {
    slug: "como-montar-uma-noite-de-jogos-biblicos",
    title: "Como montar uma noite de jogos bíblicos",
    eyebrow: "Planejamento prático",
    summary:
        "Uma sessão de 75 minutos com equipes, configuração do Modo Grupo, pares para aquecer, rodada oral com gabarito e alternativa para falta de internet.",
    audience: "Grupos e famílias",
    category: "Jogos bíblicos",
      readTime: "7 min de leitura",
    ...gamesImage,
      updatedAt: "12 de outubro de 2026",
      updatedAtISO: "2026-10-12",
    introduction: [
        "Este roteiro organiza uma noite de 75 minutos para 6 a 16 participantes, divididos em duas equipes. O objetivo é conhecer histórias e conversar durante os jogos, sem eliminar quem errou ou exigir que visitantes demonstrem conhecimento. Um único aparelho pode servir a todos: quem conduz lê e confirma as escolhas.",
        "Você encontra aqui a preparação, a configuração da rodada digital e exemplos que também funcionam oralmente. A sessão não precisa usar todos os jogos do site nem terminar com um vencedor. As perguntas e combinações deste artigo são demonstrações com gabarito visível; as rodadas digitais têm seu próprio conjunto de itens.",
    ],
    sections: [
      {
          heading: "Prepare a sala e o aparelho",
        paragraphs: [
            "Separe uma Bíblia, um relógio e um celular, tablet ou computador para o condutor. Papel e caneta são opcionais para registrar respostas; projetor, impressão, prêmios e aparelhos individuais não são necessários. Antes da chegada, abra Modo Grupo e Complete a Frase, confira se o texto pode ser lido confortavelmente e teste a conexão.",
            "Antes do encontro, guarde em uma anotação local os três pares, as quatro perguntas e as três frases abaixo, incluindo alternativas, respostas e referências. Confira se a anotação abre com a conexão desligada e deixe uma Bíblia impressa disponível para consulta. Manter apenas a página aberta não garante acesso depois de recarregar. O site não promete funcionamento offline. Combine com uma pessoa voluntária quem vai acompanhar o tempo.",
        ],
        bullets: [
            "Organize assentos com passagem livre e ofereça leitura em voz alta. Não mova móveis pesados nem exija que participantes fiquem em pé para responder.",
            "Se houver crianças, um adulto responsável acompanha e decide a adequação dos textos. Não use perguntas sobre doença, medo ou situações pessoais para animar a competição.",
            "Avise que é possível consultar, pedir releitura ou apenas observar. Não há prendas, castigos, obrigação de orar em voz alta ou exposição do placar individual.",
        ],
      },
      {
        heading: "Roteiro sugerido para 75 minutos",
        schedule: [
            { time: "0–10 min", title: "Chegada e combinados", text: "Apresente a proposta, forme duas equipes e explique a consulta e a opção de observar. Escolham nomes simples, sem classificar uma equipe como mais experiente." },
            { time: "10–25 min", title: "Três pares para aquecer", text: "Use os pares prontos abaixo: 3 minutos para explicar, 6 para conversar e 6 para conferir as referências. Essa etapa não precisa valer pontos." },
            { time: "25–45 min", title: "Modo Grupo ou rodada oral", text: "No site, escolha duas equipes, tema geral, cinco perguntas, Sem tempo e rebote desativado. Reserve tempo para as explicações. Sem conexão, use as quatro perguntas orais deste artigo." },
            { time: "45–60 min", title: "Complete a Frase", text: "Faça até três frases no jogo ou use as três frases orais abaixo. Reserve 2 minutos para explicar, até 9 para conversar e conferir as frases e 4 para pausa ou releitura. Se a consulta demorar, faça uma ou duas frases, preservando a conferência." },
            { time: "60–75 min", title: "Conferência e encerramento", text: "Releia uma referência que gerou dúvida, use as perguntas de fechamento e agradeça a colaboração. Uma oração breve é opcional; não é necessário ouvir cada participante em toda pergunta." },
        ],
          note: "Os intervalos somam 75 minutos sugeridos, não medidos em aplicação real. Ao chegar ao minuto 45, conclua a referência da pergunta em andamento e não abra outra. Se houver atraso, omita o bloco de frases e siga ao fechamento; não corte a explicação da resposta. O tempo organiza a sessão; terminar antes é uma possibilidade legítima.",
      },
      {
        heading: "Kit de condução: o que ler em cada etapa",
        steps: [
          { title: "Combinado inicial", text: "Leia: 'Podemos consultar a Bíblia, pedir releitura ou apenas acompanhar. Não há eliminação. Na rodada de perguntas, as equipes alternam; nas frases, todos decidem juntos'. Escolham se a rodada oral terá um ponto por acerto ou nenhum placar." },
          { title: "Pares, depois perguntas", text: "Em Aquecimento pronto, leia as duas listas antes de revelar as ligações. Em Rodada oral, leia só o título e as alternativas de cada item; a resposta e a explicação estão no mesmo item para o condutor. Não projete o gabarito antes da escolha. Alterne as equipes nas quatro perguntas." },
          { title: "Frases e encerramento", text: "Em Troque o ritmo, leia cada início e suas duas opções; depois confira a resposta e a passagem. Use as perguntas de fechamento para retomar uma descoberta. Os exemplos orais são preparados para este roteiro, não uma sequência garantida dos jogos digitais." },
        ],
        note: "Sem impressão: quem conduz lê a anotação local e o grupo consulta a Bíblia. Teste a anotação antes da chegada. Não dependa de abrir links para recuperar os gabaritos durante uma falha de conexão.",
      },
      {
        heading: "Como formar equipes sem constranger",
        steps: [
            { title: "Formação simples", text: "Convide as pessoas a alternar entre duas equipes, permitindo que alguém permaneça com uma pessoa de apoio. Não faça teste prévio nem peça que se declarem iniciantes ou especialistas." },
            { title: "Papéis voluntários", text: "Uma pessoa lê, outra procura a referência e outra comunica a escolha. Troquem funções quando houver interesse, sem obrigar quem prefere ouvir a ser porta-voz." },
            { title: "Turnos previsíveis", text: "A equipe da vez conversa antes de responder; a outra espera a conclusão. Na rodada oral, dê cerca de 1 minuto para consulta e alterne a equipe em cada pergunta. Um pedido de releitura não é uma tentativa extra." },
            { title: "Placar sem julgamento", text: "O Modo Grupo atribui 10 pontos ao acerto inicial e 5 ao rebote, quando ativado. Nesta sessão, desative o rebote para simplificar. Na alternativa oral, use 1 ponto por acerto, sem desconto, ou dispense pontos; não misture esse placar com o digital. Reconheça colaboração verbalmente, sem bônus subjetivos por comportamento." },
        ],
      },
      {
          heading: "Aquecimento pronto: três pares",
          paragraphs: [
            "Leia os itens da primeira coluna: Noé, Rute e Caná. Depois leia a segunda coluna em ordem misturada: acompanhou Noemi até Belém; água transformada em vinho; recebeu instruções para construir a arca. As equipes propõem as três combinações, oralmente ou por escrito. A consulta é permitida e não há corrida para pegar o aparelho.",
            "Gabarito comentado: Noé e a arca, em Gênesis 6:13-22; Rute e a companhia de Noemi até Belém, em Rute 1:16-19; Caná e o sinal no casamento, em João 2:1-11. Peça que confiram um desses pares na passagem e indiquem a palavra ou ação que sustenta a ligação. Este aquecimento mistura categorias; não reproduz uma tela específica de Ligue os Pares.",
          ],
          sources: [{ title: "Conhecer Ligue os Pares", href: "/ligue-os-pares" }],
        },
        {
          heading: "Rodada oral para falta de conexão",
          paragraphs: [
            "Leia uma pergunta por vez, sem mostrar o gabarito antes da escolha. Uma equipe responde e a outra pode acompanhar a leitura da referência. Se ninguém quiser responder, revele e confira juntas. As perguntas abaixo são deste roteiro e não representam a sequência garantida do Modo Grupo.",
          ],
          steps: [
            { title: "1. Em que cidade Zaqueu encontrou Jesus?", text: "Alternativas: A) Jericó; B) Belém; C) Caná. Resposta: A, Jericó. Lucas 19:1-6 situa a entrada de Jesus na cidade e apresenta Zaqueu procurando vê-lo. Localizem o nome da cidade no versículo 1, sem exigir memorização." },
            { title: "2. Qual era a profissão compartilhada por Paulo, Áquila e Priscila?", text: "Alternativas: A) pescadores; B) fabricantes de tendas; C) agricultores. Resposta: B, fabricantes de tendas. Atos 18:2-3 apresenta o casal e explica que Paulo ficou e trabalhou com eles por terem o mesmo ofício. A pergunta trata do trabalho citado, não de todas as atividades dessas pessoas." },
            { title: "3. Em qual rio Jesus foi batizado por João?", text: "Alternativas: A) Nilo; B) Eufrates; C) Jordão. Resposta: C, Jordão. Marcos 1:9 informa o lugar e quem realizou o batismo; os versículos seguintes descrevem o que acontece depois." },
            { title: "4. O que Moisés viu que ardia sem se consumir?", text: "Alternativas: A) uma sarça; B) um barco; C) uma mesa. Resposta: A, uma sarça, um arbusto. Êxodo 3:1-4 situa a cena e registra a atenção de Moisés ao que vê. Explique a palavra antes de cobrar reconhecimento." },
          ],
          note: "As quatro perguntas exploram cenas diferentes do aquecimento. Em 20 minutos, use 2 para explicar, até 4 por pergunta para leitura, consulta e gabarito, e 2 para a transição. Se uma referência exigir mais tempo, retire a última pergunta. Leia o apoio após cada escolha. Nenhuma equipe é eliminada por errar.",
        },
        {
          heading: "Troque o ritmo com Complete a Frase",
          paragraphs: [
            "No jogo, leia o início e as quatro alternativas. As duas equipes conversam juntas, e uma pessoa confirma a escolha na tela. Nesta etapa não é preciso transferir o resultado para o placar das equipes: ela funciona como rodada cooperativa. Após responder, leia a frase completa e confira a referência.",
            "Para a rodada oral, use os três exemplos abaixo, preparados com duas opções para este roteiro. Eles não reproduzem obrigatoriamente as alternativas nem a ordem do jogo. As expressões podem variar entre traduções: confira o sentido na passagem, sem penalizar uma redação equivalente. As opções incorretas são distratores criados para a atividade, não citações bíblicas.",
          ],
          steps: [
            { title: "1. A tua palavra é lâmpada para os meus pés...", text: "A) e luz para o meu caminho; B) e abrigo para a minha alma. Resposta: A. Salmos 119:105 usa as imagens de lâmpada e luz para descrever a palavra como orientação. Localizem as duas imagens na tradução usada; não é uma promessa de iluminação física." },
            { title: "2. O Senhor é o meu pastor...", text: "A) nunca precisarei descansar; B) nada me faltará. Resposta: B. Salmos 23:1-3 apresenta a imagem do pastor e fala de pastos, águas e restauração. A expressão de confiança não deve ser usada como garantia de riqueza nem para cobrar que alguém negue dificuldades." },
            { title: "3. Tudo tem o seu tempo determinado...", text: "A) e há tempo para todo propósito debaixo do céu; B) e todos os dias são iguais. Resposta: A. Eclesiastes 3:1-8 enumera tempos e situações contrastantes. Localizem dois contrastes; a passagem não fornece o cronograma deste encontro nem uma previsão pessoal." },
          ],
          reference: "Salmos 119:105",
          sources: [{ title: "Abrir Complete a Frase", href: "/complete-a-frase" }],
        },
        {
          heading: "Ajustes para o grupo e para o tempo",
        bullets: [
            "Com 4 ou 5 pessoas, joguem em uma equipe cooperativa e dispensem ranking. Com mais de 16, usem equipes pequenas para discutir; o condutor recolhe uma escolha coletiva por turno, sem prometer que todos falarão em toda pergunta.",
            "Para 45 minutos: 5 de chegada, 10 de pares, 15 de perguntas orais, 5 de frase e 10 de fechamento. Use duas perguntas em vez de quatro se a leitura exigir mais tempo.",
            "Se o som estiver ruim ou a tela for pequena, priorize leitura em voz alta e consulta compartilhada. Não exija rapidez para compensar um problema de equipamento.",
            "Não publique respostas, placares com nomes ou fotografias sem autorização. Não use premiações caras ou cobranças para participar; o roteiro funciona sem prêmios.",
        ],
      },
      {
        heading: "Perguntas para o fechamento",
        questions: [
            "Qual referência ajudou a confirmar uma resposta? Um exemplo é Rute 1:19, que informa a chegada a Belém.",
            "Que palavra precisou de explicação? Sarça é uma possibilidade; releiam o trecho para observar como ela aparece na cena.",
            "Qual regra ajudou a participar sem pressa? Consulta e releitura são exemplos, mas cada pessoa pode preferir apenas ouvir.",
        ],
          paragraphs: [
            "Se desejarem, leiam Colossenses 3:16 como apoio ao ensino e à palavra de Cristo na vida comunitária. A passagem não estabelece jogos, placar ou duração: essas são escolhas práticas deste roteiro. Agradeça a participação e encerre sem pedir relatos pessoais ou compromissos públicos.",
          ],
        reference: "Colossenses 3:16",
      },
    ],
    relatedPaths: ["/modo-grupo", "/ligue-os-pares", "/materiais/folha-de-pontuacao"],
  },
  {
    slug: "roteiro-completo-de-celula-em-60-minutos",
    title: "Roteiro completo de célula em 60 minutos",
    eyebrow: "Encontro pronto",
    summary:
      "Um encontro pronto sobre bondade e gratidão, com leitura de Colossenses 3:12-17, cinco situações para uma dinâmica, perguntas comentadas e cronograma de uma hora.",
    audience: "Líderes de célula",
    category: "Condução de grupos",
    readTime: "9 min de leitura",
    ...discussionImage,
    updatedAt: "12 de outubro de 2026",
    updatedAtISO: "2026-10-12",
    introduction: [
      "Este encontro tem um tema definido: pequenos gestos que aproximam. O grupo vai ler Colossenses 3:12-17 e criar respostas de bondade e gratidão para situações fictícias de uma reunião. A proposta serve para adultos ou jovens acompanhados pelo responsável do grupo, sem tarefa pessoal para depois. Os 60 minutos são uma duração sugerida, não medida em aplicação real.",
      "Você encontra abaixo a preparação, as situações da dinâmica, as perguntas e o apoio para conduzir a conversa. Organize os participantes em duplas, deixe a passagem aberta e acompanhe os tempos do cronograma. Os exemplos permitem participar mesmo a quem está conhecendo a Bíblia agora.",
    ],
    sections: [
      {
        heading: "Prepare o encontro em dez minutos",
        paragraphs: [
          "O objetivo é reconhecer atitudes presentes no texto e traduzi-las em ações observáveis: receber alguém, escutar uma resposta, ajudar numa tarefa e agradecer um cuidado. O roteiro principal foi pensado para 6 a 16 participantes. As adaptações para outros tamanhos aparecem no final.",
          "A preparação de dez minutos acontece antes da chegada e não integra os 60 minutos do encontro. Leia as situações e seus exemplos de apoio; escolha apenas duas para a abertura. Se depender de internet, guarde as instruções em uma anotação local e tenha a passagem numa Bíblia impressa. Uma página aberta não garante acesso após recarregar sem conexão.",
        ],
        bullets: [
          "Separe uma Bíblia ou um celular com Colossenses 3:12-17. Leia a passagem antes do encontro; a turma pode acompanhar na tradução que já utiliza.",
          "Disponibilize cinco papéis com as situações da próxima seção, canetas e um relógio. Você também pode ler as situações em voz alta e dispensar os papéis.",
          "Organize cadeiras em círculo ou ao redor de uma mesa e forme duplas. Se o número de pessoas for ímpar, faça um trio.",
          "Combine com alguém a leitura da passagem. Peça uma leitura pausada e explique previamente palavras que o grupo talvez não conheça, como mansidão: uma maneira gentil de agir e falar.",
          "Deixe claro no início que é possível passar a vez. A dinâmica usa personagens e situações fictícias; basta comentar o exemplo proposto.",
        ],
      },
      {
        heading: "Cronograma: do início ao minuto 60",
        schedule: [
          { time: "0-8 min", title: "Receber e apresentar", text: "Use 3 minutos para acolher, 2 para explicar a proposta e a opção de ouvir ou passar e 3 para formar duplas ou um trio. Apresentar-se é opcional; não peça relatos sobre o dia. Demonstre como encontrar a passagem." },
          { time: "8-15 min", title: "Dinâmica: um gesto, uma frase", text: "Leia duas das situações prontas abaixo. Em cada uma, as duplas escolhem um gesto de ajuda e uma frase acolhedora. Ouça duas respostas por situação e faça a ligação com a leitura." },
          { time: "15-27 min", title: "Ler e observar", text: "Leia Colossenses 3:12-17, apresente o contexto em duas frases e releia a passagem. Peça que as duplas localizem uma atitude e uma orientação de gratidão." },
          { time: "27-45 min", title: "Conversar com o texto aberto", text: "Use as quatro perguntas comentadas. Reserve cerca de quatro minutos para cada uma e os dois minutos finais para reunir as descobertas do grupo." },
          { time: "45-55 min", title: "Melhorar uma resposta fictícia", text: "Use 2 minutos para reler uma situação, 4 para a dupla propor um gesto e uma frase, 3 para ouvir até três contribuições voluntárias e 1 para resumir. Não é compromisso para a semana nem encenação obrigatória." },
          { time: "55-60 min", title: "Agradecer e encerrar", text: "Use 1 minuto para retomar uma descoberta, até 2 para a oração opcional ou uma releitura e 2 para avisos e despedida. Não cobre motivos pessoais de gratidão nem oração em voz alta." },
        ],
        note: "Os blocos somam 8 + 7 + 12 + 18 + 10 + 5 = 60 minutos sugeridos. Se houver atraso, use apenas as perguntas 1 e 4 e reduza as contribuições coletivas; preserve a leitura e os cinco minutos finais. Não tente compensar o atraso exigindo respostas rápidas.",
      },
      {
        heading: "Dinâmica pronta: um gesto, uma frase",
        paragraphs: [
          "Explique assim: 'Vou ler uma situação. Em dupla, escolham uma coisa que alguém poderia fazer e uma frase que ajudaria nesse momento'. Use duas situações no encontro de hoje; as outras ficam como alternativas para outra reunião. O desafio é propor algo simples que caiba em uma frase e possa ser realizado.",
        ],
        bullets: [
          "Situação 1: uma pessoa chega pela primeira vez e fica perto da porta, sem saber onde sentar.",
          "Situação 2: durante a leitura, alguém se atrapalha com o nome de um livro bíblico e precisa recomeçar.",
          "Situação 3: uma pessoa ajuda a arrumar as cadeiras enquanto o restante do grupo conversa.",
          "Situação 4: alguém começa a responder, mas é interrompido antes de terminar a ideia.",
          "Situação 5: um participante chega com uma Bíblia emprestada e demora a encontrar a passagem.",
        ],
        steps: [
          { title: "Apresente e pense", text: "Reserve um minuto para explicar a atividade. Leia a primeira situação e dê um minuto para a conversa em duplas." },
          { title: "Ouça e repita", text: "Use um minuto para ouvir duas duplas. Repita o mesmo processo com a segunda situação: um minuto de conversa e um para compartilhar." },
          { title: "Conecte com a leitura", text: "Nos dois minutos finais, retome um exemplo: aproximar uma cadeira e dizer 'Pode sentar aqui; meu nome é...' pode expressar bondade. Agradecer a quem arrumou o espaço reconhece um cuidado. Convide o grupo a procurar atitudes semelhantes no texto." },
        ],
      },
      {
        heading: "Apoio para as cinco situações",
        steps: [
          { title: "1. Chegada sem saber onde sentar", text: "Gesto possível: indicar um assento livre, sem mover a pessoa ou tocar nela. Frase: 'Há um lugar aqui; prefere sentar perto da mesa ou ali?'. A escolha continua com quem chegou." },
          { title: "2. Recomeço na leitura", text: "Gesto possível: dar tempo para recomeçar e oferecer ajuda sem assumir a leitura. Frase: 'Podemos esperar; quer tentar de novo ou prefere que eu leia?'. Não imite o erro nem peça que alguém repita uma palavra diante do grupo." },
          { title: "3. Ajuda com as cadeiras", text: "Gesto possível: reconhecer a ajuda e perguntar antes de colaborar. Frase: 'Obrigado por preparar os lugares. Posso ajudar com algo leve?'. Não atribua tarefas a quem não se ofereceu nem proponha mover móveis pesados." },
          { title: "4. Uma resposta interrompida", text: "Gesto possível: devolver a oportunidade de concluir, se a pessoa desejar. Frase: 'Vamos deixar esta ideia terminar; você quer continuar?'. Se ela preferir passar, siga sem insistir nem transformar a interrupção em julgamento de alguém." },
          { title: "5. Procurar a passagem", text: "Gesto possível: mostrar no índice onde fica Colossenses, se a ajuda for aceita. Frase: 'Quer procurar comigo no índice ou prefere acompanhar a leitura?'. Não pegue a Bíblia da pessoa sem autorização nem faça teste de conhecimento." },
        ],
        note: "São exemplos de organização criados para a atividade, não respostas únicas nem acontecimentos narrados na passagem. Aceite outras propostas respeitosas. Use apenas duas situações na abertura; a revisão final retoma uma delas, sem acrescentar cinco rodadas ao cronograma.",
      },
      {
        heading: "Leitura: convivência, palavras e gratidão",
        paragraphs: [
          "Colossenses 3 relaciona a vida em Cristo com atitudes e relações. Nos versículos 12 a 17, o foco inclui a convivência entre pessoas da comunidade cristã: bondade, humildade, mansidão, paciência, perdão, amor, paz e gratidão. O convite a ensinar, orientar e cantar aparece junto dessas atitudes.",
          "Depois da primeira leitura, diga: 'Este trecho nos ajuda a observar como a fé aparece nas palavras e nas ações de um grupo. Vamos procurar no texto o que podemos praticar juntos'. Na segunda leitura, peça que cada dupla encontre uma atitude do versículo 12 e uma orientação dos versículos 15 a 17.",
          "Mantenha a Bíblia aberta durante a conversa. A lista começa com a descrição de pessoas amadas por Deus e segue para sua convivência; o versículo 17 reúne palavras, ações e agradecimento. Essa sequência ajuda a conversar sobre o conjunto da passagem, em vez de escolher uma palavra isolada como regra para outra pessoa.",
          "Leia o trecho integralmente, inclusive a menção ao perdão no versículo 13. Esta atividade se limita à observação do texto e às cenas fictícias: não pede relatos íntimos, reconciliações públicas ou aconselhamento sobre conflitos. Se surgir uma questão pessoal, não a desenvolva diante do grupo; explique o limite do encontro e respeite a privacidade. Não use a passagem para pressionar alguém a aceitar uma situação que lhe faça mal.",
        ],
        reference: "Colossenses 3:12-17",
      },
      {
        heading: "Quatro perguntas com apoio para quem conduz",
        questions: [
          "Quais atitudes aparecem no versículo 12? Que gesto da dinâmica pode representar uma delas?",
          "No versículo 14, o que recebe destaque? Como isso ajuda a relacionar as atitudes mencionadas antes?",
          "Que atividades do grupo aparecem no versículo 16? Como dar espaço para aprender uns com os outros?",
          "Onde o agradecimento aparece nos versículos 15 a 17? Que palavras ou ações cotidianas podem expressá-lo?",
        ],
        steps: [
          { title: "Pergunta 1: localizar antes de aplicar", text: "As atitudes citadas são misericórdia, bondade, humildade, mansidão e paciência. Aceite a forma usada na tradução do participante. Como exemplo de aplicação, oferecer ajuda para localizar a passagem pode expressar bondade e paciência; essa ação é uma proposta do encontro, não um fato narrado no versículo." },
          { title: "Pergunta 2: perceber a ligação", text: "O amor recebe destaque e é apresentado como vínculo. Peça que o grupo observe como ele se relaciona com a convivência descrita nos versículos 12 e 13. Uma pessoa pode explicar sua ideia com um dos exemplos fictícios, sem precisar contar uma situação pessoal." },
          { title: "Pergunta 3: observar o aspecto coletivo", text: "O texto menciona ensinar e orientar uns aos outros e cantar. A conversa em duplas, a leitura acompanhada e a escuta de quem encontrou outro detalhe são maneiras possíveis de favorecer aprendizado compartilhado neste encontro. São adaptações práticas, não um formato de reunião imposto pela passagem." },
          { title: "Pergunta 4: reconhecer a gratidão", text: "O versículo 15 convida à gratidão; os versículos seguintes relacionam cânticos, palavras e ações ao agradecimento. Retome a situação das cadeiras: agradecer de forma específica, dizendo o cuidado que foi percebido, é um exemplo simples para o grupo experimentar." },
        ],
        note: "Leia uma pergunta por vez, permita uma breve conversa em duplas e ouça duas ou três contribuições. Se uma interpretação gerar dúvida, volte ao versículo e registre o ponto para conferir depois.",
        reference: "Colossenses 3:12; 3:14; 3:16; 3:15-17",
      },
      {
        heading: "Uma resposta melhor e um encerramento preparado",
        paragraphs: [
          "Nos 2 minutos iniciais, releia uma das situações usadas na abertura. Em 4 minutos, cada dupla melhora sua resposta: ela oferece ajuda concreta, permite recusar e evita decidir pela outra pessoa? Exemplo para a situação 5: substituir 'Me dê sua Bíblia que eu encontro' por 'Quer procurar comigo no índice?'. É possível apontar um dos exemplos, escrever ou apenas ouvir; ninguém precisa encenar.",
          "Use 3 minutos para até três contribuições voluntárias e 1 para a síntese. A conferência é sobre a instrução fictícia, não sobre o comportamento de quem respondeu. Não há um gabarito único nem lista de compromissos. A atividade termina aqui, sem tarefa para a semana ou verificação na reunião seguinte.",
          "Nos cinco minutos finais, use 1 para retomar uma descoberta sobre a leitura, até 2 para uma oração opcional ou releitura do versículo 12 e 2 para avisos e despedida. O condutor pode dizer: 'Senhor Jesus, obrigado por este encontro. Ajuda-nos a ouvir com paciência e a oferecer ajuda com respeito. Amém'. Cada pessoa pode acompanhar em silêncio; não distribua falas de oração obrigatórias.",
        ],
      },
      {
        heading: "Adapte o tamanho do grupo e o ritmo",
        steps: [
          { title: "Quatro a oito pessoas", text: "Ouça todas as duplas que desejarem falar, mantendo respostas breves. Quem conduz também pode participar da dinâmica. Preserve os minutos de leitura mesmo se houver menos respostas para compartilhar." },
          { title: "Dezessete a vinte e quatro pessoas", text: "Forme trios para consultar as perguntas. Na conversa coletiva, convide até um trio voluntário por pergunta, sem prometer que todos falarão. Escutar, apontar o texto e observar são opções. Para um grupo maior, organize círculos menores com um condutor por círculo." },
          { title: "O grupo está tímido", text: "Leia primeiro o exemplo da cadeira e permita que as duplas escolham entre dois gestos: oferecer um lugar ou mostrar a passagem. Depois, pergunte por que escolheram aquele gesto. Deixe a explicação para quem desejar falar." },
          { title: "Uma conversa tomou mais tempo", text: "Use só uma situação na dinâmica e encurte o compartilhamento final. Se a discussão se alongar depois, escolha as perguntas 1 e 4 para a conversa coletiva, mantendo a leitura integral e o horário de encerramento." },
        ],
      },
      {
        heading: "Confira antes de começar",
        bullets: [
          "Colossenses 3:12-17 está separado para a leitura, e a pessoa que vai ler conhece o trecho.",
          "Escolhi duas das cinco situações e consigo explicar o desafio de um gesto e uma frase.",
          "Tenho o cronograma visível e sei quais compartilhamentos encurtar, se necessário.",
          "As duplas ou trios conseguem conversar, e quem chegou agora entende o formato.",
          "As perguntas, os cinco exemplos de apoio, a revisão fictícia e o encerramento opcional estão disponíveis nesta página; não há tarefa posterior.",
        ],
        paragraphs: [
          "Os textos de 1 Coríntios 14:26 e 14:40 podem apoiar a preparação de quem conduz: tratam de edificação e ordem na reunião da comunidade. Os sessenta minutos e a dinâmica são escolhas práticas deste roteiro. Use o encontro como uma proposta adaptável ao seu grupo.",
        ],
        reference: "1 Coríntios 14:26; 14:40",
      },
    ],
    relatedPaths: ["/monte-seu-encontro", "/dinamicas-para-celulas/pontes-de-gratidao", "/materiais/checklist-do-lider"],
  },
  {
    slug: "como-incluir-pessoas-timidas-e-visitantes",
    title: "Como incluir pessoas tímidas e visitantes",
    eyebrow: "Acolhimento e participação",
    summary:
        "Um exemplo de atividade com consulta livre, frases de acolhimento e opções de participação para receber visitantes sem exigir fala ou exposição pessoal.",
    audience: "Líderes e anfitriões",
    category: "Cuidado no grupo",
      readTime: "6 min de leitura",
    ...discussionImage,
      updatedAt: "8 de outubro de 2026",
      updatedAtISO: "2026-10-08",
    introduction: [
        "Participação pode acontecer pela escuta, pela consulta ao texto ou por uma resposta compartilhada. Quem conduz não precisa fazer todas as pessoas falarem. Também não deve chamar alguém de tímido diante do grupo nem concluir, a partir do silêncio, que a pessoa está desconfortável, desinteressada ou satisfeita.",
        "Este artigo trata da organização de um encontro, não de diagnóstico ou tratamento de timidez. Oferece escolhas práticas para quem chega agora e para quem prefere falar menos: saber o que vai acontecer, receber instruções claras e poder recusar um convite sem explicar o motivo. O exemplo abaixo serve a um grupo de 4 a 12 pessoas, com adaptações para grupos maiores.",
    ],
    sections: [
      {
        heading: "Antes do encontro começar",
        steps: [
            { title: "Apresente-se e ofereça um lugar", text: "Diga: 'Bom dia, sou quem vai conduzir hoje. Como prefere ser chamado? Você pode escolher onde sentar'. Não exija nome completo, apresentação pública, abraço ou relato sobre a igreja que a pessoa frequenta." },
            { title: "Explique o encontro", text: "Diga: 'Vamos ler uma passagem, fazer uma atividade em duplas e conversar. Você pode responder, consultar o texto ou apenas ouvir'. Explique palavras e regras antes de começar, sem perguntar em público quem já conhece a Bíblia." },
            { title: "Ofereça companhia sem impor", text: "Pergunte: 'Quer que eu apresente alguém para acompanhar a leitura com você?'. Aceite uma recusa e não atribua a outra pessoa a tarefa de fazer o visitante falar. Mantenha passagem livre e materiais ao alcance." },
        ],
      },
      {
          heading: "Atividade pronta: encontre os irmãos na passagem",
          paragraphs: [
            "Materiais: Bíblia ou aplicativo com Marcos 1:16-20 e um relógio. Papel e caneta são opcionais. Explique: 'Vamos consultar o texto para encontrar duas duplas de irmãos. Não é preciso saber os nomes de memória'. Leia a passagem em voz alta; uma pessoa pode acompanhar em sua própria tradução, sem necessidade de celular individual.",
            "Perguntas prontas: quem é chamado de irmão de Simão? Quem é chamado de irmão de Tiago? Que trabalho com redes aparece em cada cena? Apoio ao condutor: André é irmão de Simão, no versículo 16; João é irmão de Tiago, no 19. Simão e André lançam uma rede; Tiago e João consertam redes no barco. O texto também diz que eram pescadores. Aceite variantes de nomes da tradução usada, como Simão ou Simon, sem tratar a diferença como erro de compreensão.",
            "Não é necessário transformar essa atividade em disputa. A resposta compartilhada deve conter apenas o que a dupla escolheu dizer sobre o texto, não o que uma pessoa revelou em conversa particular. Se houver uma pergunta sobre a imagem 'pescadores de gente', localize o versículo 17 e registre a dúvida para aprofundar; a atividade não pretende esgotar o significado do chamado.",
          ],
          schedule: [
            { time: "0–2 min", title: "Combinados", text: "Ofereça responder em dupla, acompanhar a leitura ou apenas ouvir. Demonstre onde encontrar capítulo e versículo." },
            { time: "2–5 min", title: "Leitura", text: "Leia Marcos 1:16-20 sem distribuir falas obrigatórias. Explique rede como instrumento de pesca e aceite pedidos de releitura." },
            { time: "5–9 min", title: "Consulta", text: "Em duplas ou trios, localizem os dois pares de irmãos e o trabalho com as redes. Quem preferir pode consultar sozinho ou acompanhar em silêncio." },
            { time: "9–12 min", title: "Conferência", text: "Convide até duas contribuições voluntárias. Se ninguém quiser falar, o condutor mostra os versículos e lê o apoio. Encerre sem identificar quem respondeu ou ficou em silêncio." },
          ],
          note: "Total: 12 minutos. O objetivo é localizar informações com apoio. Nenhuma criança ou adulto precisa encenar pesca, fazer gestos ou explicar publicamente por que prefere observar.",
          reference: "Marcos 1:16-20",
        },
        {
          heading: "Adapte a mesma atividade, sem rotular pessoas",
        bullets: [
            "Para quem está chegando: mostre como localizar Marcos 1 e leia os nomes junto da pessoa, se ela aceitar. Não faça uma versão 'fácil para o visitante' anunciada diante de todos.",
            "Para quem prefere falar menos: ofereça apontar o versículo, escrever os nomes ou deixar que a dupla responda. A pessoa também pode não assumir nenhuma dessas funções.",
            "Se a leitura for difícil: o condutor lê e repete uma pergunta por vez. Não presuma que a pessoa quer ajuda; pergunte em particular quando possível e aceite sua preferência.",
            "Em grupos maiores: forme equipes de 3 a 5 e recolha até três contribuições. O limite é do formato, não uma avaliação de quem merece falar; outras perguntas podem ficar para depois.",
            "Com um jogo digital: leia a pergunta e as alternativas, permita conversa e deixe o condutor clicar. Consulta e cooperação são combinados do encontro; não alteram automaticamente as regras ou a pontuação da interface.",
        ],
      },
      {
        heading: "Frases úteis para quem conduz",
        bullets: [
            "Ao fazer um convite: 'Quem quiser pode mostrar o versículo; também é possível só acompanhar'. Evite dirigir o convite exclusivamente à pessoa que ainda não falou.",
            "Diante de uma recusa: 'Tudo bem, vamos continuar'. Não pergunte 'por quê?' nem transforme a recusa em assunto do grupo.",
            "Quando alguém interrompe: 'Vou deixar esta resposta terminar; depois ouvimos outra contribuição'. Não complete a frase da pessoa para acelerar a rodada.",
            "Quando uma voz domina: 'Obrigado. Vamos conferir no texto e abrir espaço para outra contribuição voluntária'. Não compense chamando alguém de surpresa pelo nome.",
            "Se ninguém responder: 'Podemos olhar juntos. No versículo 16 aparece André'. Não use o silêncio para ameaçar, testar conhecimento ou repetir o convite até alguém ceder.",
        ],
      },
      {
        heading: "Sinais de que a inclusão precisa melhorar",
        paragraphs: [
            "Observe situações do formato: instruções sem explicação, falas interrompidas, piadas internas e convites repetidos após uma recusa. Esses comportamentos podem ser corrigidos sem rotular participantes. O número de respostas dadas por alguém não é uma medida de acolhimento nem um objetivo a aumentar a qualquer custo.",
            "Ao final, ofereça um retorno opcional: 'As instruções ficaram claras? Há algo que você prefere diferente numa próxima vez?'. A conversa pode acontecer em particular; não exija avaliação imediata nem explicação pessoal. Se houver uma sugestão, agradeça e considere um ajuste concreto, como repetir a regra ou diminuir o tamanho das equipes.",
        ],
      },
      {
          heading: "Referências e limites do acolhimento",
          paragraphs: [
            "Romanos 15:7 apresenta o convite a receber uns aos outros à luz do acolhimento de Cristo. Nos versículos anteriores, Paulo trata da edificação do próximo e da vida em comum; não está classificando pessoas por timidez. Tiago 1:19 fala de disposição para ouvir e cuidado ao falar e irar-se. São apoios à postura de quem conduz, não receitas que garantam que todos se sentirão à vontade.",
            "A aplicação proposta é oferecer informação, escolhas e respeito ao ritmo de participação. Nenhuma técnica deste artigo substitui apoio profissional quando alguém o procura. Também não cabe ao condutor investigar motivos de silêncio ou pedir que a pessoa supere uma dificuldade diante do grupo.",
          ],
          note: "Não fotografe ou publique histórias, respostas e dados pessoais sem autorização. O convite para uma próxima atividade pode ser simples: 'Você será bem-vindo para participar como preferir'. Aceite a resposta sem cobrar compromisso.",
        reference: "Romanos 15:7; Tiago 1:19",
      },
    ],
    relatedPaths: ["/guias/como-conduzir-uma-celula-participativa", "/dinamicas-para-celulas/pontes-de-gratidao", "/materiais/roteiro-de-encontro"],
  },
  {
    slug: "culto-domestico-com-criancas",
    title: "No lar: um roteiro com crianças",
    forChildren: true,
    eyebrow: "Fé em família",
    summary:
      "Um encontro de 15 minutos sobre Jesus e as crianças, com Marcos 10:13-16, perguntas comentadas, jogo de sequência e adaptações para diferentes idades.",
    audience: "Famílias com crianças",
    category: "Família",
        readTime: "7 min de leitura",
    ...familyImage,
      updatedAt: "12 de outubro de 2026",
      updatedAtISO: "2026-10-12",
    introduction: [
        "Este roteiro oferece uma leitura e uma brincadeira que podem ser realizadas em casa com um adulto responsável e uma ou mais crianças. Não exige impressão, celular, alimento ou objetos especiais: uma Bíblia ou aplicativo bíblico basta; papel e lápis são opcionais. A passagem escolhida é Marcos 10:13-16, em que Jesus recebe e abençoa crianças.",
        "Os 15 minutos são uma proposta de organização, não uma obrigação. A criança pode ouvir, perguntar, desenhar ou passar uma pergunta. Não há placar nem comparação entre irmãos. Se o momento precisar ser mais curto, preserve a leitura e uma pergunta, deixando a brincadeira para outro dia.",
    ],
    sections: [
        {
          heading: "Prepare antes de chamar as crianças",
          bullets: [
            "Leia Marcos 10:13-16 antes do encontro e deixe a passagem marcada. Se a tradução tiver palavras pouco familiares, explique-as sem mudar o sentido: repreender é dar uma bronca; abençoar é uma ação de cuidado e bênção na narrativa.",
            "Escolha um lugar confortável e um horário em que seja possível interromper outras tarefas. O celular pode ficar disponível apenas para a leitura; não é necessário recolher os aparelhos como regra da atividade.",
            "Combine: podemos perguntar, dizer que não entendemos ou preferir ouvir. O adulto ajuda com a leitura; nenhuma criança precisa ler em voz alta para participar.",
            "Se quiser desenhar, separe uma folha por criança e lápis adequados à idade. Não use alimentos ou objetos pequenos para representar personagens.",
          ],
        },
      {
        heading: "Roteiro de quinze minutos",
        schedule: [
            { time: "0–2 min", title: "Chegada", text: "Diga: 'Vamos conhecer uma cena em que crianças chegam perto de Jesus'. Pergunte o que ajuda alguém a se sentir bem recebido; aceite uma resposta breve, um gesto ou silêncio." },
            { time: "2–5 min", title: "Leitura", text: "Leia Marcos 10:13-16 devagar. Identifique três participantes: Jesus, os discípulos e as pessoas que trazem as crianças. Explique que discípulos são seguidores de Jesus. Releia uma frase se houver dúvida." },
            { time: "5–9 min", title: "Conversa", text: "Use as perguntas 1 e 2 abaixo: quem foi trazido e o que Jesus disse. A pergunta 3, sobre o que ele fez, pode substituir uma delas, sem somar outra rodada. Reserve cerca de 2 minutos por pergunta, incluindo releitura e resposta. Não é necessário ouvir cada criança em toda pergunta." },
            { time: "9–13 min", title: "Jogo de sequência", text: "Leia as quatro cenas na ordem misturada indicada abaixo. Organizem juntas o começo, a reação e o final. Se preferirem, desenhem apenas uma cena e expliquem onde ela aparece na história." },
            { time: "13–15 min", title: "Fechamento", text: "Use 1 minuto para resumir: Jesus mandou não impedir as crianças e as recebeu. No minuto restante, escolha uma oração breve opcional ou releia o versículo 14 e encerre. A criança pode apenas ouvir; não há gesto, fala ou demonstração de fé obrigatória." },
        ],
          note: "Os intervalos são contínuos e somam 15 minutos sugeridos, não medidos em aplicação real. A preparação e a leitura deste artigo acontecem antes. Se a conversa demorar, use só duas cenas no jogo ou deixe-o para outra ocasião; preserve a leitura, a conferência da resposta e o encerramento tranquilo.",
        },
        {
          heading: "O que observar em Marcos 10",
          paragraphs: [
            "A cena começa com pessoas trazendo crianças para que Jesus as tocasse. Os discípulos repreendem quem as traz; Jesus reage e manda que não impeçam as crianças. A narrativa termina com ele tomando-as nos braços e abençoando-as. Não informa o nome, a idade nem o número de crianças; não invente esses detalhes como se estivessem no texto.",
            "No versículo 15, Jesus também fala de receber o Reino de Deus como uma criança. Com crianças maiores, leiam essa frase e reconheçam que ela vai além de uma regra de boa educação. Para este encontro curto, mantenha o foco na sequência observável da cena. O desenho e o gesto de acolhimento são aplicações sugeridas pelo projeto, não uma encenação exigida pela passagem.",
          ],
          reference: "Marcos 10:13-16",
        },
        {
          heading: "Perguntas com apoio para o adulto",
          steps: [
            { title: "1. Quem estava sendo trazido até Jesus?", text: "Resposta: crianças, em Marcos 10:13. Mostre a palavra na passagem ou releia o início. A criança pode apontar, responder com suas palavras ou ouvir o apoio; não precisa adivinhar." },
            { title: "2. O que Jesus disse sobre a chegada das crianças?", text: "Resposta: que as deixassem vir e não as impedissem, em Marcos 10:14. Aceite uma frase equivalente na tradução usada. Não diga que os discípulos tinham medo ou ciúme: a passagem não explica sua motivação." },
            { title: "3. O que Jesus fez no final da cena?", text: "Resposta: tomou as crianças nos braços e as abençoou, em Marcos 10:16. Localizem as ações na leitura. Não é necessário encenar abraço ou toque para conferir a resposta." },
            { title: "4. Como poderíamos receber alguém em uma brincadeira?", text: "Pergunta opcional de aplicação, não um gabarito bíblico nem uma rodada extra obrigatória. Exemplos: mostrar as regras, oferecer um lugar ou respeitar quem prefere observar. Pode substituir uma pergunta no tempo de conversa. Não peça nomes de colegas nem relatos de exclusão." },
          ],
        },
        {
          heading: "Jogo pronto: coloque a cena em ordem",
          paragraphs: [
            "Leia estas quatro frases misturadas: A) Jesus recebe as crianças e as abençoa; B) os discípulos repreendem quem traz as crianças; C) pessoas trazem crianças até Jesus; D) Jesus diz que não as impeçam. Peça que escolham qual vem primeiro e releiam a passagem para conferir. A ordem é C, B, D, A.",
            "Sem papel, o adulto pode repetir as frases conforme a criança escolhe. Com papel, escreva uma frase em cada parte da folha e deixe que apontem a sequência, sem necessidade de recortar. Para quem ainda não lê, conte as cenas e aceite que a criança as descreva com suas próprias palavras. Não é preciso representar contato físico: um desenho ou uma explicação serve.",
            "Se a sequência sair diferente, pergunte 'Onde essa cena aparece na leitura?' e confiram juntas. Termine com a pergunta 'O que mudou entre o começo e o final?'. Uma resposta possível é que, após a tentativa de impedir a aproximação, Jesus recebe as crianças. O objetivo é localizar acontecimentos, não testar velocidade ou desempenho escolar.",
            "Instrução oral pronta: 'Vou contar quatro cenas fora de ordem. Vamos escolher o começo e conferir na Bíblia'. Leia as frases uma vez; se as letras atrapalharem, peça a cena por suas palavras e repita as que faltam. Em até 4 minutos, use 1 para explicar, 2 para escolher e 1 para reler e conferir. Não exija memorizar todas as opções. Na versão de duas cenas, leia primeiro 'Jesus recebe as crianças' e depois 'As pessoas trazem as crianças'; a ordem é trazer, depois receber, apoiada nos versículos 13 e 16.",
          ],
      },
      {
        heading: "Como adaptar por idade",
        steps: [
            { title: "Até 6 anos", text: "Depois da leitura, apresente só duas cenas: as crianças são trazidas; Jesus as recebe. Pergunte qual acontece primeiro e ofereça um desenho livre. Para crianças muito pequenas, ouvir um trecho curto já é uma forma de participação; as idades são sugestões, não uma avaliação de desenvolvimento." },
            { title: "De 7 a 10 anos", text: "Use as quatro cenas e peça que encontrem as palavras crianças e discípulos na leitura, com ajuda se necessário. Uma criança pode organizar a sequência enquanto outra confere o texto; depois troquem as funções." },
            { title: "Pré-adolescentes", text: "Se desejarem, substitua uma pergunta de conversa pela aplicação da pergunta 4 ou releia o versículo 15, sem adicionar um bloco ao cronograma. Distinga o que o texto afirma de uma hipótese: sabemos o que os discípulos fizeram, mas não por que fizeram. Registre dúvidas para estudo, sem improvisar resposta definitiva." },
            { title: "Idades misturadas", text: "A criança maior pode ler uma frase se quiser; a menor escolhe ou desenha uma cena. Não faça da maior uma professora responsável pela participação da menor. Todas podem optar por ouvir." },
        ],
      },
      {
          heading: "Sugestões independentes para outra ocasião",
          paragraphs: [
            "Escolha uma sugestão apenas se quiser repetir a experiência. Não é um programa semanal, tarefa ou compromisso de participação. Cada proposta abaixo é uma continuação possível, não um roteiro adicional de 15 minutos já cronometrado. Leia o trecho antes e ajuste a duração à criança.",
          ],
          steps: [
            { title: "Zaqueu quer ver Jesus", text: "Leia Lucas 19:1-6. Por que Zaqueu não conseguia ver? A multidão e sua altura aparecem no versículo 3. O que fez? Subiu numa árvore, no 4. Para ordenar, leia A descer, B procurar ver Jesus, C receber Jesus com alegria, D subir na árvore. Gabarito: B, D, A, C, nos versículos 3, 4 e 6. Aceite a descrição oral, sem letras. Não incentive subir em móveis. O recorte é o início da história, não o relato completo da mudança de Zaqueu." },
            { title: "Pães e peixes", text: "Leia João 6:1-13, ou apresente o contexto e leia 8-13: uma multidão acompanha Jesus, e a cena trata de sua alimentação. Pergunte quantos pães e peixes o menino tinha. Apoio: cinco pães e dois peixes, no versículo 9. Quantos cestos foram recolhidos com os pedaços dos pães? Apoio: doze, no 13. Desenhem apenas uma dessas quantidades e confiram juntos; não é teste de contagem. A narrativa apresenta um sinal de Jesus, não promete que a criança possa multiplicar objetos ou alimentos." },
            { title: "Recordar sem competir", text: "Escolham uma passagem que já tenham lido, sem exigir completar as outras sugestões. O adulto relê; quem quiser desenha ou resume um acontecimento. Apoio em Marcos 10:13-16: pessoas trazem crianças no 13, Jesus manda não impedir no 14 e as recebe e abençoa no 16. Confiram o acontecimento escolhido no texto, sem gabarito único de desenho. Não pontuem nem exijam recordar sem consulta." },
        ],
      },
      {
        heading: "Quando algo não funciona",
        paragraphs: [
            "Se houver cansaço, ofereça uma versão de 5 minutos sugeridos, não medidos em aplicação real: 2 para ler Marcos 10:13-16, 2 para escolher uma cena e conferir seu versículo, e 1 para resumir ou orar opcionalmente. Se a leitura precisar de mais tempo, dispense o jogo; não acelere para cumprir o relógio. Se surgir uma pergunta difícil, diga 'Não sei responder ainda; podemos pesquisar'. Não transforme a falta de resposta em desobediência ou falta de fé.",
            "Evite aproveitar o encontro para listar comportamentos errados da semana. Não peça revelações íntimas, confissões ou pedidos de oração obrigatórios. Se a criança trouxer uma preocupação pessoal, ouça com cuidado fora da atividade; este roteiro não oferece aconselhamento ou avaliação profissional.",
        ],
          note: "Uma sugestão de oração final: 'Jesus, obrigado por receber as crianças. Ajuda-nos a ouvir e acolher com respeito. Amém.' É possível acompanhar em silêncio. Nenhuma etapa exige abraço, toque, fotografia ou publicação do que a criança desenhou.",
      },
    ],
    relatedPaths: ["/jogo-da-memoria-biblico", "/quiz-biblico/personagens-biblicos", "/materiais/plano-familiar-semanal"],
  },
  {
    slug: "quiz-para-escola-biblica-dominical",
    title: "Como usar quiz na Escola Bíblica Dominical",
    eyebrow: "Revisão que ensina",
    summary:
        "Uma revisão de 20 minutos de Marcos 6:30-44, com quatro perguntas, gabarito comentado, consulta livre e adaptações para diferentes turmas.",
    audience: "Professores e turmas",
    category: "Educação bíblica",
      readTime: "7 min de leitura",
    ...gamesImage,
      updatedAt: "8 de outubro de 2026",
      updatedAtISO: "2026-10-08",
    introduction: [
        "Na Escola Bíblica Dominical, uma rodada pode revisar o texto trabalhado na aula e mostrar quais pontos precisam de explicação. O acerto, porém, não comprova sozinho a compreensão: alguém pode reconhecer uma alternativa sem conseguir localizar a informação. A proposta deste artigo é responder, conferir e explicar com apoio da passagem, sem notas ou ranking individual.",
        "A sessão abaixo usa Marcos 6:30-44, o episódio em que Jesus ensina e alimenta uma multidão. São quatro perguntas próprias deste roteiro, não uma sequência garantida no quiz digital. O objetivo é identificar ações e ordenar acontecimentos no recorte lido. Ela pode concluir uma aula sobre essa passagem ou funcionar como uma revisão curta independente, desde que a leitura seja realizada antes das respostas.",
    ],
    sections: [
      {
        heading: "Antes, durante ou depois da aula?",
        steps: [
            { title: "Antes", text: "Uma pergunta pode levantar uma hipótese, mas avise que a turma ainda vai ler e conferir. Não anuncie a tentativa como prova de conhecimento prévio nem exponha quem não conhece o episódio." },
            { title: "Durante", text: "Pause após uma cena e pergunte o que aconteceu nela. Se a turma não souber, releia antes de acrescentar outra questão. Use apenas o trecho já apresentado, sem cobrar detalhes de uma leitura ainda não feita." },
            { title: "Depois", text: "Use o roteiro de vinte minutos abaixo. Ele inclui uma releitura, quatro perguntas e retorno às referências. Se a aula teve outro texto, prepare questões dessa passagem em vez de usar o exemplo só porque está pronto." },
        ],
      },
      {
          heading: "Prepare a revisão e explique o combinado",
        bullets: [
            "Materiais: Bíblia ou aplicativo, este roteiro e relógio. Papel e caneta por dupla são opcionais; uma resposta oral ou um apontamento no texto também servem. Não é necessário projetor ou aparelho individual.",
            "Leia Marcos 6:30-44 previamente e confira os quatro gabaritos na tradução da turma. Explique multidão como um grande conjunto de pessoas e discípulos como seguidores de Jesus; não exija conhecimento desses termos antes de apresentá-los.",
            "Para 4 a 16 participantes, forme duplas ou trios. Em turmas maiores, use equipes de 3 a 5 e recolha uma contribuição por equipe, sem obrigar todos a falar. É possível consultar sozinho ou apenas ouvir.",
            "Diga: 'Vamos conferir quatro informações da leitura. A Bíblia fica aberta e você pode pedir que eu repita'. Não aplique desconto por erro, eliminação ou perguntas dirigidas a quem parece ter mais dificuldade.",
        ],
      },
      {
        heading: "Roteiro de revisão em vinte minutos",
        schedule: [
            { time: "0–2 min", title: "Combinado", text: "Apresente o objetivo, as opções de participação e a consulta livre. Mostre onde encontrar a passagem." },
            { time: "2–7 min", title: "Leitura", text: "Leia Marcos 6:30-44 e identifique o retorno dos apóstolos, o encontro com a multidão e a distribuição dos alimentos. Não peça interpretações pessoais antes de observar a narrativa." },
            { time: "7–15 min", title: "Quatro perguntas", text: "Use até 2 minutos por questão: leia as opções, dê tempo de consulta e mostre o apoio após a escolha. Respostas podem ser coletivas; não ouça cada participante em cada questão." },
            { time: "15–18 min", title: "Conferência", text: "Retome a questão que gerou dúvida e localize seus versículos. Se não houver dúvida, releia a sequência da quarta questão." },
            { time: "18–20 min", title: "Síntese", text: "Convide até duas contribuições com uma ação de Jesus e uma dos discípulos. O condutor pode resumir se ninguém quiser falar." },
        ],
          note: "Os intervalos somam 20 minutos. Com menos tempo, use apenas duas questões, preservando leitura e explicação. Não acelere a turma para terminar o gabarito.",
        },
        {
          heading: "Quatro perguntas com gabarito comentado",
          steps: [
            { title: "1. O que Jesus faz ao ver a multidão no versículo 34?", text: "A) começa a ensinar; B) manda todos voltarem para casa; C) entra imediatamente no barco. Resposta: A. O versículo registra sua compaixão e o início do ensino. A proposta de despedir a multidão aparece depois, na fala dos discípulos (35-36), não como ação de Jesus nesse momento." },
            { title: "2. O que os discípulos informam após verificar os alimentos?", text: "A) dois pães e cinco peixes; B) cinco pães e dois peixes; C) doze pães e nenhum peixe. Resposta: B, em Marcos 6:38. A pergunta retoma o que foi encontrado, não uma interpretação dos números. Não peça que alguém explique um simbolismo que o recorte não apresenta." },
            { title: "3. Como as pessoas são organizadas antes da distribuição?", text: "A) em uma fila junto do barco; B) dentro de casas da aldeia; C) sentadas em grupos sobre a grama. Resposta: C, nos versículos 39-40. O texto menciona grupos de cem e de cinquenta. Nenhuma das outras formas é descrita nesse trecho; não confunda uma solução prática possível com o que a narrativa afirma." },
            { title: "4. Qual sequência corresponde aos versículos 41-43?", text: "A) Jesus abençoa e reparte; os discípulos distribuem; todos comem; sobras são recolhidas. B) todos comem; Jesus reparte; os alimentos são encontrados. C) as sobras são recolhidas; a multidão chega; Jesus ensina. Resposta: A. O versículo 41 descreve Jesus entregando aos discípulos para colocar diante das pessoas, o 42 registra que todos comem e o 43 informa doze cestos cheios. A sequência acompanha esse recorte, não toda a passagem." },
          ],
          reference: "Marcos 6:30-44",
          note: "Os gabaritos estão visíveis para preparação do professor. Leia apenas o enunciado e as alternativas antes da escolha, depois apresente o apoio. Não é necessário esconder a Bíblia ou impedir consulta.",
      },
      {
        heading: "O que fazer quando muitos erram",
        paragraphs: [
            "Na primeira questão, a alternativa de despedir a multidão pode parecer convincente porque essa proposta aparece no episódio. Volte aos versículos 34-36 e observe quem fala e em qual momento. Diga: 'A ideia aparece, mas a pergunta é sobre a ação de Jesus no versículo 34'. Essa explicação ensina a localizar a resposta em vez de apenas anunciar a letra A.",
            "Se aparecer a lembrança de um menino com os alimentos, explique que João 6:9 menciona esse detalhe em outro relato; ele não é mencionado em Marcos 6:30-44. Não trate a lembrança de outra passagem como invenção, mas mantenha clara a fonte usada nesta pergunta. Uma nova informação pode ser conferida depois, sem mudar o gabarito do recorte.",
            "Muitas respostas divergentes podem indicar leitura insuficiente, pergunta pouco clara ou uma alternativa ambígua. Releia, explique e ajuste o enunciado se necessário. Não atribua o resultado a preguiça, falta de fé ou capacidade individual, nem prometa que uma segunda rodada comprovará aprendizagem.",
        ],
      },
      {
          heading: "Adapte sem mudar o objetivo",
        bullets: [
            "Para iniciantes: leia uma questão por vez e informe o versículo de consulta junto das alternativas. Use as questões 1 e 2 numa primeira rodada. Aceite apontar o texto ou ouvir a explicação sem responder.",
            "Para leitores mais familiarizados: peça que localizem quem age em cada etapa da questão 4 antes de mostrar as opções. Não acrescente perguntas difíceis apenas para diferenciar quem sabe mais.",
            "Para crianças: um adulto responsável avalia a linguagem, lê as opções e pode reduzir a atividade a duas perguntas. A sessão não exige alimentos, objetos pequenos ou encenação de multiplicação.",
            "No quiz digital: o tema Jesus e Evangelhos reúne outros episódios; não permite garantir estas quatro questões na mesma ordem. Use o roteiro oral para uma revisão específica e a rodada digital apenas quando suas perguntas corresponderem ao objetivo da aula. Não misture o placar do jogo com notas da turma.",
        ],
          sources: [{ title: "Conhecer o quiz de Jesus e Evangelhos", href: "/quiz-biblico/jesus-e-evangelhos" }],
        },
        {
          heading: "Registre uma dúvida, não um ranking",
          paragraphs: [
            "Uma síntese possível é: Jesus ensina e reparte os alimentos; os discípulos verificam o que há e participam da distribuição. Peça uma referência de apoio a quem desejar contribuir. Para preparar a aula seguinte, registre uma dúvida sobre o texto, sem listas de quem acertou ou errou e sem publicar respostas ou dados pessoais.",
            "Neemias 8:8 descreve leitura e explicação da Lei para que o povo compreenda. É uma referência de apoio ao cuidado com a compreensão, não uma ordem bíblica sobre quizzes, equipes ou cronômetros. Essas escolhas pertencem ao formato pedagógico proposto neste artigo.",
          ],
        reference: "Neemias 8:8",
      },
    ],
    relatedPaths: ["/quiz-biblico", "/modo-grupo", "/biblioteca/como-transformar-respostas-erradas-em-aprendizado"],
  },
  {
    slug: "jogos-biblicos-sem-impressao",
    title: "Jogos e atividades sem impressão: 7 formatos simples",
    eyebrow: "Pouco preparo",
    summary:
        "Escolha entre quatro formatos com jogos digitais, duas atividades orais e um fechamento de leitura, com exemplos comentados e uma combinação de vinte minutos.",
    audience: "Todos os grupos",
    category: "Ideias de jogos",
    readTime: "7 min de leitura",
    ...digitalGamesImage,
      updatedAt: "27 de outubro de 2026",
      updatedAtISO: "2026-10-27",
    introduction: [
        "Um celular ou computador compartilhado pode servir a um grupo inteiro: uma pessoa lê, as demais conversam e uma escolha é feita na tela. Os itens 1, 3, 4 e 5 usam jogos digitais do site; os itens 2 e 6 são atividades orais; o item 7 é um fechamento de leitura. São sete formatos para escolher, não sete jogos digitais diferentes. Não é necessário aparelho individual nem impressão. Para um evento completo, consulte a noite de jogos de 75 minutos.",
        "Escolha uma atividade conforme o tempo e a familiaridade do grupo, em vez de tentar executar as sete no mesmo encontro. Os exemplos deste artigo são demonstrações com respostas visíveis, não desafios que precisam valer pontos. Consulta e leitura em voz alta fazem parte da proposta; rapidez não precisa decidir quem participa.",
    ],
    sections: [
        {
          heading: "Antes da primeira rodada",
          bullets: [
            "Com 4 a 12 pessoas, use uma roda e alterne quem lê e quem confirma a escolha. Em grupos maiores, forme equipes de 3 a 5 e peça uma resposta por equipe, sem eliminar quem errou.",
            "Abra o jogo e teste som, tamanho do texto e conexão antes de reunir o grupo. Se uma pessoa lê a tela, não é necessário projetor; posicione o aparelho de modo que o leitor fique confortável.",
            "Combine que qualquer pessoa pode apenas observar, pedir releitura ou passar a vez. Não exija empréstimo de celular nem exposição de conhecimento individual.",
            "Guarde os exemplos, gabaritos e referências numa anotação local testada antes do encontro, com Bíblia impressa para consulta. Uma aba aberta não garante acesso após recarregar sem conexão; o site não promete funcionamento offline.",
          ],
        },
      {
        heading: "1. Quiz cooperativo",
          paragraphs: [
            "Tempo sugerido: 8 a 12 minutos para três perguntas, incluindo explicações. Abra um tema do Quiz bíblico; uma pessoa lê o enunciado e as quatro alternativas. Dê cerca de 30 segundos para conversar, aceite um pedido de releitura e escolha uma resposta coletiva. Depois, leia a explicação e consulte uma referência antes de avançar. O placar do site continua funcionando, mas o acordo cooperativo é feito pelo grupo, não por uma opção especial da interface.",
            "Demonstração pronta para uma rodada oral: 'Em que rio Jesus foi batizado por João? A) Nilo; B) Jordão; C) Eufrates; D) Tigre'. Resposta: B, Jordão. Marcos 1:9 identifica o lugar e quem batizou Jesus; os versículos 10-11 descrevem o que acontece depois. Peça que alguém localize o nome do rio no texto. Esta pergunta é um exemplo deste artigo, não a promessa de que aparecerá na próxima rodada do site.",
          ],
          reference: "Marcos 1:9-11",
          sources: [{ title: "Abrir Quiz bíblico", href: "/quiz-biblico" }],
      },
      {
        heading: "2. Referência em ordem",
          paragraphs: [
            "Tempo sugerido: 8 minutos. Esta é uma adaptação oral, não um jogo separado no site. Leia quatro cenas do Evangelho de Marcos em ordem misturada: A) Jesus acalma a tempestade; B) Jesus chama Simão e André; C) Jesus é batizado por João; D) Jesus alimenta a multidão com cinco pães e dois peixes. As equipes têm 2 minutos para propor uma sequência e 4 para conferir as passagens; reserve 2 para resumir.",
            "Gabarito: C, B, A, D. As referências são Marcos 1:9-11, 1:16-20, 4:35-41 e 6:30-44. A resposta segue a ordem em que o próprio livro apresenta os episódios, não uma reconstrução de todas as datas da vida de Jesus. Se faltar familiaridade, leia os títulos com os capítulos antes de pedir a sequência. O apoio não invalida a atividade.",
          ],
      },
      {
        heading: "3. Personagem em três pistas",
          paragraphs: [
            "Tempo sugerido: 5 a 8 minutos para um personagem e a conferência. Em Quem sou eu?, leia uma pista por vez; o grupo pode responder ou revelar outra. A pontuação do jogo diminui conforme novas pistas são abertas. Em uma rodada oral, combine previamente se haverá pontos; não acrescente regras que o site não oferece.",
            "Exemplo real do acervo, com resposta revelada para demonstração: 'Meu pai se chamava Uri e meu avô, Hur'; 'Eu pertencia à tribo de Judá'; 'Aoliabe, da tribo de Dã, foi designado para trabalhar ao meu lado'. As alternativas são Bezalel, Hur, Eleazar e Calebe. Resposta: Bezalel. Êxodo 31:2 identifica sua família e tribo; o versículo 6 menciona Aoliabe. As pistas combinam informações da mesma passagem, por isso não basta reconhecer apenas o nome Hur.",
          ],
          reference: "Êxodo 31:1-6",
          sources: [{ title: "Abrir Quem sou eu?", href: "/quem-sou-eu" }],
      },
      {
        heading: "4. Complete a frase em equipe",
          paragraphs: [
            "Tempo sugerido: 5 a 8 minutos para duas frases. No Complete a Frase, uma pessoa lê o início e as alternativas; as demais escolhem uma continuação. Confirme na tela e leia a frase inteira. Não é necessário exigir memorização de uma tradução específica antes da partida.",
            "Exemplo do jogo: 'A tua palavra é lâmpada para os meus pés,...'. A continuação correta é 'e luz para o meu caminho', em Salmos 119:105. As outras opções do jogo falam de força para o coração, abrigo para a alma e paz para os dias: são expressões diferentes, não a continuação exibida. Converse sobre as imagens de lâmpada e caminho; não use o versículo como uma previsão de decisões pessoais. A redação varia entre traduções: confira a versão identificada no jogo ao comparar palavras.",
          ],
          reference: "Salmos 119:105",
          sources: [{ title: "Abrir Complete a Frase", href: "/complete-a-frase" }],
      },
      {
        heading: "5. Ligue os pares narrado",
          paragraphs: [
            "Tempo sugerido: 6 a 10 minutos. Abra Ligue os Pares e escolha um tema. Uma pessoa pode ler as duas colunas para que o grupo discuta antes de selecionar os itens correspondentes. A leitura compartilhada é uma adaptação para o encontro; as combinações continuam sendo confirmadas na interface.",
            "Minirodada oral pronta, usando relações do acervo: coluna A — Rute, Monte Sinai, Caná; coluna B — água transformada em vinho, acompanhou Noemi até Belém, entrega dos mandamentos. Os pares são Rute e a companhia de Noemi (Rute 1:16-19); Sinai e os mandamentos (Êxodo 19-20); Caná e o sinal no casamento (João 2:1-11). Este exemplo mistura temas para demonstrar a regra, não reproduz uma tela única do jogo. Se houver dúvida, confira primeiro o lugar ou personagem, depois o acontecimento.",
          ],
          sources: [{ title: "Abrir Ligue os Pares", href: "/ligue-os-pares" }],
      },
      {
        heading: "6. Uma palavra, uma história",
          paragraphs: [
            "Tempo sugerido: 5 a 8 minutos. Diga uma palavra e dê até 1 minuto para as equipes associarem a uma narrativa. Uma equipe propõe a história, outra procura a referência. Aceite mais de uma ligação quando o texto a sustentar; não transforme a primeira associação do condutor no único gabarito.",
            "Exemplo pronto: a palavra é 'barco'. Duas respostas possíveis são o chamado de Tiago e João, que estavam no barco consertando redes (Marcos 1:19-20), e a tempestade acalmada por Jesus (Marcos 4:35-41). Peça que expliquem qual ação liga a palavra à história. Se ninguém lembrar, ofereça esses dois textos e convide o grupo a escolher. Uma lembrança aproximada merece conferência, não ridicularização.",
          ],
          note: "No Jogo da Memória, personagens e símbolos formam pares previamente definidos. Este formato oral aceita relações diferentes; não confunda essa liberdade com as regras do tabuleiro digital.",
          sources: [{ title: "Conhecer o Jogo da Memória", href: "/jogo-da-memoria-biblico" }],
      },
      {
        heading: "7. Pergunta que fica",
          paragraphs: [
            "Tempo sugerido: 5 minutos. Este formato é um fechamento, não um jogo pontuado. Escolha uma referência que apareceu na rodada e releia o trecho. Convide duas ou três pessoas a dizer uma informação confirmada e uma pergunta que ainda têm. É possível apenas ouvir; não recolha compromissos ou respostas de todos obrigatoriamente.",
            "Exemplo após as pistas de Bezalel: informação confirmada — ele era filho de Uri e neto de Hur; pergunta para continuar — quais trabalhos são mencionados em Êxodo 31:4-5? O texto fala de trabalho com metais, pedras e madeira. Isso permite ampliar a leitura para além do nome correto. Se uma pergunta não puder ser respondida na hora, registre-a sem inventar explicação.",
          ],
          note: "Uma resposta errada pode indicar uma passagem a reler, não uma pessoa que sabe menos. Escolha poucos exemplos para que a conversa caiba no tempo.",
        },
        {
          heading: "Uma combinação pronta de vinte minutos",
          schedule: [
            { time: "0–2 min", title: "Combinado", text: "Apresente a proposta cooperativa, a possibilidade de observar e quem vai ler. Use os exemplos do artigo se não houver conexão." },
            { time: "2–10 min", title: "Referência em ordem", text: "Faça a sequência das quatro cenas de Marcos do formato 2, incluindo a conferência dos capítulos." },
            { time: "10–15 min", title: "Três pistas", text: "Use Bezalel, do formato 3, com pistas e alternativas lidas em voz alta. Mostre a passagem após a resposta." },
            { time: "15–20 min", title: "Pergunta que fica", text: "Releia Êxodo 31:1-6 e use o exemplo do formato 7 para encerrar sem ranking individual." },
          ],
          note: "Os intervalos somam 20 minutos. Essa combinação é uma sugestão deste artigo, não uma funcionalidade automática do site. Em grupos grandes, recolha uma contribuição por equipe em vez de ouvir cada pessoa em toda etapa.",
      },
    ],
      relatedPaths: ["/quiz-biblico", "/complete-a-frase", "/ligue-os-pares", "/quem-sou-eu", "/jogo-da-memoria-biblico"],
  },
  {
    slug: "como-adaptar-uma-dinamica-por-idade",
    title: "Como adaptar uma dinâmica bíblica por idade",
    eyebrow: "Condução inclusiva",
    summary:
        "A mesma atividade no Salmo 100 em versões para crianças, jovens e adultos, com exemplos, tempos e opções de resposta que preservam o objetivo da leitura.",
    audience: "Líderes e professores",
    category: "Adaptação",
      readTime: "6 min de leitura",
    ...discussionImage,
      updatedAt: "8 de outubro de 2026",
      updatedAtISO: "2026-10-08",
    introduction: [
        "Uma adaptação útil preserva o que a atividade pretende ensinar e modifica o caminho para participar. A idade pode ajudar no planejamento, mas não informa sozinha a familiaridade com a Bíblia, a preferência por falar ou a facilidade de leitura. Ofereça alternativas sem separar publicamente quem sabe mais e quem sabe menos.",
        "O exemplo deste artigo usa Salmo 100:1-5. Em todas as versões, o objetivo é localizar o convite a agradecer e o motivo apresentado no salmo. A pessoa pode responder oralmente, apontar a passagem, desenhar ou apenas ouvir. Não é necessário relatar algo pessoal para cumprir o objetivo da leitura.",
    ],
    sections: [
      {
          heading: "Prepare uma atividade, não três conteúdos diferentes",
          paragraphs: [
            "Materiais: Bíblia ou aplicativo com Salmo 100:1-5, este roteiro e relógio. Papel e lápis são opcionais. O exemplo serve a 4 a 12 pessoas; com mais participantes, forme grupos de 3 a 5 e recolha uma contribuição por grupo. Não exige impressão, música, objetos pequenos ou celulares individuais.",
            "Leia o salmo previamente. Ele convida ao louvor e ao agradecimento e apresenta, no versículo 5, a bondade e a fidelidade de Deus. A figura das ovelhas no versículo 3 pertence à linguagem do salmo; não é uma instrução para encenar animais. Explique louvor como expressão de reconhecimento a Deus, sem pedir que todos cantem ou façam gestos.",
          ],
        questions: [
            "O que deve permanecer igual? Neste exemplo: localizar o agradecimento no versículo 4 e a bondade e fidelidade no 5.",
            "Como responder sem depender de leitura fluente? O condutor pode ler e aceitar que a pessoa escolha entre duas frases.",
            "O tempo inclui explicação e consulta? Não conte apenas os segundos de resposta.",
            "Alguma instrução exige exposição pessoal? Troque relatos íntimos por observação do texto ou exemplos fictícios.",
        ],
          reference: "Salmo 100:1-5",
      },
      {
          heading: "Versão para crianças: duas escolhas em sete minutos",
          paragraphs: [
            "Um adulto responsável avalia a adequação à criança; as escolhas abaixo são sugestões de formato, não testes de desenvolvimento. Leia o salmo e releia os versículos 4-5. Pergunte: 'O texto convida a agradecer ou a ganhar uma corrida?'. Apoio: agradecer, no versículo 4. Depois: 'Que motivo aparece: a bondade de Deus ou vencer outra pessoa?'. Apoio: a bondade de Deus, no versículo 5, que também menciona sua fidelidade.",
            "É possível responder por uma palavra, apontar a frase que o adulto lê ou fazer um desenho livre sobre agradecer. O desenho não é uma prova da interpretação nem precisa ser mostrado. Para quem ainda não acompanha cinco versículos, o adulto pode ler apenas 4-5, explicando que são o final de um salmo de louvor. Não simule a corrida nem exija canto, abraço ou oração em voz alta.",
        ],
          schedule: [
            { time: "0–1 min", title: "Convite", text: "Explique que poderão escolher uma frase, desenhar ou apenas ouvir." },
            { time: "1–3 min", title: "Leitura", text: "Leia a passagem e explique uma palavra necessária, sem cobrar que a criança leia." },
            { time: "3–6 min", title: "Duas escolhas", text: "Faça as duas perguntas, releia os versículos e aceite um pedido de repetição." },
            { time: "6–7 min", title: "Resumo", text: "Diga: o salmo convida a agradecer e fala da bondade e fidelidade de Deus. Encerre sem avaliar o desenho ou comparar respostas." },
          ],
      },
      {
          heading: "Versão para jovens: texto ou ideia acrescentada?",
          paragraphs: [
            "Duração sugerida: 12 minutos. Use 2 para explicar, 3 para ler, 5 para discutir em duplas ou trios e 2 para conferir. Apresente quatro frases: A) o salmo convida a agradecer; B) a bondade de Deus é apresentada como motivo; C) o salmo exige que todos relatem uma experiência pessoal; D) a atividade precisa premiar quem responder mais rápido. Peça que localizem as frases sustentadas pelo texto e identifiquem as que não estão no recorte.",
            "Gabarito: A, apoiada no versículo 4; B, no 5. C e D não são instruções da passagem. A pessoa pode apresentar apenas os versículos, escrever A e B ou acompanhar a consulta. Não peça que conte o que aconteceu na semana nem atribua falta de gratidão a quem não quiser falar.",
        ],
      },
      {
          heading: "Versão para adultos: observação e aplicação separadas",
        paragraphs: [
            "Duração sugerida: 15 minutos, com 2 para os combinados, 3 para a leitura, 6 para conversar em duplas e 4 para conferir. Use as mesmas quatro frases da versão para jovens. Depois peça uma observação e uma aplicação possível. Exemplo de observação: o versículo 4 convida a agradecer. Exemplo de aplicação proposta pelo grupo: reservar um momento opcional para agradecimento no final de um encontro.",
            "A aplicação não está escrita no salmo e não precisa ser adotada por todos. Pergunte como oferecer esse momento sem insistir em depoimentos. Uma possibilidade é o condutor agradecer brevemente e deixar livre quem deseja acompanhar. Não investigue sofrimento pessoal nem diga que a gratidão exige uma resposta positiva sobre qualquer situação dolorosa.",
          ],
        },
        {
          heading: "Em grupos mistos, ofereça escolhas a todos",
          paragraphs: [
            "Use o roteiro de 12 minutos e permita que qualquer pessoa escolha entre as duas perguntas curtas ou as quatro frases. Não anuncie uma tarefa infantil para quem tem dificuldade nem presuma que uma pessoa idosa precise de simplificação. Texto maior, leitura em voz alta, consulta assistida e resposta escrita podem ser oferecidos a todo o grupo.",
            "Nas duplas, leitura, consulta e resposta são funções voluntárias. Um adulto responsável acompanha crianças, mas uma criança maior não precisa ser encarregada de ensinar a menor. Se não houver interesse em formar duplas, o condutor faz a leitura coletiva e mostra as respostas de apoio. A atividade continua válida sem uma fala de cada participante.",
        ],
      },
      {
        heading: "Teste rápido antes de aplicar",
        steps: [
            { title: "Confira o objetivo", text: "Nos três formatos, a leitura ainda permite localizar convite e motivo? Se a conversa virou uma disputa ou relato pessoal obrigatório, retome o texto." },
            { title: "Demonstre uma resposta", text: "Leia o versículo 4 e mostre como a frase A se apoia nele. Não presuma que todos entenderão a tarefa só pelo título da dinâmica." },
            { title: "Considere a consulta", text: "Os tempos são propostas e incluem leitura. Se houver pedidos de releitura, retire uma pergunta em vez de acelerar as pessoas." },
            { title: "Garanta uma alternativa", text: "A opção de observar não deve exigir justificativa. Não publique desenhos, respostas ou fotos sem autorização." },
        ],
          note: "Adapte o formato a partir das preferências expressas pelos participantes, não de um diagnóstico presumido pela idade. O exemplo não mede desenvolvimento, atenção ou saúde emocional.",
        },
        {
          heading: "Uma referência de apoio, não uma tabela de idades",
          paragraphs: [
            "Em 1 Coríntios 9:19-23, Paulo descreve sua relação com diferentes pessoas no contexto do anúncio do evangelho. A passagem não fornece faixas etárias, tempos de atenção ou regras para dinâmicas. As versões deste artigo são escolhas práticas do projeto, verificáveis pelo objetivo e pelo respeito às formas de participação.",
            "Para adaptar outro recurso, mantenha a passagem e a pergunta central, prepare um exemplo resolvido e ofereça mais de uma forma de responder. Depois confira se o visitante consegue participar sem criar sozinho os elementos essenciais. Não é necessário alongar o conteúdo ou acrescentar uma competição para cada idade.",
          ],
        reference: "1 Coríntios 9:22-23",
      },
    ],
    relatedPaths: ["/dinamicas-para-celulas/uma-mesa-muitas-historias", "/biblioteca/como-incluir-pessoas-timidas-e-visitantes", "/materiais/checklist-do-lider"],
  },
  {
    slug: "plano-de-quatro-encontros-em-marcos",
    title: "Plano de quatro encontros no Evangelho de Marcos",
    eyebrow: "Série bíblica",
    summary:
        "Quatro sessões de 45 minutos com passagens de Marcos, atividades prontas, perguntas comentadas e apoio ao condutor para observar ensino, acolhimento, autoridade e serviço.",
    audience: "Células e famílias",
    category: "Plano de estudo",
      readTime: "9 min de leitura",
    ...discussionImage,
      updatedAt: "7 de outubro de 2026",
      updatedAtISO: "2026-10-07",
    introduction: [
        "Esta série seleciona quatro passagens do Evangelho de Marcos para leitura em grupo. Não resume o livro inteiro nem oferece um comentário especializado: cada sessão observa acontecimentos, palavras e reações que podem ser localizados no texto. Os encontros podem acontecer semanalmente ou em outro ritmo combinado pelo grupo.",
        "O plano foi pensado para 4 a 12 participantes e um condutor, com consulta à Bíblia permitida durante as atividades. Não há eliminação, ranking individual ou obrigação de contar experiências pessoais. Com mais pessoas, use equipes de 3 a 5 e recolha uma contribuição por equipe. Os jogos orais estão descritos aqui; o uso do site é opcional.",
    ],
    sections: [
        {
          heading: "Preparação e combinados",
          bullets: [
            "Materiais: Bíblia ou aplicativo bíblico, relógio e este roteiro. Papel e caneta por equipe são opcionais; respostas orais funcionam. Nenhuma atividade exige impressão, compra ou acesso ao celular de outra pessoa.",
            "Antes de cada sessão, leia a passagem inteira e confira as respostas de apoio abaixo na tradução escolhida. Anote palavras que precisem de explicação. Sinagoga é um lugar de reunião judaica; publicanos eram cobradores de impostos; escribas aparecem como conhecedores da Lei. Essas explicações ajudam a acompanhar a cena, sem exigir uma aula de história.",
            "Combine que é possível ouvir, pedir releitura ou passar a vez. Uma pessoa pode ler com auxílio; não distribua versículos obrigatoriamente nem interprete silêncio como falta de interesse.",
            "As passagens incluem cura, conflito, perigo e anúncio de sofrimento. Não peça testemunhos de doença ou situações dolorosas, não prometa resultados de cura e não use o estudo para avaliar a fé de alguém. Em família, o adulto responsável decide se o recorte é adequado à idade e pode conduzir uma leitura mais curta.",
          ],
        },
        {
          heading: "Cronograma de cada sessão",
          schedule: [
            { time: "0–5 min", title: "Acolhimento", text: "Apresente a passagem e relembre os combinados. A partir do segundo encontro, aceite uma lembrança breve da leitura anterior, sem testar quem faltou." },
            { time: "5–15 min", title: "Leitura e localização", text: "Leia o trecho completo. Identifique onde a cena ocorre, quem participa e o que muda. Explique uma ou duas palavras necessárias e aceite pedidos de releitura." },
            { time: "15–25 min", title: "Atividade pronta", text: "Use a atividade da sessão: 2 minutos para a regra, 5 para consultar e responder, 3 para conferir. Uma equipe pode ditar em vez de escrever." },
            { time: "25–40 min", title: "Perguntas comentadas", text: "Trabalhe as duas perguntas da sessão. Consulte os versículos indicados no apoio; a terceira contribuição pode ser uma dúvida, não uma conclusão definitiva." },
            { time: "40–45 min", title: "Síntese e encerramento", text: "Resuma uma observação confirmada e deixe uma pergunta para continuar a leitura. Se desejado, faça uma oração breve; ninguém precisa orar em voz alta." },
          ],
          note: "Os intervalos somam 45 minutos. Se houver apenas 30, use 3 minutos para acolher, 8 para ler, 5 para uma parte da atividade, 10 para a primeira pergunta e 4 para encerrar. Os tempos organizam o encontro, não medem qualidade da participação.",
        },
      {
        heading: "Encontro 1 — Autoridade que serve",
          paragraphs: [
            "Leia Marcos 1:21-39. A sequência passa pela sinagoga em Cafarnaum, a casa de Simão e André e um lugar deserto onde Jesus ora. O texto combina ensino, curas e deslocamentos. A afirmação sobre autoridade aparece na reação ao ensino e na reação ao que acontece na sinagoga; não reduza a passagem a uma técnica de liderança.",
            "Atividade: associe os lugares às ações. Lugares: A) sinagoga; B) casa de Simão e André; C) lugar deserto. Ações misturadas: 1) Jesus ora de madrugada; 2) Jesus ensina e as pessoas se admiram; 3) Jesus toma pela mão a sogra de Simão, que estava com febre. Gabarito: A–2 (versículos 21-22), B–3 (29-31), C–1 (35). As equipes devem indicar um versículo para cada par; não precisam memorizar nomes.",
          ],
          steps: [
            { title: "Como as pessoas reagem ao ensino?", text: "Apoio: nos versículos 22 e 27, elas se admiram e relacionam as ações de Jesus à sua autoridade. Peça que apontem a expressão na tradução usada. Não acrescentem reações emocionais que não aparecem na cena." },
            { title: "O que Jesus faz depois de ouvir que todos o procuram?", text: "Apoio: nos versículos 37-39, ele propõe ir às aldeias vizinhas para pregar. O texto também registra sua oração no 35, mas não relata o conteúdo dela. Não afirme que recebeu uma instrução específica durante essa oração." },
          ],
          note: "Síntese possível: a passagem apresenta ensino, cuidado e anúncio em diferentes lugares. Para a próxima sessão, observe como a chegada de pessoas até Jesus aparece em Marcos 2.",
        reference: "Marcos 1:21-39",
      },
      {
        heading: "Encontro 2 — Acolhimento que restaura",
          paragraphs: [
            "Leia Marcos 2:1-17. Há dois episódios: a chegada de um homem paralítico, carregado por quatro pessoas, e o chamado de Levi seguido de uma refeição. A primeira cena inclui uma discussão sobre perdão; a segunda, perguntas sobre as pessoas com quem Jesus come. Acolhimento é um eixo do encontro, mas não substitui essas questões presentes na narrativa.",
            "Atividade: identifique a qual episódio pertence cada frase. A) quatro pessoas carregam um homem; B) Levi se levanta e segue Jesus; C) a multidão impede a aproximação pela porta; D) escribas e fariseus questionam a refeição. Gabarito: A e C pertencem ao primeiro episódio (versículos 2-4); B e D ao segundo (14-16). Peça um versículo de apoio e uma diferença entre os cenários. Não encenem carregar alguém ou subir em estruturas.",
          ],
          steps: [
            { title: "Que obstáculo aparece e o que os quatro fazem?", text: "Apoio: a multidão impede a aproximação; eles abrem o telhado e descem o leito (versículos 3-4). O texto informa que são quatro, mas não nomeia essas pessoas nem afirma que sejam parentes. Preserve essa diferença entre informação e hipótese." },
            { title: "Qual é a pergunta sobre a refeição e como Jesus responde?", text: "Apoio: no versículo 16, questionam por que ele come com publicanos e pecadores; no 17, Jesus usa a comparação de quem precisa de médico e fala de seu chamado. Não use os rótulos da cena para classificar participantes atuais ou presumir que toda doença resulte de um pecado pessoal." },
          ],
          note: "Aplicação opcional: como explicar uma atividade para que uma pessoa nova possa acompanhar? Oferecer uma regra clara é uma possibilidade prática do grupo, não uma ordem literal sobre telhados ou refeições.",
        reference: "Marcos 2:1-17",
      },
      {
          heading: "Encontro 3 — Uma travessia e uma pergunta",
          paragraphs: [
            "Leia Marcos 4:35-41. Ao entardecer, Jesus propõe passar para o outro lado; durante a travessia há uma tempestade, os discípulos o despertam e o vento se aquieta após sua palavra. A pergunta final se volta para quem ele é. Mantenha a conversa nessa narrativa, sem pedir relatos de medo ou transformar o trecho em orientação sobre saúde emocional.",
            "Atividade: ordene estas quatro cenas misturadas. A) os discípulos perguntam quem é aquele a quem vento e mar obedecem; B) uma tempestade atinge o barco; C) Jesus propõe a travessia; D) Jesus se levanta e fala ao vento e ao mar. Gabarito: C, B, D, A (versículos 35, 37, 39 e 41). Para ampliar, localizem entre B e D o momento em que os discípulos o despertam, no versículo 38.",
          ],
          steps: [
            { title: "Que detalhes mostram a situação do barco?", text: "Apoio: no versículo 37, as ondas atingem o barco e ele começa a se encher. No 38, Jesus está dormindo na popa. Peça que diferenciem esses detalhes da pergunta dos discípulos sobre sua preocupação com eles." },
            { title: "Como a cena termina?", text: "Apoio: além da calmaria no versículo 39, os discípulos ficam atemorizados e perguntam quem é Jesus (41). Não diga simplesmente que todos ficaram tranquilos: essa não é a reação final registrada." },
          ],
          note: "Síntese possível: a narrativa mostra uma travessia que termina com uma pergunta sobre a identidade de Jesus. Para continuar, releia o trecho e identifique quem fala em cada versículo.",
        reference: "Marcos 4:35-41",
      },
      {
        heading: "Encontro 4 — O caminho do serviço",
          paragraphs: [
            "Leia Marcos 10:32-45. Jesus caminha para Jerusalém e anuncia sofrimento, morte e ressurreição antes do pedido de Tiago e João por lugares de destaque. O contraste importa: o ensino sobre serviço não aparece isolado, e o versículo 45 liga a missão de Jesus a servir e dar sua vida. Não reduza todo o trecho a uma lista de tarefas comunitárias.",
            "Atividade: verdadeiro, falso ou não informado? A) Tiago e João pedem lugares à direita e à esquerda de Jesus; B) os outros dez aprovam o pedido; C) o texto informa a idade dos dois irmãos; D) Jesus relaciona grandeza a servir. Gabarito: A verdadeiro (37), B falso (41, eles se irritam), C não informado, D verdadeiro (43-44). Em uma resposta falsa, localize a correção; em 'não informado', não invente um dado para preencher a lacuna.",
          ],
          steps: [
            { title: "O que os irmãos pedem e o que Jesus não lhes concede diretamente?", text: "Apoio: nos versículos 37-40, o pedido trata de lugares em sua glória; Jesus diz que esses lugares são para aqueles a quem estão preparados. O roteiro não tenta identificar essas pessoas nem transformar o diálogo em previsão sobre participantes do grupo." },
            { title: "Qual contraste aparece entre domínio e serviço?", text: "Apoio: nos versículos 42-44, Jesus contrasta a autoridade exercida como domínio com o serviço entre os seus. Se desejarem uma aplicação, escolham uma tarefa pequena do encontro, como explicar as regras a um visitante, sem obrigar ninguém a se oferecer." },
          ],
          note: "Encerre a série recolhendo uma observação de cada sessão, com consulta permitida. O participante pode escolher uma passagem a reler; não precisa apresentar um relato de mudança pessoal.",
        reference: "Marcos 10:32-45",
      },
      {
          heading: "Jogos digitais e adaptações do plano",
        bullets: [
            "As quatro atividades acima são demonstrações orais deste artigo, não uma sequência automática disponível na interface. Todos os enunciados e gabaritos necessários estão no próprio roteiro.",
            "Se preferir o Quiz de Jesus e Evangelhos, substitua o bloco de atividade por até três perguntas. A rodada pode trazer outros episódios; não prometa que corresponde exclusivamente à passagem da semana. Leia a explicação após responder e encerre o bloco no tempo combinado.",
            "Com iniciantes, ofereça as referências junto dos enunciados. Com leitores mais familiarizados, peça primeiro uma hipótese e depois a localização. Em ambos os casos, a conferência vale mais que a rapidez.",
            "Sem internet, use a Bíblia e leia as atividades em voz alta. Com pouco tempo, faça só dois itens da atividade e a primeira pergunta comentada. Não corte toda a leitura para preservar uma rodada de jogo.",
        ],
          note: "Se surgir uma divergência de tradução ou interpretação, registre o versículo e a dúvida para estudo posterior. Este plano não pressupõe assessoria especializada nem autoriza o condutor a improvisar diagnóstico ou aconselhamento.",
          sources: [{ title: "Quiz de Jesus e Evangelhos", href: "/quiz-biblico/jesus-e-evangelhos" }, { title: "Material para organizar o encontro", href: "/materiais/roteiro-de-encontro" }],
      },
    ],
    relatedPaths: ["/quiz-biblico/jesus-e-evangelhos", "/ligue-os-pares", "/materiais/roteiro-de-encontro"],
  },
  {
    slug: "plano-de-leitura-de-atos-com-jogos",
    title: "Plano de leitura de Atos com jogos e conversa",
    eyebrow: "Jornada em comunidade",
    summary:
        "Um percurso pelos 28 capítulos de Atos em seis etapas, com leitura distribuída, sessões de 45 minutos, jogos orais prontos e perguntas comentadas.",
    audience: "Jovens e adultos",
    category: "Plano de leitura",
      readTime: "9 min de leitura",
    ...discussionImage,
      updatedAt: "8 de outubro de 2026",
      updatedAtISO: "2026-10-08",
    introduction: [
        "Atos acompanha o testemunho dos primeiros cristãos de Jerusalém até Roma. Este plano percorre os 28 capítulos em seis etapas, mas não comenta todos os episódios. Em cada encontro, uma passagem central é lida e conferida em conjunto. A leitura anterior amplia o contexto; não é condição para participar dos jogos ou da conversa.",
        "A proposta serve a 4 a 16 jovens ou adultos, com equipes de 3 a 5 quando necessário. Materiais: Bíblia ou aplicativo, este roteiro e relógio; papel e caneta são opcionais. Os seis jogos são atividades orais do artigo, com gabaritos disponíveis para o condutor. Não exigem impressão, celular individual ou competição.",
    ],
    sections: [
      {
          heading: "Distribua a leitura sem transformar o plano em cobrança",
          paragraphs: [
            "Use até cinco momentos de leitura entre os encontros, conforme a divisão abaixo. Um capítulo por momento é uma proposta, não uma duração garantida. Nas etapas com menos capítulos, deixe o último momento para reler a passagem central. Na última etapa, duas leituras reúnem dois capítulos; podem ser divididas em mais dias, alongando o percurso sem prejuízo.",
            "O responsável deve ler previamente cada passagem central e conferir os gabaritos na tradução escolhida. Explique nomes e termos necessários durante a sessão. Não abra perguntando quem terminou todos os capítulos; apresente brevemente o trecho e ofereça consulta livre, leitura assistida e a opção de apenas ouvir.",
          ],
        steps: [
            { title: "Etapa 1: Atos 1–4", text: "Momentos de leitura: capítulo 1; 2; 3; 4; releitura de 2:42-47. Foco do encontro: práticas da comunidade de Jerusalém." },
            { title: "Etapa 2: Atos 5–8", text: "Momentos: capítulo 5; 6; 7; 8; releitura de 6:1-7. Foco: uma necessidade na distribuição diária e a organização do serviço." },
            { title: "Etapa 3: Atos 9–12", text: "Momentos: capítulo 9; 10; 11; 12; releitura de 9:1-19. Foco: Saulo, Ananias e os acontecimentos em Damasco." },
            { title: "Etapa 4: Atos 13–16", text: "Momentos: capítulo 13; 14; 15; 16; releitura de 16:6-15. Foco: deslocamentos e o encontro com Lídia." },
            { title: "Etapa 5: Atos 17–21", text: "Momentos: capítulo 17; 18; 19; 20; 21. Foco: a fala de Paulo em Atenas, em 17:16-34." },
            { title: "Etapa 6: Atos 22–28", text: "Momentos: capítulo 22; 23; 24; 25–26; 27–28. Foco: uma parte da viagem marítima, em 27:13-26. O capítulo 28 completa o percurso até Roma, mas não está dentro desse recorte central." },
        ],
      },
      {
          heading: "Cronograma comum de 45 minutos",
        schedule: [
            { time: "0–5 min", title: "Acolhimento e localização", text: "Diga em que ponto do percurso estão e apresente a cena. Explique que não haverá teste da leitura feita em casa." },
            { time: "5–15 min", title: "Passagem central", text: "Leia o trecho completo e esclareça termos necessários. Cada participante pode acompanhar na tradução de preferência." },
            { time: "15–25 min", title: "Jogo oral", text: "Use 2 minutos para explicar a atividade da etapa, 5 para consulta e 3 para conferir o gabarito. O condutor pode ler tudo sem distribuir falas obrigatórias." },
            { time: "25–40 min", title: "Duas perguntas", text: "Converse com apoio dos versículos indicados. Recolha até três contribuições por pergunta e aceite dúvidas que precisem de estudo posterior." },
            { time: "40–45 min", title: "Síntese", text: "Retome uma informação confirmada e apresente o próximo trecho de leitura. Uma oração breve é opcional; não exija compromisso público." },
        ],
          note: "Os intervalos somam 45 minutos. Para 30 minutos, use 3 de acolhimento, 8 de leitura, 5 de jogo, 10 para a primeira pergunta e 4 de síntese. Não retire a leitura para completar uma partida.",
      },
      {
          heading: "Etapa 1 — Práticas em comunidade",
          paragraphs: [
            "Leia Atos 2:42-47, depois do relato de Pentecostes e da mensagem de Pedro. O trecho descreve ensino, comunhão, refeições, orações e partilha. Não é uma tabela de metas que todo grupo deve reproduzir literalmente nem uma exigência de divulgar bens pessoais.",
            "Jogo de associação: A) ensino, comunhão, partir do pão e orações; B) repartição conforme a necessidade; C) refeições nas casas. Referências misturadas: 1) versículo 46; 2) versículo 42; 3) versículo 45. Gabarito: A–2, B–3, C–1. A equipe pode apontar as linhas na Bíblia em vez de responder de memória.",
          ],
          steps: [
            { title: "Que práticas são citadas no versículo 42?", text: "Apoio: ensino dos apóstolos, comunhão, partir do pão e orações. Localize todas antes de sugerir aplicações atuais; traduções podem usar palavras diferentes para essas práticas." },
            { title: "Como o versículo 45 descreve o critério da partilha?", text: "Apoio: conforme a necessidade. O encontro não pede nomes de pessoas necessitadas, renda ou doações; observa o que a narrativa afirma." },
        ],
          reference: "Atos 2:42-47",
      },
      {
          heading: "Etapa 2 — Uma tarefa e uma resposta coletiva",
        paragraphs: [
            "Leia Atos 6:1-7. Com o crescimento do grupo, surge uma queixa de que viúvas estavam sendo deixadas de lado na distribuição diária. Os doze reúnem os discípulos e propõem a escolha de sete pessoas para a tarefa. O estudo observa essa resposta, sem resolver debates sobre todos os cargos das igrejas atuais.",
            "Jogo de sequência: A) sete são escolhidos e apresentados aos apóstolos; B) surge a queixa; C) os doze reúnem os discípulos e propõem a escolha. Gabarito: B, C, A (versículos 1, 2-4 e 5-6). Peça um versículo de apoio para cada etapa, sem avaliar problemas reais do grupo.",
        ],
          steps: [
            { title: "Qual necessidade é apresentada?", text: "Apoio: a situação das viúvas na distribuição diária, no versículo 1. Não transforme a cena em acusação de que um participante atual está sendo negligenciado." },
            { title: "Quais critérios são mencionados para a escolha?", text: "Apoio: bom testemunho, Espírito e sabedoria, no versículo 3. A passagem descreve critérios daquela escolha; o exercício não é selecionar ou julgar pessoas da sala." },
          ],
          reference: "Atos 6:1-7",
      },
      {
          heading: "Etapa 3 — Pessoas e lugares em Damasco",
          paragraphs: [
            "Leia Atos 9:1-19. Saulo parte com intenção de prender discípulos; no caminho ocorre o encontro com Jesus e ele é levado a Damasco. Ananias recebe uma orientação, expressa sua objeção e depois vai à casa. Mantenha o foco nos acontecimentos, sem pedir relatos de conversão ou prometer cura a quem participa.",
            "Jogo de pares: A) Saulo; B) Ananias; C) Damasco. Descrições: 1) cidade para onde Saulo é conduzido; 2) discípulo que entra na casa e fala com Saulo; 3) homem levado pela mão após deixar de enxergar. Gabarito: A–3 (8), B–2 (10 e 17), C–1 (8). Não confunda este Ananias com a pessoa de mesmo nome em Atos 5.",
          ],
          steps: [
            { title: "Como Saulo chega à cidade?", text: "Apoio: guiado pela mão, no versículo 8. O trecho não diz que ele continua enxergando normalmente durante esse deslocamento." },
            { title: "O que Ananias diz sobre Saulo antes de ir?", text: "Apoio: ele menciona o mal feito aos discípulos e a autorização para prender, nos versículos 13-14. Não invente uma explicação psicológica; depois confira sua ida no 17." },
          ],
          reference: "Atos 9:1-19",
        },
        {
          heading: "Etapa 4 — Viagem e hospitalidade",
          paragraphs: [
            "Leia Atos 16:6-15. O trecho registra impedimentos na viagem, a visão relacionada à Macedônia e a chegada a Filipos. Ali ocorre a conversa com mulheres reunidas para oração e o encontro com Lídia. Não use esse relato como fórmula para interpretar sonhos ou decidir viagens pessoais.",
            "Jogo de identificação: qual informação corresponde a Lídia? A) vendedora de púrpura de Tiatira; B) governadora de Atenas; C) comandante do navio. Resposta: A, no versículo 14. Como segunda parte, procurem a cidade em que a equipe estava: Filipos, no 12. Tiatira é a cidade de origem mencionada para Lídia, não o lugar dessa conversa.",
          ],
          steps: [
            { title: "O que a equipe conclui após a visão?", text: "Apoio: que deveria anunciar o evangelho na Macedônia, no versículo 10. A conclusão pertence à narrativa; não autoriza o condutor a definir a vocação de alguém na sala." },
            { title: "Que convite Lídia faz?", text: "Apoio: convida a equipe a entrar e ficar em sua casa, no versículo 15. Não exija que participantes ofereçam suas casas ou contem suas condições de moradia." },
          ],
          reference: "Atos 16:6-15",
        },
        {
          heading: "Etapa 5 — Uma fala e diferentes reações",
          paragraphs: [
            "Leia Atos 17:16-34. Paulo está em Atenas, conversa em diferentes espaços e é levado ao Areópago. Sua fala parte de algo observado na cidade e trata de Deus, arrependimento e ressurreição. O exercício compara elementos do texto sem convidar a turma a atacar religiões ou pessoas de hoje.",
            "Jogo: verdadeiro, falso ou não informado? A) Paulo menciona um altar ao Deus desconhecido; B) todos os ouvintes reagem da mesma forma; C) o texto informa quantos anos Dâmaris tinha. Gabarito: A verdadeiro (23), B falso (32-34), C não informado. Corrija B mostrando as diferentes reações, não atribuindo motivos que o texto não registra.",
          ],
          steps: [
            { title: "Qual observação da cidade aparece na fala?", text: "Apoio: o altar com a inscrição ao Deus desconhecido, no versículo 23. Não acrescente detalhes sobre sua aparência ou tamanho." },
            { title: "Que reações são mencionadas ao final?", text: "Apoio: alguns zombam, outros querem ouvir novamente e alguns creem, nos versículos 32-34. A narrativa não afirma que a resposta foi unânime." },
          ],
          reference: "Atos 17:16-34",
        },
        {
          heading: "Etapa 6 — Um recorte da viagem marítima",
          paragraphs: [
            "Leia Atos 27:13-26. Paulo está numa viagem em direção a Roma e o navio enfrenta uma tempestade. O recorte registra ações da tripulação e a mensagem que Paulo comunica; não contém ainda todo o desfecho. Para acompanhar o resultado, continue a leitura de 27:27 até o capítulo 28.",
            "Jogo: quem faz ou diz? A) joga a carga fora; B) comunica que um anjo esteve com ele; C) afirma que o navio será perdido, mas não as vidas. Respostas: a bordo, a carga é lançada fora (18); Paulo relata a visita (23-24) e anuncia a preservação das vidas (22). A e B não são ações da mesma natureza; distinguir ação e fala ajuda a acompanhar a cena.",
          ],
          steps: [
            { title: "Que medidas aparecem diante da tempestade?", text: "Apoio: reforçar o navio e lançar carga e equipamentos fora, nos versículos 17-19. Não encenem risco físico nem tratem essas medidas como instruções de segurança para uma situação atual." },
            { title: "A mensagem promete que o navio ficará intacto?", text: "Apoio: não; o versículo 22 distingue vidas e navio, e o 26 menciona uma ilha. A promessa pertence àquela viagem, não é garantia universal de proteção em toda crise." },
          ],
          reference: "Atos 27:13-26",
        },
        {
          heading: "Use os jogos digitais sem perder o recorte",
        bullets: [
            "O Quiz de Igreja Primitiva pode ampliar a revisão, mas não garante estas seis atividades ou só perguntas da passagem da semana. Se usá-lo, substitua o bloco de jogo por até três perguntas e leia suas explicações.",
            "As atividades orais deste artigo não exigem pontuação. No Modo Grupo, regras e placar pertencem ao jogo; não misture esse resultado com cumprimento da leitura ou avaliação da fé.",
            "Com falha de conexão, consulte a Bíblia e as instruções previamente disponíveis. Isso não significa que o site tenha funcionamento offline garantido.",
        ],
          sources: [{ title: "Quiz de Igreja Primitiva", href: "/quiz-biblico/igreja-primitiva" }, { title: "Modo Grupo", href: "/modo-grupo" }],
        },
        {
          heading: "Feche o percurso com uma descoberta verificável",
          paragraphs: [
            "Cada pessoa pode escolher uma passagem e indicar uma informação confirmada, sem obrigação de falar. Exemplo: Lídia é identificada como vendedora de púrpura, em Atos 16:14. Registre também uma dúvida que o plano não respondeu e consulte o contexto antes de publicar uma conclusão. Não recolha relatos íntimos ou listas de quem acompanhou todas as leituras.",
            "Atos 1:8 apresenta o testemunho em Jerusalém, Judeia, Samaria e até os confins da terra. É um apoio para observar o movimento do livro; o versículo não determina seis etapas, jogos ou duração de encontro. Essas são escolhas deste recurso de leitura.",
          ],
        reference: "Atos 1:8",
      },
    ],
    relatedPaths: ["/quiz-biblico/igreja-primitiva", "/modo-grupo", "/materiais/roteiro-de-encontro"],
  },
  {
    slug: "encontro-de-casais-sobre-financas",
    title: "Encontro de casais sobre finanças sem exposição",
    eyebrow: "Casais e vida prática",
    summary:
      "Um roteiro para conversar sobre prioridades, transparência e decisões financeiras sem pedir valores pessoais nem comparar histórias.",
    audience: "Casais",
    category: "Relacionamentos",
    readTime: "9 min de leitura",
    ...coupleImage,
    updatedAt: "29 de agosto de 2026",
    introduction: [
      "Finanças afetam rotina, planos, segurança e confiança. Por isso, um encontro de casais sobre o tema precisa ser útil sem se tornar uma auditoria pública. Ninguém deve informar renda, dívidas ou conflitos diante do grupo.",
      "O objetivo deste roteiro é criar linguagem para conversas privadas mais honestas. A Bíblia será lida como referência para prioridades, contentamento, planejamento e cuidado, não como fórmula de enriquecimento.",
    ],
    sections: [
      {
        heading: "Combinados de segurança",
        bullets: [
          "Não pedir valores, percentuais de renda ou detalhes de dívidas.",
          "Não comparar modelos de organização como se apenas um fosse fiel.",
          "Não transformar dificuldades financeiras em julgamento moral.",
          "Não pressionar um cônjuge a relatar um conflito diante do outro e do grupo.",
          "Indicar ajuda pastoral e profissional quando a situação exigir acompanhamento específico.",
        ],
      },
      {
        heading: "Roteiro de cinquenta minutos",
        schedule: [
          { time: "8 min", title: "Abertura leve", text: "Cada casal escolhe entre viagem, casa ou tempo livre e explica qual sonho compartilhado a opção representa." },
          { time: "12 min", title: "Leitura", text: "Leia Lucas 14:28-30 e 1 Timóteo 6:6-10, observando planejamento e contentamento." },
          { time: "15 min", title: "Conversa em casal", text: "Cada casal recebe perguntas e conversa em particular, sem compartilhar respostas." },
          { time: "10 min", title: "Síntese coletiva", text: "O grupo fala sobre princípios gerais, sem narrar acordos ou conflitos privados." },
          { time: "5 min", title: "Oração", text: "Ore por sabedoria, provisão, generosidade e unidade nas decisões." },
        ],
      },
      {
        heading: "Perguntas para conversar em particular",
        questions: [
          "Que prioridade queremos proteger mesmo quando o orçamento aperta?",
          "Qual decisão financeira precisa de uma conversa mais clara entre nós?",
          "O que nos ajuda a distinguir desejo, necessidade e compromisso?",
          "Como podemos praticar generosidade de forma responsável?",
        ],
      },
      {
        heading: "Uma prática para sete dias",
        steps: [
          { title: "Escolham um horário", text: "Marquem uma conversa de trinta minutos em um momento sem pressa." },
          { title: "Tragam a mesma informação", text: "Cada pessoa reúne compromissos e decisões que precisam ser conhecidos pelo casal." },
          { title: "Definam uma prioridade", text: "Escolham apenas uma ação possível para o próximo mês." },
          { title: "Revisem sem acusar", text: "Marquem uma data para observar o plano e ajustar o que não funcionou." },
        ],
      },
      {
        heading: "Quando buscar ajuda",
        paragraphs: [
          "Endividamento grave, controle financeiro usado como forma de abuso, apostas, omissões repetidas ou conflitos que colocam a segurança da família em risco não devem ser tratados apenas com uma dinâmica. O casal pode precisar de apoio pastoral responsável e orientação profissional qualificada.",
        ],
        note: "O encontro oferece uma porta para o diálogo; ele não substitui aconselhamento financeiro, jurídico ou psicológico.",
        reference: "Provérbios 15:22; Lucas 14:28",
      },
    ],
    relatedPaths: ["/dinamicas-para-celulas/planejar-juntos", "/guias/quiz-biblico-para-casais", "/materiais/cartoes-para-casais"],
  },
  {
    slug: "como-conduzir-conversas-sensiveis",
    title: "Como conduzir conversas sensíveis em pequenos grupos",
    eyebrow: "Cuidado e limites",
    summary:
      "Orientações para acolher relatos difíceis, proteger a privacidade e reconhecer quando o grupo precisa encaminhar uma situação para ajuda adequada.",
    audience: "Líderes e anfitriões",
    category: "Cuidado no grupo",
    readTime: "10 min de leitura",
    ...discussionImage,
    updatedAt: "6 de setembro de 2026",
    updatedAtISO: "2026-09-06",
    introduction: [
      "Uma pergunta bíblica pode tocar luto, violência, saúde mental, conflitos familiares ou culpa. Quem conduz não precisa ter resposta para tudo, mas precisa saber ouvir, proteger e evitar que uma pessoa vulnerável seja exposta diante do grupo.",
      "Este conteúdo não substitui formação pastoral, psicológica, médica ou jurídica. Ele oferece critérios básicos para reduzir danos e encaminhar situações que ultrapassam a finalidade de uma reunião comunitária.",
    ],
    sections: [
      {
        heading: "Quando alguém compartilha algo difícil",
        steps: [
          { title: "Pare e escute", text: "Não apresse a pessoa nem transforme o relato em uma lição para todos." },
          { title: "Agradeça a confiança", text: "Reconheça a coragem de falar sem elogiar o sofrimento ou pedir detalhes." },
          { title: "Pergunte o que ela precisa agora", text: "Ouvir, orar, conversar em particular ou receber ajuda prática são necessidades diferentes." },
          { title: "Proteja a privacidade", text: "Interrompa perguntas invasivas e combine quem poderá acompanhar a situação." },
          { title: "Encaminhe quando necessário", text: "Risco, abuso, crise de saúde ou questões legais exigem ajuda apropriada, não apenas aconselhamento informal." },
        ],
      },
      {
        heading: "Diferencie cuidado, encaminhamento e emergência",
        steps: [
          { title: "Sofrimento sem perigo relatado", text: "Acolha sem diagnosticar, pergunte se a pessoa deseja conversar em particular e combine um contato posterior. Luto, culpa ou conflito não precisam virar exposição coletiva nem receber uma solução instantânea." },
          { title: "Necessidade de apoio especializado", text: "Quando o relato envolve sofrimento persistente, prejuízo importante na rotina, violência ou uma questão médica ou jurídica, ajude a localizar a rede adequada. Ofereça companhia para buscar atendimento, sem tomar decisões no lugar da pessoa." },
          { title: "Perigo imediato", text: "Interrompa a programação. Não deixe sozinha uma pessoa sob risco imediato de suicídio e procure um serviço de urgência. Se houver violência acontecendo ou necessidade de intervenção policial, acione a emergência. Siga as orientações do atendente." },
        ],
        note: "O líder não precisa classificar clinicamente o caso. Se houver dúvida razoável sobre perigo imediato, priorize proteção e orientação de um serviço de emergência.",
      },
      {
        heading: "Frases que ajudam",
        bullets: [
          "'Obrigado por confiar isso ao grupo.'",
          "'Você não precisa contar mais detalhes agora.'",
          "'Como podemos cuidar de você neste momento?'",
          "'Podemos conversar em particular e pensar em ajuda adequada.'",
          "'Não tenho uma resposta pronta, mas não quero tratar isso com pressa.'",
        ],
      },
      {
        heading: "Respostas que podem ferir",
        bullets: [
          "Procurar uma causa espiritual simples para todo sofrimento.",
          "Prometer sigilo absoluto antes de conhecer uma situação de risco.",
          "Contar uma história parecida para deslocar o foco para si mesmo.",
          "Pressionar por perdão, reconciliação ou exposição imediata.",
          "Oferecer diagnóstico, medicação ou orientação jurídica sem qualificação.",
        ],
      },
      {
        heading: "Limites do encontro coletivo",
        paragraphs: [
          "O grupo pode oferecer presença, oração, refeições, transporte e acompanhamento. Ele não deve investigar denúncias, mediar toda crise conjugal em público ou pedir que uma vítima confronte alguém diante da reunião.",
          "Quando houver risco imediato à integridade de alguém, procure os serviços de emergência e a rede de proteção competente. A segurança vem antes da continuidade da programação ou da preservação da imagem do grupo.",
        ],
        note: "Confidencialidade significa tratar informações com responsabilidade, não esconder situações de perigo que exigem proteção.",
      },
      {
        heading: "Três situações e uma resposta possível",
        steps: [
          { title: "Luto durante a conversa", text: "A pessoa começa a chorar ao lembrar uma perda. O condutor pode pausar e dizer: 'Sinto muito. Você prefere alguns minutos, quer que alguém fique ao seu lado ou deseja continuar?'. Não peça que ela transforme a dor em testemunho nem explique por que a perda aconteceu." },
          { title: "Relato de violência", text: "A pessoa diz que não se sente segura em casa. Responda: 'Obrigado por contar. Não vamos pedir detalhes aqui nem confrontar ninguém. Você está em perigo agora? Vamos procurar, em particular, um serviço que possa orientar e proteger você'. Em emergência, acione o 190. Para orientação e denúncia de violência contra a mulher, o Ligue 180 funciona 24 horas; violações de direitos humanos podem ser comunicadas ao Disque 100." },
          { title: "Fala sobre autoagressão", text: "Leve a fala a sério e converse em local calmo. Pergunte com clareza se existe perigo imediato. Se houver, não deixe a pessoa sozinha: acione o SAMU 192 ou outro serviço de urgência e contate alguém de confiança indicado por ela. O CVV 188 oferece apoio emocional, mas não substitui atendimento de emergência." },
        ],
        note: "Diante de suspeita ou confirmação de violência contra criança ou adolescente, não conduza uma investigação informal. Procure imediatamente a rede de proteção; o Disque 100 recebe e encaminha denúncias.",
      },
      {
        heading: "Canais públicos no Brasil",
        bullets: [
          "SAMU 192: urgências e emergências de saúde, inclusive tentativas de suicídio e crises psiquiátricas com risco.",
          "Polícia Militar 190: violência em andamento ou situação que exija intervenção policial imediata.",
          "CVV 188: apoio emocional gratuito; não é substituto do atendimento de urgência.",
          "Ligue 180: orientação, direitos, serviços próximos e denúncias de violência contra a mulher.",
          "Disque 100: denúncias de violações de direitos humanos, inclusive contra crianças, adolescentes e outros grupos vulneráveis.",
        ],
        sources: [
          { title: "Ministério da Saúde: prevenção do suicídio", href: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/suicidio-prevencao" },
          { title: "Ministério da Saúde: SAMU 192", href: "https://www.gov.br/saude/pt-br/composicao/saes/samu-192" },
          { title: "Ministério das Mulheres: Ligue 180", href: "https://www.gov.br/mulheres/pt-br/ligue180" },
          { title: "Governo Federal: Disque 100", href: "https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos" },
        ],
      },
      {
        heading: "Depois da conversa",
        bullets: [
          "Combine um próximo contato com data e responsável definidos.",
          "Registre apenas o necessário e proteja qualquer informação pessoal.",
          "Não transforme o pedido em assunto de conversa com quem não participará do cuidado.",
          "Cuide também de quem conduziu; situações intensas podem exigir supervisão e apoio.",
        ],
        reference: "Gálatas 6:2; Provérbios 11:13",
      },
    ],
    relatedPaths: ["/biblioteca/como-incluir-pessoas-timidas-e-visitantes", "/guias/como-conduzir-uma-celula-participativa", "/materiais/checklist-do-lider"],
  },
  {
    slug: "como-transformar-respostas-erradas-em-aprendizado",
    title: "Como transformar respostas erradas em aprendizado",
    eyebrow: "Aprender durante o jogo",
    summary:
        "Um exemplo comentado de Pedro e André para conferir respostas na Bíblia, acolher tentativas e corrigir perguntas ambíguas sem exposição obrigatória.",
    audience: "Professores, líderes e famílias",
    category: "Aprendizado",
      readTime: "6 min de leitura",
    ...gamesImage,
      updatedAt: "8 de outubro de 2026",
      updatedAtISO: "2026-10-08",
    introduction: [
        "Uma resposta diferente do gabarito pode ser uma oportunidade de conferir a pergunta e a passagem. Não permite, por si só, concluir por que a pessoa escolheu uma alternativa ou quanto compreendeu. A proposta é mostrar onde procurar, comparar as opções e explicar a informação sem obrigar ninguém a justificar o erro.",
      "O cuidado é especialmente importante quando o grupo reúne pessoas com histórias diferentes de acesso à Bíblia. Conhecimento prévio não deve virar medida de valor, maturidade ou fé.",
    ],
    sections: [
      {
        heading: "O método em quatro movimentos",
        steps: [
          { title: "Acolha a tentativa", text: "Agradeça a resposta e evite reações que façam o erro parecer absurdo." },
            { title: "Ofereça espaço para a pista", text: "Diga: 'Se quiserem, podem contar que detalhe consideraram'. Aceite silêncio ou recusa. O condutor pode apresentar uma associação possível, deixando claro que é um exemplo, não uma explicação do pensamento de alguém." },
          { title: "Volte à referência", text: "Leia o trecho necessário e identifique a palavra, ação ou sequência que esclarece a questão." },
            { title: "Reformule sem cobrar", text: "Convide uma contribuição voluntária com a resposta e o versículo de apoio. Se ninguém quiser falar, o condutor faz a síntese. Não submeta a pessoa que errou a uma segunda prova pública." },
        ],
      },
      {
        heading: "Exemplo completo: Pedro ou André?",
        paragraphs: [
            "Esta é uma situação fictícia para demonstrar a correção, não um relato de uma equipe real. Pergunta: 'Qual discípulo saiu do barco e caminhou sobre as águas em direção a Jesus?'. Alternativas: Pedro, André, João ou Tomé. No exemplo, uma equipe escolhe André e comenta voluntariamente: 'Lembramos que ele era irmão de Pedro e estava entre os primeiros discípulos'. A associação liga informações conhecidas, mas não identifica a ação perguntada.",
          "Em vez de responder apenas 'errado, era Pedro', o condutor pode dizer: 'Vocês lembraram corretamente que André era irmão de Pedro. Vamos descobrir qual dos dois aparece nesta ação'. Leia Mateus 14:28-31 e peça ao grupo que encontre o nome, o pedido feito a Jesus e o que acontece depois que o discípulo sai do barco.",
          "Depois da leitura, convide a equipe a reformular: 'Em Mateus 14, Pedro pede para ir até Jesus e sai do barco. André aparece em João 1:40-42 como o irmão que encontra Simão e o leva a Jesus'. A correção preserva a pista válida, separa duas narrativas e ancora a resposta em ações verificáveis.",
        ],
          note: "Materiais: Bíblia ou aplicativo e o enunciado acima; papel e cronômetro são opcionais. A resposta é Pedro, explicitamente identificado em Mateus 14:28-29. Não encenem andar sobre água nem interpretem uma escolha errada como falta de fé. O exemplo é deste artigo, não a promessa de que a pergunta aparecerá na próxima rodada do site.",
        reference: "Mateus 14:22-33; João 1:40-42",
      },
        {
          heading: "Uma pausa de cinco minutos para conferir",
          schedule: [
            { time: "0–1 min", title: "Retome o enunciado", text: "Leia a pergunta e esclareça que a ação de sair do barco é o detalhe a localizar. Não anuncie quem errou nem peça defesa da alternativa escolhida." },
            { time: "1–2 min", title: "Pista opcional", text: "Convide uma explicação voluntária. Se ninguém quiser, mostre a associação fictícia do exemplo sem atribuí-la ao grupo." },
            { time: "2–4 min", title: "Consulta", text: "Leia Mateus 14:28-31 e João 1:40-42. Mostre Pedro na primeira ação e André na segunda narrativa. Uma pessoa pode apontar os nomes em vez de ler em voz alta." },
            { time: "4–5 min", title: "Síntese", text: "Resuma a resposta e a referência ou aceite uma contribuição voluntária. Volte à partida sem exigir que cada pessoa repita a explicação." },
          ],
          note: "Os intervalos somam cinco minutos. O tempo é uma proposta: se a consulta exigir mais, retire uma pergunta da rodada, não acelere a leitura. Ler e ouvir a correção já são formas de participar.",
        },
      {
        heading: "Como adaptar a mesma correção ao grupo",
        steps: [
          { title: "Com crianças", text: "Leia Mateus 14:28-31 em frases curtas e use duas perguntas: 'Quem pediu para ir?' e 'Quem saiu do barco?'. Mostre que consultar a Bíblia faz parte do jogo e evite pedir uma explicação longa diante da turma." },
            { title: "Com adolescentes", text: "Ofereça consulta aos dois textos e a opção de escrever uma frase que diferencie Pedro de André. Compartilhar a frase ou a pista inicial é voluntário; não peça relatos pessoais para tornar a correção mais profunda." },
          { title: "Com adultos", text: "Além de localizar os personagens, pergunte que detalhe do enunciado resolve a questão e se as alternativas são justas. Isso transforma a correção em leitura atenta e também testa a qualidade da pergunta." },
            { title: "Com um grupo misto", text: "Ofereça duplas de consulta, resposta escrita e leitura pelo condutor. Funções e porta-voz são voluntários. Também é possível consultar sozinho ou acompanhar em silêncio, sem explicar essa escolha." },
        ],
        note: "A adaptação muda a linguagem e a forma de participação, mas conserva o mesmo percurso: ouvir a pista, abrir o texto, localizar a evidência e reformular.",
      },
      {
        heading: "Quando a pergunta é o problema",
        bullets: [
          "Duas alternativas podem ser defendidas por traduções ou contextos diferentes.",
          "O enunciado depende de um detalhe que não aparece na referência indicada.",
          "A pergunta usa uma tradição conhecida como se fosse afirmação direta do texto.",
          "A linguagem é mais difícil do que o conceito que se pretende avaliar.",
          "A explicação não demonstra por que as demais alternativas estão erradas.",
        ],
          note: "Se a pergunta for ambígua ou a referência não sustentar o gabarito, suspenda sua pontuação e confira antes de usá-la novamente. Numa rodada oral, descarte o item ou aceite todas as respostas sustentadas pelo enunciado, conforme o combinado. Na partida digital, não prometa alterar a base pela tela: registre a página, a pergunta e a referência e envie um pedido de correção.",
          sources: [{ title: "Enviar uma correção ao Bíblia Clube", href: "/contato" }],
      },
      {
        heading: "Como manter o ritmo do jogo",
        paragraphs: [
          "Nem toda resposta precisa virar uma exposição longa. Escolha duas ou três perguntas por rodada para aprofundar. Nas demais, apresente a explicação breve e diga que a referência continuará disponível para leitura.",
            "Se o Modo Grupo estiver com rebote ativado, deixe essa tentativa acontecer antes de revelar a resposta e de ler a correção. Depois que o gabarito foi mostrado, uma nova escolha é revisão, não uma tentativa justa por pontos. A justificativa do primeiro grupo não é obrigatória nem condição para seguir o jogo. Quando o foco for apenas conferir o texto, desative o rebote antes da partida.",
        ],
      },
      {
        heading: "Perguntas para quem conduz",
        questions: [
            "A explicação mostrou onde localizar a informação, sem presumir o que a pessoa entendeu?",
          "A referência foi realmente lida?",
          "A explicação cabe na linguagem e no tempo do grupo?",
          "Existe alguma pergunta que precisa ser reescrita antes de outra rodada?",
        ],
          paragraphs: [
            "Provérbios 18:13 adverte sobre responder antes de ouvir; não use o versículo para chamar quem errou de tolo. Em Atos 17:10-12, a comunidade de Bereia examina as Escrituras diante da mensagem recebida. Essas referências apoiam escuta e conferência, não determinam jogos, duração ou penalidades.",
            "Ao registrar uma dúvida, guarde o enunciado e a passagem, não nomes, fotografias ou listas de erros individuais. Uma correção respeitosa precisa ser precisa; se ainda não houver resposta segura, diga que a questão será conferida em vez de improvisar uma conclusão.",
          ],
        reference: "Provérbios 18:13; Atos 17:11",
      },
    ],
    relatedPaths: ["/quiz-biblico", "/biblioteca/quiz-para-escola-biblica-dominical", "/guias/como-usar-quiz-biblico-em-celulas"],
  },
  {
    slug: "como-preparar-um-encontro-para-jovens",
    title: "Como preparar um encontro bíblico para jovens",
    eyebrow: "Participação com propósito",
    summary:
        "Uma sessão de 70 minutos sobre cooperação, com Filipenses 2:1-4, quatro situações fictícias, perguntas comentadas e preparação demonstrada.",
    audience: "Líderes de jovens",
    category: "Juventude",
      readTime: "8 min de leitura",
    ...discussionImage,
      updatedAt: "12 de outubro de 2026",
      updatedAtISO: "2026-10-12",
    introduction: [
        "Este roteiro demonstra a preparação de um encontro para 6 a 18 jovens: criar uma instrução de rodada que outro trio consiga executar e conferir. A sessão combina Filipenses 2:1-4, ajustes de organização e uma minirodada própria com três afirmações. O resultado é uma instrução testada durante a atividade, não um diagnóstico de cooperação nem um relato de aplicação real. Não exige histórias pessoais.",
        "A proposta dura 70 minutos, com uma versão de 45 ao final. O objetivo é observar a atenção aos outros no texto e experimentar escolhas simples de organização, como explicar regras e respeitar quem prefere ouvir. Os tempos e as atividades são escolhas do projeto, não exigências da passagem nem garantia de mudança de comportamento.",
    ],
    sections: [
      {
          heading: "Veja como as decisões de preparo se conectam",
        steps: [
            { title: "Pergunta de preparação", text: "Como oferecer participação sem concentrar decisões em uma pessoa? É uma pergunta sobre o formato do encontro, não uma acusação de que algum jovem domina ou se isola." },
            { title: "Passagem escolhida", text: "Filipenses 2:1-4 trata de unidade, humildade e atenção aos outros. Leia também 2:5-11 antes de conduzir, pois o texto continua com a referência a Cristo; não transforme os quatro versículos numa técnica de dinâmica desligada da carta." },
            { title: "Atividade coerente", text: "As quatro situações abaixo permitem observar escolhas fictícias antes de propor um ajuste na rodada. O roteiro não precisa recolher pressões ou problemas pessoais para gerar conversa." },
            { title: "Resultado verificável", text: "Preparem uma instrução com três campos: o que ler, como registrar a escolha e onde conferir. Modelo: 'Leiam Filipenses 2:1-4; apontem A e C ou anotem as letras; confiram A no versículo 4 e C no 3'. Outro trio testa a instrução no bloco de experiência. Isso confere clareza do material, não fé ou maturidade individual." },
        ],
      },
        {
          heading: "Materiais e combinados antes da chegada",
          bullets: [
            "Separe Bíblia ou aplicativo, relógio e este roteiro. Um papel por trio e canetas são opcionais; respostas orais funcionam. Não é necessário som, decoração, impressão, prêmio ou celular individual.",
            "Prepare trios, com uma dupla ou quarteto se o número não dividir exatamente. As funções de ler, consultar e resumir são voluntárias. Quem preferir pode acompanhar sem assumir uma função.",
            "Leia a passagem na tradução que o grupo usa e explique previamente vanglória como busca de reconhecimento para si e rivalidade como competição contra o outro nesse contexto. Não use essas palavras para rotular alguém da sala.",
            "Se houver menores, a atividade deve contar com adultos responsáveis e seguir a organização do encontro. Não proponha conversas privadas isoladas, coleta de dados pessoais ou publicação de respostas e imagens sem autorização.",
            "Apresente o combinado: é possível perguntar, pedir releitura, passar a vez ou apenas observar. Não use o silêncio como motivo para chamar alguém de surpresa pelo nome.",
          ],
        },
      {
        heading: "Roteiro de setenta minutos",
        schedule: [
            { time: "0–10 min", title: "Chegada", text: "Receba o grupo, explique a pergunta do encontro e os combinados. Ofereça uma conversa leve, sem rodada obrigatória de apresentação." },
            { time: "10–25 min", title: "Leitura e observação", text: "Leia Filipenses 2:1-4, explique os termos necessários e use as duas primeiras perguntas comentadas abaixo. O condutor pode ler tudo; alternar vozes é opcional." },
            { time: "25–40 min", title: "Situações fictícias", text: "Use 3 minutos para apresentar as quatro cenas, 6 para cada trio escolher uma e propor um ajuste, e 6 para ouvir até três sínteses e conferir os pontos de apoio." },
            { time: "40–60 min", title: "Experiência cooperativa", text: "Teste a minirodada pronta abaixo: 3 minutos para combinar funções, 7 para consulta, 5 para conferir e 5 para conversar sobre a organização. Quem observar também participa da experiência." },
            { time: "60–70 min", title: "Síntese e encerramento", text: "Retome a terceira pergunta comentada, aceite uma sugestão de organização e apresente Filipenses 2:5-11 como continuação da leitura. Uma oração breve é opcional, sem compromisso público." },
        ],
          note: "Os intervalos são contínuos e somam 70 minutos sugeridos, não medidos em aplicação real. O teste de instrução ocorre dentro dos 20 minutos de experiência, não é bloco adicional. Com mais trios, limite as apresentações a três contribuições voluntárias; não prometa que todos falarão no plenário.",
      },
      {
          heading: "Perguntas com apoio na passagem",
          paragraphs: [
            "Paulo se dirige à comunidade e relaciona sua alegria à unidade, ao amor e a uma atitude que não se limita aos próprios interesses. A continuação do capítulo apresenta Cristo como referência. O encontro observa esse recorte; não pretende resolver todos os debates sobre humildade ou comportamento cristão.",
          ],
          steps: [
            { title: "O que o versículo 2 destaca?", text: "Apoio: unidade, mesmo amor e disposição comum. Localize as expressões na tradução usada. Não conclua que todos precisam ter as mesmas preferências de jogo ou responder da mesma forma." },
            { title: "Que contraste aparece nos versículos 3-4?", text: "Apoio: rivalidade e vanglória são contrastadas com humildade e consideração pelos outros; a atenção não se restringe ao que é de cada um. Isso não exige apagar necessidades próprias nem aceitar pressão para participar." },
            { title: "Que regra pode expressar atenção ao outro numa rodada?", text: "Esta é uma aplicação proposta, não um gabarito literal: explicar antes de começar, perguntar se a pessoa quer ajuda ou oferecer a opção de observar. Uma regra não deve obrigar a pessoa a falar para provar cooperação." },
        ],
          reference: "Filipenses 2:1-4",
      },
      {
          heading: "Quatro cenas prontas para os trios",
          steps: [
            { title: "A. Falta a passagem", text: "Ficha fictícia: 'Escolha A ou C', mas não informa o que ler. Ajuste possível: incluir Filipenses 2:1-4 antes da escolha. Não presumam que outro trio conhece o roteiro." },
            { title: "B. Falta o modo de responder", text: "Ficha: 'Leiam e decidam', sem dizer se é oral ou escrito. Ajuste: podem apontar ou anotar as letras; uma pessoa voluntária confirma a escolha coletiva. Observar também é uma opção." },
            { title: "C. Falta a conferência", text: "Ficha: 'A e C estão corretas', sem referência. Ajuste: A se apoia no versículo 4, C no 3. B, sobre escolher o mais rápido como líder, não é instrução da passagem." },
            { title: "D. A instrução acrescenta uma tarefa", text: "Ficha: 'Após responder, cada pessoa deve contar um conflito'. Ajuste: retirar a exigência; a rodada confere três afirmações do texto, sem coleta de experiências pessoais. Não realizem a tarefa da ficha." },
          ],
          note: "Os ajustes são exemplos, não respostas únicas. Aceite outras propostas que preservem clareza, escolha e respeito. Não pontue a moralidade dos trios nem use as cenas para investigar conflitos pessoais.",
        },
        {
          heading: "Minirodada cooperativa: qual ideia está no texto?",
        paragraphs: [
            "Cada trio escolhe funções voluntárias e confere três afirmações. A) a passagem chama atenção também para o que é dos outros; B) a passagem manda escolher o participante mais rápido como líder; C) a passagem contrapõe humildade à rivalidade. Pergunte quais são sustentadas pelo recorte e em qual versículo. Não há corrida nem eliminação.",
            "Gabarito: A, no versículo 4, e C, no 3. B não é uma instrução da passagem. A pessoa pode apontar o trecho, escrever A e C ou acompanhar a conferência. Depois pergunte: a organização ofereceu mais de uma forma de participar? Aceite até duas sugestões sem identificar quem falou menos.",
            "Nos 3 minutos de organização, escrevam ou ditem os três campos da instrução. Nos 7 de consulta, outro trio usa a instrução para responder; sem troca, o condutor demonstra. Nos 5 de conferência, usem o gabarito acima; nos 5 finais, corrijam um campo pouco claro. Essa minirodada é própria do artigo, não uma configuração automática do quiz nem a comparação de atitudes da dinâmica de amizades. Um jogo digital pode substituir o bloco, mas não garante perguntas sobre Filipenses 2.",
        ],
      },
      {
          heading: "Ajustes para duração e familiaridade",
          bullets: [
            "Para 45 minutos: 5 de chegada, 10 de leitura, 10 para duas cenas, 10 para duas afirmações da minirodada e 10 de síntese. Preserve consulta e explicação, reduzindo itens em vez de apressar respostas.",
            "Com iniciantes, mostre o número do versículo junto das afirmações e leia as alternativas em voz alta. Com leitores mais familiarizados, peça que localizem primeiro e depois confiram o apoio. A diferença é de formato, não de valor das pessoas.",
            "Se ninguém quiser apresentar uma síntese, o condutor lê uma solução possível. Não use essa escolha para concluir que o encontro fracassou ou que o grupo não quer aprender.",
            "Sem internet, use a Bíblia e as cenas previamente disponíveis. O plano não depende de uma rodada digital nem promete funcionamento offline do site.",
          ],
        },
        {
          heading: "Conferência depois do encontro",
        questions: [
            "As instruções e o objetivo ficaram claros sem exigir experiência prévia?",
            "A opção de observar foi respeitada sem pedidos repetidos?",
            "Os gabaritos foram conferidos nos versículos ou apenas anunciados?",
            "Existe uma dúvida sobre a passagem que precisa de estudo antes do próximo encontro?",
        ],
          paragraphs: [
            "Registre ajustes de organização e perguntas sobre o texto, não listas de jovens com pouca participação. Um retorno opcional pode ser: 'Há alguma instrução que poderia ficar mais clara?'. Não fotografe respostas nem publique histórias sem autorização, e não prometa acompanhamento especializado que o projeto não oferece.",
            "1 Timóteo 4:12 se dirige a Timóteo e fala de juventude e exemplo. Pode apoiar o respeito aos jovens, mas não define como organizar jogos ou medir maturidade. As regras, os tempos e as cenas desta sessão são propostas práticas do artigo, sujeitas à conferência do responsável.",
          ],
          reference: "1 Timóteo 4:12",
      },
    ],
      relatedPaths: ["/guias/dinamicas-biblicas-para-jovens", "/dinamicas-para-celulas/amizades-que-edificam", "/monte-seu-encontro"],
  },
  {
    slug: "encontro-especial-de-fim-de-ano-com-lucas-2",
    title: "Encontro Especial de Fim de Ano em grupo com Lucas 2",
    eyebrow: "Roteiro de época",
    summary:
      "Um encontro de 60 minutos para dezembro, com leitura de Lucas 2:1-20, rodada de perguntas com gabarito, linha do tempo da narrativa e comparação com Mateus 2.",
    audience: "Células, famílias e grupos",
    category: "Datas especiais",
    readTime: "6 min de leitura",
    ...familyImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Em dezembro, muitos grupos querem fazer um encontro diferente, mas acabam repetindo a mesma leitura rápida antes do lanche. Este roteiro propõe outra coisa: olhar com calma para o que Lucas 2:1-20 realmente diz, perceber detalhes que costumam passar despercebidos e separar o texto bíblico das imagens que a tradição popular acrescentou ao longo do tempo.",
      "A sessão dura cerca de 60 minutos e funciona com 5 a 20 pessoas, inclusive com crianças acompanhadas por adultos. Não é preciso imprimir nada: quem conduz lê as perguntas e o grupo confere as respostas na Bíblia. Os tempos são sugestões de organização, não medições feitas em grupos reais, e podem ser encurtados sem perder a conferência das referências.",
    ],
    sections: [
      {
        heading: "O que preparar antes do encontro",
        bullets: [
          "Leia Lucas 2:1-20 e Mateus 2:1-12 na tradução que o grupo costuma usar. As perguntas deste artigo foram conferidas na tradução Almeida usada no site; outras traduções podem trocar palavras, mas não os fatos perguntados.",
          "Separe Bíblias ou aplicativos para pelo menos uma pessoa a cada três participantes. Um celular para quem conduz é suficiente se o grupo preferir ouvir a leitura.",
          "Escreva em uma folha ou anotação os sete acontecimentos da linha do tempo, já embaralhados (veja a seção abaixo). Se preferir, apenas leia em voz alta.",
          "Combine com antecedência quem vai ler. Ninguém precisa ler em público se não quiser, e a leitura pode ser feita inteira por quem conduz.",
          "Se houver lanche ou troca de lembranças, deixe para o fim. O roteiro não depende de decoração, presépio ou música, embora nada disso atrapalhe.",
        ],
      },
      {
        heading: "Roteiro de sessenta minutos",
        schedule: [
          { time: "0–8 min", title: "Chegada e pergunta de abertura", text: "Pergunte: 'Que imagem do nascimento de Jesus vem primeiro à sua cabeça?'. Ouça algumas respostas sem corrigir ninguém. Explique que o encontro vai comparar essas imagens com o texto de Lucas." },
          { time: "8–18 min", title: "Leitura de Lucas 2:1-20", text: "Leia o texto em três partes: viagem e nascimento (1-7), anúncio aos pastores (8-14) e visita dos pastores (15-20). Faça uma pausa curta entre as partes." },
          { time: "18–33 min", title: "Rodada de perguntas", text: "Use as seis perguntas com gabarito abaixo. Divida o grupo em duas equipes ou jogue todos juntos. Dê tempo para consultar o texto antes de revelar a resposta." },
          { time: "33–45 min", title: "Linha do tempo", text: "As equipes colocam em ordem os sete acontecimentos e conferem nos versículos. Quem terminar primeiro não ganha pontos extras; o objetivo é conferir." },
          { time: "45–55 min", title: "O que está em Mateus 2", text: "Leia Mateus 2:1-2 e 2:9-11 e compare: magos, estrela, casa e presentes aparecem em Mateus, não em Lucas. Use as perguntas de conversa da última seção." },
          { time: "55–60 min", title: "Encerramento", text: "Releia Lucas 2:14 e 2:19. Quem quiser pode encerrar com uma oração breve ou um cântico conhecido do grupo." },
        ],
        note: "Se o tempo for curto, mantenha a leitura e a rodada de perguntas e deixe a linha do tempo para outro dia. Não corte a conferência das respostas no texto.",
      },
      {
        heading: "Seis perguntas com gabarito",
        paragraphs: [
          "Leia a pergunta e as alternativas. Depois da escolha, peça que alguém localize o versículo antes de revelar a resposta. A explicação ajuda quem conduz a comentar sem improvisar.",
        ],
        steps: [
          { title: "1. Por que José e Maria foram a Belém?", text: "A) Para visitar parentes; B) Para se registrar no recenseamento; C) Para participar de uma festa. Resposta: B. Lucas 2:1-5 fala de um decreto de César Augusto para que todos se registrassem, cada um em sua cidade. José era da casa e família de Davi, por isso foi a Belém, chamada cidade de Davi." },
          { title: "2. De onde José e Maria saíram?", text: "A) Nazaré, na Galileia; B) Jerusalém; C) Jericó. Resposta: A. O versículo 4 diz que José subiu da Galileia, da cidade de Nazaré, à Judeia. Vale mostrar num mapa que a viagem ia do norte para o sul." },
          { title: "3. Onde o menino foi deitado?", text: "A) Num berço emprestado; B) Numa manjedoura; C) Numa cama da hospedaria. Resposta: B. O versículo 7 explica que não havia lugar para eles na hospedaria. Manjedoura é o cocho onde se coloca comida para os animais." },
          { title: "4. Quem recebeu o primeiro anúncio do nascimento, segundo Lucas?", text: "A) Pastores que vigiavam o rebanho; B) Sacerdotes do templo; C) O rei Herodes. Resposta: A. Lucas 2:8-11 descreve pastores no campo, durante a noite. Herodes aparece em Mateus 2, não neste trecho." },
          { title: "5. Qual foi o sinal dado aos pastores?", text: "A) Uma estrela parada sobre a casa; B) Um menino envolto em panos, deitado numa manjedoura; C) Um anjo esperando na porta. Resposta: B. O versículo 12 traz o sinal. A estrela pertence ao relato de Mateus 2:9, que fala dos magos." },
          { title: "6. O que Maria fez com tudo o que ouviu?", text: "A) Contou a todos na cidade; B) Guardava essas palavras e as considerava no coração; C) Escreveu uma carta à família. Resposta: B. Lucas 2:19 contrasta os pastores, que contaram o que tinham ouvido, com Maria, que guardava e refletia." },
        ],
        reference: "Lucas 2:1-20",
      },
      {
        heading: "Linha do tempo: coloque em ordem",
        paragraphs: [
          "Leia os acontecimentos misturados e peça que as equipes proponham a ordem. Depois, confiram juntos seguindo o texto. Um detalhe que vale destacar na conferência: no relato de Lucas, o anúncio aos pastores acontece depois do nascimento, e não antes.",
          "Acontecimentos misturados: (A) Os pastores voltam louvando a Deus; (B) Sai o decreto de César Augusto; (C) Um anjo aparece aos pastores no campo; (D) José e Maria viajam de Nazaré a Belém; (E) Os pastores encontram Maria, José e o menino; (F) Maria dá à luz e deita o menino na manjedoura; (G) Uma multidão celestial louva a Deus.",
          "Gabarito: B (versículo 1), D (4-5), F (6-7), C (8-10), G (13-14), E (16), A (20). Se alguma equipe colocar a multidão celestial antes do anjo, releia os versículos 9 a 13: o anjo fala primeiro e a multidão aparece 'no mesmo instante' com ele, depois do anúncio.",
        ],
      },
      {
        heading: "Lucas e Mateus: o que cada evangelho conta",
        paragraphs: [
          "Boa parte das imagens populares do nascimento de Jesus junta os dois relatos numa só cena. Isso não é um problema, mas o encontro fica mais rico quando o grupo percebe o que vem de cada texto. Lucas conta a viagem, a manjedoura, os pastores e os anjos. Mateus conta a visita dos magos, a estrela, a reação de Herodes e os presentes.",
          "Mateus 2:11 diz que os magos entraram na casa e encontraram o menino com Maria. O texto cita três presentes (ouro, incenso e mirra), mas não diz quantos magos eram. O número três é uma tradição posterior, provavelmente ligada à quantidade de presentes. Vale dizer isso com leveza, sem ridicularizar quem sempre imaginou a cena assim.",
        ],
        questions: [
          "Qual detalhe de Lucas 2 você não tinha percebido antes?",
          "Por que você acha que os pastores 'foram apressadamente' (versículo 16)?",
          "O que muda quando lemos os dois relatos separadamente antes de juntá-los?",
          "Que frase do texto você gostaria de levar para casa nesta semana?",
        ],
        reference: "Mateus 2:1-12",
      },
      {
        heading: "Adaptações para crianças e grupos grandes",
        bullets: [
          "Com crianças pequenas, use apenas as perguntas 3, 4 e 5 e peça que elas mostrem com gestos: embrulhar um bebê, vigiar ovelhas, apontar para o céu. Um adulto lê o texto em voz alta.",
          "Com mais de 15 pessoas, forme equipes de quatro ou cinco e peça que cada equipe tenha alguém com a Bíblia aberta. Ouça só uma resposta por pergunta para não estender demais.",
          "Se quiser usar um jogo digital depois, o Quiz do Nascimento de Jesus traz 12 perguntas sobre Mateus 1–2 e Lucas 1–2 e funciona bem como segunda parte do encontro.",
          "Para um grupo que já conhece bem o texto, troque a linha do tempo por uma pergunta aberta: 'Quem, em Lucas 2, recebe uma notícia e precisa decidir o que fazer com ela?'.",
        ],
      },
    ],
    relatedPaths: ["/quiz-biblico/jesus-e-evangelhos", "/quem-sou-eu", "/biblioteca/culto-domestico-com-criancas"],
  },
  {
    slug: "como-organizar-uma-gincana-biblica",
    title: "Como organizar uma gincana bíblica",
    eyebrow: "Eventos em equipe",
    summary:
      "Planejamento de uma gincana de 90 minutos com cinco provas cooperativas, regras de pontuação, funções da equipe organizadora e cuidados com segurança e inclusão.",
    audience: "Igrejas, grupos de jovens e EBD",
    category: "Jogos bíblicos",
    readTime: "5 min de leitura",
    ...gamesImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Uma gincana bíblica reúne várias provas curtas, disputadas por equipes, em um único evento. Bem planejada, ela mistura movimento, leitura e cooperação e costuma funcionar em datas especiais, retiros ou no encerramento de um semestre de Escola Bíblica. Mal planejada, vira correria, discussões sobre pontos e uma sensação de que só os que sabem mais participaram.",
      "Este artigo propõe um modelo de 90 minutos para 20 a 60 pessoas, divididas em quatro equipes. As cinco provas foram pensadas para que pessoas de idades e conhecimentos diferentes tenham algo a fazer em cada uma. Os tempos e as pontuações são sugestões para adaptar à realidade da sua igreja, não regras testadas em um evento específico.",
    ],
    sections: [
      {
        heading: "Antes de tudo: defina objetivo, público e espaço",
        paragraphs: [
          "Comece respondendo três perguntas. Qual é o objetivo da gincana: integrar novos membros, revisar um livro estudado ou celebrar uma data? Quem vai participar: só jovens, famílias inteiras, crianças com adultos? Onde vai acontecer: salão, pátio, sala de aula? As respostas mudam o tipo de prova. Uma prova de corrida não faz sentido num salão com cadeiras fixas, e uma prova de leitura longa não funciona com crianças de seis anos.",
          "Se a gincana revisar um conteúdo, escolha um recorte bíblico definido, por exemplo o livro de Rute ou as parábolas de Lucas 15. Isso permite que todas as perguntas sejam conferidas no texto e evita discussões sobre detalhes que não estão na Bíblia.",
        ],
      },
      {
        heading: "Monte a equipe organizadora",
        steps: [
          { title: "Coordenação geral", text: "Uma pessoa controla o tempo, anuncia as provas e decide dúvidas de regra. Ela não participa de nenhuma equipe." },
          { title: "Juízes de prova", text: "Uma ou duas pessoas por prova conferem as respostas no gabarito e registram os pontos. É bom que tenham lido o texto bíblico antes." },
          { title: "Placar", text: "Uma pessoa recebe os pontos de cada prova e atualiza o placar geral, em papel ou numa planilha. Divulgue o placar entre as provas, não durante." },
          { title: "Apoio e segurança", text: "Pelo menos um adulto fica atento a crianças, água, saídas e primeiros socorros. Em eventos com menores, siga as regras de cuidado da sua igreja." },
        ],
        note: "Uma gincana de quatro equipes precisa de pelo menos quatro organizadores. Com menos gente, reduza o número de provas simultâneas.",
      },
      {
        heading: "Cinco provas para um evento de 90 minutos",
        schedule: [
          { time: "0–10 min", title: "Abertura e formação das equipes", text: "Forme as equipes por sorteio ou por cores, misturando idades. Cada equipe escolhe um nome bíblico e um representante para levar respostas." },
          { time: "10–25 min", title: "Prova 1: caça ao versículo", text: "O juiz lê uma referência (por exemplo, Rute 1:16). A equipe encontra o versículo e lê a primeira frase em voz alta. Cinco referências, 2 pontos cada." },
          { time: "25–40 min", title: "Prova 2: quem sou eu?", text: "O juiz lê até três pistas sobre um personagem. Acertar na primeira pista vale 3 pontos; na segunda, 2; na terceira, 1. Use o jogo Quem sou eu? do site ou pistas próprias com referência." },
          { time: "40–55 min", title: "Prova 3: cena em ordem", text: "Cada equipe recebe seis acontecimentos de uma narrativa, embaralhados em tiras de papel ou lidos em voz alta. A ordem correta conferida no texto vale 10 pontos; cada acontecimento fora do lugar desconta 1." },
          { time: "55–70 min", title: "Prova 4: mímica bíblica", text: "Um voluntário da equipe representa uma cena sem falar (Davi e Golias, a pesca maravilhosa, a arca de Noé). A equipe tem um minuto para adivinhar. Cada acerto vale 3 pontos." },
          { time: "70–80 min", title: "Prova 5: missão coletiva", text: "Todas as equipes juntas precisam montar, em dez minutos, uma lista de 20 personagens bíblicos diferentes, sem repetir. Se conseguirem, todas ganham 5 pontos. A prova termina a gincana com cooperação, não com disputa." },
          { time: "80–90 min", title: "Placar e encerramento", text: "Anuncie o resultado, agradeça os organizadores e, se quiser, leia Neemias 4:6 sobre o povo que trabalhou junto na reconstrução do muro." },
        ],
        note: "Os tempos incluem explicação e conferência. Se uma prova atrasar, reduza o número de itens da próxima em vez de apressar a conferência.",
      },
      {
        heading: "Regras que evitam brigas",
        bullets: [
          "Anuncie todas as regras de pontuação antes da primeira prova e não as mude durante o evento. Se surgir uma situação não prevista, a coordenação decide e explica o motivo.",
          "Respostas são conferidas no texto bíblico, não na memória do juiz. Tenha o gabarito escrito com a referência ao lado.",
          "Não dê pontos por animação, grito de guerra ou fantasia, a não ser que isso esteja combinado desde o início e valha igual para todas.",
          "Evite provas que dependam de força física, velocidade de corrida ou comer algo, porque deixam de fora pessoas com limitações e geram riscos desnecessários.",
          "Não use castigos, prendas constrangedoras ou exposição de quem errou. Errar faz parte do jogo.",
          "Combine um sinal de silêncio, como mão levantada, para retomar a atenção sem precisar gritar.",
        ],
      },
      {
        heading: "Inclusão: todos com algo para fazer",
        paragraphs: [
          "Em uma gincana, é comum que as mesmas pessoas respondam tudo. Para evitar isso, defina que cada prova seja respondida por um representante diferente, ou que a resposta seja dada por quem ainda não falou. Crianças podem ser responsáveis por encontrar a página, adolescentes por ler, adultos por anotar. Quem não quer se expor pode ajudar na consulta sem precisar falar em público.",
          "Romanos 12:4-5 compara a comunidade a um corpo com muitos membros, cada um com sua função. É uma boa leitura para a abertura, desde que não seja usada para cobrar participação de quem prefere ficar mais quieto.",
        ],
        reference: "Neemias 4:6; Romanos 12:4-5",
      },
      {
        heading: "Checklist da semana anterior",
        questions: [
          "O recorte bíblico está definido e todos os gabaritos têm referência?",
          "Cada prova tem um juiz que leu as regras e o texto?",
          "O espaço comporta as provas sem risco de quedas ou esbarrões?",
          "Há água, um adulto responsável pelas crianças e uma saída livre?",
          "O placar está pronto e a regra de desempate está escrita (por exemplo, uma pergunta extra)?",
          "Existe um plano B se faltar internet ou energia?",
        ],
      },
    ],
    relatedPaths: ["/modo-grupo", "/quem-sou-eu", "/materiais/folha-de-pontuacao"],
  },
  {
    slug: "estudo-de-rute-em-quatro-encontros",
    title: "Estudo de Rute em quatro encontros",
    eyebrow: "Plano de estudo",
    summary:
      "Um capítulo por encontro, com resumo, perguntas de observação com resposta no texto, contexto cultural essencial e uma atividade curta para cada sessão de 45 minutos.",
    audience: "Células e grupos de estudo",
    category: "Estudo bíblico",
    readTime: "6 min de leitura",
    ...groupStudyImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Rute é um dos livros mais curtos da Bíblia, com apenas quatro capítulos, e isso o torna ideal para um grupo que quer estudar um livro inteiro sem assumir um compromisso de meses. A história começa com fome, mudança e perdas, passa por um campo de cevada e termina numa genealogia que chega ao rei Davi. Em poucas páginas, aparecem temas como lealdade, trabalho, generosidade e o cuidado de Deus no cotidiano.",
      "Este plano divide o livro em quatro encontros de cerca de 45 minutos, um capítulo por vez. Cada encontro traz um resumo para quem conduz, três perguntas de observação com resposta no próprio texto, uma pergunta de conversa e uma atividade curta. O objetivo é que o grupo leia com atenção e descubra o texto, não que memorize respostas. Os tempos são sugestões e podem ser ajustados ao ritmo do grupo.",
    ],
    sections: [
      {
        heading: "Como cada encontro está organizado",
        schedule: [
          { time: "0–5 min", title: "Retomada", text: "Do segundo encontro em diante, alguém resume em duas frases o capítulo anterior. Quem conduz completa se faltar algo importante." },
          { time: "5–15 min", title: "Leitura do capítulo", text: "Leiam o capítulo inteiro. Os capítulos de Rute têm entre 18 e 23 versículos, então a leitura leva de 4 a 6 minutos." },
          { time: "15–30 min", title: "Perguntas de observação", text: "Use as três perguntas do encontro. Cada uma tem resposta no texto, com o versículo indicado para conferência." },
          { time: "30–40 min", title: "Conversa e atividade", text: "Faça a pergunta de conversa e a atividade sugerida. Ninguém precisa compartilhar histórias pessoais." },
          { time: "40–45 min", title: "Encerramento", text: "Anuncie o capítulo do próximo encontro e, se o grupo quiser, termine com oração." },
        ],
        note: "Se o grupo se reúne a cada quinze dias, sugira que as pessoas leiam o capítulo seguinte em casa. Não cobre a leitura prévia: o encontro sempre começa lendo o texto junto.",
      },
      {
        heading: "Encontro 1: a volta para Belém (Rute 1)",
        paragraphs: [
          "Resumo para quem conduz: por causa da fome, Elimeleque leva a esposa Noemi e os dois filhos de Belém para Moabe. Lá, os filhos se casam com duas moabitas, Orfa e Rute. Elimeleque e os filhos morrem. Noemi decide voltar a Belém e pede que as noras voltem para suas famílias. Orfa volta; Rute insiste em acompanhar a sogra. As duas chegam a Belém no início da colheita da cevada.",
          "Contexto útil: Moabe ficava a leste do mar Morto, e havia tensões antigas entre moabitas e israelitas. Isso torna mais forte a decisão de Rute de dizer 'teu povo será meu povo'.",
        ],
        steps: [
          { title: "Por que a família saiu de Belém?", text: "Porque houve fome na terra (versículo 1). Vale observar a ironia: Belém significa 'casa do pão'." },
          { title: "O que Orfa e Rute fizeram quando Noemi pediu que voltassem?", text: "Orfa beijou a sogra e voltou; Rute ficou com ela (versículo 14). O texto não critica Orfa, que fez o que Noemi pediu." },
          { title: "Que nome Noemi pede para ser chamada ao chegar a Belém?", text: "Mara, porque, segundo ela, o Todo-Poderoso a encheu de amargura (versículo 20)." },
        ],
        questions: [
          "Conversa: o que a resposta de Rute nos versículos 16 e 17 mostra sobre lealdade?",
        ],
        reference: "Rute 1:1-22",
      },
      {
        heading: "Encontro 2: no campo de Boaz (Rute 2)",
        paragraphs: [
          "Resumo para quem conduz: Rute vai ao campo recolher espigas deixadas pelos ceifeiros e, sem saber, chega ao campo de Boaz, parente de Elimeleque. Boaz sabe o que ela fez por Noemi, a protege, oferece comida e manda os trabalhadores deixarem espigas a mais para ela. À noite, Noemi reconhece Boaz como um parente com direito de resgate.",
          "Contexto útil: a lei de Israel mandava não colher os cantos do campo nem recolher o que caía, deixando isso para o pobre e o estrangeiro (Levítico 19:9-10). Rute, pobre e estrangeira, se encaixa nas duas condições.",
        ],
        steps: [
          { title: "Quanto Rute recolheu no primeiro dia?", text: "Cerca de um efa de cevada (versículo 17), uma quantidade generosa para um dia de trabalho de alguém que apenas recolhia sobras." },
          { title: "Por que Boaz tratou Rute com favor?", text: "Porque soube de tudo o que ela fez pela sogra depois da morte do marido e de ela ter deixado sua terra (versículo 11)." },
          { title: "O que Boaz mandou os trabalhadores fazerem?", text: "Deixar Rute colher entre os feixes e até tirar espigas de propósito para ela, sem envergonhá-la (versículos 15 e 16)." },
        ],
        questions: [
          "Conversa: que gestos de cuidado aparecem neste capítulo, e quem os pratica?",
        ],
        reference: "Rute 2:1-23; Levítico 19:9-10",
      },
      {
        heading: "Encontro 3: na eira (Rute 3)",
        paragraphs: [
          "Resumo para quem conduz: Noemi orienta Rute a ir à eira, onde Boaz separava a cevada, e se deitar aos pés dele. À meia-noite, Boaz acorda, e Rute pede que ele estenda a capa sobre ela, porque ele é parente próximo. Boaz aceita, mas explica que há outro parente mais próximo, que tem prioridade. Ele envia Rute para casa com seis medidas de cevada.",
          "Contexto útil: o pedido de Rute é uma proposta de casamento dentro do costume do resgate familiar, em que um parente assumia a responsabilidade pela terra e pela família de quem tinha morrido. A cena é delicada e cheia de costumes antigos. Com grupos de adolescentes ou crianças, explique o sentido geral sem se demorar em detalhes.",
        ],
        steps: [
          { title: "O que Rute pede a Boaz?", text: "Que ele estenda a borda da capa sobre ela, porque ele é parente próximo (versículo 9)." },
          { title: "Por que Boaz não resolve tudo naquela noite?", text: "Porque havia um parente mais próximo do que ele, com direito anterior (versículo 12)." },
          { title: "O que Boaz diz sobre a reputação de Rute?", text: "Que toda a cidade sabe que ela é uma mulher virtuosa (versículo 11)." },
        ],
        questions: [
          "Conversa: como Boaz mostra respeito pela lei e pelas pessoas envolvidas neste capítulo?",
        ],
        reference: "Rute 3:1-18",
      },
      {
        heading: "Encontro 4: na porta da cidade (Rute 4)",
        paragraphs: [
          "Resumo para quem conduz: Boaz vai à porta da cidade, chama o parente mais próximo e dez anciãos como testemunhas. O parente quer a terra, mas desiste quando sabe que terá de assumir também Rute. O negócio é confirmado com a entrega de uma sandália. Boaz se casa com Rute, nasce Obede, e as mulheres de Belém celebram com Noemi. O livro termina com a genealogia que vai de Perez a Davi.",
          "Contexto útil: a porta da cidade era o lugar onde se resolviam negócios e questões jurídicas diante de testemunhas. Rute aparece também na genealogia de Jesus em Mateus 1:5.",
        ],
        steps: [
          { title: "Quantos anciãos Boaz chamou como testemunhas?", text: "Dez (versículo 2)." },
          { title: "Como o parente confirmou que desistia do resgate?", text: "Tirou a sandália e a entregou, segundo o costume da época (versículos 7 e 8)." },
          { title: "Quem é Obede, segundo o final do livro?", text: "O filho de Boaz e Rute, pai de Jessé, que é pai de Davi (versículo 17)." },
        ],
        questions: [
          "Conversa: compare a Noemi do capítulo 1, que se chamou de Mara, com a cena dos versículos 14 a 17. O que mudou?",
        ],
        reference: "Rute 4:1-22; Mateus 1:5",
      },
      {
        heading: "Atividades curtas para cada encontro",
        bullets: [
          "Encontro 1: desenhem juntos um mapa simples com Belém e Moabe e o mar Morto entre eles. O objetivo é visualizar a viagem, não acertar escalas.",
          "Encontro 2: façam uma lista no papel com as três pessoas que mais falam no capítulo e uma frase de cada uma.",
          "Encontro 3: proponha uma pergunta de 'verdadeiro ou falso' preparada pelo grupo, com a referência ao lado, para usar no encontro seguinte.",
          "Encontro 4: montem a linha de gerações dos versículos 18 a 22 em voz alta, cada pessoa lendo um nome. Termine com a pergunta 'que personagem do livro mais chamou sua atenção?'.",
          "Depois do último encontro, o Quiz sobre mulheres da Bíblia pode servir como revisão divertida, embora não traga apenas perguntas sobre Rute.",
        ],
      },
    ],
    relatedPaths: ["/quiz-biblico/mulheres-da-biblia", "/biblioteca/plano-de-quatro-encontros-em-marcos", "/materiais/roteiro-de-encontro"],
  },
  {
    slug: "parabolas-para-criancas-em-tres-encontros",
    title: "Parábolas para crianças em três encontros curtos",
    forChildren: true,
    eyebrow: "Ensino infantil",
    summary:
      "Três sessões de 25 minutos para crianças de 5 a 10 anos com o semeador, a ovelha perdida e o grão de mostarda: leitura, objeto concreto, perguntas simples e atividade.",
    audience: "Professores de crianças e famílias",
    category: "Crianças",
    readTime: "5 min de leitura",
    ...childrenGamesImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "As parábolas de Jesus usam coisas do dia a dia, como sementes, ovelhas e plantas, para falar de verdades sobre o Reino de Deus. Isso as torna um bom ponto de partida com crianças: elas reconhecem os objetos e conseguem acompanhar a história. O cuidado está em não transformar cada parábola numa lição de moral solta, nem em explicar demais a ponto de a história perder a graça.",
      "Este artigo propõe três encontros de cerca de 25 minutos para crianças de 5 a 10 anos, em sala de aula, culto infantil ou em casa. Cada encontro tem leitura, um objeto concreto, perguntas com resposta no texto e uma atividade. As sugestões de tempo e de idade são orientações gerais; quem conhece as crianças sabe ajustar melhor.",
    ],
    sections: [
      {
        heading: "Princípios para ensinar parábolas a crianças",
        bullets: [
          "Leia o texto bíblico, mesmo que depois conte com suas palavras. As crianças precisam saber que a história vem da Bíblia, não da imaginação do professor.",
          "Conte primeiro a história e só depois explique. Deixe a criança imaginar a cena antes de ouvir o significado.",
          "Quando o próprio Jesus explica a parábola, como no caso do semeador, use a explicação dele. Quando não explica, ofereça uma ideia principal simples e evite inventar significados para cada detalhe.",
          "Faça perguntas que a criança consiga responder olhando para a história: 'Onde caiu a semente?' funciona melhor que 'O que essa parábola significa para você?'.",
          "Evite usar as parábolas para assustar ou para comparar crianças ('você é o terreno de pedras'). O objetivo é conhecer Jesus e o que ele ensinou.",
        ],
      },
      {
        heading: "Encontro 1: o semeador (Marcos 4:3-8 e 14-20)",
        schedule: [
          { time: "0–5 min", title: "Objeto", text: "Mostre um punhado de sementes (feijão, milho ou alpiste) e pergunte: 'O que precisa acontecer para uma semente virar planta?'." },
          { time: "5–10 min", title: "História", text: "Leia Marcos 4:3-8 devagar. Enquanto lê, aponte quatro lugares desenhados no chão ou no quadro: caminho, pedras, espinhos e terra boa." },
          { time: "10–17 min", title: "Perguntas", text: "Onde caíram as sementes? (quatro lugares). O que aconteceu com a semente do caminho? (os pássaros comeram, versículo 4). Em qual terreno a semente deu fruto? (na terra boa, versículo 8)." },
          { time: "17–25 min", title: "Explicação e atividade", text: "Leia uma frase da explicação de Jesus: 'O semeador semeia a palavra' (versículo 14). Diga que a terra boa representa quem ouve, recebe e dá fruto (versículo 20). Depois, cada criança planta uma semente num copinho com algodão ou terra para levar para casa." },
        ],
        note: "Para os menores, basta saber que a semente é a palavra de Deus e que Jesus quer que ela cresça em nós. Os maiores podem ler os versículos 15 a 19 com ajuda.",
        reference: "Marcos 4:3-8; Marcos 4:14-20",
      },
      {
        heading: "Encontro 2: a ovelha perdida (Lucas 15:3-7)",
        schedule: [
          { time: "0–5 min", title: "Objeto e brincadeira", text: "Antes de as crianças chegarem, esconda uma ovelhinha de papel ou de pelúcia na sala. Conte que o pastor perdeu uma ovelha e peça ajuda para procurá-la." },
          { time: "5–10 min", title: "História", text: "Com a ovelha encontrada, leia Lucas 15:4-6. Mostre os números: cem ovelhas, uma perdida, noventa e nove que ficaram." },
          { time: "10–17 min", title: "Perguntas", text: "Quantas ovelhas o pastor tinha? (cem, versículo 4). O que ele fez quando encontrou a perdida? (colocou nos ombros, com alegria, versículo 5). Quem ele chamou para comemorar? (amigos e vizinhos, versículo 6)." },
          { time: "17–25 min", title: "Explicação e atividade", text: "Leia o versículo 7 e explique que Jesus fala da alegria no céu quando alguém volta para Deus. Cada criança faz uma ovelha com algodão colado num papel e escreve ou copia 'Alegrai-vos comigo' (versículo 6)." },
        ],
        note: "Lucas 15:1-2 mostra que Jesus contou essa parábola respondendo a quem criticava sua convivência com pecadores. Com crianças maiores, vale mencionar esse contexto.",
        reference: "Lucas 15:1-7",
      },
      {
        heading: "Encontro 3: o grão de mostarda (Mateus 13:31-32)",
        schedule: [
          { time: "0–5 min", title: "Objeto", text: "Mostre sementes de mostarda (vendidas como tempero em mercados) ao lado de uma semente maior, como feijão. Peça que as crianças adivinhem qual vira a planta maior." },
          { time: "5–10 min", title: "História", text: "Leia Mateus 13:31-32. É a parábola mais curta das três, então leia duas vezes." },
          { time: "10–17 min", title: "Perguntas", text: "Com o que Jesus compara o Reino dos céus? (um grão de mostarda, versículo 31). O que acontece quando a semente cresce? (fica maior que as hortaliças e vira árvore, versículo 32). Quem vem morar nos ramos? (as aves do céu, versículo 32)." },
          { time: "17–25 min", title: "Explicação e atividade", text: "Explique que o Reino de Deus começa pequeno e cresce de um jeito que surpreende. Desenhem juntos uma árvore grande num papel pardo, com uma semente pequena no pé, e cada criança desenha um passarinho nos galhos." },
        ],
        note: "Algumas crianças perguntam se a mostarda é mesmo a menor semente do mundo. Uma resposta honesta: Jesus usou uma semente que seus ouvintes conheciam como muito pequena para mostrar o contraste entre o começo e o resultado.",
        reference: "Mateus 13:31-32",
      },
      {
        heading: "Adaptações por idade",
        steps: [
          { title: "5 e 6 anos", text: "Foque na história e no objeto. Use uma pergunta por vez e aceite respostas com gestos. A atividade manual pode ocupar mais tempo do que a conversa." },
          { title: "7 e 8 anos", text: "Peça que uma criança encontre o versículo com ajuda. Faça as três perguntas e acrescente 'qual parte da história você mais gostou?'." },
          { title: "9 e 10 anos", text: "Deixe as crianças lerem em voz alta, se quiserem. No terceiro encontro, compare as três parábolas: o que elas têm em comum? (todas falam de coisas da natureza ou do campo para ensinar sobre Deus)." },
        ],
      },
      {
        heading: "Para continuar em casa",
        paragraphs: [
          "Ao final de cada encontro, envie aos pais ou responsáveis a referência bíblica e uma pergunta para conversarem em casa, como 'Onde caiu a semente que deu fruto?'. Não peça que as famílias devolvam tarefas ou comprovem a leitura. Se o grupo gostar das parábolas, o Quiz sobre as parábolas de Jesus traz outras histórias para explorar com crianças maiores, com acompanhamento de um adulto.",
        ],
      },
    ],
    relatedPaths: ["/quiz-biblico/parabolas-de-jesus", "/biblioteca/como-adaptar-uma-dinamica-por-idade", "/biblioteca/culto-domestico-com-criancas"],
  },
  {
    slug: "como-preparar-uma-aula-de-ebd",
    title: "Como preparar uma aula de Escola Bíblica em cinco passos",
    eyebrow: "Preparação de aula",
    summary:
      "Um método para sair do texto bíblico e chegar a uma aula de 40 minutos: escolher o recorte, observar, definir uma ideia central, montar perguntas e planejar o tempo, com exemplo completo em Atos 6:1-7.",
    audience: "Professores de EBD",
    category: "Escola Bíblica",
    readTime: "5 min de leitura",
    ...planningImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Muitos professores de Escola Bíblica Dominical recebem uma revista com a lição pronta e, mesmo assim, chegam ao domingo sem saber bem como conduzir a aula. Outros têm liberdade para escolher o texto e não sabem por onde começar. Nos dois casos, o desafio é o mesmo: transformar um trecho da Bíblia em uma conversa que ajude a turma a entender o texto, e não apenas ouvir uma exposição.",
      "Este artigo apresenta um método em cinco passos para preparar uma aula de cerca de 40 minutos. Para mostrar o método funcionando, cada passo é aplicado a um exemplo: Atos 6:1-7, a escolha dos sete para o serviço diário em Jerusalém. O método também funciona com a lição da revista, servindo como roteiro de preparação pessoal.",
    ],
    sections: [
      {
        heading: "Passo 1: delimite o recorte",
        paragraphs: [
          "Uma aula de 40 minutos comporta bem de 5 a 15 versículos. Mais do que isso, o tempo vai embora só na leitura; menos, e talvez falte contexto. Escolha um trecho que tenha começo, meio e fim: uma cena, um diálogo, um argumento completo.",
          "Exemplo: Atos 6:1-7 é uma cena completa. Começa com um problema (as viúvas dos judeus de fala grega eram esquecidas na distribuição diária), passa por uma decisão dos apóstolos e termina com um resumo do crescimento da igreja. Se a revista indicar um trecho maior, escolha o núcleo para ler em sala e mencione o restante.",
        ],
      },
      {
        heading: "Passo 2: observe antes de interpretar",
        paragraphs: [
          "Leia o trecho pelo menos três vezes, em dias diferentes se possível. Na primeira leitura, apenas entenda a história. Na segunda, anote quem são as pessoas, onde estão, o que acontece e o que é dito. Na terceira, anote palavras que se repetem e perguntas que surgem. Só depois consulte comentários ou a revista.",
          "Exemplo de anotações em Atos 6:1-7: o número de discípulos estava crescendo (versículos 1 e 7); havia uma reclamação dos 'gregos' contra os 'hebreus' (versículo 1); os doze reuniram a multidão (versículo 2); a solução foi escolher sete homens de bom testemunho, cheios do Espírito e de sabedoria (versículo 3); os apóstolos continuariam na oração e no ministério da palavra (versículo 4); a proposta agradou a todos (versículo 5); os escolhidos foram apresentados, e os apóstolos oraram e impuseram as mãos (versículo 6).",
        ],
        note: "Neemias 8:8 descreve leitores que liam o livro da lei e explicavam o sentido para que o povo entendesse. Essa é uma boa imagem do papel do professor: ajudar a turma a entender o que foi lido.",
        reference: "Neemias 8:8",
      },
      {
        heading: "Passo 3: escreva a ideia central em uma frase",
        paragraphs: [
          "Antes de montar a aula, escreva numa frase o que o texto ensina. Ela deve vir do texto, não de um tema que você gostaria de abordar. Se não couber em uma frase, provavelmente o recorte está grande demais ou a observação ainda não terminou.",
          "Exemplo: 'Diante de um problema real no cuidado com as viúvas, a igreja de Jerusalém dividiu responsabilidades, escolhendo pessoas confiáveis para o serviço, e a palavra continuou a se espalhar.' Repare que a frase não diz 'devemos ter diáconos na igreja' nem 'reclamar é errado'. Essas podem ser aplicações discutidas, mas não são a ideia central do trecho.",
        ],
      },
      {
        heading: "Passo 4: monte três tipos de pergunta",
        paragraphs: [
          "Perguntas fazem a turma voltar ao texto. Prepare pelo menos uma de cada tipo, escrevendo a resposta esperada e o versículo ao lado.",
        ],
        steps: [
          { title: "Observação: o que o texto diz?", text: "Exemplo: 'Qual era a reclamação descrita no versículo 1?'. Resposta: as viúvas do grupo chamado de 'gregos' estavam sendo desprezadas no serviço diário de distribuição de comida. Explique que eram judeus de língua e cultura grega, em contraste com os 'hebreus', de cultura local. Essas perguntas dão segurança a quem conhece pouco a Bíblia, porque a resposta está escrita." },
          { title: "Interpretação: o que o texto significa?", text: "Exemplo: 'Por que os apóstolos disseram que não era bom deixar a palavra de Deus para servir às mesas?' (versículo 2). Resposta possível: não estavam desprezando o serviço, que consideraram tão importante a ponto de exigir pessoas cheias do Espírito e de sabedoria (versículo 3); estavam dividindo funções para que nenhuma fosse abandonada." },
          { title: "Aplicação: o que isso muda para nós?", text: "Exemplo: 'Que necessidades práticas existem na nossa igreja que poderiam ser cuidadas por mais pessoas?'. Aqui não existe resposta única. Evite perguntas que exponham pessoas ou situações internas delicadas da igreja." },
        ],
        reference: "Atos 6:1-7",
      },
      {
        heading: "Passo 5: distribua o tempo",
        schedule: [
          { time: "0–5 min", title: "Abertura", text: "Uma pergunta que desperta interesse sem exigir conhecimento: 'Quando um grupo cresce, que problemas costumam aparecer?'." },
          { time: "5–12 min", title: "Contexto e leitura", text: "Em duas ou três frases, situe o trecho: estamos no início da igreja em Jerusalém, depois de Pentecostes. Leia Atos 6:1-7 em voz alta." },
          { time: "12–25 min", title: "Observação e interpretação", text: "Faça as perguntas de observação e interpretação. Peça que a turma aponte os versículos. Complete com as anotações do passo 2." },
          { time: "25–35 min", title: "Aplicação", text: "Faça a pergunta de aplicação em duplas ou no grupo todo. Ouça algumas respostas e retome a ideia central." },
          { time: "35–40 min", title: "Fechamento", text: "Releia o versículo 7 e anuncie o texto da próxima aula. Se houver tempo, uma revisão rápida com duas perguntas de verdadeiro ou falso." },
        ],
        note: "Se a turma for participativa, a etapa de interpretação tende a se estender. Decida antes o que pode ser cortado: normalmente, a revisão final.",
      },
      {
        heading: "Erros comuns na preparação",
        bullets: [
          "Começar pelo comentário ou pela revista e só depois ler o texto. A observação pessoal fica contaminada e o professor repete conclusões que não entendeu.",
          "Preparar conteúdo demais. Uma aula com três ideias bem conversadas vale mais do que dez ideias apenas mencionadas.",
          "Fazer só perguntas de aplicação. Sem observação, a turma responde com frases prontas, sem olhar para o texto.",
          "Usar o texto como pretexto para um assunto que o professor queria abordar. Se o tema é importante, procure um texto que fale dele.",
          "Não prever o que fazer quando alguém responde errado. Tenha à mão o versículo que esclarece e corrija com gentileza, voltando ao texto.",
        ],
      },
    ],
    relatedPaths: ["/biblioteca/quiz-para-escola-biblica-dominical", "/biblioteca/como-transformar-respostas-erradas-em-aprendizado", "/quiz-biblico/igreja-primitiva"],
  },
  {
    slug: "encontro-de-casais-sobre-o-dia-a-dia",
    title: "Encontro de casais sobre o dia a dia da casa",
    eyebrow: "Casais e vida prática",
    summary:
      "Um encontro leve de 50 minutos com Priscila e Áquila, Eclesiastes 4:9-10 e um desafio cooperativo de planejar a semana de uma casa fictícia, sem expor a rotina de ninguém.",
    audience: "Casais",
    category: "Relacionamentos",
    readTime: "5 min de leitura",
    ...coupleImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Louça, compras, contas, horários, quem leva e quem busca: boa parte da vida a dois acontece em tarefas pequenas e repetidas. É um tema que todo casal reconhece, mas que pode ficar pesado se o encontro virar um tribunal sobre quem faz mais. Este roteiro propõe o contrário: um encontro leve, com uma leitura bíblica, um desafio em dupla sobre uma casa inventada e uma conversa que cada casal leva para casa, sem precisar relatar nada ao grupo.",
      "A proposta dura cerca de 50 minutos e funciona para grupos de três a dez casais. Ninguém precisa contar como divide as tarefas em casa, e o encontro não pretende dizer qual é o jeito certo de organizar uma rotina. Cada casal tem sua realidade de trabalho, saúde, filhos e horários. Os tempos sugeridos são uma referência para organizar o encontro.",
    ],
    sections: [
      {
        heading: "Combinados para um encontro leve",
        bullets: [
          "Ninguém é convidado a contar quem faz o quê em casa. A atividade usa uma casa fictícia.",
          "Não há modelo certo de divisão de tarefas. O encontro não compara casais nem dá notas.",
          "Piadas sobre o cônjuge ('ele nunca lava nada', 'ela manda em tudo') ficam de fora, mesmo que pareçam inofensivas.",
          "Se um casal estiver passando por um momento difícil, a liderança conversa em particular depois, e não durante a atividade.",
        ],
      },
      {
        heading: "Roteiro de cinquenta minutos",
        schedule: [
          { time: "0–8 min", title: "Abertura com quiz rápido", text: "Cada casal responde junto, em voz baixa, três perguntas leves: 'Qual tarefa da casa vocês acham mais rápida? Qual demora mais? Qual vocês fariam com música?'. Não é preciso compartilhar." },
          { time: "8–18 min", title: "Leitura", text: "Leia Atos 18:1-3 e 18:24-26, sobre Priscila e Áquila, e depois Eclesiastes 4:9-10. Use as perguntas de observação abaixo." },
          { time: "18–33 min", title: "Desafio da casa fictícia", text: "Cada casal recebe a semana da família Nunes (veja a seção seguinte) e tenta montar um plano de tarefas que caiba na agenda deles." },
          { time: "33–43 min", title: "Comparação dos planos", text: "Dois ou três casais voluntários mostram as soluções para a família Nunes. O grupo observa como há mais de uma resposta possível." },
          { time: "43–50 min", title: "Conversa para casa e oração", text: "Entregue as perguntas para conversar em casa. Encerre com oração breve pela rotina das famílias, sem pedidos individuais em voz alta." },
        ],
      },
      {
        heading: "Perguntas de observação nos textos",
        steps: [
          { title: "Qual era o ofício de Priscila e Áquila?", text: "Faziam tendas, e Paulo trabalhou com eles por ter o mesmo ofício (Atos 18:3)." },
          { title: "O que o casal fez quando ouviu Apolo ensinar?", text: "Tomaram-no consigo e explicaram com mais detalhes o caminho de Deus (Atos 18:26). O texto mostra o casal agindo junto também fora do trabalho." },
          { title: "Por que dois são melhores que um, segundo Eclesiastes?", text: "Porque têm melhor recompensa pelo trabalho e, se um cair, o outro o levanta (Eclesiastes 4:9-10). O texto fala de parceria em geral, não apenas de casamento." },
        ],
        note: "O texto de Atos não descreve como Priscila e Áquila dividiam as tarefas de casa. Use a passagem para observar uma parceria no trabalho e no serviço, sem inventar detalhes da rotina deles.",
        reference: "Atos 18:1-3; Atos 18:24-26; Eclesiastes 4:9-10",
      },
      {
        heading: "Desafio: a semana da família Nunes",
        paragraphs: [
          "Leia a situação: Ana e Marcos têm dois filhos, de 7 e 11 anos. Ana trabalha das 8h às 17h de segunda a sexta. Marcos trabalha em turnos: de segunda a quarta, das 14h às 22h; quinta e sexta, das 6h às 14h. O filho mais velho tem treino de futebol na terça e na quinta às 18h. A mais nova tem aula de música no sábado às 9h. A família quer reservar o domingo à tarde para descansar juntos.",
          "Tarefas da semana: fazer compras de mercado uma vez; preparar o jantar todos os dias; levar as crianças à escola de manhã (aulas às 7h30) e buscar ao meio-dia; levar e buscar no futebol; levar à aula de música; lavar roupa duas vezes; pagar as contas do mês; limpar a casa uma vez.",
          "Missão de cada casal: em 15 minutos, montar uma distribuição de tarefas que respeite os horários de Ana e Marcos. Vale incluir as crianças em tarefas adequadas à idade e sugerir ajuda de avós ou vizinhos, desde que o casal explique como. Não existe gabarito único.",
        ],
      },
      {
        heading: "O que observar nos planos",
        bullets: [
          "Alguns horários não fecham com um adulto só: buscar as crianças ao meio-dia na quinta e na sexta, por exemplo, coincide com o turno de Marcos e com o trabalho de Ana. Os casais precisam perceber essa dificuldade e propor uma saída, como uma carona combinada.",
          "Uma divisão justa não é necessariamente meio a meio em cada tarefa. Pode levar em conta horários, habilidades e fases da vida.",
          "Planos que funcionam costumam ter um momento combinado para revisar o que não deu certo.",
          "O descanso de domingo também precisa de planejamento: alguém faz as compras antes, a roupa está lavada, o almoço é simples.",
        ],
        note: "A família Nunes é fictícia. Se algum casal se identificar demais com a situação, não peça que comente o próprio caso.",
      },
      {
        heading: "Perguntas para conversar em casa",
        questions: [
          "Qual tarefa da nossa semana poderia ficar mais leve com um pequeno ajuste?",
          "Existe alguma tarefa que um de nós faz sem o outro perceber?",
          "Quando seria um bom momento, nesta semana, para conversarmos sobre a rotina sem pressa?",
          "O que queremos proteger no nosso tempo de descanso?",
        ],
        paragraphs: [
          "Essas perguntas são para o casal, em casa, sem prazo nem relatório para o grupo. Colossenses 3:23 fala em fazer tudo de coração, como para o Senhor. Pode ser um bom versículo para encerrar, lembrando que o trabalho comum da casa também é parte da vida diante de Deus.",
        ],
        reference: "Colossenses 3:23",
      },
    ],
    relatedPaths: ["/dinamicas-para-celulas/planejar-juntos", "/guias/quiz-biblico-para-casais", "/materiais/cartoes-para-casais"],
  },
  {
    slug: "encontro-de-casais-sobre-atividades-com-os-filhos",
    title: "Encontro de casais: planejar momentos bíblicos com os filhos",
    eyebrow: "Casais e família",
    summary:
      "Um encontro de 50 minutos para casais montarem um plano simples de quatro momentos bíblicos na semana, inspirado em Deuteronômio 6:7, com ideias por idade e sem avaliar a criação de ninguém.",
    audience: "Casais com filhos",
    category: "Família",
    readTime: "5 min de leitura",
    ...couplesGroupImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Muitos pais cristãos querem conversar sobre a Bíblia com os filhos, mas não sabem como encaixar isso numa rotina cheia, ou se sentem inseguros por não serem professores. Este encontro de casais parte de uma ideia simples, tirada de Deuteronômio 6:7: as palavras de Deus podem estar presentes em casa, no caminho, ao deitar e ao levantar. Em vez de propor um culto doméstico longo, o encontro ajuda cada casal a planejar quatro momentos curtos, ligados à rotina que já existe.",
      "O encontro dura cerca de 50 minutos e não é uma aula sobre como educar filhos. Ninguém vai avaliar a criação de ninguém nem comparar famílias. Casais sem filhos, com filhos adultos ou que convivem com sobrinhos e afilhados também podem participar, planejando para as crianças com quem têm contato.",
    ],
    sections: [
      {
        heading: "Combinados do encontro",
        bullets: [
          "Ninguém precisa contar como está a vida espiritual da família. O planejamento é feito pelo casal, em dupla.",
          "Não existe plano ideal. Quatro minutos por dia valem mais do que um plano bonito que não cabe na semana.",
          "Pais que criam os filhos sozinhos, avós que cuidam de netos e casais em situações diferentes são bem-vindos; adapte as palavras para não excluir ninguém.",
          "O encontro não substitui orientação pastoral ou profissional em situações difíceis com os filhos. Se surgir uma preocupação séria, a liderança conversa em particular depois.",
        ],
      },
      {
        heading: "Roteiro de cinquenta minutos",
        schedule: [
          { time: "0–7 min", title: "Abertura", text: "Pergunte: 'Que história da Bíblia vocês lembram de ter ouvido na infância?'. Quem quiser responde; não é obrigatório." },
          { time: "7–17 min", title: "Leitura e observação", text: "Leia Deuteronômio 6:6-7, Salmos 78:4 e 2 Timóteo 1:5. Use as perguntas de observação abaixo." },
          { time: "17–37 min", title: "Plano dos quatro momentos", text: "Cada casal escolhe um momento para cada situação de Deuteronômio 6:7 (em casa, no caminho, ao deitar, ao levantar) e define o que fazer. Use as ideias por idade como inspiração." },
          { time: "37–45 min", title: "Trocar ideias", text: "Casais voluntários compartilham uma ideia que gostaram, não o plano inteiro. Quem conduz anota as sugestões para enviar depois a todos." },
          { time: "45–50 min", title: "Encerramento", text: "Ore pelas crianças e pelas famílias de forma geral, sem citar nomes ou situações particulares." },
        ],
      },
      {
        heading: "Perguntas de observação",
        steps: [
          { title: "Em que situações Deuteronômio 6:7 diz que as palavras devem ser repetidas aos filhos?", text: "Estando em casa, andando pelo caminho, ao deitar e ao levantar. O texto descreve a vida comum, não um horário especial." },
          { title: "O que Salmos 78:4 diz que não será encoberto dos filhos?", text: "Os louvores do Senhor, seu poder e as maravilhas que ele fez. A ideia é contar à próxima geração o que Deus fez." },
          { title: "Quem 2 Timóteo 1:5 cita como exemplo de fé antes de Timóteo?", text: "A avó Loide e a mãe Eunice. É um bom lembrete de que avós, mães e outros familiares também participam dessa transmissão." },
        ],
        reference: "Deuteronômio 6:6-7; Salmos 78:4; 2 Timóteo 1:5",
      },
      {
        heading: "Ideias de momentos por idade",
        steps: [
          { title: "Até 5 anos", text: "Em casa: contar uma história bíblica curta com bonecos ou objetos. No caminho: cantar uma música infantil cristã. Ao deitar: uma oração de uma frase, repetida pela criança. Ao levantar: um 'bom dia' com um versículo curto, como 'Deus cuida de mim'." },
          { title: "De 6 a 9 anos", text: "Em casa: uma rodada de três perguntas do Quem sou eu? ou do Jogo da Memória bíblico. No caminho: adivinhar um personagem por pistas ditas pelos pais. Ao deitar: ler poucos versículos de um evangelho, como Marcos, e perguntar 'quem estava na história?'. Ao levantar: escolher juntos uma pessoa para quem orar durante o dia." },
          { title: "De 10 a 13 anos", text: "Em casa: ler um capítulo curto juntos uma vez por semana e cada um escolher o versículo que mais chamou atenção. No caminho: conversar sobre uma pergunta da Bíblia que a criança tenha. Ao deitar: deixar que ela leia em voz alta. Ao levantar: um versículo do dia enviado por mensagem, se ela já usar celular com supervisão." },
          { title: "Adolescentes", text: "Proponha em vez de impor: convidar para escolher um livro curto para ler em família, ouvir as dúvidas sem pressa e aceitar que nem toda conversa vai ser longa. Respeite o momento de cada um." },
        ],
      },
      {
        heading: "Modelo de plano para preencher",
        paragraphs: [
          "Cada casal anota quatro linhas, uma por situação: quando (dia e horário aproximado), o que vamos fazer, quem vai puxar e quanto tempo leva. Exemplo de linha: 'Ao deitar, de segunda a quinta, um de nós lê três versículos de Marcos e faz uma pergunta; até 5 minutos'.",
          "Sugira que o casal comece por um ou dois momentos e só acrescente os outros depois de algumas semanas. Um plano pequeno que acontece é melhor do que um plano completo abandonado na primeira semana.",
        ],
        note: "Não peça que os casais devolvam o plano nem relatem no próximo encontro se cumpriram. Se quiserem compartilhar algo que funcionou, ótimo, mas a iniciativa é deles.",
      },
      {
        heading: "Quando o plano não funciona",
        bullets: [
          "Se a criança não quer participar, reduza o tempo e mude o formato. Um jogo ou uma história contada costumam funcionar melhor do que uma leitura longa.",
          "Se a semana sair do controle, retome no dia seguinte sem culpa. Não existe placar de dias cumpridos.",
          "Se um dos dois tem mais facilidade, ele pode puxar mais vezes. O importante é que o casal combine, e não que tudo seja dividido igualmente.",
          "Lucas 2:52 lembra que Jesus crescia em sabedoria, estatura e graça. Crescimento leva tempo, e isso vale para as crianças e para os pais.",
        ],
        reference: "Lucas 2:52",
      },
    ],
    relatedPaths: ["/biblioteca/culto-domestico-com-criancas", "/materiais/plano-familiar-semanal", "/jogo-da-memoria-biblico"],
  },
  {
    slug: "como-dividir-funcoes-e-preparar-um-auxiliar-de-celula",
    title: "Como dividir funções e preparar um auxiliar de célula",
    eyebrow: "Liderança",
    summary:
      "Funções que podem ser compartilhadas num pequeno grupo, como convidar alguém sem pressão e um plano de seis encontros para um auxiliar assumir partes da condução, com base em Êxodo 18.",
    audience: "Líderes de célula",
    category: "Liderança",
    readTime: "5 min de leitura",
    ...couplesGroupImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Em muitas células, uma única pessoa recebe, conduz a leitura, faz as perguntas, cuida do lanche, manda mensagens e lembra os aniversários. Funciona por um tempo, até que essa pessoa viaja, adoece ou simplesmente se cansa. Além do desgaste, o grupo perde a chance de ver outras pessoas crescerem servindo.",
      "Este artigo mostra como dividir funções dentro do grupo e como preparar um auxiliar ao longo de seis encontros, passando responsabilidades de forma gradual. O ponto de partida é um conselho antigo, registrado em Êxodo 18, quando Jetro observa Moisés atendendo o povo sozinho da manhã até a tarde. As sugestões aqui são práticas de organização; cada igreja tem suas próprias orientações sobre liderança, que devem ser seguidas.",
    ],
    sections: [
      {
        heading: "O que Êxodo 18 mostra",
        paragraphs: [
          "Em Êxodo 18:13-26, Moisés passa o dia inteiro resolvendo questões do povo. Jetro, seu sogro, observa e pergunta por que ele faz tudo sozinho (versículo 14). O diagnóstico é direto: 'o negócio é demasiado pesado para ti; não poderás fazê-lo tu sozinho' (versículo 18). A proposta é escolher pessoas capazes, tementes a Deus e confiáveis, que cuidem das questões menores, enquanto os casos difíceis continuam com Moisés (versículos 21 e 22). Moisés ouve e faz o que Jetro disse (versículo 24).",
          "Três observações para a célula: o problema foi percebido por alguém de fora, que via o quadro inteiro; a solução não tirou a responsabilidade de Moisés, apenas a dividiu; e os escolhidos tinham critérios de caráter, não só de habilidade. Uma célula não é um tribunal nem uma nação, mas o princípio de que ninguém deve carregar sozinho o que pode ser compartilhado se aplica bem.",
        ],
        reference: "Êxodo 18:13-26",
      },
      {
        heading: "Funções que podem ser compartilhadas",
        steps: [
          { title: "Recepção", text: "Recebe as pessoas na porta, apresenta visitantes a alguém do grupo e cuida para que ninguém fique sozinho no início. É uma boa primeira função para quem está chegando." },
          { title: "Comunicação", text: "Envia o lembrete do encontro, o endereço e o texto que será lido. Combina com o líder o que pode ser enviado no grupo de mensagens." },
          { title: "Lanche e espaço", text: "Organiza a escala do lanche e ajuda a arrumar cadeiras. Evite que a mesma família sempre fique com essa parte." },
          { title: "Leitura", text: "Lê o texto bíblico em voz alta ou organiza quem vai ler. Só deve ser oferecida a quem se sente à vontade lendo em público." },
          { title: "Atividade ou jogo", text: "Prepara e conduz a dinâmica ou o jogo do encontro, a partir do roteiro combinado com o líder." },
          { title: "Oração e cuidado", text: "Anota pedidos de oração, quando o grupo quiser compartilhá-los, e lembra o líder de quem precisa de visita ou contato. Deve ser alguém discreto." },
        ],
        note: "Não é preciso preencher todas as funções. Em grupos pequenos, duas ou três já aliviam muito o líder. Rodízio a cada dois ou três meses ajuda mais pessoas a experimentar.",
      },
      {
        heading: "Como convidar sem pressionar",
        bullets: [
          "Faça o convite em particular, não na frente do grupo, para que a pessoa possa recusar sem constrangimento.",
          "Seja específico: 'Você toparia receber as pessoas na porta nos próximos quatro encontros?' funciona melhor que 'Você quer ajudar mais?'.",
          "Diga por que pensou na pessoa, citando algo que você observou, e não uma obrigação ('todo mundo precisa servir').",
          "Combine um prazo. Funções sem fim cansam; funções com prazo podem ser renovadas.",
          "Aceite um não. Em Marcos 6:7 e Lucas 10:1, Jesus envia discípulos de dois em dois: o serviço é compartilhado, mas cada um precisa estar disposto.",
        ],
        reference: "Marcos 6:7; Lucas 10:1",
      },
      {
        heading: "Plano de seis encontros para preparar um auxiliar",
        paragraphs: [
          "O auxiliar é alguém que, com o tempo, consegue conduzir um encontro inteiro quando o líder não puder. A preparação abaixo passa uma parte da condução por vez, sempre com uma conversa curta antes e depois do encontro.",
        ],
        schedule: [
          { time: "Encontro 1", title: "Observar com um roteiro na mão", text: "O auxiliar acompanha o encontro com o roteiro impresso ou no celular e anota onde o líder mudou o plano e por quê. Depois, conversem 10 minutos sobre o que ele percebeu." },
          { time: "Encontro 2", title: "Conduzir a abertura", text: "O auxiliar recebe, explica os combinados e faz a pergunta de abertura. O líder assume a partir da leitura." },
          { time: "Encontro 3", title: "Conduzir a leitura e as perguntas de observação", text: "O líder prepara as perguntas junto com o auxiliar durante a semana. No encontro, o auxiliar conduz essa parte e o líder só intervém se for necessário." },
          { time: "Encontro 4", title: "Conduzir a atividade", text: "O auxiliar escolhe e conduz a dinâmica ou o jogo, a partir de um roteiro pronto do site ou da igreja." },
          { time: "Encontro 5", title: "Preparar sozinho, conduzir com apoio", text: "O auxiliar prepara o encontro inteiro e apresenta o plano ao líder dois dias antes. No encontro, conduz tudo, com o líder presente." },
          { time: "Encontro 6", title: "Conduzir e avaliar juntos", text: "O auxiliar conduz o encontro do início ao fim. Depois, os dois conversam sobre o que funcionou e o que ainda precisa de prática." },
        ],
        note: "Os encontros não precisam ser seguidos. Se o auxiliar precisar de mais tempo em uma etapa, repita a etapa. O plano termina quando os dois se sentirem seguros, não na sexta semana obrigatoriamente.",
      },
      {
        heading: "Conversas antes e depois do encontro",
        questions: [
          "Antes: qual parte você vai conduzir e o que vai precisar?",
          "Antes: o que fazemos se o tempo apertar ou se alguém fizer uma pergunta difícil?",
          "Depois: em que momento você se sentiu mais seguro?",
          "Depois: o que você faria diferente da próxima vez?",
          "Depois: tem alguma pergunta sobre o texto que precisamos estudar juntos?",
        ],
        paragraphs: [
          "Em 2 Timóteo 2:2, Paulo orienta Timóteo a confiar o que aprendeu a pessoas fiéis, capazes de ensinar outros. A preparação de um auxiliar segue essa lógica: o que um aprende é passado adiante. Comece elogiando o que deu certo e trate os ajustes como parte do aprendizado, não como avaliação.",
        ],
        reference: "2 Timóteo 2:2",
      },
    ],
    relatedPaths: ["/guias/como-conduzir-uma-celula-participativa", "/materiais/checklist-do-lider", "/biblioteca/roteiro-completo-de-celula-em-60-minutos"],
  },
  {
    slug: "lugares-da-biblia-no-estudo-em-grupo",
    title: "Lugares da Bíblia no estudo em grupo: como usar mapas e contexto",
    eyebrow: "Contexto bíblico",
    summary:
      "Como incluir geografia no estudo sem transformá-lo em aula de história: quatro percursos com referência (Abrão, Jonas, Belém e Samaria), um mapa feito pelo grupo e cuidados com afirmações incertas.",
    audience: "Grupos de estudo e professores",
    category: "Estudo bíblico",
    readTime: "5 min de leitura",
    ...discussionImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Muitas passagens bíblicas ganham sentido quando sabemos onde as coisas aconteceram. A fuga de Jonas fica mais clara quando vemos que Nínive estava a leste e Társis na direção oposta. A conversa de Jesus com a mulher samaritana fica mais rica quando percebemos que Samaria ficava no caminho entre a Judeia e a Galileia. Um mapa simples, usado no momento certo, ajuda o grupo a ver a história.",
      "Ao mesmo tempo, geografia bíblica pode virar uma aula cheia de nomes e datas que ninguém vai lembrar. Este artigo mostra como usar lugares de forma pontual, com quatro percursos prontos e uma atividade em que o grupo monta seu próprio mapa. Também indica cuidados com afirmações sobre locais cuja identificação ainda é debatida por estudiosos.",
    ],
    sections: [
      {
        heading: "Quando vale a pena parar para olhar o mapa",
        bullets: [
          "Quando o texto descreve uma viagem ou um movimento, como a saída de Abrão de Harã ou a ida de José e Maria de Nazaré a Belém.",
          "Quando a direção da viagem faz parte da mensagem, como em Jonas, que vai para o lado contrário ao que Deus mandou.",
          "Quando a relação entre regiões explica a reação das pessoas, como entre judeus e samaritanos.",
          "Quando o grupo fica confuso com nomes de cidades parecidos ou com a mesma região chamada de formas diferentes.",
          "Se o lugar não muda a compreensão da passagem, não é necessário parar. Um nome de cidade pode ser só um nome.",
        ],
      },
      {
        heading: "Quatro percursos prontos",
        steps: [
          { title: "Abrão: de Harã a Canaã (Gênesis 12:4-9)", text: "Abrão sai de Harã, ao norte, e chega à terra de Canaã. O texto cita Siquém, o carvalho de Moré, um monte entre Betel e Ai, e depois a ida para o Sul (Neguebe). Pergunta para o grupo: em quais lugares Abrão construiu altares? Resposta: em Siquém (versículo 7) e no monte perto de Betel (versículo 8)." },
          { title: "Jonas: Nínive ou Társis (Jonas 1:1-3)", text: "Deus manda Jonas a Nínive, cidade da Assíria, a leste. Jonas desce a Jope, um porto no Mediterrâneo, e embarca para Társis, em direção ao oeste. A localização exata de Társis é discutida, mas o texto deixa claro que era longe e na direção contrária. Pergunta: em que cidade Jonas pegou o navio? Resposta: Jope (versículo 3)." },
          { title: "José e Maria: de Nazaré a Belém (Lucas 2:4)", text: "José sobe da Galileia, da cidade de Nazaré, para a Judeia, à cidade de Davi, Belém. É uma viagem de norte a sul, de mais de cem quilômetros. Pergunta: por que Belém é chamada de cidade de Davi? Resposta: porque era a cidade de origem da família de Davi; Lucas diz que José era da casa e família de Davi." },
          { title: "Jesus: da Judeia à Galileia passando por Samaria (João 4:3-6)", text: "Jesus deixa a Judeia rumo à Galileia, e o texto diz que era necessário passar por Samaria. Ele para em Sicar, junto à fonte de Jacó. Pergunta: que lugar ligado a um patriarca aparece no versículo 6? Resposta: a fonte de Jacó. João 4:9 observa que os judeus não se comunicavam com os samaritanos, o que torna a conversa surpreendente." },
        ],
        reference: "Gênesis 12:4-9; Jonas 1:1-3; Lucas 2:4; João 4:3-9",
      },
      {
        heading: "Atividade: o grupo monta o mapa",
        paragraphs: [
          "Em vez de mostrar um mapa pronto, desenhe com o grupo um mapa simples numa folha grande ou no quadro. Comece por três referências: o mar Mediterrâneo à esquerda, o rio Jordão descendo do mar da Galileia até o mar Morto, e Jerusalém um pouco a oeste do mar Morto. A partir daí, o grupo vai acrescentando os lugares que aparecem nos textos estudados.",
          "A cada novo estudo, alguém acrescenta os lugares da passagem com caneta de outra cor e a referência ao lado. Depois de alguns meses, o grupo tem um mapa construído junto, que ajuda a revisar o que já foi lido. Não se preocupe com escala ou precisão: o objetivo é a posição relativa (norte, sul, perto do mar, perto do rio), não um mapa técnico.",
        ],
        note: "Se quiser usar um mapa pronto, prefira os das próprias Bíblias de estudo ou de atlas bíblicos publicados. Imagens soltas na internet nem sempre indicam a fonte e às vezes misturam épocas diferentes.",
      },
      {
        heading: "Roteiro de trinta minutos para um encontro sobre lugares",
        schedule: [
          { time: "0–5 min", title: "Mapa base", text: "Desenhem juntos o Mediterrâneo, o Jordão, o mar da Galileia, o mar Morto e Jerusalém." },
          { time: "5–20 min", title: "Dois percursos", text: "Escolha dois dos quatro percursos. Leia o texto, marque os lugares no mapa e faça a pergunta de cada um." },
          { time: "20–27 min", title: "Rodada rápida", text: "Use cinco perguntas do Quiz sobre lugares da Bíblia, lidas em voz alta, e confira as referências." },
          { time: "27–30 min", title: "Fechamento", text: "Pergunte: 'Que lugar do mapa mudou a forma como você entende a história?'." },
        ],
      },
      {
        heading: "Cuidados com o que se afirma sobre lugares",
        bullets: [
          "Diferencie o que o texto diz do que estudiosos propõem. 'O texto diz que Jonas foi a Jope' é uma afirmação segura; 'Társis ficava na Espanha' é uma hipótese entre outras.",
          "Distâncias e tempos de viagem variam conforme o caminho. Prefira expressões como 'mais de cem quilômetros' ou 'vários dias de caminhada' a números exatos sem fonte.",
          "Nomes mudam com o tempo. A mesma região pode aparecer como Canaã, Israel, Judá ou Judeia, dependendo da época do texto.",
          "Locais turísticos atuais nem sempre correspondem com certeza aos lugares bíblicos. Quando mencionar um, diga 'tradicionalmente identificado como'.",
          "Atos 1:8 menciona Jerusalém, Judeia, Samaria e os confins da terra. Pode ser um bom versículo para mostrar como a geografia também aparece na missão, sem forçar paralelos com o mapa do grupo.",
        ],
        reference: "Atos 1:8",
      },
    ],
    relatedPaths: ["/quiz-biblico/lugares-da-biblia", "/biblioteca/plano-de-leitura-de-atos-com-jogos", "/guias/ideias-para-estudo-biblico-em-grupo"],
  },
  {
    slug: "como-ler-os-salmos-em-grupo",
    title: "Como ler os Salmos em grupo: louvor, lamento, confiança e gratidão",
    eyebrow: "Leitura em grupo",
    summary:
      "Um encontro de 50 minutos com quatro salmos curtos (8, 13, 121 e 136), leitura responsiva, perguntas de observação e uma atividade em que o grupo escreve sua própria estrofe.",
    audience: "Células e grupos de estudo",
    category: "Estudo bíblico",
    readTime: "5 min de leitura",
    ...groupStudyImage,
    updatedAt: "9 de dezembro de 2026",
    updatedAtISO: "2026-12-09",
    isNew: true,
    introduction: [
      "Os Salmos eram cantados e orados em conjunto, e muitos deles foram escritos para serem lidos em voz alta, com repetições e respostas. Mesmo assim, em muitos grupos, eles aparecem só como versículos soltos de encorajamento. Este encontro propõe outra forma de ler: perceber que há tipos diferentes de salmo, cada um com um jeito próprio de falar com Deus, e ler alguns deles inteiros, juntos.",
      "O roteiro usa quatro salmos curtos, um de cada tipo: louvor (Salmo 8), lamento (Salmo 13), confiança (Salmo 121) e gratidão (Salmo 136). A divisão em tipos é uma ferramenta de leitura usada por muitos estudiosos, não uma classificação do próprio livro, e alguns salmos misturam mais de um tipo. O encontro dura cerca de 50 minutos e funciona com 4 a 20 pessoas.",
    ],
    sections: [
      {
        heading: "Roteiro de cinquenta minutos",
        schedule: [
          { time: "0–5 min", title: "Abertura", text: "Pergunte: 'Que salmo ou versículo dos Salmos você conhece de cor?'. Ouça algumas respostas e explique que o encontro vai ler quatro salmos inteiros." },
          { time: "5–15 min", title: "Salmo 8: louvor", text: "Leia o salmo inteiro em voz alta. Mostre que ele começa e termina com a mesma frase. Faça a pergunta de observação." },
          { time: "15–25 min", title: "Salmo 13: lamento", text: "Leia devagar. Mostre a mudança entre os versículos 1 a 4 e 5 a 6. Faça a pergunta de observação." },
          { time: "25–33 min", title: "Salmo 121: confiança", text: "Leia em duas vozes: uma pessoa lê os versículos 1 e 2 e outra responde com os versículos 3 a 8." },
          { time: "33–43 min", title: "Salmo 136: gratidão", text: "Faça a leitura responsiva dos versículos 1 a 9 e 26: quem conduz lê a primeira parte de cada versículo e o grupo responde 'porque sua bondade dura para sempre'." },
          { time: "43–50 min", title: "Estrofe do grupo e encerramento", text: "O grupo escreve uma estrofe própria no modelo do Salmo 136 e a lê junto como oração final." },
        ],
        note: "Se o tempo for curto, escolha dois salmos, um de louvor ou gratidão e um de lamento ou confiança. O contraste entre os tipos é o que torna o encontro interessante.",
      },
      {
        heading: "Os quatro salmos e as perguntas de observação",
        steps: [
          { title: "Salmo 8: louvor", text: "Salmos de louvor exaltam quem Deus é e o que ele fez. Pergunta: que frase abre e fecha o salmo? Resposta: 'quão glorioso é o teu nome sobre toda a terra' (versículos 1 e 9). Pergunta extra: que elementos da criação o salmista observa no versículo 3? Resposta: os céus, a lua e as estrelas." },
          { title: "Salmo 13: lamento", text: "Salmos de lamento expressam dor, dúvida ou angústia diante de Deus, e muitos terminam em confiança. Pergunta: quantas vezes aparece 'até quando' nos versículos 1 e 2? Resposta: quatro vezes, na tradução usada no site (outras traduções podem variar). Pergunta extra: o que muda a partir do versículo 5? Resposta: o salmista declara que confia na bondade de Deus e que vai cantar." },
          { title: "Salmo 121: confiança", text: "Salmos de confiança afirmam a segurança em Deus, mesmo diante de perigos. Pergunta: de onde vem o socorro, segundo o versículo 2? Resposta: do Senhor, que fez os céus e a terra. Pergunta extra: que palavra se repete várias vezes nos versículos 3 a 8? Resposta: formas de 'guardar' e 'guardião'." },
          { title: "Salmo 136: gratidão", text: "Salmos de gratidão agradecem por ações concretas de Deus. Pergunta: qual frase se repete em todos os versículos? Resposta: 'porque sua bondade dura para sempre'. Pergunta extra: que ações de Deus os versículos 5 a 9 lembram? Resposta: a criação dos céus, da terra, das grandes fontes de luz, do sol, da lua e das estrelas." },
        ],
        reference: "Salmos 8:1-9; Salmos 13:1-6; Salmos 121:1-8; Salmos 136:1-9",
      },
      {
        heading: "Como conduzir o salmo de lamento com cuidado",
        paragraphs: [
          "O Salmo 13 costuma surpreender quem nunca leu um lamento: o salmista pergunta a Deus até quando será esquecido. Vale explicar que a Bíblia inclui orações honestas sobre a dor e que esse tipo de oração faz parte da fé, não é falta dela. Cerca de um terço dos salmos é frequentemente classificado como lamento, individual ou coletivo, embora as contagens variem entre os estudiosos.",
          "Não peça que as pessoas digam qual é o 'até quando' delas. Algumas podem estar passando por situações difíceis e não querem expô-las no grupo. Se alguém compartilhar espontaneamente algo sério, agradeça, ofereça uma conversa depois do encontro e siga o roteiro. Situações de risco devem ser encaminhadas à liderança pastoral e, se for o caso, a serviços de apoio especializados.",
        ],
      },
      {
        heading: "Atividade: a estrofe do grupo",
        paragraphs: [
          "Depois de ler o Salmo 136, convide o grupo a escrever novas linhas no mesmo modelo: uma ação de Deus seguida da resposta 'porque sua bondade dura para sempre'. Cada pessoa ou dupla sugere uma linha, oralmente ou num papel. Exemplos de início: 'Ao que nos deu este grupo para estudar juntos...', 'Ao que cuidou de nós nesta semana...'.",
          "Quem conduz junta as linhas e lê a primeira parte de cada uma, e o grupo responde. Ninguém é obrigado a sugerir uma linha, e não é preciso explicar a razão da gratidão. A estrofe não precisa ser guardada nem publicada; se o grupo quiser guardá-la, peça permissão antes de fotografar ou compartilhar.",
        ],
      },
      {
        heading: "Perguntas para continuar a conversa",
        questions: [
          "Qual dos quatro tipos de salmo você costuma ler mais? E qual lê menos?",
          "O que o Salmo 13 ensina sobre como podemos falar com Deus?",
          "Por que você acha que o Salmo 136 repete a mesma frase em todos os versículos?",
          "Que salmo você gostaria de ler com o grupo no próximo encontro?",
        ],
      },
      {
        heading: "Para quem quer ir além",
        bullets: [
          "Outros salmos curtos de cada tipo: louvor (Salmo 100 e 117), lamento (Salmo 142), confiança (Salmo 23 e 131), gratidão (Salmo 107:1-9).",
          "Uma sequência de quatro encontros pode dedicar um encontro a cada tipo, lendo dois salmos por vez.",
          "Os títulos que aparecem no início de muitos salmos, como 'Salmo de Davi' ou 'Cântico dos degraus', fazem parte do texto tradicional e podem render uma boa conversa sobre como os salmos eram usados.",
          "O Complete a Frase do site traz versículos conhecidos dos Salmos e pode ser uma revisão leve depois do encontro.",
        ],
      },
    ],
    relatedPaths: ["/complete-a-frase", "/biblioteca/como-adaptar-uma-dinamica-por-idade", "/biblioteca/roteiro-completo-de-celula-em-60-minutos"],
  },
];

const pausedEditorialSlugs = [
  "encontro-de-casais-sobre-financas",
  "como-conduzir-conversas-sensiveis",
];

export const editorialArticles = editorialArticleDrafts.filter(
  (article) => !pausedEditorialSlugs.includes(article.slug),
);

export function getEditorialArticle(slug: string) {
  return editorialArticles.find((article) => article.slug === slug);
}
