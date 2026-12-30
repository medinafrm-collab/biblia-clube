import Link from "next/link";

export type MoreGamesLink = {
  href: string;
  title: string;
  description: string;
  badge?: string;
};

export const featuredGameLinks: MoreGamesLink[] = [
  {
    href: "/quiz-de-ano-novo",
    title: "Quiz de Ano Novo",
    description: "12 perguntas sobre recomeços na Bíblia. Acerte todas e ganhe a conquista Novo Começo.",
    badge: "Ano Novo",
  },
  {
    href: "/palavra-escondida",
    title: "Palavra Escondida",
    description: "Descubra palavras da Bíblia letra por letra, com um versículo como dica.",
    badge: "Novo",
  },
  {
    href: "/quebra-cabeca-biblico",
    title: "Quebra-cabeça bíblico",
    description: "Monte ilustrações de objetos bíblicos em três níveis de dificuldade.",
    badge: "Novo",
  },
  {
    href: "/quem-sou-eu",
    title: "Quem sou eu?",
    description: "Descubra personagens bíblicos com o menor número possível de pistas.",
  },
  {
    href: "/quiz-biblico/personagens-biblicos",
    title: "Quiz de personagens bíblicos",
    description: "Relacione nomes, ações e lugares de personagens do Antigo e do Novo Testamento.",
  },
  {
    href: "/quiz-biblico/mulheres-da-biblia",
    title: "Quiz das mulheres da Bíblia",
    description: "Perguntas sobre mulheres das Escrituras, com respostas comentadas.",
  },
  {
    href: "/guias/quiz-biblico-para-casais",
    title: "Quiz bíblico para casais",
    description: "Ideias e perguntas para jogar a dois, com referências.",
  },
  {
    href: "/quiz-nascimento-de-jesus",
    title: "Quiz do Nascimento de Jesus",
    description: "12 perguntas sobre o nascimento de Jesus. Acerte todas e ganhe a Estrela de Belém.",
  },
];

type MoreGamesLinksProps = {
  /** Caminho da página atual, para não sugerir o próprio jogo. */
  currentPath: string;
  title?: string;
  limit?: number;
};

/** Bloco "Continue jogando": liga as páginas mais buscadas aos jogos novos. */
export function MoreGamesLinks({
  currentPath,
  title = "Continue jogando.",
  limit = 4,
}: MoreGamesLinksProps) {
  const items = featuredGameLinks.filter((item) => item.href !== currentPath).slice(0, limit);

  return (
    <section aria-label="Continue jogando" className="border-t border-[var(--border)] bg-[var(--surface-soft)] py-12 sm:py-14">
      <div className="container-site">
        <span className="eyebrow">Mais jogos bíblicos</span>
        <h2 className="section-title">{title}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex h-full flex-col rounded-lg border border-[var(--border)] bg-white p-5 no-underline transition hover:-translate-y-0.5 hover:border-[var(--gold)] hover:shadow-[0_16px_38px_rgba(37,50,43,0.08)]"
            >
              {item.badge && (
                <span className="self-start rounded-full bg-[var(--navy)] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--gold)]">
                  {item.badge}
                </span>
              )}
              <strong className="mt-3 font-serif text-xl leading-tight text-[var(--navy)]">{item.title}</strong>
              <span className="mt-2 flex-1 text-sm leading-6 text-[var(--muted)]">{item.description}</span>
              <span className="mt-4 text-sm font-extrabold text-[var(--olive-dark)]">
                Jogar <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
