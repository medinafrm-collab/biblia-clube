import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

/**
 * Página do link da bio do Instagram (@bibliaclube.br).
 *
 * O plano Hobby da Vercel não mostra parâmetros UTM, então as visitas vindas
 * do Instagram passam a ser contadas pelas visualizações desta página
 * (/instagram) no Vercel Analytics. Os links levam ?origem=instagram, que
 * aparece no GA4 (page_location) para ver qual jogo foi aberto a partir daqui.
 * A página fica fora do sitemap e não é indexada.
 */
export const metadata: Metadata = {
  title: "Bíblia Clube no Instagram — Jogos da semana",
  description: "Os jogos bíblicos e conteúdos que estão nos posts do @bibliaclube.br, em um só lugar.",
  alternates: { canonical: "/instagram" },
  robots: { index: false, follow: true },
};

const featured = {
  href: "/quiz-nascimento-de-jesus?origem=instagram",
  eyebrow: "Especial de fim de ano",
  title: "Quiz do Nascimento de Jesus",
  description: "12 perguntas sobre o nascimento de Jesus. Acerte todas e ganhe a Estrela de Belém.",
  image: "/images/games/quiz-nascimento-estrela-belem.webp",
  imageAlt: "Ilustração de uma estrela brilhando sobre a cidade de Belém à noite",
};

const links = [
  {
    href: "/biblioteca/encontro-especial-de-fim-de-ano-com-lucas-2?origem=instagram",
    title: "Encontro Especial de Fim de Ano",
    description: "Roteiro de 60 minutos com Lucas 2 para a célula ou a família.",
    badge: "Novo",
  },
  {
    href: "/palavra-escondida?origem=instagram#jogo",
    title: "Palavra Escondida",
    description: "O jogo dos posts da semana, agora com edição especial de fim de ano.",
    badge: "Novo",
  },
  {
    href: "/quebra-cabeca-biblico?origem=instagram",
    title: "Quebra-cabeça bíblico",
    description: "Monte ilustrações de objetos da Bíblia em três níveis.",
    badge: "Novo",
  },
  {
    href: "/quiz-biblico?origem=instagram",
    title: "Quiz bíblico",
    description: "O jogo mais jogado do site, com temas e jornadas.",
  },
  {
    href: "/quem-sou-eu?origem=instagram",
    title: "Quem sou eu?",
    description: "Descubra personagens bíblicos com o menor número de pistas.",
  },
  {
    href: "/biblioteca/roteiro-completo-de-celula-em-60-minutos?origem=instagram",
    title: "Roteiro de célula em 60 minutos",
    description: "Um encontro completo, pronto para usar no seu grupo.",
  },
  {
    href: "/#depoimentos",
    title: "Deixe seu depoimento",
    description: "Conte como você usa o Bíblia Clube.",
  },
];

export default function InstagramLinksPage() {
  return (
    <>
      <Header />
      <main className="paper-texture">
        <section className="container-site max-w-xl py-10 sm:py-14">
          <div className="text-center">
            <span className="eyebrow">@bibliaclube.br</span>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-[var(--navy)]">
              Os jogos dos nossos posts
            </h1>
            <p className="mt-3 leading-7 text-[var(--muted)]">Grátis, sem cadastro e feitos para jogar no celular.</p>
          </div>

          <Link
            href={featured.href}
            className="group mt-8 block overflow-hidden rounded-2xl border-2 border-[var(--gold)] bg-[var(--navy)] text-white no-underline shadow-[0_16px_38px_rgba(23,60,77,0.25)]"
          >
            <div className="relative aspect-[16/9]">
              <Image src={featured.image} alt={featured.imageAlt} fill priority sizes="(max-width: 640px) 100vw, 576px" className="object-cover" />
            </div>
            <div className="p-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-[var(--gold)]">★ {featured.eyebrow}</span>
              <strong className="mt-2 block font-serif text-2xl">{featured.title}</strong>
              <span className="mt-1 block text-sm leading-6 text-white/80">{featured.description}</span>
              <span className="mt-3 inline-flex text-sm font-extrabold text-[var(--gold)]">
                Jogar agora <span className="ml-1" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>

          <ul className="mt-4 grid gap-3">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-white px-5 py-4 no-underline transition hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                >
                  <span>
                    <strong className="flex items-center gap-2 font-serif text-xl text-[var(--navy)]">
                      {item.title}
                      {item.badge && (
                        <span className="rounded-full bg-[var(--navy)] px-2 py-0.5 font-sans text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-[var(--gold)]">
                          {item.badge}
                        </span>
                      )}
                    </strong>
                    <span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{item.description}</span>
                  </span>
                  <span aria-hidden="true" className="text-xl text-[var(--olive-dark)]">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
