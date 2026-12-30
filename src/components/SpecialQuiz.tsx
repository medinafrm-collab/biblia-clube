"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FeedbackPrompt } from "@/components/FeedbackPrompt";
import { GroupNextStep } from "@/components/GroupNextStep";
import { ResultShare } from "@/components/ResultShare";
import { ScriptureReader } from "@/components/ScriptureReader";
import { specialQuizzes, type SpecialQuizConfig, type SpecialQuizId } from "@/data/specialQuizzes";
import { trackGameEvent } from "@/lib/analytics";

const SITE_HOST = "bibliaclube.com.br";

type ShareStatus = "idle" | "shared" | "copied" | "downloaded" | "error";

function drawStar(
  context: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  points = 8,
) {
  context.beginPath();
  for (let index = 0; index < points * 2; index += 1) {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = (Math.PI / points) * index - Math.PI / 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.closePath();
}

function wrapText(context: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Estrela sobre a silhueta de Belém (Quiz do Nascimento). */
function drawBethlehem(context: CanvasRenderingContext2D, width: number, height: number, ground: string) {
  // Brilho e estrela principal.
  const glow = context.createRadialGradient(540, 360, 10, 540, 360, 320);
  glow.addColorStop(0, "rgba(249, 223, 152, 0.55)");
  glow.addColorStop(1, "rgba(249, 223, 152, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, width, 760);

  const starFill = context.createLinearGradient(440, 240, 640, 480);
  starFill.addColorStop(0, "#ffe8a5");
  starFill.addColorStop(0.5, "#e0a849");
  starFill.addColorStop(1, "#f9df98");
  context.fillStyle = starFill;
  drawStar(context, 540, 360, 150, 46);
  context.fill();

  // Silhueta de Belém.
  context.fillStyle = ground;
  context.beginPath();
  context.moveTo(0, 820);
  context.quadraticCurveTo(270, 740, 540, 800);
  context.quadraticCurveTo(810, 860, 1080, 780);
  context.lineTo(1080, height);
  context.lineTo(0, height);
  context.closePath();
  context.fill();
  for (const [x, w, h] of [
    [150, 90, 90],
    [250, 70, 130],
    [700, 110, 100],
    [830, 80, 140],
  ] as const) {
    context.fillRect(x, 800 - h + 40, w, h);
  }
  context.beginPath();
  context.arc(285, 710, 35, Math.PI, 0);
  context.fill();
}

/** Sol nascendo atrás das colinas (Quiz de Ano Novo). */
function drawSunrise(context: CanvasRenderingContext2D, width: number, height: number, ground: string) {
  const glow = context.createRadialGradient(540, 700, 40, 540, 700, 560);
  glow.addColorStop(0, "rgba(255, 224, 150, 0.85)");
  glow.addColorStop(1, "rgba(255, 224, 150, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, width, 1000);

  context.strokeStyle = "rgba(255, 232, 165, 0.7)";
  context.lineWidth = 10;
  context.lineCap = "round";
  for (let index = 0; index < 13; index += 1) {
    const angle = Math.PI + (Math.PI / 12) * index;
    context.beginPath();
    context.moveTo(540 + Math.cos(angle) * 230, 720 + Math.sin(angle) * 230);
    context.lineTo(540 + Math.cos(angle) * 310, 720 + Math.sin(angle) * 310);
    context.stroke();
  }

  context.fillStyle = "#ffe8a5";
  context.beginPath();
  context.arc(540, 720, 180, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = ground;
  context.beginPath();
  context.moveTo(0, 740);
  context.quadraticCurveTo(300, 690, 560, 770);
  context.quadraticCurveTo(820, 840, 1080, 730);
  context.lineTo(1080, height);
  context.lineTo(0, height);
  context.closePath();
  context.fill();
}

/** Desenha a imagem da conquista (1080×1350, formato de post e stories). */
function drawAchievementImage(quiz: SpecialQuizConfig, name: string): Promise<Blob> {
  const { badge } = quiz;
  const total = quiz.questions.length;
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new Error("Canvas indisponível"));

  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, badge.sky[0]);
  sky.addColorStop(badge.scene === "amanhecer" ? 0.3 : 0.65, badge.sky[1]);
  sky.addColorStop(badge.scene === "amanhecer" ? 0.6 : 1, badge.sky[2]);
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  // Pequenas estrelas fixas (posições determinísticas para a imagem ser estável).
  context.fillStyle = "rgba(255, 244, 214, 0.75)";
  for (let index = 0; index < 70; index += 1) {
    const x = (index * 397) % width;
    const y = (index * 211) % 760;
    const size = 1.5 + ((index * 7) % 3);
    context.beginPath();
    context.arc(x, y, size, 0, Math.PI * 2);
    context.fill();
  }

  if (badge.scene === "estrela") drawBethlehem(context, width, height, badge.ground);
  else drawSunrise(context, width, height, badge.ground);

  context.textAlign = "center";
  context.fillStyle = "#c6a35d";
  context.font = "700 34px Arial, sans-serif";
  context.fillText("CONQUISTA ESPECIAL", 540, 905);

  context.fillStyle = "#ffffff";
  context.font = "700 84px Georgia, 'Times New Roman', serif";
  context.fillText(badge.name, 540, 1000);

  context.font = "400 40px Arial, sans-serif";
  context.fillStyle = "rgba(255, 255, 255, 0.86)";
  const trimmedName = name.trim().slice(0, 40);
  const line = trimmedName
    ? `${trimmedName} acertou ${total} de ${total} no ${quiz.name}`
    : `${total} de ${total} acertos no ${quiz.name}`;
  wrapText(context, line, 860).forEach((text, index) => {
    context.fillText(text, 540, 1075 + index * 52);
  });

  context.fillStyle = "#c6a35d";
  context.font = "700 36px Arial, sans-serif";
  context.fillText(`Bíblia Clube · ${SITE_HOST}`, 540, 1280);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Falha ao gerar imagem"))), "image/png");
  });
}

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand("copy");
  textArea.remove();
  if (!copied) throw new Error("Copy failed");
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function PerfectScoreCelebration({ quiz, onRestart }: { quiz: SpecialQuizConfig; onRestart: () => void }) {
  const { badge, game } = quiz;
  const total = quiz.questions.length;
  const [name, setName] = useState("");
  const [status, setStatus] = useState<ShareStatus>("idle");
  const [busy, setBusy] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const shareText = `Ganhei ${badge.withArticle}: acertei ${total} de ${total} perguntas no ${quiz.name} do Bíblia Clube! Será que você consegue também?`;

  function shareUrl() {
    return new URL(`${quiz.path}?origem=conquista`, window.location.origin).toString();
  }

  async function shareAchievement() {
    setBusy(true);
    setStatus("idle");
    try {
      const url = shareUrl();
      const blob = await drawAchievementImage(quiz, name);
      const file = new File([blob], badge.filename, { type: "image/png" });

      if (navigator.share) {
        try {
          if (navigator.canShare?.({ files: [file] })) {
            await navigator.share({ files: [file], title: badge.name, text: `${shareText}\n\n${url}` });
            trackGameEvent(game, "share", { method: "native_image", perfect: true });
          } else {
            await navigator.share({ title: badge.name, text: shareText, url });
            trackGameEvent(game, "share", { method: "native", perfect: true });
          }
          setStatus("shared");
          return;
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") return;
        }
      }

      downloadBlob(blob, badge.filename);
      await copyText(`${shareText}\n\n${url}`).catch(() => undefined);
      setStatus("downloaded");
      trackGameEvent(game, "share", { method: "download", perfect: true });
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  }

  async function downloadImage() {
    setBusy(true);
    try {
      const blob = await drawAchievementImage(quiz, name);
      downloadBlob(blob, badge.filename);
      setStatus("downloaded");
      trackGameEvent(game, "share", { method: "image_download", perfect: true });
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  }

  async function copyInvite() {
    try {
      await copyText(`${shareText}\n\n${shareUrl()}`);
      setStatus("copied");
      trackGameEvent(game, "share", { method: "clipboard", perfect: true });
    } catch {
      setStatus("error");
    }
  }

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${shareText}\n\nhttps://www.${SITE_HOST}${quiz.path}?origem=whatsapp`,
  )}`;

  return (
    <div className="christmas-celebration relative overflow-hidden text-center">
      <div className={`relative ${badge.headerClass} px-6 pb-10 pt-12 text-white sm:px-12`}>
        <div aria-hidden="true" className="christmas-sparkles pointer-events-none absolute inset-0">
          {Array.from({ length: 18 }, (_, index) => (
            <span
              key={index}
              style={{
                left: `${(index * 53) % 100}%`,
                top: `${(index * 37) % 70}%`,
                animationDelay: `${(index % 6) * 0.35}s`,
              }}
            />
          ))}
        </div>
        <div aria-hidden="true" className="christmas-badge relative mx-auto grid size-36 place-items-center">
          <svg viewBox="0 0 120 120" className="size-full drop-shadow-[0_0_28px_rgba(249,223,152,0.65)]">
            <defs>
              <linearGradient id="estrela-ouro" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffe8a5" />
                <stop offset="50%" stopColor="#e0a849" />
                <stop offset="100%" stopColor="#f9df98" />
              </linearGradient>
            </defs>
            {badge.scene === "estrela" ? (
              <path
                d="M60 4 69 42 103 26 79 54 116 60 79 66 103 94 69 78 60 116 51 78 17 94 41 66 4 60 41 54 17 26 51 42Z"
                fill="url(#estrela-ouro)"
              />
            ) : (
              <g fill="url(#estrela-ouro)" stroke="#f9df98" strokeLinecap="round" strokeWidth="5">
                <path d="M28 82a32 32 0 0 1 64 0Z" stroke="none" />
                <path d="M60 38V20M29 51 16 38M91 51l13-13M18 80H4M102 80h14M22 98h76M40 110h40" />
              </g>
            )}
          </svg>
        </div>
        <p className="relative mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--gold)]">
          Conquista especial desbloqueada
        </p>
        <h3 ref={headingRef} tabIndex={-1} className="relative mt-3 font-serif text-4xl sm:text-5xl">
          {badge.name}
        </h3>
        <p className="relative mx-auto mt-4 max-w-lg text-lg leading-8 text-white/85">
          Você acertou as {total} perguntas do {quiz.name}. {quiz.perfectText}
        </p>
      </div>

      <div className="p-6 sm:p-10">
        <figure className="mx-auto max-w-md">
          <Image
            src={quiz.message.image}
            alt={quiz.message.alt}
            width={1080}
            height={1080}
            sizes="(max-width: 640px) 90vw, 448px"
            className="h-auto w-full rounded-2xl shadow-[0_16px_38px_rgba(74,31,24,0.25)]"
          />
          <figcaption className="mt-3 text-sm text-[var(--muted)]">Uma mensagem especial do Bíblia Clube para você.</figcaption>
        </figure>
        <strong className="mt-10 block font-serif text-2xl text-[var(--navy)]">Compartilhe sua conquista</strong>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[var(--muted)]">
          Geramos uma imagem {badge.ofYours} para enviar à família, ao grupo ou postar nos stories. Marque o <strong>@bibliaclube.br</strong>!
        </p>
        <label className="mx-auto mt-5 block max-w-sm text-left text-sm font-bold text-[var(--navy)]">
          Seu nome na imagem (opcional)
          <input
            type="text"
            value={name}
            maxLength={40}
            autoComplete="given-name"
            onChange={(event) => setName(event.target.value)}
            className="mt-2 block w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 font-normal text-[var(--foreground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
            placeholder="Ex.: Ana"
          />
          <span className="mt-1 block text-xs font-normal text-[var(--muted)]">O nome fica só na imagem do seu aparelho e não é enviado ao site.</span>
        </label>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={shareAchievement}
            disabled={busy}
            aria-busy={busy}
            className="button-primary disabled:cursor-wait disabled:opacity-60"
          >
            {busy ? "Preparando…" : "Compartilhar conquista"} <span aria-hidden="true">↗</span>
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary"
            onClick={() => trackGameEvent(game, "share", { method: "whatsapp", perfect: true })}
          >
            Enviar no WhatsApp
          </a>
          <button type="button" onClick={downloadImage} disabled={busy} className="button-secondary disabled:opacity-60">
            Baixar imagem
          </button>
          <button type="button" onClick={copyInvite} className="button-secondary">
            Copiar convite
          </button>
        </div>
        <p aria-live="polite" className="mt-3 min-h-5 text-sm font-bold text-[var(--olive-dark)]">
          {status === "shared" ? "Conquista compartilhada!" : null}
          {status === "copied" ? "Convite copiado. Agora é só colar e enviar." : null}
          {status === "downloaded" ? "Imagem salva no seu aparelho e convite copiado." : null}
          {status === "error" ? "Não foi possível compartilhar. Tente novamente." : null}
        </p>
        <GroupNextStep intro={quiz.perfectGroupIntro} />
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={onRestart} className="button-secondary">
            Jogar de novo <span aria-hidden="true">↻</span>
          </button>
          <Link href={quiz.nextLink.href} className="button-secondary">
            {quiz.nextLink.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Quiz especial (Nascimento de Jesus, Ano Novo) com conquista para quem acerta tudo. */
export function SpecialQuiz({ id }: { id: SpecialQuizId }) {
  const quiz = specialQuizzes[id];
  const { game, questions } = quiz;
  const total = questions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const currentQuestion = questions[currentIndex];
  const percentage = Math.round((score / total) * 100);
  const isPerfect = isFinished && score === total;

  useEffect(() => {
    trackGameEvent(game, "view");
  }, [game]);

  function focusCard() {
    window.requestAnimationFrame(() => {
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      cardRef.current?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    });
  }

  function selectAnswer(answer: string) {
    if (selectedAnswer !== null) return;
    if (!started) {
      setStarted(true);
      trackGameEvent(game, "start", { questions: total });
    }
    setSelectedAnswer(answer);
    if (answer === currentQuestion.correctAnswer) {
      setScore((value) => value + 1);
    }
  }

  function goToNextQuestion() {
    if (currentIndex === total - 1) {
      setIsFinished(true);
      trackGameEvent(game, "finish", {
        score,
        total,
        percentage: Math.round((score / total) * 100),
        perfect: score === total,
      });
    } else {
      setCurrentIndex((value) => value + 1);
      setSelectedAnswer(null);
    }
    focusCard();
  }

  function restart() {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
    setStarted(false);
    focusCard();
  }

  const progress = ((currentIndex + (selectedAnswer ? 1 : 0)) / total) * 100;

  return (
    <section id="quiz" className={`${quiz.themeClass} scroll-mt-20 bg-white py-12 sm:py-16`}>
      <div className="container-site">
        <div
          ref={cardRef}
          className="card mx-auto max-w-[820px] scroll-mt-24 overflow-hidden !rounded-[2rem]"
        >
          {!isFinished ? (
            <>
              <div className="bg-[var(--navy)] px-6 py-6 text-white sm:px-10">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span>
                    <strong className="block text-[var(--gold)]">{quiz.shortName}</strong>
                    <span className="mt-1 block text-white/70">
                      Pergunta {currentIndex + 1} de {total}
                    </span>
                  </span>
                  <span aria-live="polite" className="text-white/70">
                    {score} {score === 1 ? "acerto" : "acertos"}
                  </span>
                </div>
                <div
                  className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-label="Progresso do quiz"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                >
                  <div
                    className="h-full rounded-full bg-[var(--gold)] transition-[width] duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-3 text-xs text-white/70">
                  Acerte todas: tem uma <strong className="text-[var(--gold)]">mensagem especial</strong> para você ★
                </p>
              </div>

              <div className="p-6 sm:p-10">
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[var(--olive)]">
                  Escolha uma alternativa
                </p>
                <h3 tabIndex={-1} className="mt-4 max-w-3xl font-serif text-2xl leading-tight text-[var(--navy)] sm:text-4xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === option;
                    const isCorrect = selectedAnswer !== null && option === currentQuestion.correctAnswer;
                    const isWrong = isSelected && !isCorrect;
                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={selectedAnswer !== null}
                        onClick={() => selectAnswer(option)}
                        className={`flex min-h-16 items-center gap-4 rounded-2xl border p-4 text-left transition focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] ${
                          isCorrect
                            ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)]"
                            : isWrong
                              ? "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]"
                              : "border-[var(--border)] bg-white text-[var(--foreground)] hover:border-[var(--gold)] hover:bg-[var(--gold-soft)] disabled:cursor-default disabled:hover:border-[var(--border)] disabled:hover:bg-white"
                        }`}
                      >
                        <span className="sr-only">{`Alternativa ${String.fromCharCode(65 + index)}: `}</span>
                        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-current/25 text-sm font-extrabold">
                          {isCorrect ? "✓" : isWrong ? "×" : String.fromCharCode(65 + index)}
                        </span>
                        <span className="font-bold">{option}</span>
                        {selectedAnswer !== null && (
                          <span className="sr-only">
                            {isCorrect ? "Resposta correta." : isWrong ? "Resposta incorreta." : ""}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null ? (
                  <div className="mt-7 grid gap-4 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-start">
                    <div
                      aria-live="polite"
                      className={`rounded-2xl border p-5 ${
                        selectedAnswer === currentQuestion.correctAnswer
                          ? "border-[var(--success)]/20 bg-[var(--success-soft)]"
                          : "border-[var(--danger)]/20 bg-[var(--danger-soft)]"
                      }`}
                    >
                      <strong className="text-[var(--navy)]">
                        {selectedAnswer === currentQuestion.correctAnswer
                          ? "Resposta correta!"
                          : `A resposta correta é: ${currentQuestion.correctAnswer}.`}
                      </strong>
                      <p className="mt-2 leading-7 text-[var(--muted)]">{currentQuestion.explanation}</p>
                      <p className="mt-2 text-sm font-bold text-[var(--olive-dark)]">
                        Referência: {currentQuestion.reference}
                      </p>
                      <ScriptureReader reference={currentQuestion.reference} />
                    </div>
                    <button type="button" onClick={goToNextQuestion} className="button-primary order-first w-full sm:order-none">
                      {currentIndex === total - 1 ? "Ver meu resultado" : "Próxima pergunta"}
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                ) : null}
              </div>
            </>
          ) : isPerfect ? (
            <PerfectScoreCelebration quiz={quiz} onRestart={restart} />
          ) : (
            <div className="p-7 text-center sm:p-12">
              <span aria-hidden="true" className="mx-auto grid size-20 place-items-center rounded-full bg-[var(--gold-soft)] text-4xl text-[var(--gold-ink)]">
                ☆
              </span>
              <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--olive)]">
                Rodada concluída
              </p>
              <h3 tabIndex={-1} className="mt-3 font-serif text-4xl text-[var(--navy)] sm:text-5xl">
                Você acertou {score} de {total}
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-[var(--muted)]">
                {total - score === 1 ? "Faltou só 1 resposta!" : "Foi quase! Que tal mais uma rodada?"}
              </p>
              <ResultShare
                game={game}
                title={`Meu resultado no ${quiz.name}`}
                text={`Acertei ${score} de ${total} perguntas (${percentage}%) no ${quiz.name} do Bíblia Clube. Quem consegue acertar todas?`}
                path={`${quiz.path}#quiz`}
                eventProperties={{ score, total, perfect: false }}
              />
              <button type="button" onClick={restart} className="button-primary mt-6">
                Tentar novamente <span aria-hidden="true">↻</span>
              </button>
              <p className="mt-3 text-sm font-bold text-[var(--gold-ink)]">
                Ao acertar 100% você desbloqueia uma mensagem especial. <span aria-hidden="true">★</span>
              </p>
              <GroupNextStep intro={quiz.resultGroupIntro} />
              <FeedbackPrompt game={game} label={quiz.feedbackLabel} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
