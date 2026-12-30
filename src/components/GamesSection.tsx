import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";

const games: Array<{
  title: string;
  description: string;
  href: string;
  action: string;
  image: string;
  imageAlt: string;
  mostVisited?: boolean;
  isNew?: boolean;
  special?: boolean;
}> = [
  {
    title: "Quiz de Ano Novo",
    description: "12 perguntas sobre recomeços na Bíblia. Acerte todas e ganhe a conquista Novo Começo.",
    href: "/quiz-de-ano-novo",
    isNew: true,
    special: true,
    action: "Jogar agora",
    image: "/images/games/quiz-ano-novo-amanhecer.webp",
    imageAlt: "Ilustração do sol nascendo atrás das colinas, com um caminho até o horizonte",
  },
  {
    title: "Quiz bíblico",
    description: "Teste seus conhecimentos com perguntas e respostas sobre a Bíblia.",
    href: "/quiz-biblico",
    mostVisited: true,
    action: "Jogar agora",
    image: "/images/games/quiz-tablet-real.webp",
    imageAlt: "Quiz bíblico aberto em um tablet ao lado de uma Bíblia",
  },
  {
    title: "Quem sou eu?",
    description: "Descubra personagens bíblicos usando o menor número possível de pistas.",
    href: "/quem-sou-eu",
    mostVisited: true,
    action: "Descobrir personagens",
    image: "/images/games/quem-sou-eu-silhuetas.webp",
    imageAlt: "Silhuetas de personagens bíblicos cercadas por pontos de interrogação",
  },
  {
    title: "Jogo da memória",
    description: "Vire as cartas, encontre os pares e memorize símbolos bíblicos.",
    href: "/jogo-da-memoria-biblico",
    mostVisited: true,
    action: "Jogar agora",
    image: "/images/games/jogo-memoria-projecao.webp",
    imageAlt: "Apresentador conduzindo um jogo da memória bíblico projetado para um grupo",
  },
  {
    title: "Quebra-cabeça",
    description: "Monte ilustrações de objetos bíblicos em três níveis de dificuldade.",
    href: "/quebra-cabeca-biblico",
    isNew: true,
    action: "Montar agora",
    image: "/images/games/quebra-cabeca-capa.webp",
    imageAlt: "Ilustração da arca de Noé dividida em peças de quebra-cabeça, com algumas peças ainda fora do lugar",
  },
  {
    title: "Ligue os pares",
    description: "Encontre relações e aprenda enquanto conecta cada par.",
    href: "/ligue-os-pares",
    action: "Jogar agora",
    image: "/images/editorial/criancas-jogando-com-biblia-tablet.webp",
    imageAlt: "Crianças relacionando cartas em uma mesa com Bíblia e tablet",
  },
  {
    title: "Dinâmicas para células",
    description: "Atividades para fortalecer relacionamentos e aprender em grupo.",
    href: "/dinamicas-para-celulas",
    action: "Ver dinâmicas",
    image: "/images/editorial/casal-encontro-noturno.webp",
    imageAlt: "Casal conduzindo uma conversa bíblica com oito adultos à mesa em um encontro noturno",
  },
  {
    title: "Desafios por tema",
    description: "Explore assuntos bíblicos em jornadas organizadas por tema.",
    href: "/desafios-por-tema",
    action: "Ver desafios",
    image: "/images/games/desafios-temas-postits-natural.webp",
    imageAlt: "Post-its escritos à mão com os oito temas dos desafios bíblicos",
  },
  {
    title: "Complete a frase",
    description: "Complete passagens e exercite sua memória bíblica de forma leve.",
    href: "/complete-a-frase",
    action: "Jogar agora",
    image: "/images/games/complete-frase-celular-jardim-mesa-branca.webp",
    imageAlt: "Pessoa jogando Complete a frase no celular em uma mesa branca de jardim",
  },
  {
    title: "Palavra escondida",
    description: "Descubra palavras da Bíblia letra por letra, com um versículo como dica.",
    href: "/palavra-escondida",
    isNew: true,
    action: "Jogar agora",
    image: "/images/games/palavra-escondida-letras.webp",
    imageAlt: "Ilustração do jogo Palavra Escondida com letras reveladas e lâmpadas de chances",
  },
  {
    title: "Modo grupo",
    description: "Forme equipes, acompanhe os pontos e jogue no mesmo ambiente.",
    href: "/modo-grupo",
    action: "Jogar em grupo",
    image: "/images/games/modo-grupo-placar.webp",
    imageAlt: "Placar ilustrativo de duas equipes em um laptop, ao lado de uma Bíblia aberta",
  },
  {
    title: "Quiz do Nascimento",
    description: "12 perguntas sobre o nascimento de Jesus. Acerte todas e ganhe a Estrela de Belém.",
    href: "/quiz-nascimento-de-jesus",
    action: "Jogar agora",
    image: "/images/games/quiz-nascimento-estrela-belem.webp",
    imageAlt: "Ilustração de uma estrela brilhando sobre a cidade de Belém à noite",
  },
];

