"use client";

import { useAppState } from "@/lib/state/AppStateContext";
import { BudgetPlanner } from "@/components/budget/BudgetPlanner";
import { PinGate } from "@/components/shell/PinGate";
import { SafeSpace } from "@/components/safe/SafeSpace";

/**
 * Top-level in-memory router. Renders exactly one view based on React state.
 * No Next.js routing is used for sensitive views, so nothing is ever reflected
 * in the URL or the browser history.
 */
export function AppShell() {
  const { view } = useAppState();

  if (view === "budget") return <BudgetPlanner />;
  if (view === "locked") return <PinGate />;
  // All safe-space views (home/videos/quiz/chat/referral) render inside SafeSpace.
  return <SafeSpace />;
}
