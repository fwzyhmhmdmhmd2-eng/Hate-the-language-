export interface Cue {
  start: number;
  text: string;
}
export interface SceneVideo {
  id: string;
  start: number;
  /** 0 means "play to the end". */
  end: number;
}

export const CLIP_LENGTHS = [30, 60, 90] as const;
export const DEFAULT_CLIP = 60;

/** Reads the video id out of any common YouTube link. */
export function parseVideoId(input: string): string | null {
  const raw = input.trim();
  if (/^[\w-]{11}$/.test(raw)) return raw;
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m|music)\./, "");
  let id: string | null | undefined = null;
  if (host === "youtu.be") id = url.pathname.split("/")[1];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const parts = url.pathname.split("/").filter(Boolean);
    id = parts[0] === "watch" ? url.searchParams.get("v") : ["shorts", "embed", "live", "v"].includes(parts[0] ?? "") ? parts[1] : null;
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

export const cleanCue = (text: string) =>
  text
    .replace(/\[[^\]]*\]|[♪♫]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function cuesIn(cues: Cue[], start: number, end: number): Cue[] {
  return cues.filter((c) => c.start >= start && c.start < end && cleanCue(c.text));
}

/** The start (in whole seconds) of the chattiest window of the given length. */
export function pickWindow(cues: Cue[], length: number = DEFAULT_CLIP): number {
  let best = 0;
  let bestChars = -1;
  let from = 0;
  let chars = 0;
  for (let to = 0; to < cues.length; to++) {
    chars += cleanCue(cues[to]?.text ?? "").length;
    while ((cues[to]?.start ?? 0) - (cues[from]?.start ?? 0) >= length) {
      chars -= cleanCue(cues[from]?.text ?? "").length;
      from++;
    }
    if (chars > bestChars) {
      bestChars = chars;
      best = Math.floor(cues[from]?.start ?? 0);
    }
  }
  return best;
}

export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
