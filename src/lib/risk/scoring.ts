/**
 * On-device weighted risk scoring for the tap-based "Am I Safe?" quiz.
 *
 * INVARIANT: this runs entirely in the browser. The individual answers are
 * NEVER sent to the server — only an anonymous risk_tier may be counted later.
 *
 * Questions and weights are a starting point and MUST be validated by a GBV
 * domain specialist (issue #8 / #16).
 */

import type { RiskResult, RiskTier } from "@/lib/types";

export interface QuizQuestion {
  id: string;
  /** i18n key; actual copy lives in the content pack (issue #13). */
  promptKey: string;
  /** Weight added to the score when answered "yes". */
  weight: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { id: "isolation", promptKey: "quiz.isolation", weight: 2 },
  { id: "money_control", promptKey: "quiz.money_control", weight: 2 },
  { id: "phone_surveillance", promptKey: "quiz.phone_surveillance", weight: 2 },
  { id: "threats", promptKey: "quiz.threats", weight: 3 },
  { id: "physical_fear", promptKey: "quiz.physical_fear", weight: 3 },
];

const MAX_SCORE = QUIZ_QUESTIONS.reduce((s, q) => s + q.weight, 0);

/** answers: map of questionId -> boolean (true = yes/present). */
export function scoreRisk(answers: Record<string, boolean>): RiskResult {
  const score = QUIZ_QUESTIONS.reduce(
    (sum, q) => (answers[q.id] ? sum + q.weight : sum),
    0,
  );

  let tier: RiskTier = "low";
  const ratio = score / MAX_SCORE;
  if (ratio >= 0.6) tier = "high";
  else if (ratio >= 0.3) tier = "escalating";

  return { score, tier };
}

export { MAX_SCORE };
