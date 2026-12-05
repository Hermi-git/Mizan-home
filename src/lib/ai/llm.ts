import Anthropic from "@anthropic-ai/sdk";
import type { Lang } from "@/lib/types";

/**
 * Optional LLM layer for the assistant (issue #10).
 *
 * The model is called ONLY after the deterministic crisis gate and PII scrubber
 * have run (see route.ts), and is constrained strictly to the retrieved,
 * pre-vetted knowledge-base chunks — it must never invent laws, numbers, or
 * services. If no key is configured, or the model refuses/errors, the caller
 * falls back to the grounded KB answer, so the app always responds safely.
 *
 * Default model: claude-opus-5-5 (override with LLM_MODEL). Auth: LLM_API_KEY.
 */

const DEFAULT_MODEL = "claude-opus-5-5";

const LANG_NAME: Record<Lang, string> = {
  am: "Amharic",
  om: "Afaan Oromoo",
  ti: "Tigrinya",
  en: "English",
};

export interface LlmInput {
  /** PII-scrubbed user question. */
  question: string;
  /** Grounded KB chunk bodies — the ONLY facts the model may use. */
  context: string[];
  lang: Lang;
}

export function llmConfigured(): boolean {
  return Boolean(process.env.LLM_API_KEY);
}

function systemPrompt(lang: Lang): string {
  return [
    "You are a calm, caring safety-information assistant for women and girls in Ethiopia who may be experiencing gender-based violence.",
    "Answer ONLY using the facts in the provided CONTEXT. Never invent or guess laws, article numbers, phone numbers, clinics, organizations, or procedures.",
    "If the CONTEXT does not contain the answer, say you are not sure and suggest calling the free helpline 7711.",
    "This is general information, not legal advice. Be brief (2–4 short sentences), warm, non-judgmental, and survivor-centred. Never blame the user.",
    "Do not ask for, store, or repeat any personal identifying details (names, phone numbers, locations).",
    `Reply in ${LANG_NAME[lang]}.`,
  ].join(" ");
}

export async function generateGroundedAnswer(
  input: LlmInput,
): Promise<string | null> {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) return null;
  if (input.context.length === 0) return null;

  const client = new Anthropic({ apiKey });
  const model = process.env.LLM_MODEL || DEFAULT_MODEL;

  const contextBlock = input.context.map((c, i) => `[${i + 1}] ${c}`).join("\n");
  const userContent = `CONTEXT (the only facts you may use):\n${contextBlock}\n\nQUESTION:\n${input.question}`;

  try {
    const res = await client.messages.create({
      model,
      max_tokens: 1024,
      system: systemPrompt(input.lang),
      messages: [{ role: "user", content: userContent }],
    });

    // Safety: a policy refusal → fall back to the deterministic KB answer.
    if (res.stop_reason === "refusal") return null;

    const text = res.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .trim();

    return text || null;
  } catch {
    // Any transport/model error → caller uses the grounded KB fallback.
    return null;
  }
}
