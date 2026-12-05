"use client";

import { useState } from "react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import type { MsgKey } from "@/lib/i18n/strings";
import { QUIZ_QUESTIONS, scoreRisk } from "@/lib/risk/scoring";
import { CrisisCard } from "@/components/safe/CrisisCard";

/**
 * Tap-based danger check. Scoring runs 100% on-device; individual answers are
 * NEVER sent anywhere. Only an anonymous tier may be counted (issue #15).
 */
export function DangerQuiz() {
  const { riskResult, setRiskResult, setView } = useAppState();
  const { t } = useT();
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
        <h2 className="text-lg font-bold text-safe-accent">{t("quiz.result.title")}</h2>
        {tier === "high" && (
          <div className="mt-3 space-y-3">
            <p className="font-semibold text-safe-danger">{t("quiz.result.high")}</p>
            <CrisisCard />
            <button
              type="button"
              onClick={() => setView("referral")}
              className="w-full rounded-lg border border-safe-accent py-2 font-semibold text-safe-accent"
            >
              {t("quiz.seeHelp")}
            </button>
          </div>
        )}
        {tier === "escalating" && (
          <div className="mt-3 rounded-xl bg-safe-warn/10 p-4">
            <p className="font-semibold text-safe-warn">{t("quiz.result.escalating")}</p>
            <button
              type="button"
              onClick={() => setView("referral")}
              className="mt-3 w-full rounded-lg bg-safe-warn py-2 font-semibold text-white"
            >
              {t("quiz.explore")}
            </button>
          </div>
        )}
        {tier === "low" && (
          <div className="mt-3 rounded-xl bg-safe-calm/10 p-4">
            <p className="font-semibold text-safe-calm">{t("quiz.result.low")}</p>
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
          {t("common.startOver")}
        </button>
      </section>
    );
  }

  const allAnswered = QUIZ_QUESTIONS.every((q) => q.id in answers);

  return (
    <section>
      <h2 className="text-lg font-bold text-safe-accent">{t("quiz.title")}</h2>
      <p className="mt-1 text-sm text-gray-600">{t("quiz.subtitle")}</p>
      <div className="mt-4 space-y-4">
        {QUIZ_QUESTIONS.map((q) => (
          <div key={q.id} className="rounded-xl bg-white p-3 shadow-sm">
            <p className="text-sm">{t(q.promptKey as MsgKey)}</p>
            <div className="mt-2 flex gap-2">
              <TapBtn active={answers[q.id] === true} onClick={() => answer(q.id, true)} label={t("quiz.yes")} />
              <TapBtn active={answers[q.id] === false} onClick={() => answer(q.id, false)} label={t("quiz.no")} />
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
        {t("quiz.seeResult")}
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
