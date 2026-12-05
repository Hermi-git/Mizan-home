"use client";

import { useState } from "react";
import { PlayCircle } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import { AnimatedExplainer } from "@/components/safe/AnimatedExplainer";
import { EXPLAINERS, localized } from "@/lib/content/awarenessContent";

/**
 * Module 1 — Animated awareness videos.
 *
 * Lists the explainers; selecting one opens the in-browser animated player
 * (AnimatedExplainer). Selection state is in memory only.
 */
export function AwarenessVideos() {
  const { lang } = useAppState();
  const { t } = useT();
  const [openId, setOpenId] = useState<string | null>(null);

  const open = EXPLAINERS.find((e) => e.id === openId) ?? null;

  if (open) {
    return <AnimatedExplainer explainer={open} onClose={() => setOpenId(null)} />;
  }

  return (
    <section>
      <h2 className="text-lg font-bold text-safe-accent">{t("learn.title")}</h2>
      <p className="mt-1 text-sm text-gray-600">{t("learn.subtitle")}</p>
      <div className="mt-4 space-y-3">
        {EXPLAINERS.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setOpenId(e.id)}
            className="flex w-full items-center gap-3 rounded-xl bg-white p-4 text-left shadow-sm hover:shadow"
          >
            <span className="text-safe-accent">
              <PlayCircle size={32} />
            </span>
            <span>
              <span className="block font-semibold text-safe-accent">
                {localized(e.title, lang)}
              </span>
              <span className="mt-0.5 block text-sm text-gray-600">
                {localized(e.summary, lang)}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
