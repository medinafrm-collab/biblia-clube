# Quiz Geral e cores - 28/11/2026

## Escopo local

- Mantidas 14 perguntas na primeira jornada e as demais jornadas/tematicas sem alteracao de conteudo.
- Quatro perguntas de organizacao: 2, 11, 23, 43. Seis de cenas/personagens: 12, 19, 21, 22, 26, 44. Quatro de ensinamentos: 9, 20, 24, 25.
- Oito substituicoes: pomba e folha de oliveira; perdao no Pai Nosso; sarca ardente; harpa de Davi; escuta em Tiago; resposta branda; mantos e ramos na entrada em Jerusalem; acolhimento das criancas.
- Perguntas diretas e sem exigencia de cronologia, nomes raros ou interpretacao especializada. Dificuldade introdutoria pretendida por revisao editorial, nao comprovada por experimento com usuarios.
- Teste compara enunciados e versiculos das oito substituicoes contra os demais itens dos 326 quizzes. Nao ha repeticao de enunciado ou versiculo nessa comparacao; nao significa ausencia de personagens ou assuntos compartilhados.

## Visual

- Decisao posterior de 28/11: cores experimentais revertidas a pedido do responsavel. Quiz.tsx voltou a paleta anterior; perguntas, testes e protecao de progresso mantidos. Os detalhes abaixo registram apenas o experimento descartado.

- Somente Quiz.tsx: azul-petroleo #205565 no cabecalho e selecoes; letras das alternativas com #eaf3f5; titulo de tema no cabecalho #f0ce86.
- Fundo branco, progresso dourado, correcoes verde/vermelho, botoes de continuidade e estrutura preservados.
- Contraste calculado: branco/azul 8,24:1; dourado claro/azul 5,44:1; azul/fundo das letras 7,31:1. Nao e auditoria integral de acessibilidade.

## Progresso

- Revisao de conteudo 2 somente para Geral 1. Salvamentos incompletos anteriores dessa jornada sao descartados ao ler, impedindo misturar pontuacao de perguntas substituidas.
- Salvamentos novos recebem revisao automaticamente. Outras jornadas continuam aceitando salvamentos antigos. Historico de conclusoes preservado.

## Validacao

- 80 testes passaram; validacao estrutural de conteudo, TypeScript e lint dos arquivos afetados passaram.
- Navegador local em 1366x900 e 390x844: cores e selecao conferidas; acerto e feedback verde observados; rodada completa 14 perguntas, resultado 5/14 no teste funcional e passagem para jornada 2.
- Medicoes mobile sem overflow horizontal: scrollWidth 375, innerWidth 390. Console sem erros/avisos capturados; log de erro do servidor vazio.
- Servidor local na porta 3100. Sem publicacao em producao e sem nova compilacao de producao neste lote.
