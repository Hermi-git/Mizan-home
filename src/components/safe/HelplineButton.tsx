"use client";

import { useState } from "react";
import { Phone, Copy, Check, X, Smartphone } from "lucide-react";
import { useT } from "@/lib/i18n/useT";
import type { MsgKey } from "@/lib/i18n/strings";

/**
 * Desktop-safe helpline trigger. Clicking a number on a laptop used to fire a
 * raw `tel:` link, which pops the browser's broken "Open — Pick an app?" dialog.
 *
 * Instead we copy the number to the clipboard, flash a "Copied!" confirmation,
 * and open a details modal. The modal keeps a real `tel:` link for mobile, where
 * dialing works. No data leaves the device.
 *
 * NOTE: the acute CrisisCard deliberately keeps a direct `tel:` for the fastest
 * possible dial in an emergency — this component is for the non-crisis directory.
 */
export function HelplineButton({
  number,
  label,
  supportKey,
  className,
  children,
}: {
  number: string;
  label: string;
  supportKey: MsgKey;
  className?: string;
  children: React.ReactNode;
}) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(number);
      }
    } catch {
      // Clipboard may be unavailable (permissions/insecure context) — the modal
      // still shows the number to dial, so this is non-fatal.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
    setOpen(true);
  }

  return (
    <>
      <button type="button" onClick={handleClick} className={className}>
        {children}
      </button>

      {copied && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-safe-ink px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
        >
          <Check size={15} /> {t("helpline.copied")}
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-semibold text-safe-ink">{label}</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("common.close")}
                className="flex h-9 w-9 items-center justify-center rounded-full text-stone-500 hover:bg-stone-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Large bold number + copy state */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-safe-soft px-5 py-4">
              <span className="text-3xl font-bold tracking-wide text-safe-accent sm:text-4xl">
                {number}
              </span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-safe-accent">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? t("helpline.copied") : t("helpline.copyHint")}
              </span>
            </div>

            <div className="mt-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-stone-400">
                {t("helpline.provides")}
              </p>
              <p className="mt-1.5 text-base leading-relaxed text-stone-700">{t(supportKey)}</p>
            </div>

            <a
              href={`tel:${number}`}
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-safe-accent py-3 text-base font-semibold text-white hover:bg-safe-accentDark"
            >
              <Smartphone size={18} /> {t("helpline.openDialer")}
            </a>
            <p className="mt-2 flex items-center justify-center gap-1 text-center text-xs text-stone-400">
              <Phone size={11} /> {number}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
