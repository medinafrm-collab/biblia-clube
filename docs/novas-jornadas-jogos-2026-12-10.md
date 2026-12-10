# Novas jornadas nos jogos mais acessados — 10/12/2026

## Critério de escolha

Vercel Web Analytics, produção, 10/11 a 10/12/2026 (limite de 31 dias do plano):

| Página | Visitantes |
| --- | --- |
| /quiz-biblico | 476 |
| /quem-sou-eu | 109 |
| /jogo-da-memoria-biblico | 106 |
| /quiz-biblico/antigo-testamento | 67 (já tinha jornada 4) |
| /quiz-biblico/jesus-e-evangelhos | 53 (já tinha jornada 4) |
| /quiz-biblico/personagens-biblicos | 39 |
| /quiz-biblico/mulheres-da-biblia | 33 |

## O que entrou

- Quiz Geral: jornada 5 (12 perguntas, ids 537-548).
- Quiz Personagens bíblicos: jornada 4 (12 perguntas, ids 549-560).
- Quiz Mulheres da Bíblia: jornada 4 (12 perguntas, ids 561-572).
- Quem sou eu: jornada 3, "Detalhes que revelam" (12 personagens).
- Jogo da memória: modo "Lugar e acontecimento" (12 pares).

Todas as novidades levam o selo "Novo" (no quiz, pelo campo `newJourney` do tema).

## Verificação

- Cada referência foi conferida no texto bíblico usado pelo site (`almeidaLivre.json`).
- As perguntas novas do Quiz Geral não reutilizam versículos de outras perguntas.
- Respostas corretas distribuídas igualmente entre A, B, C e D nas jornadas 3 a 5 (42 cada).
- `npm run check` completo: validação de conteúdo, testes, lint, typecheck e build.
