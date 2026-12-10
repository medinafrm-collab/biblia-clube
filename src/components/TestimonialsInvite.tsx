import { ScrollReveal } from "./ScrollReveal";

const emailHref =
  "mailto:bibliaclubeweb@gmail.com?subject=Depoimento%20para%20o%20B%C3%ADblia%20Clube";

export function TestimonialsInvite() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-titulo"
      className="bg-white py-12 lg:py-16"
    >
      <div className="container-site">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl rounded-lg border border-[var(--border)] bg-[var(--background)] p-7 text-center sm:p-10">
            <span className="eyebrow">Depoimentos</span>
            <h2
              id="depoimentos-titulo"
              className="mt-3 font-serif text-2xl text-[var(--navy)] sm:text-3xl"
            >
              Conte como você usa o Bíblia Clube
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
              Você jogou o quiz, usou uma dinâmica na célula ou levou um jogo
              para o grupo de jovens? Queremos saber como foi. Envie seu
              depoimento por e-mail ou por mensagem no Instagram.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-[var(--muted)]">
              Se você autorizar, ele poderá ser publicado aqui no site, com o
              seu primeiro nome e a forma como participa (por exemplo, líder de
              jovens ou membro de célula). Sem a sua autorização, nada é
              publicado.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={emailHref} className="button-primary">
                Enviar por e-mail <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://www.instagram.com/bibliaclube.br/"
                target="_blank"
                rel="noreferrer"
                className="button-secondary"
              >
                Mensagem no Instagram
              </a>
            </div>
            <p className="mt-4 text-sm text-[var(--muted)]">
              bibliaclubeweb@gmail.com · @bibliaclube.br
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
