import { Bookmark, LockOpen } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { DodoSays } from "./Dodo";
import { PocketModal } from "./PocketModal";
import { SpeakButton } from "./ReadSteps";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { DodoSecret } from "@/lib/hate/extras";
import { t } from "@/lib/hate/i18n";
import { MAX_PASTE_CHARS } from "@/lib/hate/rules";
import { SCENES } from "@/lib/hate/scenes";
import { playChime } from "@/lib/hate/sound";
import { detectInputLang, splitFreeSentences, translateMyMemory } from "@/lib/hate/translate";
import {
  loc,
  type AppState,
  type MysteryState,
  type PocketItem,
  type Scene,
  type SceneCategory,
  type Sentence,
  type StreakData,
} from "@/lib/hate/types";
import { cn } from "@/lib/utils";

type HomeTab = "free" | "mood";

const CATEGORIES: { key: SceneCategory; labelKey: "catMovie" | "catNovel" | "catSong" | "catComedy" }[] = [
  { key: "movie", labelKey: "catMovie" },
  { key: "novel", labelKey: "catNovel" },
  { key: "song", labelKey: "catSong" },
  { key: "comedy", labelKey: "catComedy" },
];

function VibeCard({ scene, native, onStart }: { scene: Scene; native: AppState["native"]; onStart: (s: Scene) => void }) {
  return (
    <button
      type="button"
      onClick={() => onStart(scene)}
      className="group flex flex-col gap-2 rounded-3xl border border-border bg-card p-4 text-start shadow-cozy transition hover:-translate-y-0.5 hover:border-terracotta focus-visible:outline-2 focus-visible:outline-ring"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-2xl" aria-hidden>
          {scene.emoji}
        </span>
        <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-bold">B1–B2</span>
      </span>
      <span className="text-xs font-bold tracking-wide text-terracotta uppercase">{loc(scene.mood, native)}</span>
      <span className="font-display text-lg leading-snug font-bold">{loc(scene.title, native)}</span>
      <span dir="ltr" className="line-clamp-2 text-start text-sm text-muted-foreground italic">
        “{scene.sentences[0]?.text}”
      </span>
    </button>
  );
}

