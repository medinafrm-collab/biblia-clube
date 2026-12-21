import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GameEditorialSection } from "@/components/GameEditorialSection";
import { Header } from "@/components/Header";
import { HiddenWordGame } from "@/components/HiddenWordGame";
import { HIDDEN_WORD_HINT_THRESHOLD, HIDDEN_WORD_ROUND_SIZE, hiddenWords } from "@/data/hiddenWords";
import { MoreGamesLinks } from "@/components/MoreGamesLinks";

const title = "Palavra Escondida — Jogo Bíblico de Adivinhar a Palavra";
const description =
  "Descubra palavras da Bíblia letra por letra em três níveis e numa edição especial sobre o nascimento de Jesus. Quando as chances estão acabando, uma passagem bíblica aparece como dica. Grátis e sem cadastro.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/palavra-escondida" },
  openGraph: { type: "website", locale: "pt_BR", url: "/palavra-escondida", title, description },
};

const faq = [
  {
    question: "Como funciona a Palavra Escondida?",
    answer: `Escolha um nível e descubra a palavra tocando nas letras. Cada letra que não faz parte da palavra apaga uma das lâmpadas de chances. A rodada tem ${HIDDEN_WORD_ROUND_SIZE} palavras sorteadas do nível escolhido.`,
  },
  {
    question: "Quando a dica aparece?",
    answer: `Quando restarem ${HIDDEN_WORD_HINT_THRESHOLD} chances, o jogo mostra um versículo em que a palavra aparece, com os espaços dela em branco. Ao final de cada palavra, a passagem completa e a referência ficam disponíveis para leitura.`,
  },
  {
    question: "Qual nível escolher?",
    answer: "O fácil tem palavras curtas e conhecidas e sete chances. O médio traz nomes de parábolas e encontros com Jesus, com seis chances. O difícil reúne cidades, festas e personagens menos lembrados, com cinco chances. A edição especial de fim de ano traz palavras dos relatos do nascimento de Jesus em Mateus e Lucas, com seis chances.",
  },
  {
    question: "Como ficam as letras com acento?",
    answer: "Basta escolher a letra base: o A revela Á, Â e Ã, o E revela É e Ê, e o C revela Ç.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Game",
      name: "Palavra Escondida",
      description,
      url: "https://www.bibliaclube.com.br/palavra-escondida",
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1 },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ],
};

