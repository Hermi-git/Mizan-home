"use client";

import { useCallback } from "react";
import { useAppState } from "@/lib/state/AppStateContext";
import { translate, type MsgKey } from "@/lib/i18n/strings";
import type { Lang } from "@/lib/types";

/**
 * Translation hook bound to the current in-memory language.
 * Returns `t(key)` plus the active `lang` and `setLang`.
 */
export function useT(): {
  t: (key: MsgKey) => string;
  lang: Lang;
  setLang: (l: Lang) => void;
} {
  const { lang, setLang } = useAppState();
  const t = useCallback((key: MsgKey) => translate(lang, key), [lang]);
  return { t, lang, setLang };
}
