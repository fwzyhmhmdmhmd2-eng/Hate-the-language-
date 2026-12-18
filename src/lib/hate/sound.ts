/** Subtle synthesized sound effects via Web Audio API. Zero external audio files. */

let ctx: AudioContext | null = null;
let mutedFlag = false;

export function setMuted(muted: boolean) {
  mutedFlag = muted;
}

export function isMuted(): boolean {
  return mutedFlag;
}

function getCtx(): AudioContext | null {
  if (mutedFlag || typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
  return ctx;
}

function tone(
  ac: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.08,
  slideTo?: number,
) {
  const now = ac.currentTime + startOffset;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.03, duration * 0.2));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Gentle positive chime for quiz correct answers and saving to the pocket notebook. */
export function playChime() {
  const ac = getCtx();
  if (!ac) return;
  tone(ac, 587.33, 0, 0.22, "triangle", 0.08); // D5
  tone(ac, 880, 0.09, 0.32, "sine", 0.07); // A5
}

/** Soft low bump for a wrong quiz answer — gentle, never harsh. */
export function playWrong() {
  const ac = getCtx();
  if (!ac) return;
  tone(ac, 240, 0, 0.2, "triangle", 0.06, 175);
  tone(ac, 185, 0.12, 0.25, "sine", 0.05, 140);
}

/** Sleepy descending yawn tone when entering Dodo's single nap break. */
export function playYawn() {
  const ac = getCtx();
  if (!ac) return;
  tone(ac, 360, 0, 0.35, "sine", 0.06, 440);
  tone(ac, 440, 0.3, 0.65, "sine", 0.06, 195);
  tone(ac, 220, 0.6, 0.45, "triangle", 0.035, 130);
}

/** Cozy celebratory fanfare on the survival certificate screen. */
export function playFanfare() {
  const ac = getCtx();
  if (!ac) return;
  tone(ac, 523.25, 0, 0.18, "triangle", 0.07); // C5
  tone(ac, 659.25, 0.11, 0.18, "triangle", 0.07); // E5
  tone(ac, 783.99, 0.22, 0.22, "triangle", 0.07); // G5
  tone(ac, 1046.5, 0.34, 0.55, "sine", 0.08); // C6
}
