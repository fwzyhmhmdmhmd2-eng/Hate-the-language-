/** Turns scene lines into a voice-acting plan: who speaks, how, and how long to pause afterwards. */
export interface Line {
  text: string;
  speaker?: string;
}
export interface Beat {
  /** What is read aloud. Never contains the speaker's name. */
  text: string;
  /** 0 is the narrator; characters are numbered from 1 in order of appearance. */
  cast: number;
  /** Added to the character's base pitch. */
  pitch: number;
  /** Multiplies the character's base speed. */
  rate: number;
  /** Silence after this beat, in milliseconds. */
  pause: number;
}

const LABEL = /^\s*(?:>>\s*)?([A-Z][A-Za-z0-9 .'’-]{0,24}):\s+(\S.*)$/s;

/** Splits "Maya: I'm late!" into the speaker and what she says. */
export function splitSpeaker(raw: string): Line {
  const m = LABEL.exec(raw);
  if (m?.[1] && m[2]) return { speaker: m[1].trim(), text: m[2].trim() };
  return { text: raw.trim() };
}

const CHUNK = /[^.!?…]+(?:\.{3}|[.!?…]+)?["”’')\]]*\s*/g;

export function actingPlan(lines: Line[]): Beat[] {
  const cast = new Map<string, number>();
  const beats: Beat[] = [];
  let lastCast = -1;

  for (const raw of lines) {
    const found = raw.speaker ? { speaker: raw.speaker, text: raw.text } : splitSpeaker(raw.text);
    const spoken = found.text.replace(/\[[^\]]*\]|[♪♫]|>>/g, " ").replace(/\s+/g, " ").trim();
    let who = 0;
    if (found.speaker) {
      const key = found.speaker.toLowerCase();
      who = cast.get(key) ?? cast.size + 1;
      cast.set(key, who);
    }
    const previous = beats[beats.length - 1];
    if (previous && lastCast !== who) previous.pause += 250;

    const chunks = spoken.match(CHUNK) ?? [];
    let added = 0;
    for (const chunk of chunks) {
      const text = chunk.trim();
      if (!/[\p{L}\p{N}]/u.test(text)) continue;
      const end = text.replace(/["”’')\]]+$/, "");
      let beat: Beat = { text, cast: who, pitch: 0, rate: 1, pause: 200 };
      if (/(\.\.\.|…)$/.test(end)) beat = { ...beat, pitch: -0.05, rate: 0.9, pause: 750 };
      else if (/!$/.test(end)) beat = { ...beat, pitch: 0.15, rate: 1.08, pause: 380 };
      else if (/\?$/.test(end)) beat = { ...beat, pitch: 0.2, rate: 1, pause: 420 };
      else if (/\.$/.test(end)) beat = { ...beat, pause: 320 };
      beats.push(beat);
      added++;
    }
    if (added > 0) {
      const lineEnd = beats[beats.length - 1];
      if (lineEnd) lineEnd.pause += 150;
      lastCast = who;
    }
  }
  return beats;
}
