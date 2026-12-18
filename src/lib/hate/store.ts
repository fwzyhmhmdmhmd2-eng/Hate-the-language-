import { useCallback, useEffect, useState } from "react";

import { DODO_SECRETS, dayDiff, localDayKey } from "./extras";
import { SESSION_SECONDS } from "./rules";
import { setMuted } from "./sound";
import { setVoiceGender } from "./speech";
import type {
  AppState,
  L,
  MysteryState,
  PastVocabItem,
  PocketItem,
  Scene,
  SessionState,
  StreakData,
  VocabItem,
} from "./types";

const KEY = "hatethelanguage:v1";
export const PAST_VOCAB_KEY = "hatethelanguage_past_vocab";
export const POCKET_KEY = "hatethelanguage_pocket";
export const LAST_VISIT_KEY = "hatethelanguage_last_visit";
export const STREAK_KEY = "hatethelanguage_streak";
export const MYSTERY_KEY = "hatethelanguage_mystery";
const DAY_MS = 24 * 60 * 60 * 1000;

const DEFAULT: AppState = {
  native: "ar",
  target: "en",
  completed: 0,
  session: null,
  muted: false,
  voiceGender: "female",
};
const DEFAULT_STREAK: StreakData = { days: 0, lastDay: null };
const DEFAULT_MYSTERY: MysteryState = { secretIndex: 0, lockedOnDay: null, unlocked: false };

export function newSession(scene: Scene): SessionState {
  return {
    scene,
    step: 0,
    maxStep: 0,
    nap: false,
    done: false,
    simple: false,
    remaining: SESSION_SECONDS,
    paused: false,
    tries: [],
    writing: "",
    feedback: null,
    phase: "blind",
    blindScore: null,
    summary: "",
    summaryReply: null,
    silentLines: [],
  };
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked
  }
}

function mergeVocab(
  existing: PastVocabItem[],
  incoming: { term: string; meaning: L; example?: string }[],
): PastVocabItem[] {
  const map = new Map<string, PastVocabItem>();
  for (const item of existing) {
    if (item?.term) map.set(item.term.toLowerCase().trim(), item);
  }
  const now = Date.now();
  for (const item of incoming) {
    const term = item.term.trim();
    if (!term) continue;
    const key = term.toLowerCase();
    const prev = map.get(key);
    const mergedMeaning: L = { ...(prev?.meaning ?? {}), ...item.meaning };
    if (!mergedMeaning.ar && !mergedMeaning.es) continue;
    const next: PastVocabItem = {
      term,
      meaning: mergedMeaning,
      savedAt: now,
    };
    const example = item.example ?? prev?.example;
    if (example) next.example = example;
    map.set(key, next);
  }
  return Array.from(map.values()).slice(-150);
}

