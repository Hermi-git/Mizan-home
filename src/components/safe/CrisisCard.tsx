"use client";

import { Phone, HeartHandshake } from "lucide-react";
import { useT } from "@/lib/i18n/useT";
import { EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";
import type { MsgKey } from "@/lib/i18n/strings";

/**
 * Crisis card (issue #11). Shown when the assistant detects immediate danger, or
 * on a high-risk quiz result. Calm, non-alarming, survivor-centred — with big
 * one-tap `tel:` buttons and a warm "what happens next" handoff note.
 *
 * All numbers are verified public contacts. No data is collected or sent.
 */
export function CrisisCard() {
  const { t } = useT();

  const actions: { number: string; labelKey: MsgKey; primary?: boolean }[] = [
    { number: EMERGENCY_CONTACTS.gbvHelpline.number, labelKey: "crisis.callHelpline", primary: true },
    { number: EMERGENCY_CONTACTS.police.number, labelKey: "crisis.callPolice" },
    { number: EMERGENCY_CONTACTS.ewla.number, labelKey: "crisis.callEwla" },
  ];

  return (
    <section
      role="alert"
      className="rounded-2xl border border-safe-danger/30 bg-safe-danger/5 p-4"
    >
      <div className="flex items-start gap-2">
        <span className="mt-0.5 text-safe-danger">
          <HeartHandshake size={22} aria-hidden />
        </span>
        <div>
          <h3 className="font-bold text-safe-danger">{t("crisis.title")}</h3>
          <p className="mt-1 text-sm text-gray-700">{t("crisis.body")}</p>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {actions.map((a) => (
          <a
            key={a.number}
            href={`tel:${a.number}`}
            className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
              a.primary
                ? "bg-safe-danger text-white"
                : "border border-safe-danger/40 bg-white text-safe-danger"
            }`}
          >
            <Phone size={16} aria-hidden /> {t(a.labelKey)}
          </a>
        ))}
      </div>

      <p className="mt-3 text-xs leading-snug text-gray-600">{t("crisis.whatHappens")}</p>
    </section>
  );
}