export function Home({
  state,
  wasAbsent,
  pocket,
  streak,
  isStreakPaused,
  mystery,
  currentSecret,
  isMysteryReadyToUnlock,
  onRevealMystery,
  onRemovePocket,
  onStart,
  onResume,
  onDiscard,
}: {
  state: AppState;
  wasAbsent: boolean;
  pocket: PocketItem[];
  streak: StreakData;
  isStreakPaused: boolean;
  mystery: MysteryState;
  currentSecret: DodoSecret;
  isMysteryReadyToUnlock: boolean;
  onRevealMystery: () => void;
  onRemovePocket: (id: string) => void;
  onStart: (scene: Scene) => void;
  onResume: () => void;
  onDiscard: () => void;
}) {
  const { native } = state;
  const [tab, setTab] = useState<HomeTab>("free");
  const [text, setText] = useState("");
  const [translating, setTranslating] = useState(false);
  const [pocketOpen, setPocketOpen] = useState(false);
  const [showSecretBody, setShowSecretBody] = useState(false);

  const streakLabel =
    streak.days === 0
      ? t("streakZero", native)
      : streak.days === 1
        ? t("streakOne", native)
        : t("streakMany", native, { n: streak.days });

  const greeting = translating
    ? t("pasteLoading", native)
    : wasAbsent
      ? t("absentRoast", native)
      : t(state.completed > 0 ? "greetBack" : "greetNew", native);

  const startFreeScene = async () => {
    const raw = text.trim().slice(0, MAX_PASTE_CHARS);
    if (raw.split(/\s+/).filter(Boolean).length < 3) {
      toast(t("pasteTooShort", native));
      return;
    }

    setTranslating(true);
    try {
      const detected = detectInputLang(raw, native);
      const chunks = splitFreeSentences(raw);
      let hadFallback = false;
      const sentences: Sentence[] = [];

      for (const chunk of chunks) {
        if (detected === "en") {
          const translated = await translateMyMemory(chunk, "en", native);
          if (!translated) hadFallback = true;
          sentences.push({
            text: chunk,
            tr: translated ? { [native]: translated } : {},
          });
        } else {
          const enText = await translateMyMemory(chunk, detected, "en");
          if (!enText) hadFallback = true;
          sentences.push({
            text: enText ?? chunk,
            tr: { [native]: chunk },
          });
        }
      }

      if (hadFallback) toast(t("translateFallback", native));

      const emotions = (["emo1", "emo2", "emo3"] as const).map((k) => ({ ar: t(k, "ar"), es: t(k, "es") }));
      const picks = sentences
        .map((s) => s.text)
        .filter((s) => s.length >= 6)
        .slice(0, 3);
      const fallbackPick = sentences[0]?.text ?? raw;

      const scene: Scene = {
        id: `free-${Date.now()}`,
        target: "en",
        emoji: "✍️",
        mood: { [native]: t("tabFree", native) },
        title: { [native]: t("pasteTitle", native) },
        sentences,
        simple: [],
        vocab: [],
        grammar: null,
        shadow: (picks.length ? picks : [fallbackPick]).map((line, i) => ({
          text: line,
          emotion: emotions[i % emotions.length] ?? {},
        })),
        quote: picks[0] ?? fallbackPick,
      };
      onStart(scene);
    } finally {
      setTranslating(false);
    }
  };

  return (
    <div className="grid gap-7">
      <section className="grid gap-3">
        <DodoSays mood={translating ? "bored" : wasAbsent || isStreakPaused ? "sarcastic" : "sarcastic"} size="lg">
          {greeting}
        </DodoSays>
        <div className="flex flex-wrap items-center gap-2">
          <p
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-bold",
              isStreakPaused ? "border border-terracotta bg-terracotta-soft text-foreground" : "bg-primary text-primary-foreground",
            )}
          >
            {streakLabel}
          </p>
          <p className="rounded-full bg-sage-soft px-3.5 py-1.5 text-sm font-bold">
            {t("survived", native, { n: state.completed })}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 rounded-full border-terracotta/50 bg-card px-3.5 text-xs font-bold hover:border-terracotta hover:bg-terracotta-soft"
            onClick={() => setPocketOpen(true)}
          >
            <Bookmark className="size-3.5 text-terracotta" />
            {t("pocketOpen", native)} ({pocket.length})
          </Button>
        </div>
        {isStreakPaused && (
          <p className="w-fit rounded-2xl border border-dashed border-terracotta bg-terracotta-soft/70 px-3.5 py-2 text-xs font-bold text-foreground">
            {t("streakPaused", native)}
          </p>
        )}
      </section>

      {/* Unlocked next-day Mystery Card */}
      {isMysteryReadyToUnlock && (
        <section className="grid gap-3 rounded-3xl border-2 border-sage bg-sage-soft/70 p-4 shadow-cozy">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-foreground">{t("mysteryReadyTitle", native)}</h2>
              <p className="text-xs font-semibold text-muted-foreground">{currentSecret.teaser[native]}</p>
            </div>
            <Button
              type="button"
              size="sm"
              className="h-9 rounded-full px-4 font-bold"
              onClick={() => {
                if (!showSecretBody && !mystery.unlocked) {
                  playChime();
                  onRevealMystery();
                }
                setShowSecretBody((v) => !v);
              }}
            >
              <LockOpen className="size-3.5" />
              {t(showSecretBody ? "mysteryHideBtn" : "mysteryOpenBtn", native)}
            </Button>
          </div>
          {showSecretBody && (
            <div className="grid gap-2 rounded-2xl border border-border bg-card p-4">
              <span className="w-fit rounded-full bg-terracotta-soft px-2.5 py-0.5 text-[11px] font-bold">
                {currentSecret.kind[native]}
              </span>
              <div className="flex items-center justify-between gap-2">
                <p dir="ltr" className="font-display text-xl font-bold text-foreground">
                  {currentSecret.term}
                </p>
                <SpeakButton text={currentSecret.term} target="en" native={native} />
              </div>
              <p className="text-sm leading-relaxed text-foreground">{currentSecret.reveal[native]}</p>
              <p dir="ltr" className="text-start text-xs text-muted-foreground italic">
                “{currentSecret.example}”
              </p>
            </div>
          )}
        </section>
      )}

      {state.session && !state.session.done && (
        <section className="grid gap-3 rounded-3xl border-2 border-dashed border-terracotta bg-terracotta-soft p-4">
          <div>
            <h2 className="font-display text-lg font-bold">{t("resumeTitle", native)}</h2>
            <p className="text-sm text-muted-foreground">{loc(state.session.scene.title, native)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button className="h-11 rounded-full px-6" onClick={onResume}>
              {t("resume", native)}
            </Button>
            <Button variant="ghost" className="h-11 rounded-full" onClick={onDiscard}>
              {t("discard", native)}
            </Button>
          </div>
        </section>
      )}

      {/* Strictly 2 clean daily tabs */}
      <div
        role="tablist"
        aria-label={t("vibesTitle", native)}
        className="grid grid-cols-1 gap-2 rounded-3xl border border-border bg-muted/60 p-1.5 sm:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "free"}
          onClick={() => setTab("free")}
          className={cn(
            "rounded-2xl px-4 py-3 text-sm font-bold transition",
            tab === "free" ? "bg-card text-foreground shadow-cozy" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {t("tabFree", native)}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "mood"}
          onClick={() => setTab("mood")}
          className={cn(
            "rounded-2xl px-4 py-3 text-sm font-bold transition",
            tab === "mood" ? "bg-card text-foreground shadow-cozy" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {t("tabMood", native)}
        </button>
      </div>

      {tab === "free" ? (
        <section role="tabpanel" className="grid gap-3 rounded-3xl border border-border bg-card p-5 shadow-cozy">
          <div>
            <h2 className="font-display text-2xl font-bold">{t("pasteTitle", native)}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("pasteHint", native)}</p>
          </div>
          <Textarea
            dir="auto"
            value={text}
            maxLength={MAX_PASTE_CHARS}
            onChange={(e) => setText(e.target.value)}
            placeholder={t("pastePlaceholder", native)}
            aria-label={t("pasteTitle", native)}
            className="min-h-36 rounded-2xl bg-background p-4 text-base"
          />
          <Button
            className="h-12 rounded-full text-base"
            disabled={translating || !text.trim()}
            onClick={() => void startFreeScene()}
          >
            {translating ? t("pasteLoading", native) : t("pasteStart", native)}
          </Button>
        </section>
      ) : (
        <section role="tabpanel" className="grid gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold">{t("vibesTitle", native)}</h2>
            <p className="text-sm text-muted-foreground">{t("vibesHint", native)}</p>
          </div>
          {CATEGORIES.map(({ key, labelKey }) => {
            const list = SCENES.filter((s) => s.category === key);
            if (!list.length) return null;
            return (
              <div key={key} className="grid gap-3">
                <h3 className="font-display text-lg font-bold text-foreground">{t(labelKey, native)}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {list.map((s) => (
                    <VibeCard key={s.id} scene={s} native={native} onStart={onStart} />
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      <PocketModal
        open={pocketOpen}
        onOpenChange={setPocketOpen}
        items={pocket}
        native={native}
        onRemove={onRemovePocket}
      />
    </div>
  );
}
