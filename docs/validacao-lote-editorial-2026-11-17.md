# Validação do lote editorial - 17/11/2026

Escopo: alterações locais de Desafios por tema, Guias, Biblioteca e rodapé, destaques dos planos de Marcos e Atos, apresentação de Personagens e Mulheres da Bíblia, índice mobile dos artigos e impressão sem banner de cookies.

## Evidências

- Validação de conteúdo: 326 perguntas, sem duplicidades estruturais detectadas.
- Testes unitários/regressão: 71 aprovados.
- ESLint e TypeScript: aprovados.
- Chrome local: oito rotas em 320, 375, 768, 1024, 1280 e 1440 pixels; HTTP 200, canonical esperado, uma H1, sem overflow de página, headings cortados, imagens ausentes ou erros de console.
- Índice mobile de Marcos: abertura com Enter e salto ao primeiro encontro funcionando.
- Seis links de Guias e sete links de desafios preservados.
- Planos de Marcos e Atos: um link editorial em cada página temática, sem duplicação.
- Prévia A4 dos seis materiais foi conferida no passo anterior; banner de cookies removido da impressão.

## Correção encontrada no fechamento

Next.js 16.4.3 foi sinalizado pelo build e pelo npm audit com dois avisos moderados de cache:

- GHSA-mfr8-8qww-v76h
- GHSA-vc7v-qv4w-wrv8

Não foram encontradas referências a unstable_cache, use cache ou cacheComponents no código examinado. Isso não substitui a atualização.

Atualizados Next.js e eslint-config-next para a linha 16.4.6, com lockfile. npm audit --omit=dev retornou zero vulnerabilidades; os testes, lint e TypeScript foram repetidos. Build local de produção concluído com Webpack, sem erro.

## Limites

Não é garantia de aprovação no AdSense. Não houve deploy, pedido de revisão ou nova solicitação de indexação. A chegada de quiz_memory_click e de eventos da Jornada 4 ao GA4 continua sem confirmação no relatório consultado. O diretório de trabalho contém rascunhos anteriores que devem ser excluídos do próximo commit de publicação, sem apagá-los.
