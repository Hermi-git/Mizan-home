"use client";

import { useState } from "react";
import { Play, Eye, Scale } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import { AnimatedExplainer } from "@/components/safe/AnimatedExplainer";
import { ViolenceLibrary } from "@/components/safe/ViolenceLibrary";
import { EXPLAINERS, localized, type Explainer } from "@/lib/content/awarenessContent";

/**
 * Module 1 — Animated awareness videos.
 *
 * Lists the explainers as rich media cards; selecting one opens the in-browser
 * animated player (AnimatedExplainer). Selection state is in memory only.
 */
function formatDuration(e: Explainer): string {
  const ms = e.scenes.reduce((s, sc) => s + sc.durationMs, 0);
  const total = Math.round(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const THUMBS: Record<string, { gradient: string; icon: React.ReactNode }> = {
  "hidden-violence": {
    gradient: "from-violet-500 to-indigo-600",
    icon: <Eye size={40} aria-hidden />,
  },
  "rights-reporting": {
    gradient: "from-teal-500 to-emerald-600",
    icon: <Scale size={40} aria-hidden />,
  },
};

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
      <h2 className="text-2xl font-bold tracking-tight text-safe-accent sm:text-3xl">{t("learn.title")}</h2>
      <p className="mt-1.5 text-base leading-relaxed text-stone-500 sm:text-lg">{t("learn.subtitle")}</p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXPLAINERS.map((e) => {
          const thumb = THUMBS[e.id] ?? THUMBS["hidden-violence"];
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => setOpenId(e.id)}
              className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-safe-card text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-safe-accent/40"
            >
              {/* Illustrated gradient thumbnail with play overlay. */}
              <div
                className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${thumb.gradient} text-white/90`}
              >
                {thumb.icon}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-safe-accent shadow-lg transition group-hover:scale-110">
                    <Play size={22} className="ml-0.5" aria-hidden />
                  </span>
                </span>
                {/* Duration badge. */}
                <span className="absolute bottom-2 right-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] font-medium text-white">
                  {formatDuration(e)}
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-semibold leading-snug text-safe-ink">
                  {localized(e.title, lang)}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-stone-500">
                  {localized(e.summary, lang)}
                </p>
                <span className="mt-3 inline-flex rounded-full bg-safe-soft px-2 py-0.5 text-xs font-medium text-safe-accent">
                  አማርኛ / English
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Types of violence & your rights — illustrated library with audio. */}
      <ViolenceLibrary />
    </section>
  );
}