/** Visitor settings, progress, absence check, survival streak, mystery card, past vocab, and pocket notebook (100% localStorage). */
export function useAppState() {
  const [state, setState] = useState<AppState>(DEFAULT);
  const [pastVocab, setPastVocab] = useState<PastVocabItem[]>([]);
  const [pocket, setPocket] = useState<PocketItem[]>([]);
  const [streak, setStreak] = useState<StreakData>(DEFAULT_STREAK);
  const [mystery, setMystery] = useState<MysteryState>(DEFAULT_MYSTERY);
  const [wasAbsent, setWasAbsent] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = readJson<Partial<AppState> | null>(KEY, null);
      if (saved) {
        const session = saved.session?.scene.target === "en" ? saved.session : null;
        const nextState: AppState = {
          ...DEFAULT,
          ...saved,
          target: "en",
          muted: Boolean(saved.muted),
          voiceGender: saved.voiceGender === "male" ? "male" : "female",
          session: session
            ? {
                ...session,
                phase: session.phase ?? "blind",
                blindScore: session.blindScore ?? null,
                summary: session.summary ?? "",
                summaryReply: session.summaryReply ?? null,
                silentLines: Array.isArray(session.silentLines) ? session.silentLines : [],
              }
            : null,
        };
        setState(nextState);
        setMuted(Boolean(nextState.muted));
        setVoiceGender(nextState.voiceGender ?? "female");
      }

      const savedVocab = readJson<PastVocabItem[]>(PAST_VOCAB_KEY, []);
      if (Array.isArray(savedVocab)) setPastVocab(savedVocab);

      const savedPocket = readJson<PocketItem[]>(POCKET_KEY, []);
      if (Array.isArray(savedPocket)) setPocket(savedPocket);

      const savedStreak = readJson<Partial<StreakData> | null>(STREAK_KEY, null);
      if (savedStreak && typeof savedStreak.days === "number") {
        setStreak({ days: Math.max(0, savedStreak.days), lastDay: savedStreak.lastDay ?? null });
      }

      const savedMystery = readJson<Partial<MysteryState> | null>(MYSTERY_KEY, null);
      if (savedMystery && typeof savedMystery.secretIndex === "number") {
        setMystery({
          secretIndex: Math.abs(savedMystery.secretIndex) % DODO_SECRETS.length,
          lockedOnDay: savedMystery.lockedOnDay ?? null,
          unlocked: Boolean(savedMystery.unlocked),
        });
      }

      const lastVisitRaw = localStorage.getItem(LAST_VISIT_KEY);
      if (lastVisitRaw) {
        const lastVisit = Number(lastVisitRaw);
        if (Number.isFinite(lastVisit) && Date.now() - lastVisit >= DAY_MS) {
          setWasAbsent(true);
        }
      }
      localStorage.setItem(LAST_VISIT_KEY, String(Date.now()));
    } catch {
      // unreadable storage: start fresh
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    setMuted(Boolean(state.muted));
    setVoiceGender(state.voiceGender ?? "female");
    writeJson(KEY, state);
  }, [state, ready]);

  useEffect(() => {
    if (!ready) return;
    writeJson(PAST_VOCAB_KEY, pastVocab);
  }, [pastVocab, ready]);

  useEffect(() => {
    if (!ready) return;
    writeJson(POCKET_KEY, pocket);
  }, [pocket, ready]);

  useEffect(() => {
    if (!ready) return;
    writeJson(STREAK_KEY, streak);
  }, [streak, ready]);

  useEffect(() => {
    if (!ready) return;
    writeJson(MYSTERY_KEY, mystery);
  }, [mystery, ready]);

  const addPastVocab = useCallback((items: VocabItem[]) => {
    if (!items.length) return;
    setPastVocab((prev) => mergeVocab(prev, items));
  }, []);

  const togglePocket = useCallback((item: Omit<PocketItem, "savedAt">) => {
    let added = false;
    setPocket((prev) => {
      const exists = prev.some((p) => p.id === item.id);
      if (exists) return prev.filter((p) => p.id !== item.id);
      added = true;
      return [{ ...item, savedAt: Date.now() }, ...prev].slice(0, 200);
    });
    if (item.kind === "vocab") {
      setPastVocab((prev) =>
        mergeVocab(prev, [
          {
            term: item.text,
            meaning: item.translation,
            ...(item.example ? { example: item.example } : {}),
          },
        ]),
      );
    }
    return added;
  }, []);

  const removePocket = useCallback((id: string) => {
    setPocket((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const isSaved = useCallback((id: string) => pocket.some((p) => p.id === id), [pocket]);

  const recordSessionComplete = useCallback(() => {
    const today = localDayKey();
    setStreak((prev) => {
      // Anti-Duolingo: pause on missed days, never reset to zero!
      if (prev.lastDay === today) return prev;
      return { days: prev.days + 1, lastDay: today };
    });
    setMystery((prev) => {
      // Keep the same locked card if already locked today.
      if (prev.lockedOnDay === today && !prev.unlocked) return prev;
      const nextIndex = prev.lockedOnDay === null ? 0 : (prev.secretIndex + 1) % DODO_SECRETS.length;
      return { secretIndex: nextIndex, lockedOnDay: today, unlocked: false };
    });
  }, []);

  const revealMystery = useCallback(() => {
    setMystery((prev) => ({ ...prev, unlocked: true }));
  }, []);

  const today = localDayKey();
  const isStreakPaused = Boolean(streak.days > 0 && streak.lastDay && dayDiff(streak.lastDay, today) >= 2);
  const isMysteryReadyToUnlock = Boolean(
    mystery.lockedOnDay && dayDiff(mystery.lockedOnDay, today) >= 1,
  );
  const currentSecret = DODO_SECRETS[mystery.secretIndex % DODO_SECRETS.length] ?? DODO_SECRETS[0]!;

  return {
    state,
    setState,
    ready,
    wasAbsent,
    pastVocab,
    addPastVocab,
    pocket,
    togglePocket,
    removePocket,
    isSaved,
    streak,
    isStreakPaused,
    mystery,
    currentSecret,
    isMysteryReadyToUnlock,
    recordSessionComplete,
    revealMystery,
  };
}
