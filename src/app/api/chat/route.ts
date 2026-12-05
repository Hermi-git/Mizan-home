import { NextResponse } from "next/server";
import { z } from "zod";
import { detectCrisis, EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";
import { scrubPII } from "@/lib/safety/piiScrubber";
import { retrieve } from "@/lib/content/knowledgeBase";
import type { ChatApiResponse, RiskTier } from "@/lib/types";

export const runtime = "nodejs";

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
    const answer =
      "It sounds like you may be in immediate danger. Please reach out now — you are not alone.";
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
  //    to `chunks` ONLY (issue #10). Fallback = stitched grounded KB text.
  const answer = buildGroundedAnswer(chunks.map((c) => c.body));

  logEvent("chat_answered", lang, parsed.risk_tier ?? "low");

  const res: ChatApiResponse = {
    answer,
    risk_tier: parsed.risk_tier ?? "low",
    crisis: false,
    sources,
  };
  return NextResponse.json(res);
}

function buildGroundedAnswer(bodies: string[]): string {
  if (bodies.length === 0) {
    return "I don't have verified information on that. You can talk to a trained person on the free helpline 7711, any time.";
  }
  return (
    bodies.join(" ") +
    "\n\nThis is general information, not legal advice. To speak with a trained person, call 7711 (free)."
  );
}
