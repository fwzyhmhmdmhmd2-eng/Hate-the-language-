import type { SceneVideo } from "./youtube";

export type Native = "ar" | "es";
/** English is the only language to learn. */
export type Target = "en";
export type SceneCategory = "movie" | "novel" | "song" | "comedy";
export type VoiceGender = "female" | "male";
/** Text in the visitor's language; custom scenes may only carry the active language. */
export type L = Partial<Record<Native, string>>;

export interface Sentence {
  text: string;
  tr: L;
  /** Who says the line, when the scene is a dialogue. Shown, never read aloud. */
  speaker?: string;
  /** Where the line starts in the scene's video, in seconds. */
  start?: number;
}
export interface VocabItem {
  term: string;
  meaning: L;
  example: string;
}
export interface Grammar {
  title: L;
  body: L;
  example: string;
}
export interface ShadowLine {
  text: string;
  emotion: L;
}
export interface Scene {
  id: string;
  target: Target;
  category?: SceneCategory;
  emoji: string;
  mood: L;
  title: L;
  sentences: Sentence[];
  simple: Sentence[];
  vocab: VocabItem[];
  grammar: Grammar | null;
  shadow: ShadowLine[];
  quote: string;
  video?: SceneVideo;
}
export interface Feedback {
  verdict: "great" | "ok" | "oops";
  corrected: string;
  comment: string;
  demo: boolean;
}
export interface SessionState {
  scene: Scene;
  step: number;
  maxStep: number;
  nap: boolean;
  done: boolean;
  simple: boolean;
  remaining: number;
  paused: boolean;
  tries: number[];
  writing: string;
  feedback: Feedback | null;
  phase?: "blind" | "read";
  blindScore?: 0 | 50 | 100 | null;
  summary?: string;
  summaryReply?: string | null;
  silentLines?: number[];
}
export interface PastVocabItem {
  term: string;
  meaning: L;
  example?: string;
  savedAt: number;
}
export interface PocketItem {
  id: string;
  kind: "sentence" | "vocab";
  text: string;
  translation: L;
  example?: string;
  savedAt: number;
}
export interface AppState {
  native: Native;
  target: Target;
  completed: number;
  session: SessionState | null;
  muted?: boolean;
  voiceGender?: VoiceGender;
}
export interface StreakData {
  days: number;
  lastDay: string | null;
}
export interface MysteryState {
  secretIndex: number;
  lockedOnDay: string | null;
  unlocked: boolean;
}

export function loc(l: L, native: Native): string {
  return l[native] ?? l.ar ?? l.es ?? "";
}
