import { actingPlan, type Line } from "./acting";
import type { SceneCategory, Target, VoiceGender } from "./types";

const VOICE_LANG: Record<Target, string> = { en: "en-US" };

export type VoiceMood = "drama" | "novel" | "song" | "comedy" | "neutral";

/** Base pitch/rate tuning for each scene mood so reading feels expressive instead of robotic. */
const MOOD_TUNING: Record<VoiceMood, { rate: number; pitch: number }> = {
  drama: { rate: 1.07, pitch: 0.08 },
  novel: { rate: 0.89, pitch: -0.05 },
  song: { rate: 0.88, pitch: -0.04 },
  comedy: { rate: 1.08, pitch: 0.1 },
  neutral: { rate: 1, pitch: 0 },
};

export function inferVoiceMood(scene?: { id?: string; category?: SceneCategory }): VoiceMood {
  if (!scene) return "neutral";
  if (scene.id === "en-comedy" || scene.category === "comedy") return "comedy";
  if (scene.category === "novel") return "novel";
  if (scene.category === "song") return "song";
  if (scene.id === "en-drama" || scene.id === "en-villain" || scene.id === "en-heist" || scene.category === "movie") {
    return "drama";
  }
  return "neutral";
}

/** Natural/premium browser voices ranked highest over robotic defaults. */
const NATURAL_RE = /natural|neural|online\s*\(natural\)|enhanced|premium/i;
const GOOGLE_RE = /google\s+(us|uk)\s+english/i;
const FEMALE_RE =
  /female|samantha|victoria|karen|moira|tessa|zira|susan|fiona|aria|jenny|sonia|libby|allison|ava|serena|kate|hazel|emma|michelle|clara|google us english|google uk english female/i;
const MALE_RE =
  /\bmale\b|daniel|alex|fred|david|mark|george|james|guy|ryan|tom|oliver|aaron|arthur|gordon|rishi|andrew|brian|christopher|eric|stephen|google uk english male/i;

let preferredGender: VoiceGender = "female";
let run = 0;
let timer: number | undefined;
// Kept so the browser does not drop the utterance before it ends.
let current: SpeechSynthesisUtterance | null = null;

export function setVoiceGender(gender: VoiceGender) {
  preferredGender = gender;
}

export function getVoiceGender(): VoiceGender {
  return preferredGender;
}

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

/** Asks the browser for its voices early; phones load them late. */
export function primeVoices() {
  if (canSpeak()) window.speechSynthesis.getVoices();
}

export function stopSpeaking() {
  run++;
  window.clearTimeout(timer);
  current = null;
  if (canSpeak() && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
    window.speechSynthesis.cancel();
  }
}

function voiceScore(v: SpeechSynthesisVoice): number {
  let score = 0;
  if (NATURAL_RE.test(v.name)) score += 100;
  if (GOOGLE_RE.test(v.name)) score += 60;
  if (/samantha|daniel|aria|jenny|guy|sonia|libby|ryan|karen|moira|serena|ava|andrew|emma/i.test(v.name)) {
    score += 40;
  }
  if (/en-us/i.test(v.lang)) score += 12;
  else if (/en-gb/i.test(v.lang)) score += 10;
  if (!v.localService) score += 8;
  return score;
}

function pickVoice(target: Target, gender: VoiceGender): { voice: SpeechSynthesisVoice | undefined; matchedGender: boolean } {
  const english = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith(target))
    .sort((a, b) => voiceScore(b) - voiceScore(a));

  if (english.length === 0) return { voice: undefined, matchedGender: false };

  const isMale = (v: SpeechSynthesisVoice) => MALE_RE.test(v.name) && !/female/i.test(v.name);
  const isFemale = (v: SpeechSynthesisVoice) => FEMALE_RE.test(v.name) && !isMale(v);

  const pool = english.filter(gender === "male" ? isMale : isFemale);
  if (pool.length > 0) return { voice: pool[0], matchedGender: true };

  return { voice: english.find((v) => v.default) ?? english[0], matchedGender: false };
}

export interface SpeakOptions {
  gender?: VoiceGender;
  mood?: VoiceMood;
}

/**
 * Expressive browser TTS: prioritizes natural/premium voices, respects Male/Female toggle,
 * and tunes rate/pitch based on scene mood + punctuation acting beats.
 */
export function speakLines(
  lines: Line[],
  target: Target,
  rate: number,
  onEnd?: () => void,
  onError?: () => void,
  options: SpeakOptions = {},
): boolean {
  if (!canSpeak()) return false;
  const synth = window.speechSynthesis;
  const busy = synth.speaking || synth.pending;
  stopSpeaking();
  const me = run;
  const beats = actingPlan(lines);
  const gender = options.gender ?? preferredGender;
  const mood = MOOD_TUNING[options.mood ?? "neutral"];
  const { voice, matchedGender } = pickVoice(target, gender);

  // Subtle pitch nudge when the browser only has one voice gender available.
  const genderPitch = matchedGender ? 0 : gender === "male" ? -0.18 : 0.08;

  const say = (i: number) => {
    if (me !== run) return;
    const beat = beats[i];
    if (!beat) {
      current = null;
      onEnd?.();
      return;
    }
    const u = new SpeechSynthesisUtterance(beat.text);
    u.lang = voice?.lang || VOICE_LANG[target];
    if (voice) u.voice = voice;
    u.pitch = Math.min(1.6, Math.max(0.65, 1 + mood.pitch + beat.pitch + genderPitch));
    u.rate = Math.min(1.45, Math.max(0.65, rate * mood.rate * beat.rate));
    u.onend = () => {
      if (me !== run) return;
      timer = window.setTimeout(() => say(i + 1), beat.pause);
    };
    u.onerror = (e) => {
      if (me !== run || e.error === "interrupted" || e.error === "canceled") return;
      run++;
      onEnd?.();
      onError?.();
    };
    current = u;
    synth.resume();
    synth.speak(u);
  };

  // Some phones drop a sentence spoken right after a cancel, so wait a moment in that case only.
  if (busy) timer = window.setTimeout(() => say(0), 90);
  else say(0);
  return true;
}

export function speak(
  text: string,
  target: Target,
  rate: number,
  onEnd?: () => void,
  onError?: () => void,
  options: SpeakOptions = {},
): boolean {
  return speakLines([{ text }], target, rate, onEnd, onError, options);
}
