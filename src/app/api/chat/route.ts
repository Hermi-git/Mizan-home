import { NextResponse } from "next/server";
import { z } from "zod";
import { detectCrisis, EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";
import { scrubPII } from "@/lib/safety/piiScrubber";
import { retrieve, entryBody } from "@/lib/content/knowledgeBase";
import type { ChatApiResponse, Lang, RiskTier } from "@/lib/types";

export const runtime = "nodejs";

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

  // 4) Answer. If an LLM key is configured, it would be called here constrained
  //    to `chunks` ONLY (issue #10). Fallback = stitched grounded KB text,
  //    localized to the requested language.
  const answer = buildGroundedAnswer(
    chunks.map((c) => entryBody(c, lang)),
    lang,
  );

  logEvent("chat_answered", lang, parsed.risk_tier ?? "low");

  const res: ChatApiResponse = {
    answer,
    risk_tier: parsed.risk_tier ?? "low",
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
