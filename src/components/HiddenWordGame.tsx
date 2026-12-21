"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FeedbackPrompt } from "@/components/FeedbackPrompt";
import { GroupNextStep } from "@/components/GroupNextStep";
import { ResultShare } from "@/components/ResultShare";
import { ScriptureReader } from "@/components/ScriptureReader";
import {
  HIDDEN_WORD_HINT_THRESHOLD,
  HIDDEN_WORD_ROUND_SIZE,
  hiddenWordLevels,
  hiddenWords,
  type HiddenWord,
  type HiddenWordLevelId,
} from "@/data/hiddenWords";
import { trackGameEvent } from "@/lib/analytics";
import {
  HIDDEN_WORD_ALPHABET,
  baseLetter,
  isGuessableCharacter,
  isLetterInWord,
  isWordSolved,
  maskWordInText,
} from "@/lib/hiddenWord";

type Phase = "setup" | "playing" | "finished";
type WordResult = { id: string; solved: boolean; mistakes: number; usedHint: boolean };

function shuffle<T>(items: T[]) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}

function buildRound(levelId: HiddenWordLevelId) {
  return shuffle(hiddenWords.filter((item) => item.level === levelId)).slice(0, HIDDEN_WORD_ROUND_SIZE);
}

function getResultMessage(solved: number, total: number) {
  if (solved === total) return "Todas as palavras reveladas! Que tal tentar o próximo nível?";
  if (solved >= total - 1) return "Muito bem! Você revelou quase todas as palavras da rodada.";
  if (solved >= Math.ceil(total / 2)) return "Bom resultado. As passagens de dica ajudam a guardar cada palavra.";
  return "Continue praticando. Cada rodada traz palavras diferentes para descobrir.";
}

function ChanceLamps({ total, remaining }: { total: number; remaining: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`${remaining} de ${total} chances restantes`} role="img">
      {Array.from({ length: total }, (_, index) => {
        const lit = index < remaining;
        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`size-5 transition-opacity duration-300 sm:size-6 ${lit ? "opacity-100" : "opacity-25"}`}
          >
            <path
              d="M12 2.5c2.6 3.1 4.6 5.8 4.6 8.9a4.6 4.6 0 0 1-9.2 0c0-1.6.7-3 1.8-4.4.3 1.3 1 2.1 2 2.4-.6-2.3-.2-4.6.8-6.9Z"
              fill={lit ? "var(--gold)" : "currentColor"}
            />
            <path d="M5 17.5h14l-1.6 3H6.6l-1.6-3Z" fill="currentColor" />
          </svg>
        );
      })}
    </div>
  );
}

