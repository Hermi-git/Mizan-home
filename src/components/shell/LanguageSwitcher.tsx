"use client";

import { Languages } from "lucide-react";
import { useT } from "@/lib/i18n/useT";
import { LANGUAGES } from "@/lib/i18n/strings";
import type { Lang } from "@/lib/types";

/**
 * Language switcher. Updates the in-memory `lang` only (never persisted).
 * om/ti currently cover UI chrome; other strings fall back to Amharic.
 */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useT();

  if (compact) {
    return (
      <label className="flex items-center gap-1 text-xs text-gray-600">
        <Languages size={14} aria-hidden />
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          className="rounded-md border bg-white px-1 py-0.5"
          aria-label="Language"
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </label>
    );
  }

  return (
    <div className="flex flex-wrap gap-1" role="group" aria-label="Language">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          className={`rounded-full px-3 py-1 text-xs ${
            lang === l.code ? "bg-safe-accent text-white" : "bg-white text-gray-600"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
