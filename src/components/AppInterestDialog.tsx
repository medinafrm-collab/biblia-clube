"use client";

import { useEffect, useRef } from "react";
import { trackGoogleAnalyticsEvent } from "@/lib/googleAnalytics";

const storageKey = "biblia-clube:app-interest-shown:v1";
let shownInPage = false;

type Props = { topic?: string; journey?: number };

export function AppInterestDialog({ topic, journey }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const answered = useRef(false);
  const opened = useRef(false);
  const context = { game: "quiz", topic: topic ?? null, journey: journey ?? null, survey_id: "app_interest_v1" };

  useEffect(() => {
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        const dialog = dialogRef.current;
        if (!dialog || shownInPage || document.querySelector("dialog[open]")) return;
        try {
          if (localStorage.getItem(storageKey)) return;
        } catch {
          // The page-level guard also works when browser storage is blocked.
        }
        dialog.showModal();
        shownInPage = true;
        opened.current = true;
        try { localStorage.setItem(storageKey, "1"); } catch { /* Keep the in-memory guard. */ }
        trackGoogleAnalyticsEvent("app_interest_view", {
          game: "quiz", topic: topic ?? null, journey: journey ?? null, survey_id: "app_interest_v1",
        });
      }, 2500);
    };
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [topic, journey]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="app-interest-question"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-lg bg-white p-0 text-[var(--navy)] shadow-2xl backdrop:bg-black/60"
      onClose={() => {
        if (opened.current && !answered.current) {
          opened.current = false;
          trackGoogleAnalyticsEvent("app_interest_dismiss", context);
        }
      }}
    >
      <form method="dialog">
        <div className="relative flex justify-center border-b border-[var(--border)] bg-[#e5eeeb] px-6 py-5">
          <button
            type="submit"
            autoFocus
            aria-label="Fechar pesquisa sobre o app"
            className="absolute right-2 top-2 grid size-11 place-items-center rounded-full text-2xl hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)]"
          >
            <span aria-hidden="true">×</span>
          </button>
          <div role="img" aria-label="Ilustração de um iPhone com o aplicativo Bíblia Clube" className="relative h-44 w-[92px] rounded-[20px] border-[4px] border-[#252a2b] bg-[#fbfaf6] shadow-lg">
            <div aria-hidden="true" className="absolute left-1/2 top-1 h-3 w-9 -translate-x-1/2 rounded-full bg-[#252a2b]" />
            <div aria-hidden="true" className="flex h-full flex-col items-center justify-center gap-2 px-1">
              {/* Reuse the site's existing app icon instead of inventing a new logo. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="" width="44" height="44" className="size-11 rounded-lg" />
              <span className="text-center font-serif text-xs font-bold">Bíblia Clube</span>
            </div>
            <div aria-hidden="true" className="absolute bottom-1.5 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-[#252a2b]" />
          </div>
        </div>
        <div className="px-6 pb-6 pt-5 text-center">
          <h2 id="app-interest-question" className="font-serif text-2xl leading-tight">
            Você gostaria que o Bíblia Clube também tivesse um app?
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[{ label: "Sim", rating: "yes" }, { label: "Não", rating: "no" }].map(({ label, rating }) => (
              <button
                key={rating}
                type="submit"
                className={rating === "yes" ? "button-primary w-full justify-center" : "button-secondary w-full justify-center"}
                onClick={() => {
                  if (answered.current) return;
                  answered.current = true;
                  trackGoogleAnalyticsEvent("app_interest_vote", { ...context, rating });
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </form>
    </dialog>
  );
}
