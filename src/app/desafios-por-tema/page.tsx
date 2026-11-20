import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { quizTopics } from "@/data/quizTopics";
import type { QuizTopicId } from "@/data/quizQuestions";

const title = "Desafios bíblicos por tema";
const description =
  "Encontre um desafio bíblico pelo que quer praticar: situar acontecimentos, comparar relatos ou reconhecer personagens e suas ações.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/desafios-por-tema" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/desafios-por-tema",
    title,
    description,
  },
};

const challengeGroups: {
  title: string;
  choices: { id: Exclude<QuizTopicId, "geral">; description: string }[];
}[] = [
  {
    title: "Situar acontecimentos e lugares",
    choices: [
      { id: "antigo-testamento", description: "Separe episódios parecidos, como a travessia do mar em Êxodo 14 e a do Jordão em Josué 3." },
      { id: "lugares-da-biblia", description: "Distinga o local de um encontro, o destino de uma viagem e o caminho de volta." },
      { id: "igreja-primitiva", description: "Acompanhe a sequência de Atos, das primeiras reuniões em Jerusalém às viagens e novas comunidades." },
    ],
  },
  {
    title: "Comparar relatos e ensinamentos",
    choices: [
      { id: "jesus-evangelhos", description: "Confira quem fala e em que momento da cena. Em Marcos 5, por exemplo, o pedido de Jairo e a notícia que chega depois são momentos diferentes." },
      { id: "parabolas-de-jesus", description: "Separe o que acontece numa história da explicação que Jesus dá, como na parábola do semeador." },
    ],
  },
  {
    title: "Reconhecer pessoas pelas suas ações",
    choices: [
      { id: "personagens", description: "Distinga pessoas por suas relações, funções e decisões, mesmo quando aparecem na mesma cena." },
      { id: "mulheres-da-biblia", description: "Identifique quem tomou a iniciativa, quem deu uma orientação e quem recebeu ajuda em diferentes relatos." },
    ],
  },
];

const challenges = challengeGroups.flatMap((group) =>
  group.choices.map((choice) => ({ ...choice, goal: group.title })),
);

export default function ThemedChallengesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="paper-texture border-b border-[var(--border)] py-14 sm:py-20">
          <div className="container-site">
            <nav aria-label="Navegação estrutural" className="flex gap-2 text-sm text-[var(--muted)]">
              <Link href="/" className="font-bold text-[var(--navy)] no-underline">Início</Link>
              <span aria-hidden="true">/</span>
              <span>Desafios por tema</span>
            </nav>

            <div className="mt-9 grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-center">
              <div>
                <span className="eyebrow">Desafios bíblicos</span>
                <h1 className="display-title mt-5 max-w-3xl text-4xl text-[var(--navy)] sm:text-5xl">
                  Que desafio combina com o que você quer aprender?
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  Lembrar nomes, localizar acontecimentos e interpretar uma cena pedem práticas diferentes. Escolha o que quer exercitar e confira as respostas nas passagens indicadas.
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/images/games/desafios-temas-postits-natural.webp"
                  alt="Post-its escritos à mão com os oito temas dos desafios bíblicos"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20" aria-labelledby="challenge-options">
          <div className="container-site">
            <h2 id="challenge-options" className="section-title">Escolha o que praticar</h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {challenges.map((choice) => {
                const topic = quizTopics.find((item) => item.id === choice.id);
                if (!topic) return null;

                return (
                  <li key={choice.id}>
                    <Link
                      href={topic.path}
                      className="group flex h-full min-h-56 flex-col rounded-lg border border-[var(--border)] bg-[var(--background)] p-6 text-inherit no-underline transition hover:border-[var(--gold)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      <span className="text-xs font-extrabold uppercase leading-5 text-[var(--olive-dark)]">{choice.goal}</span>
                      <h3 className="mt-3 font-serif text-2xl leading-tight text-[var(--navy)]">{topic.label}</h3>
                      <p className="mt-3 flex-1 leading-7 text-[var(--muted)]">{choice.description}</p>
                      <span className="mt-4 text-sm font-extrabold text-[var(--olive-dark)] group-hover:underline">
                        Começar desafio <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
