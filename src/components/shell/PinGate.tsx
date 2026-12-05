"use client";

import { useState } from "react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";

/**
 * 4-digit PIN gate. The PIN only unlocks the in-memory safe-space view; it is
 * NOT a real auth boundary and is never persisted. Demo PIN is 0000.
 * A wrong PIN silently returns to the budget cover (plausible deniability).
 */
const DEMO_PIN = "0000";

export function PinGate() {
  const { unlock, setView } = useAppState();
  const { t } = useT();
  const [pin, setPin] = useState("");

  function submit() {
    if (pin === DEMO_PIN) {
      unlock();
      setView("home");
    } else {
      // Fail closed to the camouflage cover; reveal nothing.
      setView("budget");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col items-center justify-center px-6 text-center">
      <h1 className="text-lg font-semibold text-budget-ink">{t("pin.title")}</h1>
      <p className="mt-1 text-sm text-gray-500">{t("pin.subtitle")}</p>
      <input
        autoFocus
        type="password"
        inputMode="numeric"
        maxLength={4}
        value={pin}
        onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        className="mt-4 w-32 rounded-lg border px-4 py-3 text-center text-2xl tracking-[0.5em]"
      />
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setView("budget")}
          className="rounded-md border px-4 py-2 text-sm text-gray-600"
        >
          {t("common.back")}
        </button>
        <button
          type="button"
          onClick={submit}
          className="rounded-md bg-safe-accent px-4 py-2 text-sm font-semibold text-white"
        >
          {t("pin.unlock")}
        </button>
      </div>
      <p className="mt-6 text-xs text-gray-300">demo PIN: 0000</p>
    </main>
  );
}
