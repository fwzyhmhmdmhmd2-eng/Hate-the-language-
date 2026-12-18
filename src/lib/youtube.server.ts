import type { Cue } from "./hate/youtube";

const CLIENTS = [
  {
    ua: "com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip",
    client: { clientName: "ANDROID", clientVersion: "20.10.38", androidSdkVersion: 34, hl: "en" },
  },
  {
    ua: "com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X)",
    client: { clientName: "IOS", clientVersion: "20.10.4", deviceModel: "iPhone16,2", hl: "en" },
  },
];
const MAX_CUES = 3000;

interface Track {
  baseUrl?: string;
  languageCode?: string;
  kind?: string;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (whole, code: string) => {
      if (code.startsWith("#x") || code.startsWith("#X")) return String.fromCodePoint(parseInt(code.slice(2), 16));
      if (code.startsWith("#")) return String.fromCodePoint(parseInt(code.slice(1), 10));
      return ENTITIES[code] ?? whole;
    })
    .replace(/\s+/g, " ")
    .trim();

function parseCaptions(xml: string): Cue[] {
  const cues: Cue[] = [];
  // Newer format: <p t="ms">…</p>; older format: <text start="seconds">…</text>
  for (const m of xml.matchAll(/<p\b[^>]*\bt="(\d+)"[^>]*>([\s\S]*?)<\/p>/g)) {
    const text = decode(m[2] ?? "");
    if (text) cues.push({ start: Number(m[1]) / 1000, text });
  }
  if (cues.length === 0)
    for (const m of xml.matchAll(/<text\b[^>]*\bstart="([\d.]+)"[^>]*>([\s\S]*?)<\/text>/g)) {
      const text = decode(decode(m[2] ?? ""));
      if (text) cues.push({ start: Number(m[1]), text });
    }
  return cues.slice(0, MAX_CUES);
}

/** English captions of a YouTube video, or null when YouTube will not hand them over. */
export async function fetchEnglishCaptions(videoId: string): Promise<Cue[] | null> {
  for (const { ua, client } of CLIENTS) {
    try {
      const res = await fetch("https://www.youtube.com/youtubei/v1/player?prettyPrint=false", {
        method: "POST",
        headers: { "content-type": "application/json", "user-agent": ua },
        body: JSON.stringify({ videoId, context: { client } }),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as {
        captions?: { playerCaptionsTracklistRenderer?: { captionTracks?: Track[] } };
      };
      const tracks = (data.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? []).filter((t) =>
        t.languageCode?.toLowerCase().startsWith("en"),
      );
      const track = tracks.find((t) => t.kind !== "asr") ?? tracks[0];
      if (!track?.baseUrl) continue;
      const url = new URL(track.baseUrl);
      if (url.protocol !== "https:" || !url.hostname.endsWith(".youtube.com")) continue;
      const xml = await (await fetch(url, { headers: { "user-agent": ua } })).text();
      const cues = parseCaptions(xml);
      if (cues.length > 0) return cues;
    } catch (error) {
      console.error("YouTube captions fetch failed", error);
    }
  }
  return null;
}
