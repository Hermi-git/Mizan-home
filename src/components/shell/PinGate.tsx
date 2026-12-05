"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";

/**
 * 4-digit PIN gate. The PIN only unlocks the in-memory safe-space view; it is
 * NOT a real auth boundary and is never persisted. Demo PIN is 0000.
 * A wrong PIN silently returns to the budget cover (plausible deniability).
 */
const DEMO_PIN = "0000";
const LENGTH = 4;

export function PinGate() {
  const { unlock, setView } = useAppState();
  const { t } = useT();
  const [pin, setPin] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function submit(code: string) {
    if (code === DEMO_PIN) {
      unlock();
      setView("home");
    } else {
      // Fail closed to the camouflage cover; reveal nothing.
      setView("budget");
    }
  }

  // Auto-submit once all digits are entered.
  useEffect(() => {
    if (pin.length === LENGTH) {
      const id = setTimeout(() => submit(pin), 120);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  const boxes = Array.from({ length: LENGTH });

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col items-center justify-center px-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-safe-soft text-safe-accent">
        <ShieldCheck size={26} aria-hidden />
      </span>
      <h1 className="mt-5 text-xl font-bold text-safe-ink">{t("pin.title")}</h1>
      <p className="mt-1 text-sm text-stone-500">{t("pin.subtitle")}</p>

      {/* Segmented PIN boxes driven by a single invisible input. */}
      <div
        className="relative mt-6"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex gap-3">
          {boxes.map((_, i) => {
            const filled = i < pin.length;
            const active = i === pin.length;
            return (
              <div
                key={i}
                className={`flex h-14 w-12 items-center justify-center rounded-xl border-2 text-2xl font-bold transition ${
                  active
                    ? "border-safe-accent bg-white shadow-card"
                    : filled
                      ? "border-safe-accent/40 bg-white"
                      : "border-stone-200 bg-white/70"
                }`}
              >
                {filled ? <span className="text-safe-accent">•</span> : ""}
              </div>
            );
          })}
        </div>
        <input
          ref={inputRef}
          autoFocus
          type="password"
          inputMode="numeric"
          maxLength={LENGTH}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, LENGTH))}
          onKeyDown={(e) => e.key === "Enter" && submit(pin)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label={t("pin.title")}
        />
      </div>

      <div className="mt-7 flex gap-3">
        <button
          type="button"
          onClick={() => setView("budget")}
          className="rounded-xl border border-stone-200 px-5 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-50"
        >
          {t("common.back")}
        </button>
        <button
          type="button"
          onClick={() => submit(pin)}
          className="rounded-xl bg-safe-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-safe-accentDark"
        >
          {t("pin.unlock")}
        </button>
      </div>

      <p className="mt-8 text-xs text-stone-300">demo PIN: 0000</p>
    </main>
  );
}
