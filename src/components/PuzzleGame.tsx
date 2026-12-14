"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { FeedbackPrompt } from "@/components/FeedbackPrompt";
import { GroupNextStep } from "@/components/GroupNextStep";
import { ResultShare } from "@/components/ResultShare";
import { ScriptureReader } from "@/components/ScriptureReader";
import {
  puzzleDifficulties,
  puzzleImages,
  type PuzzleDifficulty,
  type PuzzleImage,
} from "@/data/puzzleImages";
import { trackGameEvent } from "@/lib/analytics";

type Phase = "setup" | "playing" | "finished";

const SURPRISE_ID = "surpresa";

function shuffleBoard(size: number) {
  const total = size * size;
  const maxInPlace = Math.max(1, Math.floor(total / 8));

  for (;;) {
    const order = Array.from({ length: total }, (_, index) => index);
    for (let index = order.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [order[index], order[randomIndex]] = [order[randomIndex], order[index]];
    }
    const inPlace = order.filter((piece, position) => piece === position).length;
    if (inPlace <= maxInPlace && inPlace < total) return order;
  }
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function findDifficulty(id: PuzzleDifficulty) {
  return puzzleDifficulties.find((item) => item.id === id) ?? puzzleDifficulties[0];
}

function findImage(id: string) {
  return puzzleImages.find((item) => item.id === id) ?? puzzleImages[0];
}

function pieceStyle(image: PuzzleImage, piece: number, size: number): CSSProperties {
  const row = Math.floor(piece / size);
  const column = piece % size;
  const step = 100 / (size - 1);
  return {
    backgroundImage: `url(${image.image})`,
    backgroundSize: `${size * 100}% ${size * 100}%`,
    backgroundPosition: `${column * step}% ${row * step}%`,
  };
}

export function PuzzleGame() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [choiceId, setChoiceId] = useState<string>(puzzleImages[0].id);
  const [imageId, setImageId] = useState<string>(puzzleImages[0].id);
  const [difficulty, setDifficulty] = useState<PuzzleDifficulty>("easy");
  const [order, setOrder] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [message, setMessage] = useState("Toque em duas peças para trocá-las de lugar.");
  const dragFromRef = useRef<number | null>(null);
  const finishTimeoutRef = useRef<number | null>(null);
  const hasStartedFromQuiz = useRef(false);

  const image = useMemo(() => findImage(imageId), [imageId]);
  const level = useMemo(() => findDifficulty(difficulty), [difficulty]);
  const size = level.grid;
  const total = size * size;
  const inPlace = order.filter((piece, position) => piece === position).length;
  const progress = total ? (inPlace / total) * 100 : 0;
  const showPlacementHints = difficulty !== "hard";

  useEffect(() => {
    if (phase !== "playing") return;
    const timer = window.setInterval(() => setSeconds((current) => current + 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    trackGameEvent("quebra-cabeca", "view");
    return () => {
      if (finishTimeoutRef.current) window.clearTimeout(finishTimeoutRef.current);
    };
  }, []);

  function startGame(nextImageId = choiceId, nextDifficulty = difficulty) {
    if (finishTimeoutRef.current) window.clearTimeout(finishTimeoutRef.current);
    const resolvedImageId =
      nextImageId === SURPRISE_ID
        ? puzzleImages[Math.floor(Math.random() * puzzleImages.length)].id
        : nextImageId;
    const nextLevel = findDifficulty(nextDifficulty);

    setImageId(resolvedImageId);
    setDifficulty(nextDifficulty);
    setOrder(shuffleBoard(nextLevel.grid));
    setSelected(null);
    setMoves(0);
    setSeconds(0);
    setShowPreview(false);
    setMessage("Toque em duas peças para trocá-las de lugar.");
    setPhase("playing");
    window.scrollTo({ top: 0 });

    const fromQuizResult =
      !hasStartedFromQuiz.current &&
      new URLSearchParams(window.location.search).get("origem") === "quiz_resultado";
    if (fromQuizResult) hasStartedFromQuiz.current = true;
    trackGameEvent("quebra-cabeca", "start", {
      image: resolvedImageId,
      difficulty: nextDifficulty,
      pieces: nextLevel.grid * nextLevel.grid,
      ...(fromQuizResult ? { source: "quiz_resultado" } : {}),
    });
  }

  function swapPieces(from: number, to: number) {
    if (phase !== "playing" || from === to) return;
    const nextOrder = [...order];
    [nextOrder[from], nextOrder[to]] = [nextOrder[to], nextOrder[from]];
    const nextMoves = moves + 1;

    setOrder(nextOrder);
    setSelected(null);
    setMoves(nextMoves);

    const solved = nextOrder.every((piece, position) => piece === position);
    if (solved) {
      setMessage("Imagem completa!");
      trackGameEvent("quebra-cabeca", "finish", {
        image: image.id,
        difficulty,
        pieces: total,
        moves: nextMoves,
        seconds,
      });
      finishTimeoutRef.current = window.setTimeout(() => {
        setPhase("finished");
        window.scrollTo({ top: 0 });
      }, 700);
      return;
    }

    const placed = [nextOrder[from] === from, nextOrder[to] === to].filter(Boolean).length;
    if (showPlacementHints && placed > 0) {
      setMessage(placed === 2 ? "Ótimo! Duas peças no lugar certo." : "Uma peça foi para o lugar certo.");
    } else {
      setMessage("Peças trocadas. Continue montando a imagem.");
    }
  }

  function choosePiece(position: number) {
    if (phase !== "playing") return;
    if (selected === null) {
      setSelected(position);
      setMessage("Peça selecionada. Agora toque no lugar para onde ela deve ir.");
      return;
    }
    if (selected === position) {
      setSelected(null);
      setMessage("Seleção cancelada.");
      return;
    }
    swapPieces(selected, position);
  }

  function nextImage() {
    const currentIndex = puzzleImages.findIndex((item) => item.id === image.id);
    const next = puzzleImages[(currentIndex + 1) % puzzleImages.length];
    setChoiceId(next.id);
    startGame(next.id, difficulty);
  }

  if (phase === "setup") {
    return (
      <section className="paper-texture min-h-[calc(100vh-5rem)] py-12 sm:py-16">
        <div className="container-site">
          <div className="mx-auto max-w-4xl text-center">
            <span className="eyebrow">Novo jogo</span>
            <h1 className="section-title mx-auto">
              Quebra-cabeça bíblico para montar e descobrir.
            </h1>
            <p className="section-copy mx-auto">
              Monte ilustrações de objetos citados na Bíblia, como a arca de
              Noé, a harpa de Davi e o candelabro do tabernáculo. Ao completar
              a imagem, conheça a passagem em que o objeto aparece.
            </p>
          </div>

          <div className="card mx-auto mt-10 max-w-5xl !rounded-lg p-6 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-[1fr_18rem]">
              <div>
                <h2 className="font-serif text-2xl text-[var(--navy)]">
                  1. Escolha a imagem
                </h2>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                  {puzzleImages.map((item) => {
                    const active = item.id === choiceId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setChoiceId(item.id)}
                        className={`overflow-hidden rounded-lg border-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)] ${
                          active
                            ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                            : "border-[var(--border)] bg-white text-[var(--navy)] hover:border-[var(--gold)]"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt=""
                          width={300}
                          height={300}
                          unoptimized
                          className="aspect-square w-full object-cover"
                        />
                        <span className="block px-3 py-2 text-sm font-bold leading-5">
                          {item.title}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    aria-pressed={choiceId === SURPRISE_ID}
                    onClick={() => setChoiceId(SURPRISE_ID)}
                    className={`flex flex-col overflow-hidden rounded-lg border-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)] ${
                      choiceId === SURPRISE_ID
                        ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                        : "border-[var(--border)] bg-white text-[var(--navy)] hover:border-[var(--gold)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="grid aspect-square w-full place-items-center bg-[var(--gold-soft)] font-serif text-6xl text-[var(--gold-ink)]"
                    >
                      ?
                    </span>
                    <span className="block px-3 py-2 text-sm font-bold leading-5">
                      Surpresa
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[var(--navy)]">
                  2. Defina a dificuldade
                </h2>
                <div className="mt-5 grid gap-3">
                  {puzzleDifficulties.map((option) => {
                    const active = option.id === difficulty;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDifficulty(option.id)}
                        className={`rounded-lg border px-5 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)] ${
                          active
                            ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--olive-dark)]"
                            : "border-[var(--border)] bg-white text-[var(--muted)] hover:border-[var(--gold)]"
                        }`}
                      >
                        <strong className="block text-sm font-extrabold">
                          {option.label} · {option.grid}×{option.grid}
                        </strong>
                        <span className="mt-1 block text-xs leading-5">
                          {option.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => startGame()}
                  className="button-primary mt-7 w-full"
                >
                  Começar jogo <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (phase === "finished") {
    return (
      <section className="paper-texture min-h-[calc(100vh-5rem)] py-12 sm:py-16">
        <div className="container-site">
          <div className="card mx-auto max-w-3xl overflow-hidden !rounded-lg">
            <div className="bg-[var(--navy)] px-6 py-8 text-center text-white">
              <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-[var(--gold)]">
                Imagem completa
              </span>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl">{image.title}</h1>
            </div>
            <div className="p-7 sm:p-10">
              <div className="grid items-center gap-7 sm:grid-cols-[minmax(0,15rem)_1fr]">
                <Image
                  src={image.image}
                  alt={image.alt}
                  width={600}
                  height={600}
                  unoptimized
                  className="mx-auto aspect-square w-full max-w-60 rounded-lg border border-[var(--border)]"
                />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--olive-dark)]">
                    {image.reference}
                  </p>
                  <p className="mt-3 font-serif text-xl leading-8 text-[var(--navy)]">
                    {image.summary}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{image.detail}</p>
                  <div className="mt-4">
                    <ScriptureReader reference={image.reference} />
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-8 grid max-w-xl gap-3 text-center sm:grid-cols-3">
                <div className="flex min-h-28 min-w-0 flex-col items-center justify-center rounded-lg border border-[var(--border)] p-4">
                  <strong className="block font-serif text-3xl text-[var(--navy)]">{moves}</strong>
                  <span className="mt-1 block text-sm text-[var(--muted)]">trocas</span>
                </div>
                <div className="flex min-h-28 min-w-0 flex-col items-center justify-center rounded-lg border border-[var(--border)] p-4">
                  <strong className="block font-serif text-3xl text-[var(--navy)]">{formatTime(seconds)}</strong>
                  <span className="mt-1 block text-sm text-[var(--muted)]">tempo</span>
                </div>
                <div className="flex min-h-28 min-w-0 flex-col items-center justify-center rounded-lg border border-[var(--border)] p-4">
                  <strong className="block font-serif text-2xl text-[var(--navy)]">{level.label}</strong>
                  <span className="mt-1 block text-sm text-[var(--muted)]">{total} peças</span>
                </div>
              </div>

              <ResultShare
                game="quebra-cabeca"
                title="Meu resultado no Quebra-cabeça Bíblico"
                text={`Montei o quebra-cabeça "${image.title}" (${level.label}, ${total} peças) no Bíblia Clube com ${moves} trocas em ${formatTime(seconds)}. Tente também!`}
                path="/quebra-cabeca-biblico"
                eventProperties={{ image: image.id, difficulty, pieces: total, moves, seconds }}
              />
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                <button type="button" onClick={nextImage} className="button-primary">
                  Próxima imagem <span aria-hidden="true">→</span>
                </button>
                <button type="button" onClick={() => startGame(image.id, difficulty)} className="button-secondary">
                  Jogar novamente
                </button>
                <button type="button" onClick={() => setPhase("setup")} className="button-secondary">
                  Trocar imagem ou nível
                </button>
                <Link href="/#jogos" className="button-secondary">
                  Ver outros jogos
                </Link>
              </div>
              <GroupNextStep />
              <FeedbackPrompt game="quebra-cabeca" label="quebra_cabeca_result" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="paper-texture min-h-[calc(100vh-5rem)] py-8 sm:py-12">
      <div className="container-site">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="card !rounded-lg p-4 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow">Quebra-cabeça · {level.label}</span>
                  <h1 className="mt-3 font-serif text-3xl text-[var(--navy)] sm:text-4xl">
                    {image.title}
                  </h1>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-pressed={showPreview}
                    onClick={() => setShowPreview((current) => !current)}
                    className="button-secondary !min-h-11 !px-4"
                  >
                    {showPreview ? "Ocultar modelo" : "Ver modelo"}
                  </button>
                  <button
                    type="button"
                    onClick={() => startGame(image.id, difficulty)}
                    className="button-secondary !min-h-11 !px-4"
                  >
                    Embaralhar
                  </button>
                </div>
              </div>

              <div
                className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--border)]"
                role="progressbar"
                aria-label="Peças no lugar certo"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
              >
                <div
                  className="h-full rounded-full bg-[var(--gold)] transition-[width] duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="relative mx-auto mt-5 w-full max-w-[min(36rem,calc(100vh-14rem))] min-w-[16rem]">
                <div
                  role="grid"
                  aria-label={`Tabuleiro com ${total} peças da imagem ${image.title}`}
                  className="grid aspect-square w-full touch-manipulation select-none gap-[2px] overflow-hidden rounded-lg border-2 border-[var(--navy)] bg-[var(--navy)]"
                  style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
                >
                  {order.map((piece, position) => {
                    const isSelected = selected === position;
                    const isCorrect = piece === position;
                    const row = Math.floor(position / size) + 1;
                    const column = (position % size) + 1;
                    return (
                      <button
                        key={piece}
                        type="button"
                        role="gridcell"
                        draggable
                        onDragStart={(event) => {
                          dragFromRef.current = position;
                          event.dataTransfer.effectAllowed = "move";
                        }}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                          event.preventDefault();
                          if (dragFromRef.current !== null) swapPieces(dragFromRef.current, position);
                          dragFromRef.current = null;
                        }}
                        onClick={() => choosePiece(position)}
                        aria-selected={isSelected}
                        aria-label={`Peça na linha ${row}, coluna ${column}${
                          showPlacementHints && isCorrect ? ", no lugar certo" : ""
                        }`}
                        className={`relative aspect-square bg-no-repeat transition focus-visible:z-10 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[var(--gold)] ${
                          isSelected ? "z-10 scale-[0.94] shadow-[0_0_0_4px_var(--gold)]" : "hover:brightness-110"
                        }`}
                        style={pieceStyle(image, piece, size)}
                      >
                        {showPlacementHints && isCorrect && !isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1 right-1 grid size-5 place-items-center rounded-full bg-[var(--success)] text-[0.65rem] font-black text-white shadow"
                          >
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {showPreview && (
                  <button
                    type="button"
                    onClick={() => setShowPreview(false)}
                    className="absolute inset-0 overflow-hidden rounded-lg border-2 border-[var(--gold)]"
                  >
                    <Image
                      src={image.image}
                      alt={image.alt}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-[rgba(23,60,77,0.85)] px-3 py-2 text-sm font-bold text-white">
                      Modelo da imagem. Toque para voltar ao jogo.
                    </span>
                  </button>
                )}
              </div>
            </div>

            <aside className="card h-fit !rounded-lg p-6">
              <h2 className="font-serif text-2xl text-[var(--navy)]">Rodada</h2>
              <Image
                src={image.image}
                alt=""
                width={300}
                height={300}
                unoptimized
                className="mt-5 hidden aspect-square w-full rounded-lg border border-[var(--border)] lg:block"
              />
              <dl className="mt-5 grid grid-cols-3 gap-4 lg:grid-cols-1">
                <div className="border-b border-[var(--border)] pb-4">
                  <dt className="text-sm font-bold text-[var(--muted)]">Trocas</dt>
                  <dd className="mt-1 font-serif text-3xl text-[var(--navy)]">{moves}</dd>
                </div>
                <div className="border-b border-[var(--border)] pb-4">
                  <dt className="text-sm font-bold text-[var(--muted)]">Tempo</dt>
                  <dd className="mt-1 font-serif text-3xl text-[var(--navy)]">{formatTime(seconds)}</dd>
                </div>
                <div className="border-b border-[var(--border)] pb-4 lg:border-0">
                  <dt className="text-sm font-bold text-[var(--muted)]">No lugar</dt>
                  <dd className="mt-1 font-serif text-3xl text-[var(--navy)]">
                    {inPlace}/{total}
                  </dd>
                </div>
              </dl>
              <p aria-live="polite" className="mt-4 text-sm leading-6 text-[var(--muted)]">
                {message}
              </p>
              <button
                type="button"
                onClick={() => setPhase("setup")}
                className="button-secondary mt-6 w-full"
              >
                Trocar imagem ou nível
              </button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
