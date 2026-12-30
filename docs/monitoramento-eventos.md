# Monitoramento: eventos e configuração do GA4

Atualizado em 10/12/2026.

## Quem mede o quê

- **Vercel Web Analytics**: visitas de todos os visitantes (sem cookies). Use para volume, origem do tráfego, páginas e dispositivos. No plano Hobby ele não mostra eventos personalizados, por isso o site não envia mais eventos para a Vercel.
- **Google Analytics 4** (`G-4YDMW2FM81`): comportamento de quem aceitou cookies. Use para taxas de início e conclusão, níveis, leitura e cliques. Vai sempre mostrar menos pessoas que a Vercel.
- **Speed Insights**: desempenho das páginas.

## Catálogo de eventos (GA4)

### Jogos (`src/lib/analytics.ts`, `trackGameEvent`)

| Evento | Quando | Parâmetros principais |
| --- | --- | --- |
| `game_view` | Jogo aberto | `game` |
| `game_start` | Partida iniciada | `game` e, conforme o jogo, `topic`, `journey`, `difficulty`, `level`, `theme`, `mode`, `questions` |
| `game_finish` | Partida concluída | `game` e, conforme o jogo, `score`, `percentage`, `correct`, `total`, `seconds`, `moves`, `mistakes`, `hints` |
| `game_share` | Resultado compartilhado | `game`, `method` |
| `game_feedback_open` | Abriu o formulário de opinião | `game` |
| `game_topic_select`, `game_journey_select`, `game_resume` | Escolhas no Quiz | `game`, `topic`, `journey` |

Valores de `game`: `quiz`, `modo-grupo`, `ligue-os-pares`, `jogo-da-memoria`, `complete-a-frase`, `quem-sou-eu`, `quebra-cabeca`, `palavra-escondida`, `quiz-natal`, `quiz-ano-novo`.

No `quiz-natal` e no `quiz-ano-novo`, `game_finish` e `game_share` levam também `perfect` (true quando acertou as 12 perguntas e ganhou a conquista). Em `game_share`, `method` pode ser `native_image`, `native`, `download`, `image_download`, `whatsapp` ou `clipboard`.

## Instagram

O link da bio deve apontar para `https://www.bibliaclube.com.br/instagram`. No Vercel Analytics, as visualizações de `/instagram` mostram quantas pessoas vieram pelo perfil (o navegador do Instagram costuma esconder a origem e o plano Hobby não mostra UTM). Os links dessa página levam `?origem=instagram`, visível no GA4 em "Local da página".

### Navegação (`src/lib/siteEvents.ts`, `trackSiteEvent`)

| Evento | Quando | Parâmetros |
| --- | --- | --- |
| `article_read` | Rolou 75% de um artigo, guia, dinâmica ou material | `page_path`, `content_type`, `percent_scrolled`, `engaged_seconds` |
| `scripture_open` | Abriu uma passagem no leitor bíblico | `reference`, `page_path` |
| `material_print` | Abriu a janela de impressão (botão ou Ctrl+P) | `page_path`, `content_type` |
| `home_link_click` | Clicou num link interno da Home | `link_path`, `link_text`, `section` |
| `outbound_click` | Clicou num link para fora do site ou de e-mail | `page_path`, `link_domain`, `link_url`, `section` |

Valores de `content_type`: `home`, `artigo`, `guia`, `dinamica`, `material`, `quiz-tema`, `jogo`, `outro`.

### Outros já existentes

`home_quiz_click` (botão principal da Home), `app_interest_view`, `app_interest_dismiss`, `app_interest_vote`, `quiz_feedback_*` (diálogo de opinião do Quiz).

Regra para eventos novos: adicionar o nome em `SiteEventName` e uma linha nesta tabela. Nunca enviar respostas, nomes, e-mails ou texto digitado pelo visitante.

## Passo a passo no painel do GA4 (sem código, ~30 min)

1. **Dimensões personalizadas.** Admin > Exibição de dados > Definições personalizadas > Criar dimensão personalizada. Escopo "Evento". Crie uma para cada parâmetro: `game`, `topic`, `journey`, `difficulty`, `level`, `theme`, `mode`, `content_type`, `section`, `link_path`, `link_domain`, `reference`. Para números que você quer somar ou tirar média (`score`, `percentage`, `seconds`, `hints`, `engaged_seconds`), use "Criar métrica personalizada". O GA4 gratuito permite até 50 dimensões e 50 métricas por propriedade. Os dados só aparecem a partir do dia da criação.
2. **Eventos-chave.** Admin > Exibição de dados > Eventos. Depois que `game_finish`, `game_share` e `article_read` aparecerem na lista (até 24 h após o primeiro disparo), ative a estrela "Marcar como evento-chave".
3. **Search Console.** Admin > Links de produtos > Links do Search Console > Vincular. Mostra quais buscas no Google trazem visitas para cada página.
4. **Tráfego interno.** Admin > Fluxos de dados > (o fluxo do site) > Configurar definições da tag > Definir tráfego interno: crie uma regra com o seu IP. Depois, em Admin > Exibição de dados > Filtros de dados, mude o filtro "Internal Traffic" de "Teste" para "Ativo".
5. **Retenção de dados.** Admin > Coleta e modificação de dados > Retenção de dados: mude para 14 meses, para comparar com o ano anterior.
6. **Funil por jogo.** Explorar > Exploração de funil. Etapas: `game_view` → `game_start` → `game_finish` → `game_share`. Detalhamento pela dimensão `game`. Mostra em que etapa cada jogo perde gente.
7. **Leitura.** Explorar > Formato livre. Linhas: `page_path` (ou "Caminho da página"), filtro evento = `article_read`. Coloque ao lado as visualizações da página para ver a proporção de quem lê até o fim.

Para conferir se os eventos chegam: Admin > DebugView, ou Relatórios > Tempo real, depois de aceitar os cookies no site.
