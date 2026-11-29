# Auditoria editorial: inventario e respostas - 23/11/2026

## Escopo e limites

- Item 1: inventario das 58 URLs do sitemap publicado, com leitura dirigida de funcao, entrega, promessas e sobreposicoes. Coleta nova de producao, posterior ao commit `21ec561`; nao reutiliza como retrato atual os estados de indexacao de 12/11 ou o inventario de 16/11.
- Item 2: revisao dirigida das 50 perguntas do Quiz Geral, 24 pares da Memoria, 24 personagens do Quem sou eu e seis perguntas do guia para casais: 104 itens. A verificacao automatica de passagens legiveis e separada da analise editorial; ela nao demonstra, sozinha, que toda explicacao esta correta.
- Conferencia adicional do enunciado da pergunta 520, na quarta jornada de Jesus e Evangelhos.
- Correcao local, sem publicacao, exclusao, redirecionamento ou mudanca de indexacao. Arquivos ja modificados antes deste trabalho foram preservados.
- Nao e revisao teologica especializada de todo o acervo, pesquisa de plagio na web, teste presencial, garantia de aprovacao ou acesso aos criterios internos da decisao do Google.

## Criterios usados

Base: [orientacao oficial para preparar paginas para AdSense](https://support.google.com/adsense/answer/7299563?hl=pt-BR): utilidade, contribuicao propria e navegacao clara. Para cada URL, perguntar o que o visitante consegue fazer, se recebe os recursos prometidos e se a funcao difere das outras paginas. Nao usar numero de palavras, trafego ou existencia de foto do autor como nota de aprovacao.

Para os jogos: resposta unica entre as alternativas, coerencia gramatical entre pergunta e respostas, apoio na passagem indicada, explicacao que mostre o detalhe pedido, limites de traducao e possibilidade de reler o aprendizado.

## Evidencias de producao

- 58/58 respostas HTTP 200, com conteudo principal no HTML sem executar JavaScript.
- 58/58 com um H1 e canonical correspondente a propria rota; nenhuma meta robots com `noindex` na coleta.
- Estes sinais nao comprovam indexacao atual, funcionamento de todas as interacoes nem qualidade suficiente para AdSense. A revisao tecnica abrangente continua no item 3 do plano.
- Foram encontrados 44 paragrafos identicos em mais de uma pagina. A repeticao observada inclui resumos de catalogos, exemplos retomados e avisos de uso. Isso nao equivale a 44 paginas duplicadas.
- Guias hoje seleciona por situacao do encontro; Biblioteca permite explorar o acervo inteiro; Materiais entrega recursos A4. A sobreposicao de links e intencional, com funcoes distintas. Nao recomendar consolidacao somente por exibirem os mesmos destinos.
- O guia para casais ja declara os cinco temas compartilhados com os cartoes. O material oferece perguntas abertas e cartoes de preferencias; o guia oferece alternativas, gabarito e observacao. Preservar a transparencia existente, sem prometer duas rodadas inteiramente novas.

Coletor: `tmp/audit-editorial-2026-11-23.mjs`. Evidencia integral: `tmp/editorial-audit-2026-11-23/inventory.json`. JavaScript desativado e terceiros bloqueados durante a coleta para nao gerar atividade falsa nos relatorios.

## Decisao por URL

M = manter a funcao publicada; nao significa pagina perfeita. A = melhorar, com ajuste local neste lote. Resultado: **55 M, 3 A, nenhuma consolidacao ou retirada recomendada neste lote**.

| URL | Decisao | Entrega e justificativa |
| --- | --- | --- |
| `/` | M | Entrada para jogos, recursos e planejador. Preservar a vitrine aprovada. |
| `/modo-grupo` | M | Equipes, rebote, tempo e placar; funcao distinta do quiz individual. Links contextuais ao guia de grupos e a folha de pontuacao sao oportunidade futura, nao falta de conteudo por si so. |
| `/desafios-por-tema` | M | Escolha por habilidade: situar, comparar e reconhecer. Nao e mais apenas uma lista sem orientacao. |
| `/ligue-os-pares` | M | Associacoes em seis temas, com exemplos explicados. |
| `/complete-a-frase` | M | Reconhecimento de passagem e conferencia contextual. |
| `/quem-sou-eu` | M | Deducao por pistas; duas jornadas com 24 personagens. |
| `/jogo-da-memoria-biblico` | A | Contextualizar 12 notas genericas, esclarecer adaptacao de linguagem e permitir reler os pares depois da rodada. |
| `/dinamicas-para-celulas` | M | Catalogo de atividades com publico, duracao e destinos proprios. |
| `/biblioteca` | M | Acervo abrangente, incluindo artigos, guias, jogos e materiais. Repetir os resumos dos destinos e adequado a funcao de catalogo. |
| `/materiais` | M | Seis recursos A4, com promessa explicita de impressao ou PDF pelo navegador; nao promete download de arquivo inexistente. |
| `/monte-seu-encontro` | M | Planejador por contexto, com roteiro de exemplo publico. |
| `/guias` | M | Selecao por situacao de uso e encaminhamento para a Biblioteca completa. |
| `/guias/como-usar-quiz-biblico-em-celulas` | M | Cinco perguntas e plano curto de 20 minutos; diferente do encontro completo de 60 minutos. |
| `/guias/dinamicas-biblicas-para-jovens` | M | Oficina de leitura, ordem de cenas e conferencia, com adaptacoes de ritmo. |
| `/guias/jogos-biblicos-para-grupos` | M | Comparacao de formatos, tamanhos de grupo e rodada pronta. |
| `/guias/quiz-biblico-para-casais` | M | Seis perguntas conferiveis, observacoes complementares e plano de 15 minutos para tres perguntas; sobreposicao com cartoes declarada. |
| `/guias/como-conduzir-uma-celula-participativa` | M | Papeis e sete situacoes concretas de facilitacao. |
| `/guias/ideias-para-estudo-biblico-em-grupo` | M | Metodo de leitura aplicado a Bartimeu e cronograma. |
| `/sobre` | M | Identidade e responsabilidade do projeto sem inventar equipe ou especialistas. |
| `/como-produzimos-conteudos` | M | Fontes, uso de IA e limites da revisao explicitados. Nao substituir por biografias ficticias. |
| `/contato` | M | Canal de contato e instrucao para relatar erro; extensao curta e adequada a funcao. |
| `/politica-de-privacidade` | M | Transparencia sobre dados; conformidade da implementacao ainda exige verificacao tecnica separada. |
| `/termos-de-uso` | M | Regras de uso, progresso local e limites; nao expandir artificialmente. |
| `/quiz-biblico` | A | Corrigir cobertura da referencia 529. Registrar concentracao de perguntas de organizacao na primeira jornada para decisao de produto. |
| `/quiz-biblico/antigo-testamento` | M | Recorte narrativo e quatro jornadas; nao aumentar texto por padrao. |
| `/quiz-biblico/jesus-e-evangelhos` | A | Ajustar a pergunta 520 para pedir uma acao, coerente com as alternativas existentes. |
| `/quiz-biblico/personagens-biblicos` | M | Recorte de parentescos, funcoes e acoes; links para modalidades relacionadas. |
| `/quiz-biblico/mulheres-da-biblia` | M | Recorte explicito de acoes e relacoes, distinto de apenas listar nomes. |
| `/quiz-biblico/parabolas-de-jesus` | M | Leitura das historias e de suas explicacoes, diferente do conjunto dos Evangelhos. |
| `/quiz-biblico/lugares-da-biblia` | M | Recorte geografico, destinos e deslocamentos. |
| `/quiz-biblico/igreja-primitiva` | M | Inicio das comunidades e viagens; conexao existente ao plano de Atos. |
| `/dinamicas-para-celulas/verdade-ou-pressao` | M | Quatro cenas ficticias para conferir combinados de jogo. |
| `/dinamicas-para-celulas/escuta-que-aproxima` | M | Escuta e resumo numa rodada curta, com exemplo e extensao opcional. |
| `/dinamicas-para-celulas/pontes-de-gratidao` | M | Bilhetes, leitura e roteiro aplicavel. |
| `/dinamicas-para-celulas/planejar-juntos` | M | Oficina de decisoes e plano de 20 minutos; funcao diferente do planejador automatico. |
| `/dinamicas-para-celulas/casa-que-cresce` | M | Preparacao de leitura familiar com perguntas e participacao voluntaria. |
| `/dinamicas-para-celulas/amizades-que-edificam` | M | Comparacao de quatro atitudes ficticias e producao de nova fala. |
| `/dinamicas-para-celulas/digital-com-proposito` | M | Revisao de convite ficticio, sem exigir acesso a perfis ou envio real. |
| `/dinamicas-para-celulas/maos-que-servem` | M | Teste cooperativo de instrucoes com materiais e correcao observavel. |
| `/dinamicas-para-celulas/uma-mesa-muitas-historias` | M | Perguntas prontas de integracao e hospitalidade. |
| `/dinamicas-para-celulas/boas-novas-em-uma-frase` | M | Distingue texto, detalhe nao informado e aplicacao, com tarefa completa. |
| `/biblioteca/como-montar-uma-noite-de-jogos-biblicos` | M | Kit e sequencia de 75 minutos, incluindo alternativa sem internet. |
| `/biblioteca/roteiro-completo-de-celula-em-60-minutos` | M | Cronograma e exemplos prontos para executar, nao apenas dicas. |
| `/biblioteca/como-incluir-pessoas-timidas-e-visitantes` | M | Frases, escolhas e atividade de baixa exposicao. |
| `/biblioteca/culto-domestico-com-criancas` | M | Leitura e sequencia de 15 minutos, com apoio ao adulto. |
| `/biblioteca/quiz-para-escola-biblica-dominical` | M | Revisao de aula com perguntas e gabarito comentado. |
| `/biblioteca/jogos-biblicos-sem-impressao` | M | Sete formatos e combinacao pronta, utilidade diferente de oferecer o jogo digital. |
| `/biblioteca/como-adaptar-uma-dinamica-por-idade` | M | Variacoes concretas de uma atividade, em vez de recomendacao generica por idade. |
| `/biblioteca/plano-de-quatro-encontros-em-marcos` | M | Quatro sessoes com recortes e apoio; ja conectado aos quizzes pertinentes. |
| `/biblioteca/plano-de-leitura-de-atos-com-jogos` | M | Seis etapas com perguntas e cronogramas; diferente do teste de conhecimentos de Atos. |
| `/biblioteca/como-transformar-respostas-erradas-em-aprendizado` | M | Metodo de correcao, exemplo completo e pausa de conferencia. |
| `/biblioteca/como-preparar-um-encontro-para-jovens` | M | Plano completo, quatro cenas e minirrodada cooperativa; escopo diferente do guia de atividade. |
| `/materiais/cartoes-de-perguntas` | M | Cartoes recreativos e desafios com gabarito separado. |
| `/materiais/folha-de-pontuacao` | M | Grade de seis equipes, exemplo de soma e regras; nao precisa virar artigo longo. |
| `/materiais/checklist-do-lider` | M | Doze verificacoes e acoes para pendencias, ligadas a um caso de jogos. |
| `/materiais/roteiro-de-encontro` | M | Modelo preenchivel e exemplo, diferente de gerar um plano automaticamente. |
| `/materiais/cartoes-para-casais` | M | Dezoito cartoes; cinco temas biblicos compartilhados com o guia e declarados como tal. |
| `/materiais/plano-familiar-semanal` | M | Sete leituras independentes com apoio de resposta. |

## Correcao das respostas e da experiencia de conferencia

1. **Pergunta 529, Quiz Geral J4:** a resposta Porta das Ovelhas ja estava correta. A explicacao dizia que as tres outras portas constam no capitulo, mas a leitura oferecida cobria apenas os versiculos 1-3. Acrescentados 3:13-15, cobrindo Vale e Fonte sem carregar o capitulo todo. Nao muda resposta, pontuacao ou progresso.
2. **Pergunta 520, Jesus e Evangelhos J4:** o enunciado pedia "a quem", enquanto as alternativas eram acoes. Agora pergunta o que Jesus orientou os homens a fazer. Preservadas as alternativas e a resposta; apoio em Lucas 17:11-16.
3. **Memoria, 12 pares Verso e referencia:** as notas agora explicam um detalhe identificavel da passagem e seu contexto imediato. Exemplos: as duas imagens do Salmo 119:105; a pergunta de Tome antes de Joao 14:6; o contraste de Proverbios 17:22; a ligacao entre 1 Joao 4:19 e o amor ao irmao em 4:20-21.
4. **Redacao dos trechos:** descricao e nota editorial esclarecem linguagem simplificada. Retirada a afirmacao generica de que todas as cartas seriam transcricao de conteudo em dominio publico. Nao se afirma que as frases de diferentes redacoes correspondem literalmente a uma unica edicao.
5. **Memoria, resultado:** a ultima explicacao desaparecia com a transicao para o resultado depois de 650 ms; as anteriores eram substituidas a cada jogada. Um bloco nativo recolhido permite reler somente os pares daquela rodada, incluindo o ultimo. Botoes de nova rodada e troca de modo permanecem antes dele.

## Decisao pendente de produto: primeira jornada do Quiz Geral

- 11 de 14 perguntas tratam de organizacao, quantidade ou classificacao: IDs 2, 11, 19, 20, 21, 22, 23, 24, 26, 43 e 44.
- As respostas sao validas no recorte declarado; a primeira jornada, porem, varia pouco o tipo de desafio. Isso e uma oportunidade de experiencia, nao uma violacao AdSense comprovada.
- Proposta: substituir parte dessas perguntas por observacao de acoes e cenas, mantendo uma introducao de organizacao e sem criar outra jornada so para aumentar volume. Conferir alternativas, passagens e duplicidades contra os 326 itens antes de aplicar.
- Nao implementado neste lote: escolher a nova composicao com o responsavel, pois altera o conjunto que as pessoas ja conhecem e exige cuidado com progresso salvo. Nao atribuir a queda de repeticao no Analytics a esse fator sem teste.

## Verificacao e conclusao

- Novos testes em `scripts/test-editorial-quality.mjs`: 104 referencias resolvidas sem truncamento/aviso; notas da Memoria com fonte identificada; cobertura de Neemias; coerencia da pergunta sobre os dez homens. Incluidos no comando `npm test`.
- A verificacao estrutural das 326 perguntas, duplicidades e demais recursos continua em `npm run content:check`; nao confundir esse resultado com revisao semantica humana de 326 perguntas.
- O teste visual local dos dois modos da Memoria esta em `tmp/test-memory-editorial-2026-11-23.mjs`; evidencias em `tmp/editorial-audit-2026-11-23/screenshots/`.
- Resultado final local: 77 testes passaram; validacao estrutural de conteudo e TypeScript passaram; lint de `src` e `scripts` passou. O comando de lint da pasta inteira tambem percorre antigos builds dentro de `tmp` e apresenta erros nesses artefatos; nao foi declarado como aprovado nem foram removidos arquivos antigos para mascara-lo.
- Compilacao de producao com Webpack concluida numa copia isolada do commit publicado mais os arquivos deste lote, sem as alteracoes antigas da home, privacidade e trilhas. Memoria testada em 390x844 e 1366x900, com seis pares em cada modo, sem erro de execucao ou rolagem horizontal.
- Nao ha, nesta coleta, fundamento para retirar automaticamente paginas institucionais ou catalogos. A entrega principal ja vai alem de texto generico; o trabalho deste lote e tornar a conferencia mais precisa e acessivel, nao criar aparencia de volume.
- Antes de nova solicitacao, ainda faltam os itens tecnicos 3 e 4 do plano, incluindo consentimento/publicidade. Este documento nao declara o site aprovado ou garante a proxima decisao.