export default function PalavraEscondidaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <section className="paper-texture border-b border-[var(--border)] py-14 sm:py-20">
          <div className="container-site">
            <nav aria-label="Navegação estrutural" className="flex gap-2 text-sm text-[var(--muted)]">
              <Link href="/" className="font-bold text-[var(--navy)] no-underline">Início</Link><span aria-hidden="true">/</span><span>Palavra Escondida</span>
            </nav>
            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
              <div>
                <span className="eyebrow">Novo jogo · Letra a letra</span>
                <h1 className="display-title mt-5 max-w-3xl text-[clamp(2.8rem,6vw,5rem)] text-[var(--navy)]">Palavra Escondida</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  Descubra personagens, lugares e objetos da Bíblia escolhendo uma letra de cada vez. Se as chances estiverem acabando, um versículo ajuda a completar a palavra.
                </p>
                <a href="#jogo" className="button-primary mt-7">Escolher nível <span aria-hidden="true">↓</span></a>
              </div>
              <div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border)] bg-white">
                  <Image
                    src="/images/games/palavra-escondida-letras.webp"
                    alt="Ilustração do jogo com as letras B, L e M reveladas, lâmpadas de chances e um teclado de letras"
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <dl className="mt-3 grid rounded-lg border border-[var(--border)] bg-white sm:grid-cols-3">
                  <div className="border-b border-[var(--border)] p-4 sm:border-b-0 sm:border-r"><dt className="text-xs font-extrabold text-[var(--olive-dark)]">Conteúdo</dt><dd className="mt-1 font-serif text-xl text-[var(--navy)]">{hiddenWords.length} palavras</dd></div>
                  <div className="border-b border-[var(--border)] p-4 sm:border-b-0 sm:border-r"><dt className="text-xs font-extrabold text-[var(--olive-dark)]">Duração</dt><dd className="mt-1 font-serif text-xl text-[var(--navy)]">5 a 10 minutos</dd></div>
                  <div className="p-4"><dt className="text-xs font-extrabold text-[var(--olive-dark)]">Formato</dt><dd className="mt-1 font-serif text-xl text-[var(--navy)]">3 níveis</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="container-site">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
              <div><span className="eyebrow">Antes de jogar</span><h2 className="section-title">Cada letra aproxima você de uma passagem.</h2></div>
              <div className="space-y-5 text-lg leading-8 text-[var(--muted)]">
                <p>A Palavra Escondida usa a dinâmica clássica de adivinhar uma palavra por letras, com uma diferença: toda palavra está ligada a um versículo. A categoria aparece desde o início, e a passagem bíblica entra como dica quando as chances estão no fim.</p>
                <p>Depois de cada palavra, revelada ou não, você lê uma explicação curta sobre o contexto e o versículo completo, com a referência para abrir a leitura no próprio site. Os versículos foram escolhidos entre narrativas, salmos, parábolas e cartas, sem trechos de violência ou de conteúdo impróprio para crianças.</p>
              </div>
            </div>
            <div className="mt-12 grid border-y border-[var(--border)] md:grid-cols-3">
              {[
                ["01", "Leia a categoria", "Personagem, lugar, objeto ou festa: a categoria orienta os primeiros palpites."],
                ["02", "Escolha as letras", "Comece pelas vogais. Cada letra errada apaga uma lâmpada de chances."],
                ["03", "Use a passagem", `Com ${HIDDEN_WORD_HINT_THRESHOLD} chances restantes, um versículo com a palavra em branco aparece como dica.`],
              ].map(([number, heading, copy]) => <article key={number} className="border-b border-[var(--border)] py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"><span className="font-serif text-3xl text-[var(--gold-ink)]">{number}</span><h3 className="mt-3 font-serif text-2xl text-[var(--navy)]">{heading}</h3><p className="mt-3 leading-7 text-[var(--muted)]">{copy}</p></article>)}
            </div>
          </div>
        </section>

        <HiddenWordGame />

        <GameEditorialSection
          examples={[
            {
              title: "Uma dica que pede leitura, não só memória",
              explanation: "No nível fácil, a palavra Maná aparece em Êxodo 16:31 com o espaço em branco: a casa de Israel o chamou ____, e era como semente de coentro. Ler a descrição de cor e sabor ajuda a lembrar o alimento recebido no deserto e convida a ler o capítulo inteiro.",
              reference: "Êxodo 16:31",
            },
            {
              title: "Nomes que contam uma história",
              explanation: "No nível médio, Barnabé vem de Atos 4:36, que explica o apelido como filho da consolação. Descobrir o nome abre espaço para conversar sobre por que os apóstolos o chamaram assim e como ele acompanhou Paulo depois.",
              reference: "Atos 4:36-37",
            },
          ]}
          title="Um jogo de palavras que termina na leitura."
          paragraphs={[
            "Cada palavra do jogo foi escolhida junto com um versículo em que ela aparece de fato. As passagens de dica são reproduzidas da Almeida 1819 (Bíblia Livre), a mesma tradução em domínio público usada no leitor bíblico do site, e são conferidas automaticamente com o texto da referência indicada.",
            "Em família ou em grupo, a rodada funciona bem projetada ou lida em voz alta: uma pessoa conduz, o grupo sugere letras e, ao final de cada palavra, alguém lê o versículo completo. Para crianças, o nível fácil traz histórias conhecidas, como a arca, a pomba e os cinco pães.",
          ]}
          benefits={[
            "Ortografia de nomes e lugares bíblicos.",
            "Associação entre uma palavra e a passagem em que ela aparece.",
            "Curiosidade para ler o contexto de cada versículo.",
          ]}
          groupTips={[
            "Escolha o nível de acordo com a idade e a familiaridade do grupo.",
            "Peça que cada participante sugira uma letra por vez.",
            "Quando a dica aparecer, leia o versículo em voz alta antes do próximo palpite.",
            "Ao final da rodada, escolha uma das referências para ler o capítulo juntos.",
          ]}
          sourceNote="as passagens de dica são trechos literais da Almeida 1819 (Bíblia Livre), em domínio público; as explicações são textos autorais baseados nas referências indicadas."
        />

        <section className="border-t border-[var(--border)] bg-white py-14 sm:py-20">
          <div className="container-site grid gap-12 lg:grid-cols-2">
            <div><span className="eyebrow">Dúvidas frequentes</span><h2 className="section-title">Como aproveitar a rodada.</h2><div className="mt-8 border-y border-[var(--border)]">{faq.map((item) => <details key={item.question} className="border-b border-[var(--border)] py-5 last:border-0"><summary className="cursor-pointer font-bold leading-7 text-[var(--navy)]">{item.question}</summary><p className="mt-3 leading-7 text-[var(--muted)]">{item.answer}</p></details>)}</div></div>
            <div><span className="eyebrow">Continue jogando</span><h2 className="section-title">Outras formas de aprender.</h2><div className="mt-8 border-y border-[var(--border)]">{[
              ["Complete a frase", "Reconheça passagens escolhendo a continuação correta.", "/complete-a-frase"],
              ["Quem sou eu?", "Descubra personagens bíblicos por pistas progressivas.", "/quem-sou-eu"],
              ["Quiz bíblico", "Perguntas por tema, com explicações e referências.", "/quiz-biblico"],
            ].map(([heading, copy, href]) => <Link key={href} href={href} className="group block border-b border-[var(--border)] py-5 text-inherit no-underline last:border-0"><h3 className="font-serif text-2xl text-[var(--navy)]">{heading}</h3><p className="mt-2 leading-7 text-[var(--muted)]">{copy}</p><span className="mt-3 inline-flex text-sm font-extrabold text-[var(--olive-dark)]">Abrir jogo <span className="ml-2 group-hover:translate-x-1" aria-hidden="true">→</span></span></Link>)}</div></div>
          </div>
        </section>
        <MoreGamesLinks currentPath="/palavra-escondida" />
      </main>
      <Footer />
    </>
  );
}
