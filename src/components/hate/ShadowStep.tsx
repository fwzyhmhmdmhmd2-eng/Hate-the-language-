import { CheckCircle2, Lock, Mic, Play, Square, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { DodoSays } from "./Dodo";
import { SpeakButton, VoiceGenderToggle } from "./ReadSteps";
import type { UpdateSession } from "./Session";
import { Button } from "@/components/ui/button";
import { recLine, t } from "@/lib/hate/i18n";
import { MAX_TRIES, SHADOW_SECONDS, canRecord } from "@/lib/hate/rules";
import { playChime } from "@/lib/hate/sound";
import { inferVoiceMood, type VoiceMood } from "@/lib/hate/speech";
import { loc, type Native, type SessionState, type ShadowLine, type Target, type VoiceGender } from "@/lib/hate/types";

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function Recorder({
  line,
  target,
  native,
  voiceGender,
  mood,
  used,
  silentDone,
  onTry,
  onSilentDone,
}: {
  line: ShadowLine;
  target: Target;
  native: Native;
  voiceGender: VoiceGender;
  mood: VoiceMood;
  used: number;
  silentDone: boolean;
  onTry: () => void;
  onSilentDone: () => void;
}) {
  const [recording, setRecording] = useState(false);
  const [left, setLeft] = useState(SHADOW_SECONDS);
  const [clips, setClips] = useState<string[]>([]);
  const [micBlocked, setMicBlocked] = useState(false);
  const [heard, setHeard] = useState<string>("");
  const recorder = useRef<MediaRecorder | null>(null);
  const recognition = useRef<BrowserSpeechRecognition | null>(null);

  const stop = () => {
    if (recorder.current?.state === "recording") recorder.current.stop();
    try {
      recognition.current?.stop();
    } catch {
      // ignore if already stopped
    }
    recognition.current = null;
  };

  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => window.clearInterval(id);
  }, [recording]);

  useEffect(() => {
    if (recording && left === 0) stop();
  }, [recording, left]);

  useEffect(() => stop, []);

  const start = async () => {
    if (!canRecord(used) || recording) return;
    setMicBlocked(false);
    setHeard("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicBlocked(true);
      return;
    }

    try {
      // Explicitly request microphone permission first before starting SpeechRecognition / MediaRecorder.
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      mr.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      mr.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setRecording(false);
        const blob = new Blob(chunks, { type: mr.mimeType || "audio/webm" });
        setClips((c) => [...c, URL.createObjectURL(blob)]);
        onTry();
      };
      recorder.current = mr;

      const RecCtor = getSpeechRecognitionCtor();
      if (RecCtor) {
        try {
          const rec = new RecCtor();
          rec.lang = "en-US";
          rec.interimResults = true;
          rec.continuous = true;
          rec.onresult = (e) => {
            const parts: string[] = [];
            for (let i = 0; i < e.results.length; i++) {
              const transcript = e.results[i]?.[0]?.transcript;
              if (transcript) parts.push(transcript);
            }
            setHeard(parts.join(" ").trim());
          };
          rec.onerror = () => undefined;
          rec.start();
          recognition.current = rec;
        } catch {
          // SpeechRecognition is optional; audio recording still works.
        }
      }

      setLeft(SHADOW_SECONDS);
      mr.start();
      setRecording(true);
    } catch {
      setMicBlocked(true);
    }
  };

  const remainingTries = MAX_TRIES - used;

  return (
    <li className="grid gap-3 rounded-3xl border border-border bg-card p-4 shadow-cozy">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="w-fit rounded-full bg-terracotta-soft px-3 py-1 text-xs font-bold">
          🎭 {loc(line.emotion, native)}
        </span>
        {silentDone && (
          <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-3 py-1 text-xs font-bold text-foreground">
            <CheckCircle2 className="size-3.5 text-foreground" />
            {t("silentDone", native)}
          </span>
        )}
      </div>

      <div className="flex items-start justify-between gap-2">
        <p dir="ltr" className="min-w-0 text-start font-display text-lg leading-snug">
          {line.text}
        </p>
        <SpeakButton text={line.text} target={target} native={native} gender={voiceGender} mood={mood} />
      </div>

      {/* Option A: Open Mic & Speak */}
      <div className="flex flex-wrap items-center gap-2">
        {recording ? (
          <Button className="h-11 rounded-full bg-terracotta px-5 text-foreground hover:bg-terracotta/90" onClick={stop}>
            <Square /> {t("stopRec", native)}
          </Button>
        ) : (
          <Button className="h-11 rounded-full px-5" disabled={!canRecord(used)} onClick={() => void start()}>
            <Mic /> {t("record", native)}
          </Button>
        )}
        <span
          dir="ltr"
          role="timer"
          className={`rounded-full px-3 py-1.5 text-sm font-bold tabular-nums ${recording ? "bg-terracotta-soft" : "bg-muted"}`}
        >
          00:{String(recording ? left : SHADOW_SECONDS).padStart(2, "0")}
        </span>
        <span className="text-xs text-muted-foreground">
          {remainingTries > 0 ? t("triesLeft", native, { n: remainingTries }) : t("noTries", native)}
        </span>
      </div>

      {/* Clear inline notice when browser blocks/denies microphone */}
      {micBlocked && (
        <div className="flex items-start gap-2 rounded-2xl border border-dashed border-terracotta bg-terracotta-soft/70 p-3 text-xs leading-relaxed font-bold text-foreground">
          <Lock className="mt-0.5 size-4 shrink-0 text-terracotta" />
          <span>{t("micDenied", native)}</span>
        </div>
      )}

      {/* Optional live speech transcript */}
      {heard && (
        <div className="rounded-2xl bg-sage-soft/60 p-3 text-xs">
          <p className="font-bold text-muted-foreground">{t("heardText", native)}</p>
          <p dir="ltr" className="mt-0.5 text-start font-display text-sm text-foreground">
            “{heard}”
          </p>
        </div>
      )}

      {/* Option B: Silent / Mute Practice */}
      <button
        type="button"
        onClick={() => {
          if (!silentDone) playChime();
          onSilentDone();
        }}
        className={`flex w-full items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-xs font-bold transition ${
          silentDone
            ? "border-sage bg-sage-soft text-foreground"
            : "border-dashed border-border bg-background text-muted-foreground hover:border-sage hover:text-foreground"
        }`}
      >
        <VolumeX className="size-4 shrink-0" />
        <span>{silentDone ? t("silentDone", native) : t("silentBtn", native)}</span>
      </button>

      {clips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {clips.map((url, i) => (
            <Button
              key={url}
              variant="secondary"
              size="sm"
              className="rounded-full"
              aria-label={`${t("playMine", native)} — ${t("tryN", native, { n: i + 1 })}`}
              onClick={() => void new Audio(url).play()}
            >
              <Play /> {t("playMine", native)} · {i + 1}
            </Button>
          ))}
        </div>
      )}
    </li>
  );
}

