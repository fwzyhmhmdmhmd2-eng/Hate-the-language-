import { PaymentRequiredError, streamResponse } from "@lovable.dev/ai-gateway";

import type { AiError } from "./hate/schemas";

const LANG = { en: "English", ar: "Arabic", es: "Spanish" } as const;
export const langName = (code: keyof typeof LANG) => LANG[code];

export const DODO_PERSONA =
  "You are Dodo, a sleepy, bored, lazy but hilariously sarcastic cute panda who reluctantly helps people learn languages. " +
  "You are witty and teasing, never cruel, never academic. Keep everything short.";

type JsonSchema = Record<string, unknown>;

/** Streams a structured answer to its end and returns the parsed JSON. */
export async function runJson(instructions: string, input: string, name: string, schema: JsonSchema) {
  const stream = await streamResponse({
    model: "openai/gpt-6-astra",
    instructions,
    input,
    text: { format: { type: "json_schema", name, schema, strict: true } },
  });
  let out = "";
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") out += event.delta;
  }
  return JSON.parse(out) as unknown;
}

export function classifyAiError(error: unknown): AiError {
  console.error("Dodo AI call failed", error);
  return error instanceof PaymentRequiredError ? "credits" : "failed";
}

const str = { type: "string" };
const obj = (properties: Record<string, unknown>) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});
const arr = (items: unknown) => ({ type: "array", items });
const pair = obj({ text: str, translation: str, speaker: str });
const timedPair = obj({ text: str, translation: str, speaker: str, start: { type: "number" } });

export const ANALYSIS_SCHEMA = obj({
  title: str,
  sentences: arr(timedPair),
  simple: arr(pair),
  vocab: arr(obj({ term: str, meaning: str, example: str })),
  grammar: obj({ title: str, body: str, example: str }),
  shadow: arr(obj({ text: str, emotion: str })),
  quote: str,
});

export const REVIEW_SCHEMA = obj({
  verdict: { type: "string", enum: ["great", "ok", "oops"] },
  corrected: str,
  comment: str,
});
