import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const title = "Guias para jogos e células";
const description =
  "Escolha um guia pelo encontro que vai conduzir: um quiz de 20 minutos, uma atividade para jovens, uma rodada em casal ou um estudo bíblico em grupo.";

const guides = [
  {
    title: "Como usar quiz bíblico em células",
    description:
      "Conduza um quiz em 20 minutos e reserve tempo para conferir uma resposta na Bíblia junto com o grupo.",
    href: "/guias/como-usar-quiz-biblico-em-celulas",
    situation: "Tenho 20 minutos",
  },
  {
    title: "Dinâmicas bíblicas para jovens",
    description:
      "Uma oficina cooperativa em Lucas 19 para encontrar informações, ordenar cenas e conferir afirmações com consulta livre.",
    href: "/guias/dinamicas-biblicas-para-jovens",
    situation: "Vou reunir um grupo de jovens",
  },
  {
    title: "Jogos bíblicos para grupos",
    description:
      "Compare opções para quebrar o gelo, revisar um tema ou jogar em equipes. Veja o que muda entre um grupo de 12 e um de 30 pessoas.",
    href: "/guias/jogos-biblicos-para-grupos",
    situation: "Preciso escolher um jogo para o grupo",
  },
  {
    title: "Quiz bíblico para casais",
    description:
      "Seis perguntas sobre personagens, lugares e acontecimentos para jogar em dupla e conferir as referências juntos.",
    href: "/guias/quiz-biblico-para-casais",
    situation: "Quero jogar em casal",
  },
  {
    title: "Como conduzir uma célula participativa",
    description:
      "Distribua papéis e descubra como agir quando poucos falam, alguém domina a conversa ou o grupo perde o foco.",
    href: "/guias/como-conduzir-uma-celula-participativa",
    situation: "Quero envolver mais pessoas",
  },
  {
    title: "Ideias para estudo bíblico em grupo",
    description:
      "Organize a leitura e a conversa em quatro etapas, com um exemplo sobre Bartimeu e um cronograma para o encontro.",
    href: "/guias/ideias-para-estudo-biblico-em-grupo",
    situation: "Vou conduzir um estudo bíblico",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/guias",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/guias",
    title: `${title} | Bíblia Clube`,
    description,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  inLanguage: "pt-BR",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: guides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.title,
      url: `https://www.bibliaclube.com.br${guide.href}`,
    })),
  },
};

export default function GuidesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <section className="paper-texture border-b border-[var(--border)] py-16 sm:py-20">
          <div className="container-site">
            <nav
              aria-label="Navegação estrutural"
              className="flex flex-wrap gap-2 text-sm text-[var(--muted)]"
            >
              <Link href="/" className="font-bold text-[var(--navy)] no-underline">
                Início
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/biblioteca" className="font-bold text-[var(--navy)] no-underline">
                Biblioteca
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Guias</span>
            </nav>

            <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-center">
              <div>
                <span className="eyebrow">Guias da Biblioteca</span>
                <h1 className="display-title mt-5 max-w-4xl text-[clamp(2.7rem,5vw,4.25rem)] text-[var(--navy)]">
                  Guias para jogos, células e estudos em grupo.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  Tem pouco tempo, vai reunir jovens ou precisa dar espaço para
                  mais pessoas na conversa? Encontre um guia da Biblioteca para
                  a situação do seu próximo encontro.
                </p>
                <Link href="/biblioteca" className="button-secondary mt-8">
                  Explorar toda a Biblioteca
                </Link>
              </div>

              <figure className="relative mb-3 mr-3">
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 left-3 top-3 rounded-lg border border-[var(--gold)] opacity-40"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src="/images/editorial/grupo-estudo-mesa-preta.webp"
                    alt="Grupo de diferentes idades reunido para preparar e conversar sobre um estudo bíblico"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20" aria-labelledby="guide-options">
          <div className="container-site">
            <h2 id="guide-options" className="section-title">Qual é a situação do seu encontro?</h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide) => (
                <li key={guide.href}>
                  <Link
                    href={guide.href}
                    className="flex h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--background)] p-6 no-underline transition hover:-translate-y-0.5 hover:border-[var(--gold)] hover:shadow-[0_18px_45px_rgba(37,50,43,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)]"
                  >
                    <span className="text-xs font-extrabold uppercase leading-5 text-[var(--olive-dark)]">
                      {guide.situation}
                    </span>
                    <h3 className="mt-5 font-serif text-2xl leading-tight text-[var(--navy)]">
                      {guide.title}
                    </h3>
                    <p className="mt-4 flex-1 leading-7 text-[var(--muted)]">
                      {guide.description}
                    </p>
                    <span className="mt-6 inline-flex gap-2 text-sm font-extrabold text-[var(--olive-dark)]">
                      Ler guia <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
