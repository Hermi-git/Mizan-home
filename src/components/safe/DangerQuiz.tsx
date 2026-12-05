"use client";

import { useState } from "react";
import {
  Users,
  Banknote,
  Smartphone,
  AlertTriangle,
  HeartPulse,
  ShieldAlert,
  ShieldCheck,
  Info,
} from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import type { MsgKey } from "@/lib/i18n/strings";
import { QUIZ_QUESTIONS, scoreRisk } from "@/lib/risk/scoring";
import { CrisisCard } from "@/components/safe/CrisisCard";

/**
 * Tap-based danger check. Scoring runs 100% on-device; individual answers are
 * NEVER sent anywhere. Only an anonymous tier may be counted (issue #15).
 */
const QUESTION_ICONS: Record<string, React.ReactNode> = {
  isolation: <Users size={18} aria-hidden />,
  money_control: <Banknote size={18} aria-hidden />,
  phone_surveillance: <Smartphone size={18} aria-hidden />,
  threats: <AlertTriangle size={18} aria-hidden />,
  physical_fear: <HeartPulse size={18} aria-hidden />,
};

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
        <h2 className="text-2xl font-bold tracking-tight text-safe-accent sm:text-3xl">
          {t("quiz.result.title")}
        </h2>

        {tier === "high" && (
          <div className="mt-4 space-y-3">
            <ResultBanner
              tone="danger"
              icon={<ShieldAlert size={18} aria-hidden />}
              text={t("quiz.result.high")}
            />
            <CrisisCard />
            <button
              type="button"
              onClick={() => setView("referral")}
              className="w-full rounded-xl border border-safe-accent py-2.5 font-semibold text-safe-accent hover:bg-safe-soft"
            >
              {t("quiz.seeHelp")}
            </button>
          </div>
        )}

        {tier === "escalating" && (
          <div className="mt-4 space-y-3">
            <ResultBanner
              tone="warn"
              icon={<AlertTriangle size={18} aria-hidden />}
              text={t("quiz.result.escalating")}
            />
            <button
              type="button"
              onClick={() => setView("referral")}
              className="w-full rounded-xl bg-safe-warn py-2.5 font-semibold text-white hover:brightness-110"
            >
              {t("quiz.explore")}
            </button>
          </div>
        )}

        {tier === "low" && (
          <div className="mt-4">
            <ResultBanner
              tone="calm"
              icon={<ShieldCheck size={18} aria-hidden />}
              text={t("quiz.result.low")}
            />
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setRiskResult(null);
            setAnswers({});
          }}
          className="mt-5 text-sm text-stone-500 underline"
        >
          {t("common.startOver")}
        </button>
      </section>
    );
  }

  const answeredCount = QUIZ_QUESTIONS.filter((q) => q.id in answers).length;
  const total = QUIZ_QUESTIONS.length;
  const allAnswered = answeredCount === total;
  const pct = Math.round((answeredCount / total) * 100);

  return (
    <section>
      {/* Sticky progress header. */}
      <div className="sticky top-[76px] z-20 -mx-6 bg-safe-bg/95 px-6 pb-3 pt-1 backdrop-blur lg:-mx-10 lg:px-10">
        <h2 className="text-2xl font-bold tracking-tight text-safe-accent sm:text-3xl">{t("quiz.title")}</h2>
        <p className="mt-1.5 text-base leading-relaxed text-stone-500 sm:text-lg">{t("quiz.subtitle")}</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full rounded-full bg-safe-accent transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="whitespace-nowrap text-sm font-medium text-stone-500">
            {answeredCount}/{total} {t("quiz.answeredLabel")}
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {QUIZ_QUESTIONS.map((q) => {
          const val = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-stone-200/80 bg-safe-card p-4 shadow-card"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-safe-soft text-safe-accent">
                  {QUESTION_ICONS[q.id] ?? <Info size={18} aria-hidden />}
                </span>
                <p className="text-base leading-relaxed text-safe-ink sm:text-lg">{t(q.promptKey as MsgKey)}</p>
              </div>
              <div className="mt-3 flex gap-2 pl-12">
                <TapBtn active={val === true} onClick={() => answer(q.id, true)} label={t("quiz.yes")} />
                <TapBtn active={val === false} onClick={() => answer(q.id, false)} label={t("quiz.no")} />
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        disabled={!allAnswered}
        onClick={finish}
        className="mt-5 w-full rounded-xl bg-safe-accent py-3.5 text-base font-semibold text-white transition hover:bg-safe-accentDark disabled:opacity-40"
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
      className={`flex-1 rounded-xl border py-2.5 text-base font-medium transition ${
        active
          ? "border-safe-accent bg-safe-accent text-white shadow-sm"
          : "border-stone-200 text-stone-500 hover:border-safe-accent/40 hover:bg-safe-soft/50"
      }`}
    >
      {label}
    </button>
  );
}

const RESULT_TONES: Record<string, string> = {
  danger: "border-safe-danger/30 bg-safe-danger/5 text-safe-danger",
  warn: "border-safe-warn/30 bg-safe-warn/5 text-safe-warn",
  calm: "border-emerald-300/50 bg-emerald-50 text-emerald-700",
};

function ResultBanner({
  tone,
  icon,
  text,
}: {
  tone: keyof typeof RESULT_TONES;
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className={`flex items-start gap-2.5 rounded-2xl border p-4 ${RESULT_TONES[tone]}`}>
      <span className="mt-0.5 shrink-0">{icon}</span>
      <p className="text-base font-semibold leading-relaxed sm:text-lg">{text}</p>
    </div>
  );
}
