"use client";

import { LogOut } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";

const NEUTRAL_SITE = "https://www.bing.com/search?q=weather+addis+ababa";

/**
 * Floating Quick Exit. Wipes all in-memory state, then REPLACES the current
 * history entry so Mizan does not remain reachable via the Back button.
 *
 * window.location.replace() (not assign) is what removes the trace.
 */
export function QuickExitButton() {
  const { wipe, view } = useAppState();
  const { t } = useT();

  // CAMOUFLAGE: never show on the public budget cover — a floating red "exit"
  // button would blow the disguise. Only visible on the PIN gate + safe space.
  if (view === "budget") return null;

  function exit() {
    wipe();
    if (typeof window !== "undefined") {
      window.location.replace(NEUTRAL_SITE);
    }
  }

  return (
    <button
      type="button"
      onClick={exit}
      aria-label={t("common.quickExit")}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-safe-danger px-4 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2"
    >
      <LogOut size={18} aria-hidden />
      {t("common.quickExit")}
    </button>
  );
}
