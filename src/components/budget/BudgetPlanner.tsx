"use client";

import { useMemo, useState } from "react";
import {
  Wallet,
  Lock,
  LayoutDashboard,
  PieChart,
  ReceiptText,
  HeartPulse,
  TrendingUp,
  TrendingDown,
  Plus,
} from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import type { MsgKey } from "@/lib/i18n/strings";
import { SafeShareButton } from "@/components/shell/SafeShareButton";

/**
 * Camouflage cover: a full-screen personal-finance dashboard. Anyone who glances
 * at the screen or the browser history sees only a working budget tool.
 *
 * Reaching the hidden safe space: triple-tap the "Mizan." logo, or the discreet
 * lock control at the bottom of the sidebar — both only switch the in-memory view.
 * Quick Exit stays hidden here (QuickExitButton returns null on view === "budget").
 *
 * PRIVACY: all figures live in React memory only; nothing is stored or sent.
 */
type Expense = { id: string; nameKey?: MsgKey; name?: string; amount: number };

const SEED: Expense[] = [
  { id: "food", nameKey: "budget.food", amount: 0 },
  { id: "rent", nameKey: "budget.rent", amount: 0 },
  { id: "transport", nameKey: "budget.transport", amount: 0 },
  { id: "utilities", nameKey: "budget.utilities", amount: 0 },
];

function formatETB(n: number): string {
  return `${Math.round(n).toLocaleString("en-US")} ETB`;
}

