/** The rules of a session, as the owner defined them. */
export const SESSION_SECONDS = 20 * 60;
export const SHADOW_SECONDS = 20;
export const MAX_TRIES = 3;
export const STEP_COUNT = 4;
export const MAX_PASTE_CHARS = 1500;
/** Video captions carry timestamps, so they may be longer than a pasted scene. */
export const MAX_ANALYZE_CHARS = 4000;

export function canRecord(triesUsed: number): boolean {
  return triesUsed < MAX_TRIES;
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
