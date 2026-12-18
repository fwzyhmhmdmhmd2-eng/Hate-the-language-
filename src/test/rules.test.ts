import { describe, expect, it } from "vitest";

import { SCENES } from "@/lib/hate/scenes";
import { MAX_TRIES, SESSION_SECONDS, SHADOW_SECONDS, canRecord, formatClock } from "@/lib/hate/rules";

describe("session rules", () => {
  it("runs a 20-minute session", () => {
    expect(SESSION_SECONDS).toBe(1200);
    expect(formatClock(SESSION_SECONDS)).toBe("20:00");
  });

  it("offers ready scenes in all four categories, all in English", () => {
    expect(SCENES.length).toBeGreaterThanOrEqual(9);
    expect(SCENES.every((s) => s.target === "en")).toBe(true);
    expect(new Set(SCENES.map((s) => s.category))).toEqual(new Set(["movie", "novel", "song", "comedy"]));
  });

  it("gives 20 seconds per shadowing take", () => {
    expect(SHADOW_SECONDS).toBe(20);
  });

  it("allows up to 3 tries per sentence and no more", () => {
    expect(MAX_TRIES).toBe(3);
    expect(canRecord(0)).toBe(true);
    expect(canRecord(2)).toBe(true);
    expect(canRecord(3)).toBe(false);
  });

  it("counts all matching vocabulary words/phrases in writing feedback", async () => {
    const { demoFeedback } = await import("@/lib/hate/build-scene");
    const scene = SCENES.find((s) => s.id === "en-comedy")!;
    const res = demoFeedback("I Pretend To work inside my tiny Cubicle out of Spite.", scene, "ar");
    expect(res.verdict).toBe("great");
    expect(res.comment).toContain("3");
  });

  it("computes calendar day differences for streak pause and mystery unlock", async () => {
    const { dayDiff, DODO_SECRETS } = await import("@/lib/hate/extras");
    expect(dayDiff("2026-12-18", "2026-12-18")).toBe(0);
    expect(dayDiff("2026-12-18", "2026-12-19")).toBe(1);
    expect(dayDiff("2026-12-18", "2026-12-20")).toBe(2);
    expect(dayDiff("2026-12-31", "2027-01-01")).toBe(1);
    expect(DODO_SECRETS.length).toBeGreaterThanOrEqual(4);
    expect(DODO_SECRETS.every((s) => s.teaser.ar && s.teaser.es && s.reveal.ar && s.reveal.es)).toBe(true);
  });

  it("maps scene moods and categories to expressive TTS voice moods", async () => {
    const { inferVoiceMood } = await import("@/lib/hate/speech");
    expect(inferVoiceMood({ id: "en-drama", category: "movie" })).toBe("drama");
    expect(inferVoiceMood({ id: "en-novel", category: "novel" })).toBe("novel");
    expect(inferVoiceMood({ id: "en-song-1", category: "song" })).toBe("song");
    expect(inferVoiceMood({ id: "en-comedy-1", category: "comedy" })).toBe("comedy");
    expect(inferVoiceMood({ id: "en-comedy", category: "movie" })).toBe("comedy");
  });
});