export function ShadowStep({
  session,
  native,
  voiceGender,
  onVoiceGender,
  update,
}: {
  session: SessionState;
  native: Native;
  voiceGender: VoiceGender;
  onVoiceGender: (g: VoiceGender) => void;
  update: UpdateSession;
}) {
  const { scene, tries } = session;
  const silentLines = session.silentLines ?? [];
  const totalTries = tries.reduce((a, b) => a + (b ?? 0), 0);
  const mood = inferVoiceMood(scene);

  const toggleSilentLine = (idx: number) => {
    update((s) => {
      const current = s.silentLines ?? [];
      const next = current.includes(idx) ? current.filter((i) => i !== idx) : [...current, idx];
      return { ...s, silentLines: next };
    });
  };

  return (
    <section className="grid gap-4">
      <DodoSays mood={totalTries > 0 || silentLines.length > 0 ? "impressed" : "sarcastic"}>
        {silentLines.length > 0 && totalTries === 0
          ? t("silentMarked", native)
          : totalTries > 0
            ? recLine(native, totalTries - 1)
            : t("s3Dodo", native)}
      </DodoSays>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-muted/70 px-3.5 py-2.5">
        <p className="text-xs font-semibold text-muted-foreground">{t("silentHint", native)}</p>
        <VoiceGenderToggle value={voiceGender} native={native} onChange={onVoiceGender} />
      </div>

      <ul className="grid gap-3">
        {scene.shadow.map((line, i) => (
          <Recorder
            key={line.text}
            line={line}
            target={scene.target}
            native={native}
            voiceGender={voiceGender}
            mood={mood}
            used={tries[i] ?? 0}
            silentDone={silentLines.includes(i)}
            onTry={() =>
              update((s) => {
                const next = [...s.tries];
                next[i] = (next[i] ?? 0) + 1;
                return { ...s, tries: next };
              })
            }
            onSilentDone={() => toggleSilentLine(i)}
          />
        ))}
      </ul>
    </section>
  );
}