export function BudgetPlanner() {
  const { setView } = useAppState();
  const { t } = useT();
  const [income, setIncome] = useState<number>(0);
  const [expenses, setExpenses] = useState<Expense[]>(SEED);
  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [badgeTaps, setBadgeTaps] = useState(0);
  const [activeNav, setActiveNav] = useState("dashboard");

  const spent = useMemo(() => expenses.reduce((s, e) => s + e.amount, 0), [expenses]);
  const remaining = income - spent;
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

  function label(e: Expense): string {
    return e.nameKey ? t(e.nameKey) : e.name ?? "";
  }

  function setAmount(id: string, amount: number) {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, amount } : e)));
  }

  function addExpense() {
    const name = newName.trim();
    const amount = Number(newAmount) || 0;
    if (!name) return;
    setExpenses((prev) => [...prev, { id: crypto.randomUUID(), name, amount }]);
    setNewName("");
    setNewAmount("");
  }

  const NAV: { id: string; labelKey: MsgKey; icon: React.ReactNode }[] = [
    { id: "dashboard", labelKey: "budget.nav.dashboard", icon: <LayoutDashboard size={18} /> },
    { id: "mybudget", labelKey: "budget.nav.myBudget", icon: <PieChart size={18} /> },
    { id: "expenses", labelKey: "budget.nav.expenses", icon: <ReceiptText size={18} /> },
    { id: "wellness", labelKey: "budget.nav.wellness", icon: <HeartPulse size={18} /> },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-budget-bg lg:flex-row">
      {/* Sidebar (desktop) / top bar (mobile) */}
      <aside className="flex w-full flex-row items-center justify-between gap-2 bg-gradient-to-b from-[#064E3B] to-[#0F766E] px-4 py-3 text-white lg:w-64 lg:flex-col lg:items-stretch lg:justify-start lg:px-5 lg:py-6">
        <button
          type="button"
          onClick={tapBadge}
          aria-label="Mizan"
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
            <Wallet size={20} aria-hidden />
          </span>
          <span className="text-xl font-bold tracking-tight">{t("budget.brand")}</span>
        </button>

        <nav className="flex flex-row gap-1 lg:mt-8 lg:flex-col lg:gap-1.5">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setActiveNav(n.id)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeNav === n.id ? "bg-white/20 text-white" : "text-white/70 hover:bg-white/10"
              }`}
            >
              {n.icon}
              <span className="hidden sm:inline">{t(n.labelKey)}</span>
            </button>
          ))}
        </nav>

        {/* Discreet lock trigger → PIN gate. */}
        <button
          type="button"
          onClick={() => setView("locked")}
          aria-label={t("budget.lock")}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-white/40 transition hover:text-white/80 lg:mt-auto lg:px-3 lg:py-2"
        >
          <Lock size={14} aria-hidden />
          <span className="hidden text-xs lg:inline">{t("budget.lock")}</span>
        </button>
      </aside>

      {/* Main dashboard */}
      <main className="w-full flex-1">
        <div className="mx-auto max-w-6xl px-6 py-6 lg:px-10 lg:py-8">
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-budget-ink sm:text-3xl">
                {t("budget.nav.dashboard")}
              </h1>
              <p className="mt-0.5 text-base text-stone-500">{t("budget.myHousehold")}</p>
            </div>
            <SafeShareButton />
          </header>

          {/* KPI cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <KpiCard
              label={t("budget.kpi.income")}
              icon={<TrendingUp size={18} />}
              tone="text-emerald-700 bg-emerald-50"
            >
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={income || ""}
                placeholder="0"
                onChange={(e) => setIncome(Number(e.target.value) || 0)}
                className="w-full bg-transparent text-2xl font-bold text-budget-ink outline-none placeholder:text-stone-300"
              />
              <span className="text-xs text-stone-400">ETB</span>
            </KpiCard>

            <KpiCard
              label={t("budget.kpi.expenses")}
              icon={<TrendingDown size={18} />}
              tone="text-rose-700 bg-rose-50"
            >
              <p className="text-2xl font-bold text-budget-ink">{formatETB(spent)}</p>
            </KpiCard>

            <KpiCard
              label={t("budget.kpi.balance")}
              icon={<Wallet size={18} />}
              tone="text-teal-700 bg-teal-50"
            >
              <p
                className={`text-2xl font-bold ${remaining < 0 ? "text-rose-600" : "text-budget-ink"}`}
              >
                {formatETB(remaining)}
              </p>
            </KpiCard>
          </div>

          {/* 2-column grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Expense breakdown */}
            <section className="rounded-2xl border border-stone-200/80 bg-budget-card p-5 shadow-card">
              <h2 className="text-xl font-semibold text-budget-ink">
                {t("budget.expenseBreakdown")}
              </h2>
              <div className="mt-4 space-y-3">
                {expenses.map((e) => {
                  const pct = spent > 0 ? Math.round((e.amount / spent) * 100) : 0;
                  return (
                    <div key={e.id}>
                      <div className="flex items-center justify-between gap-3 text-base">
                        <span className="text-stone-600">{label(e)}</span>
                        <span className="flex items-center gap-1">
                          <input
                            type="number"
                            inputMode="numeric"
                            min={0}
                            value={e.amount || ""}
                            placeholder="0"
                            onChange={(ev) => setAmount(e.id, Number(ev.target.value) || 0)}
                            className="w-24 rounded-lg border border-stone-200 bg-white px-2 py-1 text-right font-medium outline-none focus:border-budget-accent focus:ring-1 focus:ring-budget-accent/30"
                          />
                          <span className="w-8 text-xs text-stone-400">ETB</span>
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-stone-100">
                        <div
                          className="h-full rounded-full bg-budget-accent transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Budget overview + add expense */}
            <section className="rounded-2xl border border-stone-200/80 bg-budget-card p-5 shadow-card">
              <h2 className="text-xl font-semibold text-budget-ink">
                {t("budget.budgetOverview")}
              </h2>

              <div className="mt-4 flex justify-center">
                <Donut pct={spentPct} label={t("budget.spentLabel")} />
              </div>

              <div className="mt-5 border-t border-stone-200/70 pt-4">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={t("budget.expenseName")}
                    className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-base outline-none focus:border-budget-accent focus:ring-1 focus:ring-budget-accent/30"
                  />
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addExpense()}
                    placeholder={t("budget.amount")}
                    className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-base outline-none focus:border-budget-accent focus:ring-1 focus:ring-budget-accent/30"
                  />
                </div>
                <button
                  type="button"
                  onClick={addExpense}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-budget-accent py-2.5 text-base font-semibold text-white transition hover:bg-budget-accentDark"
                >
                  <Plus size={18} /> {t("budget.addExpense")}
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function KpiCard({
  label,
  icon,
  tone,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  tone: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-stone-200/80 bg-budget-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-stone-500">{label}</span>
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}>{icon}</span>
      </div>
      <div className="mt-2 flex items-end gap-1">{children}</div>
    </div>
  );
}

function Donut({ pct, label }: { pct: number; label: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);
  return (
    <svg viewBox="0 0 120 120" className="h-40 w-40" role="img" aria-label={`${pct}% ${label}`}>
      <circle cx="60" cy="60" r={r} fill="none" stroke="#e7e5e4" strokeWidth="12" />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke="#0F766E"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform="rotate(-90 60 60)"
        style={{ transition: "stroke-dashoffset 0.4s ease" }}
      />
      <text x="60" y="56" textAnchor="middle" className="fill-budget-ink text-[22px] font-bold">
        {pct}%
      </text>
      <text x="60" y="74" textAnchor="middle" className="fill-stone-400 text-[10px]">
        {label}
      </text>
    </svg>
  );
}
