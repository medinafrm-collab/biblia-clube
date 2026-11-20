import type { Metadata } from "next";
import Link from "next/link";
import { InstitutionalPage } from "@/components/InstitutionalPage";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Condições de uso dos jogos, roteiros e materiais gratuitos do Bíblia Clube, com informações sobre progresso, referências e correções.",
  alternates: { canonical: "/termos-de-uso" },
  openGraph: { title: "Termos de Uso", description: "Condições de uso dos jogos, roteiros e materiais gratuitos do Bíblia Clube, com informações sobre progresso, referências e correções.", url: "/termos-de-uso" },
};

export default function TermosDeUsoPage() {
  return (
    <InstitutionalPage
      eyebrow="Uso responsável"
      title="Termos de Uso"
      intro="Conheça as condições de uso dos jogos, roteiros e materiais disponíveis no Bíblia Clube."
    >
      <div>
        <h2>Finalidade do conteúdo</h2>
        <p className="mt-4">
          O Bíblia Clube oferece conteúdo educativo e recreativo relacionado à
          Bíblia, incluindo quizzes, jogos, dinâmicas, guias e materiais para imprimir. O material busca
          incentivar o aprendizado e a convivência em grupo.
        </p>
      </div>
      <div>
        <h2>Materiais, impressão e compartilhamento</h2>
        <p className="mt-4">
          Os materiais identificados como imprimíveis podem ser impressos ou salvos em PDF pela função de impressão do navegador, para uso pessoal, familiar, educacional e em encontros de igrejas e pequenos grupos. Não é necessário enviar seu e-mail para acessá-los.
        </p>
        <p className="mt-4">
          Você pode compartilhar os links das páginas e seus próprios resultados dos jogos. Ao utilizar os materiais em um encontro, preserve a identificação do Bíblia Clube e os créditos das fontes. Para republicar integralmente os conteúdos, distribuí-los em outro site ou utilizá-los em um produto comercial, entre em contato antes. Fotografias, textos e recursos de terceiros mantêm suas condições próprias de uso; esta página não concede direitos sobre eles.
        </p>
      </div>
      <div>
        <h2>Progresso e funcionamento dos jogos</h2>
        <p className="mt-4">
          Os jogos funcionam no navegador e não exigem uma conta. O quiz pode lembrar progresso e jornadas concluídas naquele navegador, mas esses registros não são sincronizados entre aparelhos. Limpar os dados do site, usar outro navegador ou encerrar uma sessão anônima pode remover ou tornar indisponível esse histórico.
        </p>
        <p className="mt-4">
          Pontuações representam apenas a rodada realizada, não uma avaliação da fé ou da capacidade do participante. Recursos, perguntas e roteiros podem ser corrigidos ou atualizados. O site depende de um navegador compatível e de conexão; não há promessa de funcionamento offline ou de disponibilidade ininterrupta.
        </p>
      </div>
      <div>
        <h2>Uso do site</h2>
        <p className="mt-4">
          Você pode acessar e utilizar os recursos gratuitos para fins
          pessoais, familiares, educacionais e em atividades de igrejas e
          pequenos grupos. Não é permitido usar o site de forma que prejudique
          seu funcionamento ou os demais visitantes.
        </p>
      </div>
      <div>
        <h2>Precisão e interpretações</h2>
        <p className="mt-4">
          Trabalhamos para manter as perguntas e explicações claras e corretas.
          Ainda assim, o conteúdo não substitui estudo aprofundado, orientação
          pastoral ou consulta direta às Escrituras. Diferentes tradições
          cristãs podem apresentar formas distintas de interpretação.
        </p>
        <p className="mt-4">
          Confira as passagens indicadas e leve em conta diferenças entre traduções. Roteiros são sugestões de atividade, não relatos de aplicação presencial nem aconselhamento profissional. Saiba mais sobre <Link href="/como-produzimos-conteudos">como produzimos e revisamos os conteúdos</Link>.
        </p>
      </div>
      <div>
        <h2>Links externos e privacidade</h2>
        <p className="mt-4">
          A pesquisa de feedback e outros links externos levam a serviços de terceiros, sujeitos às políticas desses serviços. Responder à pesquisa é opcional e não libera acesso adicional aos jogos. O uso de dados, métricas e preferências de cookies está descrito na <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
        </p>
      </div>
      <div>
        <h2>Contato e correções</h2>
        <p className="mt-4">
          Para apontar um erro, tirar dúvidas sobre o uso de um material ou conversar sobre permissões, escreva para <a href="mailto:bibliaclubeweb@gmail.com">bibliaclubeweb@gmail.com</a>. A página de <Link href="/contato">Contato</Link> informa quais detalhes ajudam a localizar uma pergunta ou uma falha.
        </p>
      </div>
      <div>
        <h2>Atualizações destes termos</h2>
        <p className="mt-4">
          Estes termos podem ser atualizados para acompanhar mudanças no site,
          aprimorar informações ou atender a requisitos legais. Quando houver
          uma alteração relevante, a data de atualização será indicada nesta
          página.
        </p>
        <p className="mt-4 text-sm">Última atualização: 20 de novembro de 2026.</p>
      </div>
    </InstitutionalPage>
  );
}
