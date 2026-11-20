import type { Metadata } from "next";
import Link from "next/link";
import { InstitutionalPage } from "@/components/InstitutionalPage";
import { feedbackFormUrl } from "@/lib/feedbackForm";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Envie sugestões, relate erros em perguntas ou jogos e tire dúvidas sobre os materiais do Bíblia Clube.",
  alternates: {
    canonical: "/contato",
  },
  openGraph: { title: "Contato", description: "Envie sugestões, relate erros em perguntas ou jogos e tire dúvidas sobre os materiais do Bíblia Clube.", url: "/contato" },
};

export default function ContatoPage() {
  return (
    <InstitutionalPage
      eyebrow="Fale com a gente"
      title="Contato"
      intro="Encontrou uma pergunta que precisa de correção, teve dificuldade em um jogo ou quer sugerir um conteúdo? Entre em contato com o Bíblia Clube."
    >
      <div className="card !bg-[var(--surface-soft)] p-7 sm:p-9">
        <h2>Fale com o projeto</h2>
        <p className="mt-4">Para dúvidas, correções e parcerias, envie um e-mail. O Instagram também reúne as novidades do projeto.</p>
        <div className="mt-5 grid gap-3">
          <a
            href="mailto:bibliaclubeweb@gmail.com"
            className="flex max-w-full items-center gap-3 font-bold text-[var(--navy)] no-underline hover:text-[var(--olive-dark)]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5 shrink-0 text-[var(--gold)]"
            >
              <path
                d="M4.75 6.75h14.5v10.5H4.75V6.75Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="m5.25 7.25 6.75 5 6.75-5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
            <span className="min-w-0 [overflow-wrap:anywhere]">bibliaclubeweb@gmail.com</span>
          </a>
          <a
            href="https://www.instagram.com/bibliaclube.br/"
            target="_blank"
            rel="noreferrer"
            className="flex w-fit items-center gap-3 font-bold text-[var(--navy)] no-underline hover:text-[var(--olive-dark)]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5 text-[var(--gold)]"
            >
              <rect
                x="5"
                y="5"
                width="14"
                height="14"
                rx="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle
                cx="12"
                cy="12"
                r="3.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="16.2" cy="7.8" r="1" fill="currentColor" />
            </svg>
            @bibliaclube.br
          </a>
        </div>
      </div>
      <div>
        <h2>Você pode escrever sobre</h2>
        <ul className="mt-4">
          <li>Sugestões de perguntas e temas.</li>
          <li>Relatos de uso em famílias, células e igrejas.</li>
          <li>Correções ou melhorias no conteúdo.</li>
          <li>Dúvidas sobre roteiros e materiais para imprimir.</li>
          <li>Possíveis parcerias com o projeto.</li>
        </ul>
      </div>
      <div>
        <h2>Como relatar um erro</h2>
        <p className="mt-4">Alguns detalhes ajudam a localizar o problema, sem precisar informar sua identidade:</p>
        <ul className="mt-4">
          <li>O link da página e o nome do jogo; no quiz, informe também o tema e a jornada.</li>
          <li>Se for uma pergunta, copie o enunciado e indique a referência bíblica ou o ponto que merece conferência.</li>
          <li>Se for uma falha de funcionamento, conte o que aconteceu, o que você esperava e se estava no celular ou no computador. Se souber, informe o navegador.</li>
        </ul>
        <p className="mt-4">Uma captura de tela é opcional. Antes de enviar, oculte nomes, e-mails e informações de outras pessoas. Não envie senhas ou documentos.</p>
      </div>
      <div>
        <h2>Avalie a experiência</h2>
        <p className="mt-4">
          Prefere deixar sua opinião em vez de enviar um e-mail? A <a href={feedbackFormUrl} target="_blank" rel="noreferrer">pesquisa de feedback</a> abre em um formulário externo do Google. A participação é opcional; não é preciso respondê-la para jogar ou acessar os materiais.
        </p>
        <p className="mt-4">Para uma solicitação que precise de resposta por e-mail, use o contato acima. Não há atendimento em tempo real nem prazo fixo de resposta.</p>
      </div>
      <div>
        <h2>Privacidade e uso dos conteúdos</h2>
        <p className="mt-4">
          Dúvidas e solicitações sobre seus dados podem ser enviadas ao mesmo e-mail. Consulte a <Link href="/politica-de-privacidade">Política de Privacidade</Link> e os <Link href="/termos-de-uso">Termos de Uso</Link> para conhecer o funcionamento do site e as condições de uso dos materiais.
        </p>
      </div>
    </InstitutionalPage>
  );
}
