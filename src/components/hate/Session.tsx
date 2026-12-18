import { Coffee, Pause, Play, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Certificate } from "./Certificate";
import { Dodo, DodoSays } from "./Dodo";
import { EssentialsStep, SceneStep } from "./ReadSteps";
import { ShadowStep } from "./ShadowStep";
import { WritingStep } from "./WritingStep";
import { Button } from "@/components/ui/button";
import { CHEESY_JOKES, type DodoSecret } from "@/lib/hate/extras";
import { t, type TKey } from "@/lib/hate/i18n";
import { STEP_COUNT, formatClock } from "@/lib/hate/rules";
import { playYawn } from "@/lib/hate/sound";
import { stopSpeaking } from "@/lib/hate/speech";
import type { Native, PocketItem, SessionState, VoiceGender } from "@/lib/hate/types";
import { cn } from "@/lib/utils";

const STEP_KEYS: TKey[] = ["step1", "step2", "step3", "step4"];

export type UpdateSession = (fn: (s: SessionState) => SessionState) => void;

export function Session({
  session,
  native,
  secret,
  voiceGender,
  onVoiceGender,
  update,
  isSaved,
  onTogglePocket,
  onQuit,
  onComplete,
  onHome,
}: {
  session: SessionState;
  native: Native;
  secret: DodoSecret;
  voiceGender: VoiceGender;
  onVoiceGender: (g: VoiceGender) => void;
  update: UpdateSession;
  isSaved: (id: string) => boolean;
  onTogglePocket: (item: Omit<PocketItem, "savedAt">) => boolean;
  onQuit: () => void;
  onComplete: () => void;
  onHome: () => void;
}) {
  const { step, nap, done, remaining, paused } = session;
  const ticking = !done && !paused && remaining > 0;
  const [jokeIdx, setJokeIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!ticking) return;
    const id = window.setInterval(() => update((s) => ({ ...s, remaining: Math.max(0, s.remaining - 1) })), 1000);
    return () => window.clearInterval(id);
  }, [ticking, update]);

  useEffect(() => stopSpeaking, [step, nap, done]);

  if (done) return <Certificate session={session} native={native} secret={secret} onHome={onHome} />;

  const last = step === STEP_COUNT - 1;
  // Single Nap Break ONLY between Step 2 (index 1) and Step 3 (index 2).
  const isBeforeNap = step === 1;

  const advance = () => {
    window.scrollTo({ top: 0 });
    if (last) return onComplete();
    if (isBeforeNap) {
      playYawn();
      setJokeIdx(null);
      update((s) => ({ ...s, nap: true }));
      return;
    }
    update((s) => ({
      ...s,
      nap: false,
      step: s.step + 1,
      maxStep: Math.max(s.maxStep, s.step + 1),
    }));
  };

  const wake = () => {
    window.scrollTo({ top: 0 });
    update((s) => ({ ...s, nap: false, step: 2, maxStep: Math.max(s.maxStep, 2) }));
  };

  const showJoke = () => {
    setJokeIdx((prev) => (prev === null ? Math.floor(Math.random() * CHEESY_JOKES.length) : (prev + 1) % CHEESY_JOKES.length));
  };

  const joke = jokeIdx !== null ? CHEESY_JOKES[jokeIdx] : null;

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between gap-2">
        <Button variant="ghost" size="sm" className="rounded-full" onClick={onQuit}>
          <X /> {t("quit", native)}
        </Button>
        <div
          className={cn(
            "flex items-center gap-1 rounded-full border border-border bg-card py-1 ps-3 pe-1 text-sm font-bold tabular-nums",
            remaining === 0 && "border-terracotta text-terracotta",
          )}
        >
          <span dir="ltr" role="timer">
            {formatClock(remaining)}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 rounded-full"
            aria-label={t(paused ? "resumeTimer" : "pauseTimer", native)}
            onClick={() => update((s) => ({ ...s, paused: !s.paused }))}
          >
            {paused ? <Play /> : <Pause />}
          </Button>
        </div>
      </div>

      <nav className="grid grid-cols-4 gap-1.5" aria-label="steps">
        {STEP_KEYS.map((key, i) => {
          const active = i === step;
          const open = i <= session.maxStep;
          return (
            <button
              key={key}
              type="button"
              disabled={!open}
              aria-current={active ? "step" : undefined}
              onClick={() => update((s) => ({ ...s, step: i, nap: false }))}
              className={cn(
                "grid min-w-0 gap-0.5 rounded-2xl border px-1 py-2 text-center text-xs font-bold transition",
                active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
                !open && "opacity-45",
              )}
            >
              <span className="font-display text-base leading-none">{i + 1}</span>
              <span className="truncate">{t(key, native)}</span>
            </button>
          );
        })}
      </nav>

      {remaining === 0 && <DodoSays mood="asleep">{t("timeUp", native)}</DodoSays>}

      {nap ? (
        <section className="grid justify-items-center gap-4 rounded-3xl bg-sage-soft px-5 py-7 text-center">
          <Dodo mood="asleep" className="size-36" />
          <div className="grid gap-1">
            <h2 className="font-display text-2xl font-bold">{t("napTitle", native)}</h2>
            <p className="text-sm text-muted-foreground">{t("napText", native)}</p>
          </div>

          {/* Cheesy / Dad Joke button */}
          <Button
            type="button"
            variant="secondary"
            className="h-11 rounded-full bg-card px-5 font-bold shadow-cozy hover:bg-terracotta-soft"
            onClick={showJoke}
          >
            <Coffee className="size-4 text-terracotta" />
            {t(joke ? "jokeAnother" : "jokeBtn", native)}
          </Button>

          {joke && (
            <div className="grid w-full gap-2 rounded-3xl border border-terracotta/40 bg-card p-5 text-start shadow-cozy">
              <p dir="ltr" className="font-display text-lg font-bold text-foreground">
                {joke.setup}
              </p>
              <p dir="ltr" className="font-display text-base font-bold text-terracotta">
                — {joke.punchline}
              </p>
              <p className="mt-1 border-t border-border pt-2 text-sm text-muted-foreground">
                {joke.translation[native]}
              </p>
            </div>
          )}

          <Button className="h-12 w-full rounded-full text-base sm:w-auto sm:px-10" onClick={wake}>
            {t("napWake", native)}
          </Button>
        </section>
      ) : (
        <>
          {step === 0 && (
            <SceneStep
              session={session}
              native={native}
              voiceGender={voiceGender}
              onVoiceGender={onVoiceGender}
              update={update}
              isSaved={isSaved}
              onTogglePocket={onTogglePocket}
            />
          )}
          {step === 1 && (
            <EssentialsStep
              session={session}
              native={native}
              isSaved={isSaved}
              onTogglePocket={onTogglePocket}
            />
          )}
          {step === 2 && (
            <ShadowStep
              session={session}
              native={native}
              voiceGender={voiceGender}
              onVoiceGender={onVoiceGender}
              update={update}
            />
          )}
          {step === 3 && <WritingStep session={session} native={native} update={update} />}
          <Button className="h-12 rounded-full text-base" onClick={advance}>
            {t(last ? "finish" : isBeforeNap ? "toNap" : "toNext", native)}
          </Button>
        </>
      )}
    </div>
  );
}
