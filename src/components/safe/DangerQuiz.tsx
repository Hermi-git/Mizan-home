"use client";

import { useState } from "react";
import { useAppState } from "@/lib/state/AppStateContext";
import { QUIZ_QUESTIONS, scoreRisk } from "@/lib/risk/scoring";

// Placeholder copy — move to the i18n content pack (issue #13) and have a GBV
// specialist validate the wording (issue #16).
const PROMPTS: Record<string, string> = {
  "quiz.isolation": "Does someone stop you from seeing family or friends?",
  "quiz.money_control": "Does someone control all the money or take your income?",
  "quiz.phone_surveillance": "Does someone check your phone or track where you go?",
  "quiz.threats": "Has someone threatened to hurt you or your children?",
  "quiz.physical_fear": "Are you ever afraid for your physical safety at home?",
};

/**
 * Tap-based danger check. Scoring runs 100% on-device; individual answers are
 * NEVER sent anywhere. Only an anonymous tier may be counted (issue #15).
 */
export function DangerQuiz() {
  const { riskResult, setRiskResult, setView } = useAppState();
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  function answer(id: string, value: boolean) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function finish() {
    setRiskResult(scoreRisk(answers));
  }

  if (riskResult) {
    const { tier } = riskResult;
    return (
      <section>
        <h2 className="text-lg font-bold text-safe-accent">Your private result</h2>
        {tier === "high" && (
          <div className="mt-3 rounded-xl bg-safe-danger/10 p-4">
            <p className="font-semibold text-safe-danger">
              Your answers suggest you may be in serious danger.
            </p>
            <button
              type="button"
              onClick={() => setView("referral")}
              className="mt-3 w-full rounded-lg bg-safe-danger py-2 font-semibold text-white"
            >
              See help options now
            </button>
          </div>
        )}
        {tier === "escalating" && (
          <div className="mt-3 rounded-xl bg-safe-warn/10 p-4">
            <p className="font-semibold text-safe-warn">
              Some answers point to escalating risk. It may help to make a safety plan.
            </p>
            <button
              type="button"
              onClick={() => setView("referral")}
              className="mt-3 w-full rounded-lg bg-safe-warn py-2 font-semibold text-white"
            >
              Explore support
            </button>
          </div>
        )}
        {tier === "low" && (
          <div className="mt-3 rounded-xl bg-safe-calm/10 p-4">
            <p className="font-semibold text-safe-calm">
              Your answers don't show immediate risk signs. Support is still here if you need it.
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            setRiskResult(null);
            setAnswers({});
          }}
          className="mt-4 text-sm text-gray-500 underline"
        >
          Start over
        </button>
      </section>
    );
  }

  const allAnswered = QUIZ_QUESTIONS.every((q) => q.id in answers);

  return (
    <section>
      <h2 className="text-lg font-bold text-safe-accent">Am I Safe?</h2>
      <p className="mt-1 text-sm text-gray-600">
        Tap an answer. This stays on your phone and is wiped when you leave.
      </p>
      <div className="mt-4 space-y-4">
        {QUIZ_QUESTIONS.map((q) => (
          <div key={q.id} className="rounded-xl bg-white p-3 shadow-sm">
            <p className="text-sm">{PROMPTS[q.promptKey]}</p>
            <div className="mt-2 flex gap-2">
              <TapBtn active={answers[q.id] === true} onClick={() => answer(q.id, true)} label="Yes" />
              <TapBtn active={answers[q.id] === false} onClick={() => answer(q.id, false)} label="No" />
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        disabled={!allAnswered}
        onClick={finish}
        className="mt-4 w-full rounded-lg bg-safe-accent py-2 font-semibold text-white disabled:opacity-40"
      >
        See my result
      </button>
    </section>
  );
}

function TapBtn({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-lg border py-2 text-sm font-medium ${
        active ? "border-safe-accent bg-safe-accent text-white" : "border-gray-200 text-gray-600"
      }`}
    >
      {label}
    </button>
  );
}
