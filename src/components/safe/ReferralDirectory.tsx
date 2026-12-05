"use client";

import { useState } from "react";
import { Phone, Info } from "lucide-react";
import { useT } from "@/lib/i18n/useT";
import type { MsgKey } from "@/lib/i18n/strings";
import { EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";
import {
  REGIONS,
  centresInRegion,
  regionLabel,
  centreLabel,
} from "@/lib/content/services";

/**
 * Module 3 — Safe referral directory + USSD simulator (issue #12).
 *
 * Helpline numbers are verified GREEN data. The One-Stop Centre list is SAMPLE
 * data (see services.ts) with NO fabricated phone numbers — each routes through
 * 7711 to avoid misdirecting a survivor. Consent-first: nothing is sent anywhere
 * without the user choosing to.
 */

const DIRECTORY: { label: string; number: string; noteKey: MsgKey }[] = [
  { ...EMERGENCY_CONTACTS.gbvHelpline, noteKey: "referral.note.helpline" },
  { ...EMERGENCY_CONTACTS.police, noteKey: "referral.note.police" },
  { ...EMERGENCY_CONTACTS.ewla, noteKey: "referral.note.ewla" },
];

export function ReferralDirectory() {
  const { t, lang } = useT();
  const [regionId, setRegionId] = useState("");

  const centres = regionId ? centresInRegion(regionId) : [];

  return (
    <section>
      <h2 className="text-lg font-bold text-safe-accent">{t("referral.title")}</h2>

      {/* Consent-first note (no secondary trauma / no silent data sharing). */}
      <p className="mt-1 flex items-start gap-1 text-xs text-gray-500">
        <Info size={13} className="mt-0.5 shrink-0" aria-hidden />
        {t("referral.consent")}
      </p>

      {/* Verified helplines */}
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

      {/* One-Stop Centres by region */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold">{t("referral.centresTitle")}</h3>
        <label className="mt-2 block text-xs text-gray-600">
          {t("referral.regionLabel")}
          <select
            value={regionId}
            onChange={(e) => setRegionId(e.target.value)}
            className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-800"
          >
            <option value="">{t("referral.regionPlaceholder")}</option>
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {regionLabel(r, lang)}
              </option>
            ))}
          </select>
        </label>

        {regionId && (
          <div className="mt-3 space-y-2">
            {centres.length > 0 ? (
              centres.map((c) => (
                <div key={c.id} className="rounded-xl bg-white p-3 shadow-sm">
                  <p className="text-sm font-medium">{centreLabel(c, lang)}</p>
                  <a
                    href={`tel:${EMERGENCY_CONTACTS.gbvHelpline.number}`}
                    className="mt-2 inline-flex items-center gap-1 rounded-lg border border-safe-accent px-3 py-1.5 text-xs font-semibold text-safe-accent"
                  >
                    <Phone size={12} /> {t("referral.centreConnect")}
                  </a>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500">{t("referral.centresNone")}</p>
            )}
            <p className="text-[10px] text-gray-400">{t("referral.centresSample")}</p>
          </div>
        )}
      </div>

      {/* USSD simulator */}
      <div className="mt-6 rounded-xl bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold">{t("referral.ussdTitle")}</h3>
        <p className="mt-1 text-xs text-gray-500">{t("referral.ussdSubtitle")}</p>
        <UssdSimulator />
      </div>
    </section>
  );
}

type UssdScreen = "dial" | "main" | "talk" | "centre" | "rights";

/** Interactive *771*2# feature-phone menu simulator. */
function UssdSimulator() {
  const { t } = useT();
  const [screen, setScreen] = useState<UssdScreen>("dial");

  return (
    <div className="mt-3 rounded-lg bg-gray-900 p-4 font-mono text-sm text-green-300">
      {screen === "dial" && (
        <button type="button" onClick={() => setScreen("main")} className="w-full text-left">
          {t("ussd.dial")}
        </button>
      )}

      {screen === "main" && (
        <div className="space-y-1">
          <p className="text-green-400">{t("ussd.header")}</p>
          <Key onClick={() => setScreen("talk")}>{t("ussd.menu.talk")}</Key>
          <Key onClick={() => setScreen("centre")}>{t("ussd.menu.centre")}</Key>
          <Key onClick={() => setScreen("rights")}>{t("ussd.menu.rights")}</Key>
          <Key onClick={() => setScreen("dial")}>{t("ussd.menu.exit")}</Key>
        </div>
      )}

      {screen === "talk" && <Leaf text={t("ussd.talk")} onBack={() => setScreen("main")} backLabel={t("ussd.back")} />}
      {screen === "centre" && <Leaf text={t("ussd.centre")} onBack={() => setScreen("main")} backLabel={t("ussd.back")} />}
      {screen === "rights" && <Leaf text={t("ussd.rights")} onBack={() => setScreen("main")} backLabel={t("ussd.back")} />}
    </div>
  );
}

function Key({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="block w-full text-left hover:text-green-200">
      {children}
    </button>
  );
}

function Leaf({ text, onBack, backLabel }: { text: string; onBack: () => void; backLabel: string }) {
  return (
    <div className="space-y-2">
      <p className="whitespace-pre-wrap">{text}</p>
      <button type="button" onClick={onBack} className="block w-full text-left text-green-500 hover:text-green-300">
        {backLabel}
      </button>
    </div>
  );
}