export function GamesSection() {
  return (
    <section id="jogos" className="scroll-mt-20 bg-white py-14 lg:py-16">
      <div className="mx-auto w-[calc(100%_-_2rem)] max-w-[1260px] max-sm:w-[calc(100%_-_1.25rem)]">
        <ScrollReveal>
          <div className="grid items-end gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow">Jogos em destaque</span>
              <h2 className="mt-3 max-w-2xl font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.08] text-[var(--navy)]">
                Escolha uma forma de aprender brincando.
              </h2>
            </div>
            <div className="max-w-xl text-sm leading-7 text-[var(--muted)] lg:justify-self-end">
              <p>Nossos jogos são gratuitos, rápidos e feitos para diferentes idades.</p>
              <p>Jogue sozinho, em família, com crianças, na célula ou com seu grupo.</p>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {games.map((game) => (
            <article
              key={game.title}
              className={`group h-full overflow-hidden rounded-lg border transition ${
                game.special
                  ? "border-[var(--navy)] bg-[var(--navy)]"
                  : "border-[var(--border)] bg-[var(--background)]"
              } duration-300 hover:-translate-y-0.5 hover:border-[var(--gold)] hover:shadow-[0_16px_38px_rgba(37,50,43,0.08)]`}
            >
              <div className="flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={game.image}
                    alt={game.imageAlt}
                    fill
                    sizes="(max-width: 639px) calc(100vw - 22px), (max-width: 1023px) calc(50vw - 26px), (max-width: 1279px) calc(33.333vw - 24px), 301px"
                    className="object-cover transition duration-500 group-hover:scale-[1.025]"
                  />
                  {game.mostVisited && (
                    <span className="absolute left-2 top-2 isolate inline-flex items-center px-4 py-1.5 font-serif text-sm font-bold text-[#36250d] drop-shadow-[0_2px_2px_rgba(0,0,0,0.4)]">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#a86e22_0%,#e0a849_8%,#f9df98_17%,#ffe8a5_50%,#efc363_84%,#aa7026_100%)] [clip-path:polygon(3%_0,97%_0,95%_23%,100%_50%,95%_77%,97%_100%,3%_100%,5%_77%,0_50%,5%_23%)]"
                      />
                      <span aria-hidden="true" className="absolute inset-x-3 inset-y-0.5 border-y border-[#916020]/60" />
                      Em destaque
                    </span>
                  )}
                  {game.isNew && (
                    <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] shadow-[0_4px_12px_rgba(0,0,0,0.25)] ${game.special ? "bg-[var(--gold)] text-[var(--navy)]" : "bg-[var(--navy)] text-[var(--gold)]"}`}>
                      Novo
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className={`font-serif text-xl leading-tight ${game.special ? "text-white" : "text-[var(--navy)]"}`}>{game.title}</h3>
                  <p className={`mt-2 flex-1 text-sm leading-6 ${game.special ? "text-white/80" : "text-[var(--muted)]"}`}>{game.description}</p>
                  <Link
                    href={game.href}
                    className={`mt-4 inline-flex items-center gap-2 text-sm font-extrabold no-underline transition ${
                      game.special
                        ? "text-[var(--gold)] group-hover:text-white"
                        : "text-[var(--olive-dark)] group-hover:text-[var(--navy)]"
                    }`}
                  >
                    {game.action} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
