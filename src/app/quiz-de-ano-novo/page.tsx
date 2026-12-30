import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GameEditorialSection } from "@/components/GameEditorialSection";
import { Header } from "@/components/Header";
import { MoreGamesLinks } from "@/components/MoreGamesLinks";
import { SpecialQuiz } from "@/components/SpecialQuiz";
import { NEW_YEAR_QUIZ_PATH, newYearQuizQuestions } from "@/data/newYearQuiz";

const total = newYearQuizQuestions.length;
const title = "Quiz de Ano Novo — Recomeços na Bíblia";
const description = `Jogue grátis o Quiz de Ano Novo: ${total} perguntas sobre recomeços na Bíblia, de Noé a Apocalipse, com respostas comentadas. Acerte todas e ganhe a conquista Novo Começo.`;
const cover = "/images/games/quiz-ano-novo-amanhecer.webp";
const coverAlt = "Ilustração do sol nascendo atrás das colinas, com um caminho até o horizonte";

export const metadata: Metadata = {
  title: { absolute: `${title} | Bíblia Clube` },
  description,
  alternates: { canonical: NEW_YEAR_QUIZ_PATH },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: NEW_YEAR_QUIZ_PATH,
    title,
    description,
    images: [{ url: cover, width: 1600, height: 1000, alt: coverAlt }],
  },
};

const faq = [
  {
    question: "Quantas perguntas tem o Quiz de Ano Novo?",
    answer: `São ${total} perguntas de múltipla escolha sobre recomeços, do Gênesis ao Apocalipse. Depois de cada resposta aparecem a explicação, a referência e um atalho para ler a passagem.`,
  },
  {
    question: "O que é a conquista Novo Começo?",
    answer: `É uma tela especial para quem acerta as ${total} perguntas. Ela gera uma imagem da conquista, que pode ser compartilhada no WhatsApp, nos stories ou baixada no aparelho, com o seu nome se você quiser.`,
  },
  {
    question: "Dá para usar na virada do ano ou no primeiro encontro da célula?",
    answer: "Sim. Projete o quiz numa tela e deixe o grupo votar em cada alternativa antes de revelar a resposta. Ao final, leiam juntos Lamentações 3:21-23 ou Isaías 43:18-19.",
  },
  {
    question: "Preciso de cadastro?",
    answer: "Não. O quiz é grátis, funciona no celular e no computador e não pede cadastro.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Quiz",
      name: "Quiz de Ano Novo",
      description,
      url: `https://www.bibliaclube.com.br${NEW_YEAR_QUIZ_PATH}`,
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      about: "Recomeços na Bíblia",
      educationalLevel: "Iniciante",
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function NewYearQuizPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <section className="paper-texture border-b border-[var(--border)] py-10 sm:py-16">
          <div className="container-site">
            <nav aria-label="Navegação estrutural" className="flex gap-2 text-sm text-[var(--muted)]">
              <Link href="/" className="font-bold text-[var(--navy)] no-underline">Início</Link>
              <span aria-hidden="true">/</span>
              <Link href="/quiz-biblico" className="font-bold text-[var(--navy)] no-underline">Quiz bíblico</Link>
              <span aria-hidden="true">/</span>
              <span>Ano Novo</span>
            </nav>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <span className="eyebrow">Especial de Ano Novo · {total} perguntas</span>
                <h1 className="display-title mt-5 max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)] text-[var(--navy)]">
                  Quiz de Ano Novo
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  De Noé saindo da arca ao novo céu e à nova terra: comece o ano lembrando os recomeços da Bíblia. Quem acerta todas ganha a conquista <strong className="text-[var(--gold-ink)]">Novo Começo</strong> para compartilhar.
                </p>
                <a href="#quiz" className="button-primary mt-7">
                  Começar o quiz <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border)] max-lg:hidden">
                <Image src={cover} alt={coverAlt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <SpecialQuiz id="ano-novo" />

        <section className="border-t border-[var(--border)] bg-white py-12 sm:py-16">
          <div className="container-site max-w-3xl">
            <span className="eyebrow">Dúvidas frequentes</span>
            <h2 className="section-title">Sobre o Quiz de Ano Novo.</h2>
            <div className="mt-8 grid gap-0 border-y border-[var(--border)]">
              {faq.map((item) => (
                <details key={item.question} className="group border-b border-[var(--border)] py-5 last:border-0">
                  <summary className="cursor-pointer list-none pr-8 font-bold leading-7 text-[var(--navy)] marker:hidden">
                    {item.question}
                  </summary>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <GameEditorialSection
          title="Recomeços do Gênesis ao Apocalipse."
          paragraphs={[
            "A Bíblia conta muitos recomeços, e eles não são todos iguais. Noé pisa em terra firme e edifica um altar. Israel sai do Egito e ganha um novo calendário. Josué assume o lugar de Moisés. Neemias reconstrói um muro em ruínas. Pedro, que tinha negado Jesus, recebe de novo uma missão.",
            "Os profetas e os apóstolos falam de uma novidade ainda maior: misericórdias novas a cada manhã, um coração novo, uma nova criatura em Cristo e, no fim, um novo céu e uma nova terra. O quiz passa por esses textos para que o grupo converse sobre o que cada um diz em seu próprio contexto.",
          ]}
          examples={[
            {
              title: "Esperança no meio da perda",
              explanation:
                "A frase sobre as misericórdias novas a cada manhã está em Lamentações, um livro que chora a queda de Jerusalém. Ler os versículos anteriores mostra que essa esperança nasce num tempo difícil, e não num dia de festa.",
              reference: "Lamentações 3:19-23",
            },
            {
              title: "Pedro e as três perguntas",
              explanation:
                "Pedro negou conhecer Jesus três vezes na noite da prisão. Em João 21, Jesus lhe pergunta três vezes se o ama e lhe confia o cuidado das ovelhas. Vale ler as duas cenas em sequência.",
              reference: "João 18:15-27; João 21:15-17",
            },
          ]}
          benefits={[
            "Um passeio por recomeços do Antigo e do Novo Testamento.",
            "Respostas comentadas com a passagem para ler na hora.",
            "Uma conquista especial para compartilhar no início do ano.",
          ]}
          groupTips={[
            "Projete o quiz na virada ou no primeiro encontro do ano e deixe o grupo votar antes de responder.",
            "Peça que cada pessoa escolha uma das passagens para reler durante a semana.",
            "Quem conquistar o Novo Começo pode ler a passagem final em voz alta.",
            "Termine lendo juntos Lamentações 3:21-23.",
          ]}
          sourceNote="cada pergunta indica a passagem em que a resposta pode ser conferida, na tradução Almeida de domínio público disponível no site."
        />

        <MoreGamesLinks currentPath={NEW_YEAR_QUIZ_PATH} title="Continue jogando." />
      </main>
      <Footer />
    </>
  );
}
