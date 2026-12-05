"use client";

import { useMemo, useState } from "react";
import { Wallet, Lock, TrendingUp } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import { SafeShareButton } from "@/components/shell/SafeShareButton";

/**
 * Camouflage cover: a genuinely working Household Budget planner, styled like a
 * trustworthy Ethiopian personal-finance app. Anyone who glances at the screen
 * or the browser history sees only a budget tool.
 *
 * A subtle header badge (the wallet icon tapped 3x, or the discreet demo link)
 * routes to the hidden PIN gate — switching the in-memory view only.
 */
function formatETB(n: number): string {
  return `${Math.round(n).toLocaleString("en-US")} ETB`;
}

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
  const spentPct = income > 0 ? Math.min(100, Math.round((spent / income) * 100)) : 0;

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
    <div className="min-h-screen bg-budget-bg">
      <main className="mx-auto max-w-md px-4 pb-10 pt-6">
        <header className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* Triple-tap this icon to reach the hidden safe space. */}
            <button
              type="button"
              onClick={tapBadge}
              aria-label="Mizan"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-budget-accent text-white focus:outline-none"
            >
              <Wallet size={20} aria-hidden />
            </button>
            <div>
              <h1 className="text-lg font-bold leading-none text-budget-ink">
                {t("budget.title")}
              </h1>
              <p className="mt-0.5 text-xs text-budget-accent">
                {t("budget.heading")}
              </p>
            </div>
          </div>
          <SafeShareButton />
        </header>

        {/* Balance summary card with spending-vs-savings progress. */}
        <section className="rounded-2xl bg-gradient-to-br from-budget-accent to-budget-accentDark p-5 text-white shadow-card">
          <p className="text-xs font-medium uppercase tracking-wide text-white/70">
            {t("budget.remaining")}
          </p>
          <p className="mt-1 text-3xl font-bold tracking-tight">{formatETB(remaining)}</p>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full rounded-full bg-white transition-all"
              style={{ width: `${spentPct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-white/80">
            <span>
              {t("budget.totalSpent")}: {formatETB(spent)}
            </span>
            <span className="flex items-center gap-1 font-semibold text-white">
              <TrendingUp size={13} aria-hidden /> {savingsRate}%
            </span>
          </div>
        </section>

        {/* Entry card. */}
        <section className="mt-4 rounded-2xl border border-stone-200/80 bg-budget-card p-4 shadow-card">
          <div className="space-y-1">
            <NumberRow label={t("budget.income")} value={income} onChange={setIncome} accent />
            <NumberRow label={t("budget.rent")} value={rent} onChange={setRent} />
            <NumberRow label={t("budget.food")} value={food} onChange={setFood} />
            <NumberRow label={t("budget.other")} value={other} onChange={setOther} />
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-stone-200/70 pt-3 text-sm">
            <span className="text-stone-500">{t("budget.savingsRate")}</span>
            <span className="font-bold text-budget-accent">{savingsRate}%</span>
          </div>
        </section>

        {/* Discreet demo-only shortcut to the safe space. */}
        <button
          type="button"
          onClick={() => setView("locked")}
          className="mx-auto mt-6 flex items-center gap-1 text-[11px] text-stone-400 hover:text-stone-600"
        >
          <Lock size={11} aria-hidden /> {t("budget.openSecure")}
        </button>
      </main>
    </div>
  );
}

function NumberRow({
  label,
  value,
  onChange,
  accent,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  accent?: boolean;
}) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-lg px-1 py-1.5 text-sm">
      <span className={accent ? "font-medium text-budget-ink" : "text-stone-500"}>
        {label}
      </span>
      <span className="flex items-center gap-1">
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={value || ""}
          placeholder="0"
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-24 rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-right font-medium outline-none focus:border-budget-accent focus:ring-1 focus:ring-budget-accent/30"
        />
        <span className="w-8 text-xs text-stone-400">ETB</span>
      </span>
    </label>
  );
}
