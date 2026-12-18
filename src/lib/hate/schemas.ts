import { z } from "zod";

import { MAX_ANALYZE_CHARS } from "./rules";

const native = z.enum(["ar", "es"]);
const target = z.enum(["en"]);

export const AnalyzeInput = z.object({
  text: z.string().trim().min(10).max(MAX_ANALYZE_CHARS),
  /** Lines start with "[seconds]" taken from video captions. */
  timed: z.boolean().default(false),
  native,
  target,
});

const pair = z.object({ text: z.string(), translation: z.string(), speaker: z.string() });
export const Analysis = z.object({
  title: z.string(),
  sentences: z.array(pair.extend({ start: z.number() })).min(1),
  simple: z.array(pair),
  vocab: z.array(z.object({ term: z.string(), meaning: z.string(), example: z.string() })),
  grammar: z.object({ title: z.string(), body: z.string(), example: z.string() }),
  shadow: z.array(z.object({ text: z.string(), emotion: z.string() })),
  quote: z.string(),
});
export type AnalysisData = z.infer<typeof Analysis>;

export const ReviewInput = z.object({
  writing: z.string().trim().min(1).max(600),
  scene: z.string().max(2500),
  vocab: z.array(z.string().max(80)).max(10),
  native,
  target,
});

export const Review = z.object({
  verdict: z.enum(["great", "ok", "oops"]),
  corrected: z.string(),
  comment: z.string(),
});
export type ReviewData = z.infer<typeof Review>;

export type AiError = "credits" | "failed";
