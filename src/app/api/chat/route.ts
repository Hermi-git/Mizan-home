import { NextResponse } from "next/server";
import { z } from "zod";
import { detectCrisis, EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";
import { scrubPII } from "@/lib/safety/piiScrubber";
import { retrieve, entryBody } from "@/lib/content/knowledgeBase";
import { generateGroundedAnswer, llmConfigured } from "@/lib/ai/llm";
import { filterLlmOutput } from "@/lib/safety/outputFilter";
import { checkRateLimit } from "@/lib/safety/rateLimit";
import type { ChatApiResponse, Lang, RiskTier } from "@/lib/types";

export const runtime = "nodejs";

/** Best-effort client key for rate limiting — never logged. */
function clientKey(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

// Localized assistant chrome. am + en only; om/ti fall back to am (see issue #13).
const MSG = {
  crisis: {
    en: "It sounds like you may be in immediate danger. Please reach out now — you are not alone.",
    am: "አፋጣኝ አደጋ ላይ ያለሽ ይመስላል። እባክሽ አሁኑኑ እገዛ ጠይቂ — ብቻሽን አይደለሽም።",
  },
  noInfo: {
    en: "I don't have verified information on that. You can talk to a trained person on the free helpline 7711, any time.",
    am: "በዚህ ጉዳይ የተረጋገጠ መረጃ የለኝም። በማንኛውም ጊዜ በነጻ የእገዛ መስመር 7711 ከሰለጠነ ሰው ጋር መነጋገር ትችያለሽ።",
  },
  disclaimer: {
    en: "\n\nThis is general information, not legal advice. To speak with a trained person, call 7711 (free).",
    am: "\n\nይህ አጠቃላይ መረጃ ነው እንጂ የሕግ ምክር አይደለም። ከሰለጠነ ሰው ጋር ለመነጋገር 7711 (ነጻ) ደውዪ።",
  },
} as const;

function msg(key: keyof typeof MSG, lang: Lang): string {
  const m: Record<string, string> = MSG[key];
  return m[lang] ?? m.am ?? m.en;
}

const BodySchema = z.object({
  message: z.string().min(1).max(1000),
  lang: z.enum(["am", "om", "ti", "en"]).default("am"),
  // Client may pass its locally-computed tier; we never trust it for crisis.
  risk_tier: z.enum(["low", "escalating", "high"]).optional(),
});

/** Anonymous telemetry only — NEVER log message content or PII (issue #15). */
function logEvent(event: string, lang: string, risk_tier: RiskTier) {
  console.log(JSON.stringify({ event, lang, risk_tier }));
}

export async function POST(req: Request) {
  let parsed: z.infer<typeof BodySchema>;
  try {
    parsed = BodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const { message, lang } = parsed;

  // 1) Deterministic crisis gate — runs BEFORE any model / retrieval.
  const crisis = detectCrisis(message, lang);
  if (crisis.crisis) {
    logEvent("crisis_triggered", lang, "high");
    const answer = msg("crisis", lang);
    const res: ChatApiResponse = {
      answer,
      risk_tier: "high",
      crisis: true,
      sources: [
        `${EMERGENCY_CONTACTS.gbvHelpline.label}: ${EMERGENCY_CONTACTS.gbvHelpline.number}`,
        `${EMERGENCY_CONTACTS.police.label}: ${EMERGENCY_CONTACTS.police.number}`,
        `${EMERGENCY_CONTACTS.ewla.label}: ${EMERGENCY_CONTACTS.ewla.number}`,
      ],
    };
    return NextResponse.json(res);
  }

  // 2) Scrub PII before retrieval / any LLM call.
  const safeMessage = scrubPII(message);

  // 3) Grounded retrieval over the vetted KB.
  const chunks = retrieve(safeMessage, 3);
  const sources = chunks.map((c) => c.source);
  const contextBodies = chunks.map((c) => entryBody(c, lang));
  const tier = parsed.risk_tier ?? "low";

  // 4) Answer. Try the LLM ONLY when configured AND under the rate limit —
  //    constrained strictly to the retrieved chunks, output-filtered. On no key,
  //    rate-limit, refusal, or error, degrade to the deterministic KB answer so
  //    the user always gets a safe response (never a hard block).
  let answer: string;
  let via = "kb";
  if (llmConfigured() && checkRateLimit(clientKey(req))) {
    const llm = await generateGroundedAnswer({
      question: safeMessage,
      context: contextBodies,
      lang,
    });
    if (llm) {
      answer = filterLlmOutput(llm) + msg("disclaimer", lang);
      via = "llm";
    } else {
      answer = buildGroundedAnswer(contextBodies, lang);
    }
  } else {
    answer = buildGroundedAnswer(contextBodies, lang);
  }

  logEvent(`chat_answered_${via}`, lang, tier);

  const res: ChatApiResponse = {
    answer,
    risk_tier: tier,
    crisis: false,
    sources,
  };
  return NextResponse.json(res);
}

function buildGroundedAnswer(bodies: string[], lang: Lang): string {
  if (bodies.length === 0) {
    return msg("noInfo", lang);
  }
  return bodies.join(" ") + msg("disclaimer", lang);
}
