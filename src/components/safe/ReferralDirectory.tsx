"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { useT } from "@/lib/i18n/useT";
import type { MsgKey } from "@/lib/i18n/strings";
import { EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";

/**
 * Module 3 — Safe referral directory + USSD simulator.
 *
 * Helpline numbers are verified GREEN data. The One-Stop Centre list is a STUB
 * (issue #12): replace with a geolocation-aware verified directory. The USSD
 * panel simulates *771*2# for feature-phone users who cannot run the web app.
 */

const DIRECTORY: {
  label: string;
  number: string;
  noteKey: MsgKey;
}[] = [
  { ...EMERGENCY_CONTACTS.gbvHelpline, noteKey: "referral.note.helpline" },
  { ...EMERGENCY_CONTACTS.police, noteKey: "referral.note.police" },
  { ...EMERGENCY_CONTACTS.ewla, noteKey: "referral.note.ewla" },
];

export function ReferralDirectory() {
  const { t } = useT();
  return (
    <section>
      <h2 className="text-lg font-bold text-safe-accent">{t("referral.title")}</h2>
      <div className="mt-4 space-y-3">
        {DIRECTORY.map((c) => (
          <a
            key={c.number}
            href={`tel:${c.number}`}
            className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm"
          >
            <div>
              <p className="font-semibold">{c.label}</p>
              <p className="text-xs text-gray-500">{t(c.noteKey)}</p>
            </div>
            <span className="flex items-center gap-1 rounded-lg bg-safe-accent px-3 py-1.5 text-sm font-semibold text-white">
              <Phone size={14} /> {c.number}
            </span>
          </a>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold">{t("referral.ussdTitle")}</h3>
        <p className="mt-1 text-xs text-gray-500">{t("referral.ussdSubtitle")}</p>
        <UssdSimulator />
      </div>
    </section>
  );
}

// STUB (issue #12): a minimal interactive *771*2# menu simulator.
function UssdSimulator() {
  const [screen, setScreen] = useState<"dial" | "menu">("dial");
  return (
    <div className="mt-3 rounded-lg bg-gray-900 p-4 font-mono text-sm text-green-300">
      {screen === "dial" ? (
        <button type="button" onClick={() => setScreen("menu")} className="w-full text-left">
          Dial <span className="font-bold">*771*2#</span> and press call…
        </button>
      ) : (
        <div>
          <p>Mizan Support</p>
          <p>1. Talk to someone (7711)</p>
          <p>2. Nearest One-Stop Centre</p>
          <p>3. Know your rights</p>
          <p>0. Exit</p>
          <button type="button" onClick={() => setScreen("dial")} className="mt-2 text-green-500 underline">
            reset
          </button>
        </div>
      )}
    </div>
  );
}