export function HiddenWordGame() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [levelId, setLevelId] = useState<HiddenWordLevelId>("facil");
  const [words, setWords] = useState<HiddenWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [guessed, setGuessed] = useState<Set<string>>(new Set());
  const [results, setResults] = useState<WordResult[]>([]);

  const level = hiddenWordLevels.find((item) => item.id === levelId) ?? hiddenWordLevels[0];
  const currentWord = words[currentIndex];
  const mistakes = currentWord
    ? [...guessed].filter((letter) => !isLetterInWord(currentWord.word, letter)).length
    : 0;
  const remaining = Math.max(level.chances - mistakes, 0);
  const solved = currentWord ? isWordSolved(currentWord.word, guessed) : false;
  const lost = remaining === 0 && !solved;
  const wordEnded = solved || lost;
  const showHint = wordEnded || remaining <= HIDDEN_WORD_HINT_THRESHOLD;
  const solvedCount = results.filter((item) => item.solved).length;

  useEffect(() => {
    trackGameEvent("palavra-escondida", "view");
  }, []);

  function startGame(nextLevelId: HiddenWordLevelId = levelId) {
    const nextWords = buildRound(nextLevelId);
    setLevelId(nextLevelId);
    setWords(nextWords);
    setCurrentIndex(0);
    setGuessed(new Set());
    setResults([]);
    setPhase("playing");
    trackGameEvent("palavra-escondida", "start", { level: nextLevelId, words: nextWords.length });
    document.getElementById("jogo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const guessLetter = useCallback(
    (letter: string) => {
      if (!currentWord || wordEnded || guessed.has(letter)) return;
      const nextGuessed = new Set(guessed).add(letter);
      setGuessed(nextGuessed);

      const nextMistakes = [...nextGuessed].filter((item) => !isLetterInWord(currentWord.word, item)).length;
      const nextSolved = isWordSolved(currentWord.word, nextGuessed);
      const nextLost = !nextSolved && nextMistakes >= level.chances;
      if (nextSolved || nextLost) {
        setResults((current) => [
          ...current,
          {
            id: currentWord.id,
            solved: nextSolved,
            mistakes: nextMistakes,
            usedHint: level.chances - nextMistakes <= HIDDEN_WORD_HINT_THRESHOLD,
          },
        ]);
      }
    },
    [currentWord, guessed, level.chances, wordEnded],
  );

  useEffect(() => {
    if (phase !== "playing") return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
      const letter = baseLetter(event.key);
      if (!HIDDEN_WORD_ALPHABET.includes(letter)) return;
      event.preventDefault();
      guessLetter(letter);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, guessLetter]);

  function goToNextWord() {
    if (currentIndex === words.length - 1) {
      trackGameEvent("palavra-escondida", "finish", {
        level: levelId,
        words: words.length,
        solved: solvedCount,
        hints: results.filter((item) => item.usedHint).length,
      });
      setPhase("finished");
      return;
    }
    setCurrentIndex((index) => index + 1);
    setGuessed(new Set());
  }

  if (phase === "setup") {
    return (
      <section id="jogo" className="paper-texture scroll-mt-20 py-12 sm:py-16">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Escolha o nível</span>
            <h2 className="section-title mx-auto">Descubra a palavra, letra por letra.</h2>
            <p className="section-copy mx-auto">
              Cada rodada traz {HIDDEN_WORD_ROUND_SIZE} palavras. Quando restarem {HIDDEN_WORD_HINT_THRESHOLD} chances, uma passagem bíblica aparece como dica.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[...hiddenWordLevels].sort((a, b) => Number(b.id === "natal") - Number(a.id === "natal")).map((item) => (
              <article key={item.id} className={`card flex h-full flex-col !rounded-lg p-6 sm:p-7 ${item.id === "natal" ? "!border-[var(--gold)] ring-2 ring-[var(--gold)]/40" : ""}`}>
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--gold-ink)]">{item.id === "natal" ? "★ Edição especial" : "Nível"}</span>
                <h3 className="mt-3 font-serif text-3xl text-[var(--navy)]">{item.title}</h3>
                <p className="mt-4 flex-1 leading-7 text-[var(--muted)]">{item.description}</p>
                <dl className="mt-6 grid grid-cols-2 border-y border-[var(--border)] py-4 text-sm">
                  <div><dt className="font-bold text-[var(--navy)]">Rodada</dt><dd className="mt-1 text-[var(--muted)]">{HIDDEN_WORD_ROUND_SIZE} palavras</dd></div>
                  <div><dt className="font-bold text-[var(--navy)]">Chances</dt><dd className="mt-1 text-[var(--muted)]">{item.chances} por palavra</dd></div>
                </dl>
                <button type="button" onClick={() => startGame(item.id)} className="button-primary mt-6 self-start">
                  Jogar no {item.title.toLowerCase()} <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (phase === "finished") {
    return (
      <section id="jogo" className="paper-texture scroll-mt-20 py-12 sm:py-16">
        <div className="container-site">
          <div className="card mx-auto max-w-3xl overflow-hidden !rounded-lg text-center">
            <div className="bg-[var(--navy)] px-6 py-8 text-white">
              <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-[var(--gold)]">Rodada concluída · nível {level.title.toLowerCase()}</span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{solvedCount} de {words.length} palavras</h2>
            </div>
            <div className="p-6 sm:p-10">
              <p className="mx-auto max-w-xl text-lg leading-8 text-[var(--muted)]">{getResultMessage(solvedCount, words.length)}</p>
              <ul className="mx-auto mt-6 grid max-w-xl gap-2 text-left">
                {words.map((item) => {
                  const result = results.find((entry) => entry.id === item.id);
                  return (
                    <li key={item.id} className="flex items-center justify-between gap-3 border border-[var(--border)] px-4 py-3">
                      <span>
                        <strong className="font-serif text-xl text-[var(--navy)]">{item.word}</strong>
                        <span className="ml-2 text-sm text-[var(--muted)]">{item.reference}</span>
                      </span>
                      <span className={`text-sm font-bold ${result?.solved ? "text-[var(--success)]" : "text-[var(--danger)]"}`}>
                        {result?.solved ? "Revelada" : "Não revelada"}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <ResultShare
                game="palavra-escondida"
                title="Meu resultado na Palavra Escondida"
                text={`Revelei ${solvedCount} de ${words.length} palavras no nível ${level.title.toLowerCase()} da Palavra Escondida do Bíblia Clube. Tente também!`}
                path="/palavra-escondida"
                eventProperties={{ level: levelId, solved: solvedCount, total: words.length }}
              />
              {levelId === "natal" && (
                <p className="mx-auto mt-6 max-w-xl rounded-2xl border border-[var(--gold)]/50 bg-[var(--gold-soft)] p-4 text-[var(--navy)]">
                  Gostou da edição especial? Tente conquistar a <strong>Estrela de Belém</strong> no{" "}
                  <Link href="/quiz-nascimento-de-jesus" className="font-bold underline underline-offset-4">Quiz do Nascimento de Jesus</Link>.
                </p>
              )}
              <GroupNextStep intro="Use a Palavra Escondida como quebra-gelo do encontro e siga com um roteiro pronto." />
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <button type="button" onClick={() => startGame(levelId)} className="button-primary">{solvedCount < words.length ? "Tentar novamente" : "Jogar novamente"} <span aria-hidden="true">↻</span></button>
                <button type="button" onClick={() => setPhase("setup")} className="button-secondary">Trocar nível</button>
                <Link href="/#jogos" className="button-secondary">Outros jogos</Link>
              </div>
              <FeedbackPrompt game="palavra-escondida" label="palavra_escondida_result" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!currentWord) return null;
  const progress = ((currentIndex + (wordEnded ? 1 : 0)) / words.length) * 100;
  const characters = [...currentWord.word.normalize("NFC").toUpperCase()];

  return (
    <section id="jogo" className="paper-texture scroll-mt-20 py-8 sm:py-12">
      <div className="container-site">
        <div className="card mx-auto max-w-4xl overflow-hidden !rounded-lg">
          <div className="bg-[var(--navy)] px-5 py-6 text-white sm:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4 text-sm">
              <div>
                <strong className="block text-[var(--gold)]">Palavra Escondida · {level.title}</strong>
                <span className="mt-1 block text-white/70">Palavra {currentIndex + 1} de {words.length} · {solvedCount} reveladas</span>
              </div>
              <div className="ml-auto flex flex-col items-end text-right text-white/70">
                <ChanceLamps total={level.chances} remaining={remaining} />
                <span className="mt-1 block" aria-live="polite">{remaining} {remaining === 1 ? "chance" : "chances"}</span>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Progresso da rodada" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
              <div className="h-full rounded-full bg-[var(--gold)] transition-[width] duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="p-5 sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--olive-dark)]">Categoria: {currentWord.category}</p>
            <p className="sr-only" aria-live="polite">
              {characters.map((character) => (isGuessableCharacter(character) && !guessed.has(baseLetter(character)) && !wordEnded ? "lacuna" : character)).join(" ")}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-1.5 sm:gap-2" aria-hidden="true">
              {characters.map((character, index) => {
                const guessable = isGuessableCharacter(character);
                const revealed = !guessable || guessed.has(baseLetter(character));
                const missed = lost && !revealed;
                return (
                  <span
                    key={`${character}-${index}`}
                    className={`grid h-12 w-9 place-items-center border-b-[3px] font-serif text-2xl font-bold sm:h-14 sm:w-11 sm:text-3xl ${
                      missed
                        ? "border-[var(--danger)] text-[var(--danger)]"
                        : solved
                          ? "border-[var(--success)] text-[var(--success)]"
                          : "border-[var(--navy)] text-[var(--navy)]"
                    }`}
                  >
                    {revealed || wordEnded ? character : ""}
                  </span>
                );
              })}
            </div>

            {showHint && !wordEnded ? (
              <div className="mt-7 border-l-2 border-[var(--gold)] bg-[var(--gold-soft)] p-4 sm:p-5" aria-live="polite">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--gold-ink)]">Dica: complete a passagem</p>
                <blockquote className="mt-2 font-serif text-lg leading-8 text-[var(--navy)]">“{maskWordInText(currentWord.hintText, currentWord.word)}”</blockquote>
                <p className="mt-2 text-sm font-bold text-[var(--olive-dark)]">{currentWord.reference}</p>
              </div>
            ) : null}

            {wordEnded ? (
              <div className="mt-7 grid gap-4 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-start">
                <div aria-live="polite" className={`border p-5 ${solved ? "border-[var(--success)]/20 bg-[var(--success-soft)]" : "border-[var(--danger)]/20 bg-[var(--danger-soft)]"}`}>
                  <strong className="text-[var(--navy)]">{solved ? "Palavra revelada!" : `As chances acabaram. A palavra era ${currentWord.word}.`}</strong>
                  <p className="mt-3 leading-7 text-[var(--foreground)]">{currentWord.explanation}</p>
                  <blockquote className="mt-3 font-serif text-lg leading-7 text-[var(--navy)]">“{currentWord.hintText}”</blockquote>
                  <p className="mt-3 text-sm font-bold text-[var(--olive-dark)]">{currentWord.reference}</p>
                  <ScriptureReader reference={currentWord.reference} />
                </div>
                <button type="button" onClick={goToNextWord} className="button-primary order-first w-full sm:order-none">
                  {currentIndex === words.length - 1 ? "Ver resultado" : "Próxima palavra"} <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : (
              <div className="mx-auto mt-8 grid max-w-2xl grid-cols-7 gap-1.5 sm:grid-cols-9 sm:gap-2">
                {HIDDEN_WORD_ALPHABET.map((letter) => {
                  const used = guessed.has(letter);
                  const hit = used && isLetterInWord(currentWord.word, letter);
                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => guessLetter(letter)}
                      disabled={used}
                      aria-label={`Letra ${letter}${used ? (hit ? ", está na palavra" : ", não está na palavra") : ""}`}
                      className={`grid h-11 place-items-center rounded-md border text-base font-extrabold transition sm:h-12 ${
                        hit
                          ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)]"
                          : used
                            ? "border-[var(--border)] bg-[var(--danger-soft)] text-[var(--danger)] opacity-60"
                            : "border-[var(--border)] bg-white text-[var(--navy)] hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            )}
            {!wordEnded ? (
              <p className="mt-5 text-center text-xs leading-5 text-[var(--muted)]">
                Letras com acento ou cedilha são reveladas pela letra base: o A revela Á, Â e Ã; o C revela Ç.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
