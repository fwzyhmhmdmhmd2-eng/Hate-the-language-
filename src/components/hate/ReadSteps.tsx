import { Eye, EyeOff, Heart, Lock, Square, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { DodoSays } from "./Dodo";
import type { UpdateSession } from "./Session";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { blindReaction, summaryReaction } from "@/lib/hate/extras";
import { t } from "@/lib/hate/i18n";
import { playChime } from "@/lib/hate/sound";
import { primeVoices, speak, speakLines, stopSpeaking, inferVoiceMood, type VoiceMood } from "@/lib/hate/speech";
import { loc, type Native, type PocketItem, type SessionState, type Target, type VoiceGender } from "@/lib/hate/types";
import { cn } from "@/lib/utils";

const RATES = [1, 0.75] as const;
const BLIND_SCORES = [0, 50, 100] as const;

export function VoiceGenderToggle({
  value,
  native,
  onChange,
}: {
  value: VoiceGender;
  native: Native;
  onChange: (g: VoiceGender) => void;
}) {
  const options: { key: VoiceGender; labelKey: "voiceMale" | "voiceFemale" }[] = [
    { key: "male", labelKey: "voiceMale" },
    { key: "female", labelKey: "voiceFemale" },
  ];
  return (
    <div role="group" aria-label={t("voiceLabel", native)} className="inline-flex rounded-full border border-border bg-background p-0.5">
      {options.map((opt) => (
        <button
          key={opt.key}
          type="button"
          aria-pressed={value === opt.key}
          onClick={() => {
            stopSpeaking();
            onChange(opt.key);
          }}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap transition",
            value === opt.key ? "bg-terracotta-soft text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {t(opt.labelKey, native)}
        </button>
      ))}
    </div>
  );
}

export function SpeakButton({
  text,
  target,
  native,
  rate = 1,
  disabled = false,
  gender,
  mood,
}: {
  text: string;
  target: Target;
  native: Native;
  rate?: number;
  disabled?: boolean;
  gender?: VoiceGender;
  mood?: VoiceMood;
}) {
  return (
    <Button
      variant="outline"
      size="icon"
      disabled={disabled}
      className="size-8 shrink-0 rounded-full"
      aria-label={t("listen", native)}
      onClick={() => {
        const opts = {
          ...(gender ? { gender } : {}),
          ...(mood ? { mood } : {}),
        };
        if (!speak(text, target, rate, undefined, () => toast(t("ttsUnsupported", native)), opts)) {
          toast(t("ttsUnsupported", native));
        }
      }}
    >
      <Volume2 />
    </Button>
  );
}

export function SceneStep({
  session,
  native,
  voiceGender,
  onVoiceGender,
  update,
  isSaved,
  onTogglePocket,
}: {
  session: SessionState;
  native: Native;
  voiceGender: VoiceGender;
  onVoiceGender: (g: VoiceGender) => void;
  update: UpdateSession;
  isSaved: (id: string) => boolean;
  onTogglePocket: (item: Omit<PocketItem, "savedAt">) => boolean;
}) {
  const { scene, simple } = session;
  const phase = session.phase ?? "blind";
  const blindScore = session.blindScore ?? null;
  const summary = session.summary ?? "";
  const summaryReply = session.summaryReply ?? null;
  const mood = inferVoiceMood(scene);

  const [rate, setRate] = useState<number>(1);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const hasSimple = scene.simple.length > 0;
  const sentences = simple && hasSimple ? scene.simple : scene.sentences;

  useEffect(primeVoices, []);

  // Always stop TTS when leaving Blind Listening (1A) into Silent Reading (1B).
  useEffect(() => {
    if (phase === "read") {
      stopSpeaking();
      setPlaying(false);
    }
  }, [phase]);

  const listen = () => {
    if (phase === "read") return;
    if (playing) {
      stopSpeaking();
      return setPlaying(false);
    }
    const ok = speakLines(
      sentences.map((s) => (s.speaker ? { text: s.text, speaker: s.speaker } : { text: s.text })),
      scene.target,
      rate,
      () => setPlaying(false),
      () => toast(t("ttsUnsupported", native)),
      { gender: voiceGender, mood },
    );
    if (ok) setPlaying(true);
    else toast(t("ttsUnsupported", native));
  };

  const pickBlindScore = (score: 0 | 50 | 100) => {
    playChime();
    update((s) => ({ ...s, blindScore: score }));
  };

  const handleSaveSentence = (text: string, tr: SessionState["scene"]["sentences"][number]["tr"]) => {
    const id = `sent:${text.trim().toLowerCase()}`;
    const added = onTogglePocket({ id, kind: "sentence", text, translation: tr });
    if (added) {
      playChime();
      toast(t("pocketSaved", native));
    } else {
      toast(t("pocketRemoved", native));
    }
  };

  const submitSummary = () => {
    const reply = summaryReaction(summary, native);
    playChime();
    update((s) => ({ ...s, summaryReply: reply }));
  };

  return (
    <section className="grid gap-4">
      {/* Phase 1A / 1B switcher */}
      <div className="grid grid-cols-2 gap-1.5 rounded-full border border-border bg-muted/60 p-1">
        <button
          type="button"
          onClick={() => update((s) => ({ ...s, phase: "blind" }))}
          className={cn(
            "flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition",
            phase === "blind" ? "bg-card text-foreground shadow-cozy" : "text-muted-foreground hover:text-foreground",
          )}
        >
          <EyeOff className="size-3.5" /> {t("phase1A", native)}
        </button>
        <button
          type="button"
          onClick={() => update((s) => ({ ...s, phase: "read" }))}
          className={cn(
            "flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition",
            phase === "read" ? "bg-card text-foreground shadow-cozy" : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Eye className="size-3.5" /> {t("phase1B", native)}
        </button>
      </div>

      {phase === "blind" ? (
        <>
          <DodoSays mood={blindScore !== null ? "impressed" : "bored"}>
            {blindScore !== null ? blindReaction(blindScore, native) : t("blindDodo", native)}
          </DodoSays>

          <div className="grid gap-4 rounded-3xl border border-border bg-card p-5 shadow-cozy">
            <div>
              <p className="text-xs font-bold tracking-wide text-terracotta uppercase">{loc(scene.mood, native)}</p>
              <h2 className="font-display text-xl font-bold">
                {scene.emoji} {loc(scene.title, native)}
              </h2>
            </div>

            {/* Mystery hidden text box */}
            <div className="grid justify-items-center gap-3 rounded-2xl border-2 border-dashed border-sage bg-sage-soft/50 px-4 py-8 text-center">
              <div className="flex items-end gap-1.5" aria-hidden>
                {[14, 24, 18, 28, 16, 22, 12].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${playing ? h + (i % 2) * 8 : 8}px` }}
                    className={cn(
                      "w-2 rounded-full bg-sage transition-all duration-300",
                      playing && "animate-pulse bg-terracotta",
                    )}
                  />
                ))}
              </div>
              <p className="text-sm font-bold text-foreground">
                <EyeOff className="me-1.5 inline size-4" />
                {t("blindHidden", native)}
              </p>
            </div>

            {/* Audio controls (active in 1A) */}
            <div className="flex flex-col items-center gap-2.5">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button className="h-11 rounded-full px-6" onClick={listen}>
                  {playing ? <Square /> : <Volume2 />} {t(playing ? "stop" : "listen", native)}
                </Button>
                <div role="group" aria-label={t("speed", native)} className="flex rounded-full border border-border p-0.5">
                  {RATES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      dir="ltr"
                      aria-pressed={rate === r}
                      onClick={() => {
                        setRate(r);
                        stopSpeaking();
                        setPlaying(false);
                      }}
                      className={cn("rounded-full px-3.5 py-1.5 text-xs font-bold", rate === r && "bg-sage")}
                    >
                      {r === 1 ? "1.0x" : "0.75x"}
                    </button>
                  ))}
                </div>
              </div>
              <VoiceGenderToggle
                value={voiceGender}
                native={native}
                onChange={(g) => {
                  setPlaying(false);
                  onVoiceGender(g);
                }}
              />
            </div>

            {/* Comprehension check */}
            <div className="grid gap-2.5 border-t border-border pt-4">
              <p className="text-center text-sm font-bold">{t("blindQuestion", native)}</p>
              <div className="grid grid-cols-3 gap-2">
                {BLIND_SCORES.map((val) => (
                  <button
                    key={val}
                    type="button"
                    dir="ltr"
                    aria-pressed={blindScore === val}
                    onClick={() => pickBlindScore(val)}
                    className={cn(
                      "rounded-2xl border-2 py-3 text-base font-extrabold transition",
                      blindScore === val
                        ? "border-terracotta bg-terracotta-soft text-foreground"
                        : "border-border bg-background hover:border-sage",
                    )}
                  >
                    {val}%
                  </button>
                ))}
              </div>
              <Button
                variant={blindScore !== null ? "default" : "secondary"}
                className="mt-1 h-11 rounded-full text-sm font-bold"
                onClick={() => update((s) => ({ ...s, phase: "read" }))}
              >
                <Eye className="size-4" /> {t("blindRevealBtn", native)}
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          <DodoSays mood="bored">{t("s1Dodo", native)}</DodoSays>

          <div className="grid gap-3 rounded-3xl border border-border bg-card p-4 shadow-cozy">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold tracking-wide text-terracotta uppercase">{loc(scene.mood, native)}</p>
                <h2 className="font-display text-xl font-bold">
                  {scene.emoji} {loc(scene.title, native)}
                </h2>
              </div>
              {/* Audio explicitly disabled in Silent Reading (1B) */}
              <div className="flex flex-col items-end gap-1">
                <Button variant="outline" size="sm" disabled className="h-9 rounded-full opacity-55">
                  <Lock className="size-3.5" /> {t("listen", native)}
                </Button>
                <span className="text-[11px] text-muted-foreground">{t("audioLockedNote", native)}</span>
              </div>
            </div>

            <label
              className={cn(
                "flex items-center justify-between gap-3 rounded-2xl bg-muted px-3 py-2.5 text-sm font-semibold",
                !hasSimple && "opacity-60",
              )}
            >
              <span>
                {t("simplify", native)}
                {!hasSimple && <span className="block text-xs font-normal">{t("simplifyUnavailable", native)}</span>}
              </span>
              <Switch
                dir={native === "ar" ? "rtl" : "ltr"}
                checked={simple && hasSimple}
                disabled={!hasSimple}
                onCheckedChange={(v) => {
                  setOpen(null);
                  update((s) => ({ ...s, simple: v }));
                }}
              />
            </label>

            <ol className="grid gap-2">
              {sentences.map((s, i) => {
                const saveId = `sent:${s.text.trim().toLowerCase()}`;
                const saved = isSaved(saveId);
                return (
                  <li
                    key={`${simple}-${i}`}
                    className={cn(
                      "rounded-2xl border border-transparent transition",
                      open === i && "border-sage bg-sage-soft",
                    )}
                  >
                    <div className="flex items-start gap-1">
                      <button
                        type="button"
                        aria-expanded={open === i}
                        onClick={() => setOpen(open === i ? null : i)}
                        className="min-w-0 flex-1 rounded-2xl px-3 py-2.5 text-start hover:bg-accent/60"
                      >
                        {s.speaker && (
                          <span
                            dir="ltr"
                            className="mb-0.5 block text-start text-xs font-bold tracking-wide text-terracotta uppercase"
                          >
                            {s.speaker}
                          </span>
                        )}
                        <span dir="ltr" className="block text-start font-display text-lg leading-snug">
                          {s.text}
                        </span>
                      </button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="mt-1.5 me-1 size-8 shrink-0 rounded-full"
                        aria-label={t(saved ? "pocketRemoveAria" : "pocketSaveAria", native)}
                        aria-pressed={saved}
                        onClick={() => handleSaveSentence(s.text, s.tr)}
                      >
                        <Heart className={cn("size-4", saved && "fill-terracotta text-terracotta")} />
                      </Button>
                    </div>
                    {open === i && (
                      <div className="mx-3 grid gap-2 border-t border-sage pt-2 pb-3">
                        <p className="text-sm text-muted-foreground">{loc(s.tr, native) || t("noTranslation", native)}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>

            {/* 1B summary box */}
            <div className="mt-2 grid gap-2.5 border-t border-border pt-4">
              <label htmlFor="scene-summary" className="text-sm font-bold">
                {t("summaryLabel", native)}
              </label>
              <Textarea
                id="scene-summary"
                dir="auto"
                value={summary}
                maxLength={350}
                onChange={(e) => update((s) => ({ ...s, summary: e.target.value }))}
                placeholder={t("summaryPlaceholder", native)}
                className="min-h-20 rounded-2xl bg-background p-3 text-sm"
              />
              <Button variant="secondary" className="h-10 w-fit rounded-full px-5 text-sm font-bold" onClick={submitSummary}>
                {t("summaryBtn", native)}
              </Button>
              {summaryReply && (
                <div className="mt-1">
                  <DodoSays mood="sarcastic">{summaryReply}</DodoSays>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export function EssentialsStep({
  session,
  native,
  isSaved,
  onTogglePocket,
}: {
  session: SessionState;
  native: Native;
  isSaved: (id: string) => boolean;
  onTogglePocket: (item: Omit<PocketItem, "savedAt">) => boolean;
}) {
  const { scene } = session;
  const empty = scene.vocab.length === 0 && !scene.grammar;
  return (
    <section className="grid gap-4">
      <DodoSays mood={empty ? "bored" : "sleepy"}>{t(empty ? "noEssentials" : "s2Dodo", native)}</DodoSays>

      {scene.vocab.length > 0 && (
        <div className="grid gap-3">
          <h2 className="font-display text-xl font-bold">{t("vocabTitle", native)}</h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {scene.vocab.map((v) => {
              const saveId = `vocab:${v.term.trim().toLowerCase()}`;
              const saved = isSaved(saveId);
              return (
                <li key={v.term} className="grid gap-1.5 rounded-3xl border border-border bg-card p-4 shadow-cozy">
                  <div className="flex items-start justify-between gap-2">
                    <p dir="ltr" className="min-w-0 text-start font-display text-lg leading-tight font-bold">
                      {v.term}
                    </p>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-full"
                        aria-label={t(saved ? "pocketRemoveAria" : "pocketSaveAria", native)}
                        aria-pressed={saved}
                        onClick={() => {
                          const added = onTogglePocket({
                            id: saveId,
                            kind: "vocab",
                            text: v.term,
                            translation: v.meaning,
                            example: v.example,
                          });
                          if (added) {
                            playChime();
                            toast(t("pocketSaved", native));
                          } else {
                            toast(t("pocketRemoved", native));
                          }
                        }}
                      >
                        <Heart className={cn("size-4", saved && "fill-terracotta text-terracotta")} />
                      </Button>
                      <SpeakButton text={v.term} target={scene.target} native={native} mood={inferVoiceMood(scene)} />
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-terracotta">{loc(v.meaning, native)}</p>
                  <p dir="ltr" className="text-start text-sm text-muted-foreground italic">
                    {v.example}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {scene.grammar && (
        <div className="grid gap-3">
          <h2 className="font-display text-xl font-bold">{t("grammarTitle", native)}</h2>
          <div className="grid gap-3 rounded-3xl bg-primary p-5 text-primary-foreground">
            <h3 className="font-display text-lg font-bold text-sage">{loc(scene.grammar.title, native)}</h3>
            <p className="leading-relaxed">{loc(scene.grammar.body, native)}</p>
            <div className="rounded-2xl bg-background/10 p-3">
              <p className="text-xs font-bold tracking-wide text-sage uppercase">{t("example", native)}</p>
              <p dir="ltr" className="mt-1 text-start font-display italic">
                {scene.grammar.example}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
