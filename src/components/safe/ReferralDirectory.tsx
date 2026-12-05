"use client";

import { useState } from "react";
import { Phone, Info, ShieldAlert, Scale, HeartHandshake, MapPin, Smartphone } from "lucide-react";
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
const DIRECTORY: {
  label: string;
  number: string;
  noteKey: MsgKey;
  icon: React.ReactNode;
  tone: string;
}[] = [
  {
    ...EMERGENCY_CONTACTS.gbvHelpline,
    noteKey: "referral.note.helpline",
    icon: <HeartHandshake size={18} aria-hidden />,
    tone: "bg-emerald-100 text-emerald-700",
  },
  {
    ...EMERGENCY_CONTACTS.police,
    noteKey: "referral.note.police",
    icon: <ShieldAlert size={18} aria-hidden />,
    tone: "bg-rose-100 text-rose-700",
  },
  {
    ...EMERGENCY_CONTACTS.ewla,
    noteKey: "referral.note.ewla",
    icon: <Scale size={18} aria-hidden />,
    tone: "bg-violet-100 text-violet-700",
  },
];

export function ReferralDirectory() {
  const { t, lang } = useT();
  const [regionId, setRegionId] = useState("");

  const centres = regionId ? centresInRegion(regionId) : [];

  return (
    <section>
      <h2 className="text-2xl font-bold tracking-tight text-safe-accent">{t("referral.title")}</h2>

      {/* Consent-first note (no secondary trauma / no silent data sharing). */}
      <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-stone-500">
        <Info size={13} className="mt-0.5 shrink-0" aria-hidden />
        {t("referral.consent")}
      </p>

      {/* Verified helplines */}
      <div className="mt-5 space-y-3">
        {DIRECTORY.map((c) => (
          <a
            key={c.number}
            href={`tel:${c.number}`}
            className="flex items-center gap-3 rounded-2xl border border-stone-200/80 bg-safe-card p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.tone}`}>
              {c.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-safe-ink">{c.label}</p>
              <p className="text-xs text-stone-500">{t(c.noteKey)}</p>
            </div>
            <span className="flex items-center gap-1 rounded-xl bg-safe-accent px-3 py-2 text-sm font-semibold text-white">
              <Phone size={14} /> {c.number}
            </span>
          </a>
        ))}
      </div>

      {/* One-Stop Centres by region */}
      <div className="mt-7">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-safe-ink">
          <MapPin size={15} className="text-safe-accent" aria-hidden />
          {t("referral.centresTitle")}
        </h3>
        <label className="mt-2 block text-xs text-stone-500">
          {t("referral.regionLabel")}
          <select
            value={regionId}
            onChange={(e) => setRegionId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-safe-ink outline-none focus:border-safe-accent focus:ring-1 focus:ring-safe-accent/30"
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
                <div
                  key={c.id}
                  className="rounded-xl border border-stone-200/80 bg-safe-card p-3 shadow-sm"
                >
                  <p className="text-sm font-medium text-safe-ink">{centreLabel(c, lang)}</p>
                  <a
                    href={`tel:${EMERGENCY_CONTACTS.gbvHelpline.number}`}
                    className="mt-2 inline-flex items-center gap-1 rounded-lg border border-safe-accent px-3 py-1.5 text-xs font-semibold text-safe-accent hover:bg-safe-soft"
                  >
                    <Phone size={12} /> {t("referral.centreConnect")}
                  </a>
                </div>
              ))
            ) : (
              <p className="text-xs text-stone-500">{t("referral.centresNone")}</p>
            )}
            <p className="text-[10px] leading-snug text-stone-400">{t("referral.centresSample")}</p>
          </div>
        )}
      </div>

      {/* USSD simulator */}
      <div className="mt-7 rounded-2xl border border-stone-200/80 bg-safe-card p-4 shadow-card">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-safe-ink">
          <Smartphone size={15} className="text-safe-accent" aria-hidden />
          {t("referral.ussdTitle")}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-stone-500">{t("referral.ussdSubtitle")}</p>
        <UssdSimulator />
      </div>
    </section>
  );
}

type UssdScreen = "dial" | "main" | "talk" | "centre" | "rights";

/** Interactive *771*2# feature-phone menu simulator, styled as a phone screen. */
function UssdSimulator() {
  const { t } = useT();
  const [screen, setScreen] = useState<UssdScreen>("dial");

  return (
    <div className="mx-auto mt-3 max-w-[280px] rounded-[1.75rem] border-4 border-stone-800 bg-stone-900 p-2 shadow-lg">
      {/* Speaker notch */}
      <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-stone-700" />
      <div className="min-h-[150px] rounded-2xl bg-gray-900 p-4 font-mono text-sm text-green-300">
        {screen === "dial" && (
          <button type="button" onClick={() => setScreen("main")} className="w-full text-left hover:text-green-200">
            {t("ussd.dial")}
          </button>
        )}

        {screen === "main" && (
          <div className="space-y-1.5">
            <p className="mb-1 border-b border-green-500/30 pb-1 text-green-400">{t("ussd.header")}</p>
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
    <div className="space-y-3">
      <p className="whitespace-pre-wrap leading-relaxed">{text}</p>
      <button type="button" onClick={onBack} className="block w-full text-left text-green-500 hover:text-green-300">
        {backLabel}
      </button>
    </div>
  );
}
