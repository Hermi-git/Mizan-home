"use client";

import { useMemo, useState } from "react";
import { PiggyBank, Lock } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import { SafeShareButton } from "@/components/shell/SafeShareButton";

/**
 * Camouflage cover: a genuinely working Household Budget planner. Anyone who
 * glances at the screen or the browser history sees only a budget tool.
 *
 * A subtle header badge (the piggy-bank icon tapped 3x, or the demo button)
 * routes to the hidden PIN gate — switching the in-memory view only.
 */
export function BudgetPlanner() {
  const { setView } = useAppState();
  const { t } = useT();
  const [income, setIncome] = useState<number>(0);
  const [rent, setRent] = useState<number>(0);
  const [food, setFood] = useState<number>(0);
  const [other, setOther] = useState<number>(0);
  const [badgeTaps, setBadgeTaps] = useState(0);

  const spent = rent + food + other;
  const remaining = income - spent;

  const savingsRate = useMemo(
    () => (income > 0 ? Math.round((remaining / income) * 100) : 0),
    [income, remaining],
  );

  function tapBadge() {
    const next = badgeTaps + 1;
    if (next >= 3) {
      setBadgeTaps(0);
      setView("locked");
    } else {
      setBadgeTaps(next);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="flex items-center gap-2 text-xl font-bold text-budget-accent">
          {/* Triple-tap this icon to reach the hidden safe space. */}
          <button
            type="button"
            onClick={tapBadge}
            aria-label="Mizan"
            className="rounded-md p-1 focus:outline-none"
          >
            <PiggyBank size={24} aria-hidden />
          </button>
          {t("budget.title")}
        </h1>
        <SafeShareButton />
      </header>

      <section className="rounded-xl bg-budget-card p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold text-gray-500">
          {t("budget.heading")}
        </h2>
        <div className="space-y-3">
          <NumberRow label={t("budget.income")} value={income} onChange={setIncome} />
          <NumberRow label={t("budget.rent")} value={rent} onChange={setRent} />
          <NumberRow label={t("budget.food")} value={food} onChange={setFood} />
          <NumberRow label={t("budget.other")} value={other} onChange={setOther} />
        </div>

        <div className="mt-4 border-t pt-4 text-sm">
          <Row label={t("budget.totalSpent")} value={spent} />
          <Row label={t("budget.remaining")} value={remaining} strong />
          <p className="mt-2 text-xs text-gray-500">
            {t("budget.savingsRate")}: {savingsRate}%
          </p>
        </div>
      </section>

      {/* Demo-only shortcut to the safe space (remove or hide for production). */}
      <button
        type="button"
        onClick={() => setView("locked")}
        className="mt-6 inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"
      >
        <Lock size={12} aria-hidden /> {t("budget.openSecure")}
      </button>
    </main>
  );
}

function NumberRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 text-sm">
      <span className="text-gray-600">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        value={value || ""}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-28 rounded-md border px-2 py-1 text-right"
      />
    </label>
  );
}

function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: number;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-600">{label}</span>
      <span className={strong ? "font-bold" : ""}>{value.toLocaleString()} ETB</span>
    </div>
  );
}
