# Publicacao do lote editorial - 20/11/2026

## Escopo selecionado

- Guias organizados pela situacao do encontro; sete desafios descritos por objetivo.
- Biblioteca com acessos a Guias e Materiais, indice recolhivel no mobile e link correto para os criterios editoriais.
- Destaques dos planos de Marcos e Atos nas tematicas correspondentes, sem repetir os links relacionados.
- Apresentacoes de Personagens e Mulheres da Biblia diferenciadas e interligadas.
- Rotulo dos links do rodape esclarecido; banner de Analytics oculto na impressao.
- Next.js e eslint-config-next atualizados de 16.4.3 para 16.4.6, com lockfile.

## Validacao do conjunto exato

Foi exportado o indice Git para tmp/release-2026-11-20, sem arquivos nao selecionados. As dependencias instaladas foram vinculadas por junction; a fonte da aplicacao e dos testes veio somente do indice.

- content:check aprovado: 326 questoes; sem duplicidades estruturais detectadas.
- 69 testes aprovados no conjunto selecionado. Os dois testes locais da trilha desativada nao foram incluidos nem contabilizados.
- ESLint e TypeScript aprovados.
- Build Next.js 16.4.6 com Webpack aprovado; 66 entradas geradas. Aviso local de raiz inferida devido a copia dentro de tmp; nao exige mudanca da configuracao publicada.
- Chrome headless: home, Guias, Desafios, Biblioteca, plano de Marcos e quizzes Jesus/Evangelhos, Igreja Primitiva e Mulheres, em 375 e 1440 pixels: HTTP 200, uma H1, sem overflow e sem erros de JavaScript.
- Seis links de Guias e sete links de desafios conferidos; indice mobile aberto por Enter e salto para secao-1 confirmado.
- Link de Marcos e link de Atos aparecem uma vez em cada tematica correspondente.
- Banner de Analytics visivel em tela e oculto no modo de impressao.
- Chamadas de terceiros bloqueadas na verificacao local, para nao gerar eventos ou impressoes artificiais.

## Fora deste lote

Faixa de novidades da home, trilha desativada e seus testes, mudanca avulsa da data da politica, backlog anterior, capturas, marketing e auditorias locais permanecem preservados fora do commit. Nao houve reativacao da trilha ou alteracao do jogo.

Os itens seguintes do plano (datas editoriais, CMP, autoria, imagens, paginas curtas e captura de e-mail) nao sao declarados concluidos por esta publicacao. Nenhuma revisao AdSense e solicitada nesta etapa.
