import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GameEditorialSection } from "@/components/GameEditorialSection";
import { Header } from "@/components/Header";
import { MoreGamesLinks } from "@/components/MoreGamesLinks";
import { SpecialQuiz } from "@/components/SpecialQuiz";
import { CHRISTMAS_QUIZ_PATH, christmasQuizQuestions } from "@/data/christmasQuiz";

const total = christmasQuizQuestions.length;
const title = "Quiz do Nascimento de Jesus — Especial de Fim de Ano";
const description = `Jogue grátis o Quiz do Nascimento de Jesus: ${total} perguntas sobre o nascimento de Jesus em Mateus e Lucas, com respostas comentadas. Acerte todas e ganhe a Estrela de Belém.`;

export const metadata: Metadata = {
  title: { absolute: `${title} | Bíblia Clube` },
  description,
  alternates: { canonical: CHRISTMAS_QUIZ_PATH },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: CHRISTMAS_QUIZ_PATH,
    title,
    description,
    images: [{ url: "/images/games/quiz-nascimento-estrela-belem.webp", width: 1600, height: 1000, alt: "Estrela brilhando sobre a cidade de Belém à noite" }],
  },
};

const faq = [
  {
    question: "Quantas perguntas tem o Quiz do Nascimento de Jesus?",
    answer: `São ${total} perguntas de múltipla escolha sobre os relatos do nascimento de Jesus em Mateus 1–2 e Lucas 1–2. Depois de cada resposta aparecem a explicação, a referência e um atalho para ler a passagem.`,
  },
  {
    question: "O que é a conquista Estrela de Belém?",
    answer: `É uma tela especial para quem acerta as ${total} perguntas. Ela gera uma imagem da conquista, que pode ser compartilhada no WhatsApp, nos stories ou baixada no aparelho, com o seu nome se você quiser.`,
  },
  {
    question: "Dá para usar no encontro de fim de ano, na célula ou na EBD?",
    answer: "Sim. Projete o quiz numa tela e deixe o grupo votar em cada alternativa antes de revelar a resposta. Ao final, leiam juntos Lucas 2:8-20 ou Mateus 2:1-12.",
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
      name: "Quiz do Nascimento de Jesus",
      description,
      url: `https://www.bibliaclube.com.br${CHRISTMAS_QUIZ_PATH}`,
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      about: "Nascimento de Jesus nos Evangelhos de Mateus e Lucas",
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

export default function ChristmasQuizPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <section className="theme-natal paper-texture border-b border-[var(--border)] py-10 sm:py-16">
          <div className="container-site">
            <nav aria-label="Navegação estrutural" className="flex gap-2 text-sm text-[var(--muted)]">
              <Link href="/" className="font-bold text-[var(--navy)] no-underline">Início</Link>
              <span aria-hidden="true">/</span>
              <Link href="/quiz-biblico" className="font-bold text-[var(--navy)] no-underline">Quiz bíblico</Link>
              <span aria-hidden="true">/</span>
              <span>Nascimento de Jesus</span>
            </nav>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <span className="eyebrow">Especial de fim de ano · {total} perguntas</span>
                <h1 className="display-title mt-5 max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)] text-[var(--navy)]">
                  Quiz do Nascimento de Jesus
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  Do anúncio do anjo Gabriel à visita dos magos: teste o que você lembra do nascimento de Jesus em Mateus e Lucas. Quem acerta todas ganha a conquista <strong className="text-[var(--gold-ink)]">Estrela de Belém</strong> para compartilhar.
                </p>
                <a href="#quiz" className="button-primary mt-7">
                  Começar o quiz <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border)] max-lg:hidden">
                <Image
                  src="/images/games/quiz-nascimento-estrela-belem.webp"
                  alt="Ilustração de uma estrela brilhando sobre a cidade de Belém à noite"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <SpecialQuiz id="nascimento" />

        <section className="border-t border-[var(--border)] bg-white py-12 sm:py-16">
          <div className="container-site max-w-3xl">
            <span className="eyebrow">Dúvidas frequentes</span>
            <h2 className="section-title">Sobre o Quiz do Nascimento de Jesus.</h2>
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
          title="Dois relatos que se completam."
          paragraphs={[
            "O nascimento de Jesus é contado de dois ângulos nos Evangelhos. Lucas acompanha Maria: o anúncio de Gabriel em Nazaré, a viagem a Belém por causa do recenseamento, a manjedoura, os pastores e a apresentação no templo, com Simeão e Ana. Mateus acompanha José: o sonho em que o anjo explica a gravidez de Maria, a visita dos magos, a fuga para o Egito e a volta para Nazaré.",
            "As perguntas do quiz respeitam o que cada relato diz. Os magos aparecem só em Mateus e encontram o menino numa casa; os pastores aparecem só em Lucas e o encontram na manjedoura. O texto lista três presentes, mas não diz quantos magos eram. Esses detalhes ajudam a ler a história com atenção, sem misturar cenas.",
          ]}
          examples={[
            {
              title: "Pastores e magos não chegam ao mesmo tempo",
              explanation:
                "Em Lucas 2, os pastores vão apressadamente a Belém na mesma noite do anúncio. Em Mateus 2, os magos chegam depois, passando por Jerusalém, e encontram o menino com sua mãe numa casa. Ler os dois trechos lado a lado é uma boa conversa para o grupo.",
              reference: "Lucas 2:15-16; Mateus 2:9-11",
            },
            {
              title: "Emanuel: o nome que Mateus explica",
              explanation:
                "Mateus cita Isaías 7:14 e traduz o nome para os leitores: Emanuel quer dizer Deus conosco. Vale perguntar ao grupo o que esse nome comunica sobre o nascimento de Jesus.",
              reference: "Mateus 1:22-23",
            },
          ]}
          benefits={[
            "Revisão rápida das cenas do nascimento de Jesus.",
            "Respostas comentadas com a passagem para ler na hora.",
            "Uma conquista especial para motivar quem joga a ler com atenção.",
          ]}
          groupTips={[
            "Projete o quiz no encontro de fim de ano e deixe o grupo votar antes de responder.",
            "Divida a turma em equipes: pastores contra magos.",
            "Quem conquistar a Estrela de Belém pode ler a passagem final em voz alta.",
            "Termine lendo juntos Lucas 2:8-20.",
          ]}
          sourceNote="cada pergunta indica a passagem de Mateus ou Lucas em que a resposta pode ser conferida, na tradução Almeida de domínio público disponível no site."
        />

        <MoreGamesLinks currentPath={CHRISTMAS_QUIZ_PATH} title="Continue jogando." />
      </main>
      <Footer />
    </>
  );
}
