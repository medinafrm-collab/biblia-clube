import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { GameEditorialSection } from "@/components/GameEditorialSection";
import { Header } from "@/components/Header";
import { PuzzleGame } from "@/components/PuzzleGame";
import { MoreGamesLinks } from "@/components/MoreGamesLinks";

export const metadata: Metadata = {
  title: "Quebra-cabeça Bíblico — Grátis Online",
  description:
    "Monte quebra-cabeças de objetos bíblicos, como a arca de Noé e a harpa de Davi, em três níveis de dificuldade.",
  alternates: { canonical: "/quebra-cabeca-biblico" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/quebra-cabeca-biblico",
    title: "Quebra-cabeça Bíblico — Grátis Online",
    description:
      "Monte ilustrações de objetos citados na Bíblia e conheça a passagem de cada um.",
  },
};

export default function BiblePuzzlePage() {
  return (
    <>
      <Header />
      <main>
        <PuzzleGame />
        <GameEditorialSection
          examples={[
            {
              title: "A funda de Davi: o preparo antes do encontro",
              explanation:
                "Em 1 Samuel 17:40, Davi escolhe cinco pedras lisas do ribeiro e as guarda na bolsa de pastor. A ilustração mostra justamente esses elementos: o riacho, as pedras, a bolsa e a funda. Ao terminar a imagem, leia o versículo e peça ao grupo que encontre cada detalhe.",
              reference: "1 Samuel 17:40",
            },
            {
              title: "O vaso do oleiro: uma imagem que ensina",
              explanation:
                "Em Jeremias 18, o profeta observa um vaso que se estraga e é refeito na roda. O objeto ajuda a conversar sobre a passagem sem precisar de explicações longas: o barro continua nas mãos de quem o molda.",
              reference: "Jeremias 18:1-6",
            },
          ]}
          title="Montar a imagem e conhecer a passagem."
          paragraphs={[
            "O Quebra-cabeça Bíblico reúne ilustrações de objetos citados nas Escrituras, como a arca de Noé, a arca da aliança, o templo de Salomão, o vaso do oleiro e a harpa de Davi. As imagens foram desenhadas especialmente para o Bíblia Clube, em estilo ilustrativo, para que cada peça tenha detalhes que ajudem a montar o conjunto.",
            "Há três níveis: fácil, com 9 peças; médio, com 16; e difícil, com 25. Nos dois primeiros, as peças que chegam ao lugar certo recebem uma marcação. Ao completar a imagem, aparece um resumo do objeto, a referência bíblica e um atalho para ler a passagem.",
          ]}
          benefits={[
            "Atenção a cores, formas e detalhes da ilustração.",
            "Paciência e raciocínio para organizar as peças.",
            "Contato com a passagem bíblica em que o objeto aparece.",
          ]}
          groupTips={[
            "Projete o jogo em uma tela e deixe cada pessoa sugerir uma troca.",
            "Com crianças, comece pelo nível fácil e use o botão Ver modelo.",
            "Antes de montar, pergunte quem sabe em que história o objeto aparece.",
            "Ao terminar, leiam juntos a referência indicada.",
          ]}
          sourceNote="cada objeto está associado a uma passagem identificada, que pode ser lida na tradução Almeida de domínio público disponível no site. As ilustrações são interpretações artísticas e não pretendem reproduzir medidas ou detalhes exatos dos objetos descritos."
        />
        <MoreGamesLinks currentPath="/quebra-cabeca-biblico" />
      </main>
      <Footer />
    </>
  );
}
