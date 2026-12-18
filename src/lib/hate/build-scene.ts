import { t } from "./i18n";
import type { AnalysisData } from "./schemas";
import { splitSpeaker } from "./acting";
import type { Feedback, Native, Scene, Sentence, Target } from "./types";
import { cleanCue, type Cue, type SceneVideo } from "./youtube";

const splitSentences = (text: string) =>
  text
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 12);

const withVideo = (native: Native, video?: SceneVideo) =>
  video
    ? { emoji: "📺", mood: { [native]: t("ytMood", native) }, video }
    : { emoji: "📋", mood: { [native]: t("pasteTitle", native) } };

/** A pasted or YouTube scene after AI analysis. */
export function sceneFromAnalysis(a: AnalysisData, native: Native, target: Target, video?: SceneVideo): Scene {
  const l = (s: string) => ({ [native]: s });
  const line = (s: { text: string; translation: string; speaker: string; start?: number }): Sentence => ({
    text: s.text.replace(/^\[[\d.]+\]\s*/, ""),
    tr: l(s.translation),
    ...(s.speaker.trim() ? { speaker: s.speaker.trim() } : {}),
    ...(video && s.start !== undefined && s.start >= 0 ? { start: s.start } : {}),
  });
  return {
    ...withVideo(native, video),
    id: `pasted-${a.quote.length}-${a.sentences.length}-${a.title.length}`,
    target,
    title: l(a.title),
    sentences: a.sentences.map(line),
    simple: a.simple.map(line),
    vocab: a.vocab.slice(0, 7).map((v) => ({ term: v.term, meaning: l(v.meaning), example: v.example })),
    grammar: { title: l(a.grammar.title), body: l(a.grammar.body), example: a.grammar.example },
    shadow: a.shadow.slice(0, 3).map((s) => ({ text: s.text, emotion: l(s.emotion) })),
    quote: a.quote,
  };
}

/** A pasted scene when the AI is unavailable: reading, listening and shadowing still work. */
export function sceneWithoutAi(
  text: string,
  native: Native,
  target: Target,
  from: { video?: SceneVideo; cues?: Cue[] } = {},
): Scene {
  const lines: Sentence[] = from.cues
    ? from.cues.slice(0, 40).map((c) => ({ text: cleanCue(c.text), tr: {}, start: c.start }))
    : splitSentences(text).map((raw) => {
        const found = splitSpeaker(raw);
        return { text: found.text, tr: {}, ...(found.speaker ? { speaker: found.speaker } : {}) };
      });
  const sentences = lines.map((s) => s.text);
  const emotions = (["emo1", "emo2", "emo3"] as const).map((k) => ({ ar: t(k, "ar"), es: t(k, "es") }));
  const picks = [...sentences].sort((a, b) => Math.abs(a.length - 60) - Math.abs(b.length - 60)).slice(0, 3);
  return {
    id: `pasted-plain-${text.length}`,
    target,
    ...withVideo(native, from.video),
    title: { [native]: t(from.video ? "ytMood" : "pasteTitle", native) },
    sentences: lines,
    simple: [],
    vocab: [],
    grammar: null,
    shadow: picks.map((s, i) => ({ text: s, emotion: emotions[i] ?? {} })),
    quote: picks[0] ?? sentences[0] ?? text.slice(0, 120),
  };
}

/** Local feedback checking ALL vocabulary words/phrases used in the learner's sentence. */
export function demoFeedback(writing: string, scene: Scene, native: Native): Feedback {
  const words = writing.trim().split(/\s+/).filter(Boolean);
  if (words.length < 4) return { verdict: "oops", corrected: "", comment: t("mockShort", native), demo: true };
  const lower = writing.toLowerCase();
  const matched = scene.vocab.filter((v) => {
    const rawTerm = v.term.toLowerCase().trim();
    if (rawTerm && lower.includes(rawTerm)) return true;
    const cleaned = rawTerm
      .replace(/\(.*?\)|^-|someone's|someone|yourself/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (cleaned.length >= 3 && lower.includes(cleaned)) return true;
    // Match multi-word phrasal verbs like "let someone down" when learner inserts a pronoun ("let him down").
    const parts = cleaned.split(" ").filter((p) => p.length >= 3);
    if (parts.length >= 2) {
      const escaped = parts.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      const flexible = new RegExp(`\\b${escaped.join("\\s+(?:\\w+\\s+)?")}\\b`, "i");
      if (flexible.test(lower)) return true;
    }
    return false;
  });

  if (matched.length > 0) {
    const list = matched.map((v) => v.term).join(", ");
    return {
      verdict: "great",
      corrected: "",
      comment: t("mockUsed", native, { n: matched.length, list }),
      demo: true,
    };
  }
  return { verdict: "ok", corrected: "", comment: t("mockNone", native), demo: true };
}
