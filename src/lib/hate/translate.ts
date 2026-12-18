import type { Native } from "./types";

const ARABIC_RE = /[\u0600-\u06FF]/;
const SPANISH_HINTS_RE = /[áéíóúüñ¿¡]|\b(que|para|pero|con|una|uno|los|las|por|como|más|está|tengo|quiero|hola|gracias|porque|muy|todo|nada|sin|sobre|esta|este|pero|cuando|donde|siempre|nunca|mi|tu|su)\b/i;

export function detectInputLang(text: string, fallbackNative: Native): "ar" | "es" | "en" {
  const sample = text.trim();
  if (ARABIC_RE.test(sample)) return "ar";
  if (SPANISH_HINTS_RE.test(sample)) return "es";
  // Check if mostly plain ASCII Latin letters — treat as English.
  const latinLetters = (sample.match(/[a-zA-Z]/g) ?? []).length;
  if (latinLetters > 0) return "en";
  return fallbackNative;
}

/**
 * Free browser-side translation via MyMemory API (no API key required).
 * Returns the translated string or null if offline / rate-limited.
 */
export async function translateMyMemory(text: string, from: "ar" | "es" | "en", to: "ar" | "es" | "en"): Promise<string | null> {
  const trimmed = text.trim().slice(0, 480);
  if (!trimmed || from === to) return trimmed || null;
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=${from}|${to}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = (await res.json()) as { responseData?: { translatedText?: string }; responseStatus?: number };
    const out = data.responseData?.translatedText?.trim();
    if (!out) return null;
    // MyMemory occasionally returns uppercase warning text on quota errors.
    if (/MYMEMORY WARNING/i.test(out)) return null;
    return out;
  } catch {
    return null;
  }
}

export function splitFreeSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?؟…])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 10);
}
