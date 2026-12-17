import Link from "next/link";

const groupLinks = [
  {
    href: "/biblioteca/roteiro-completo-de-celula-em-60-minutos",
    label: "Roteiro de célula em 60 minutos",
  },
  { href: "/dinamicas-para-celulas", label: "Dinâmicas para células" },
  { href: "/monte-seu-encontro", label: "Montar um encontro" },
];

type GroupNextStepProps = {
  /** Texto curto que liga o jogo que acabou ao uso em grupo. */
  intro?: string;
};

/**
 * Convite exibido no fim das partidas para levar o jogo ao grupo, ligando os
 * jogos aos roteiros e dinâmicas da Biblioteca.
 */
export function GroupNextStep({
  intro = "Use esta rodada como abertura de um encontro e siga com um roteiro pronto.",
}: GroupNextStepProps) {
  return (
    <section
      aria-label="Leve para o seu grupo"
      className="mx-auto mt-8 max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-5 text-left"
    >
      <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[var(--olive)]">
        Leve para o seu grupo
      </p>
      <p className="mt-2 leading-7 text-[var(--muted)]">{intro}</p>
      <ul className="mt-3 grid gap-1">
        {groupLinks.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex min-h-11 items-center gap-2 font-bold text-[var(--navy)] underline underline-offset-4"
            >
              {item.label} <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
