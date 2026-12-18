import { useMemo, useState } from "react";

import { DodoSays } from "./Dodo";
import { SpeakButton } from "./ReadSteps";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/hate/i18n";
import { ALL_BUILT_IN_VOCAB } from "@/lib/hate/scenes";
import { playChime, playWrong } from "@/lib/hate/sound";
import { loc, type Native, type PastVocabItem } from "@/lib/hate/types";
import { cn } from "@/lib/utils";

interface QuizQuestion {
  item: PastVocabItem;
  correctLabel: string;
  options: { id: string; label: string; isCorrect: boolean }[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function buildQuestions(pastVocab: PastVocabItem[], native: Native): QuizQuestion[] {
  const eligible = pastVocab.filter((v) => v.term.trim() && loc(v.meaning, native).trim());
  const chosen = shuffle(eligible).slice(0, 3);
  const distractorPool = ALL_BUILT_IN_VOCAB.map((v) => loc(v.meaning, native).trim()).filter(Boolean);

  return chosen.map((item) => {
    const correctLabel = loc(item.meaning, native).trim();
    const seen = new Set<string>([correctLabel.toLowerCase()]);
    const distractors: string[] = [];
    for (const label of shuffle(distractorPool)) {
      const key = label.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      distractors.push(label);
      if (distractors.length === 2) break;
    }
    const options = shuffle([
      { id: "correct", label: correctLabel, isCorrect: true },
      ...distractors.map((label, idx) => ({ id: `d-${idx}`, label, isCorrect: false })),
    ]);
    return { item, correctLabel, options };
  });
}

export function MemoryCheck({
  pastVocab,
  native,
  onDone,
}: {
  pastVocab: PastVocabItem[];
  native: Native;
  onDone: () => void;
}) {
  const questions = useMemo(() => buildQuestions(pastVocab, native), [pastVocab, native]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const q = questions[index];
  if (!q) {
    onDone();
    return null;
  }

  const answered = picked !== null;
  const pickedCorrect = answered && q.options.find((o) => o.id === picked)?.isCorrect === true;
  const isLast = index >= questions.length - 1;

  const choose = (optionId: string, isCorrect: boolean) => {
    if (answered) return;
    setPicked(optionId);
    if (isCorrect) {
      setScore((s) => s + 1);
      playChime();
    } else {
      playWrong();
    }
  };

  const next = () => {
    if (isLast) {
      onDone();
      return;
    }
    setPicked(null);
    setIndex((i) => i + 1);
  };

  return (
    <section className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-sage-soft px-3 py-1 text-xs font-bold tracking-wide text-foreground">
          {t("quizBadge", native)}
        </span>
        <span className="text-xs font-bold text-muted-foreground">
          {t("quizProgress", native, { a: index + 1, b: questions.length })} · {score}/{questions.length}
        </span>
      </div>

      <DodoSays mood={!answered ? "sleepy" : pickedCorrect ? "impressed" : "sarcastic"} size="lg">
        {!answered ? t("quizIntro", native) : pickedCorrect ? t("quizRight", native) : t("quizWrong", native)}
      </DodoSays>

      <div className="grid gap-4 rounded-3xl border border-border bg-card p-5 shadow-cozy">
        <div className="flex items-center justify-between gap-3">
          <p dir="ltr" className="font-display text-2xl font-bold text-foreground">
            {q.item.term}
          </p>
          <SpeakButton text={q.item.term} target="en" native={native} />
        </div>

        <div className="grid gap-2.5">
          {q.options.map((opt) => {
            const isThisPicked = picked === opt.id;
            const showRight = answered && opt.isCorrect;
            const showWrong = answered && isThisPicked && !opt.isCorrect;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={answered}
                onClick={() => choose(opt.id, opt.isCorrect)}
                className={cn(
                  "rounded-2xl border-2 px-4 py-3 text-start text-sm font-bold transition",
                  !answered && "border-border bg-background hover:-translate-y-0.5 hover:border-terracotta",
                  showRight && "border-sage bg-sage-soft text-foreground",
                  showWrong && "border-terracotta bg-terracotta-soft text-foreground",
                  answered && !showRight && !showWrong && "border-border bg-muted/50 opacity-60",
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {answered && (
          <Button className="h-12 rounded-full text-base" onClick={next}>
            {t(isLast ? "quizStartSession" : "quizNext", native)}
          </Button>
        )}
      </div>

      <Button variant="ghost" className="h-11 rounded-full text-muted-foreground" onClick={onDone}>
        {t("quizSkip", native)}
      </Button>
    </section>
  );
}
