import { describe, expect, it } from "vitest";

import { actingPlan } from "@/lib/hate/acting";
import { cuesIn, parseVideoId, pickWindow, type Cue } from "@/lib/hate/youtube";

describe("voice acting", () => {
  const beats = actingPlan([
    { text: "Maya: You're late! Where were you?" },
    { text: "Leo: I was... thinking." },
    { text: "Fine.", speaker: "Maya" },
  ]);

  it("never reads speaker names out loud", () => {
    expect(beats.map((b) => b.text)).toEqual(["You're late!", "Where were you?", "I was...", "thinking.", "Fine."]);
  });

  it("gives each character their own voice and keeps it", () => {
    expect(beats.map((b) => b.cast)).toEqual([1, 1, 2, 2, 1]);
  });

  it("acts by punctuation: energy for !, rising tone for ?, slow long pause after ...", () => {
    const [shout, question, trailing, plain] = beats;
    expect(shout?.pitch).toBeGreaterThan(0);
    expect(shout?.rate).toBeGreaterThan(1);
    expect(question?.pitch).toBeGreaterThan(shout?.pitch ?? 0);
    expect(trailing?.rate).toBeLessThan(1);
    expect(trailing?.pause).toBeGreaterThan(plain?.pause ?? 0);
  });
});

describe("YouTube scenes", () => {
  it("reads the video id from common YouTube links", () => {
    for (const link of [
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=42s",
      "https://youtu.be/dQw4w9WgXcQ?si=abc",
      "youtube.com/shorts/dQw4w9WgXcQ",
      "https://m.youtube.com/embed/dQw4w9WgXcQ",
    ])
      expect(parseVideoId(link)).toBe("dQw4w9WgXcQ");
    expect(parseVideoId("https://example.com/watch?v=dQw4w9WgXcQ")).toBeNull();
  });

  it("picks the chattiest 60 seconds", () => {
    const cues: Cue[] = [
      { start: 0, text: "Hi." },
      { start: 100, text: "This is where everybody suddenly talks a lot." },
      { start: 130, text: "And they keep talking for a long while." },
      { start: 300, text: "Bye." },
    ];
    const start = pickWindow(cues);
    expect(start).toBe(100);
    expect(cuesIn(cues, start, start + 60)).toHaveLength(2);
  });
});
