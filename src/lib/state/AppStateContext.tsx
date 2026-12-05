"use client";

/**
 * In-memory application state — the privacy backbone of Mizan.
 *
 * INVARIANT: this context MUST NOT read or write localStorage, sessionStorage,
 * cookies, or IndexedDB. Everything lives in React memory and is destroyed on
 * tab close, refresh, or Quick Exit. Do not add persistence here.
 */

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ChatMessage, Lang, RiskResult, View } from "@/lib/types";

interface AppState {
  view: View;
  lang: Lang;
  unlocked: boolean;
  riskResult: RiskResult | null;
  messages: ChatMessage[];
  setView: (v: View) => void;
  setLang: (l: Lang) => void;
  unlock: () => void;
  setRiskResult: (r: RiskResult | null) => void;
  setMessages: (updater: (prev: ChatMessage[]) => ChatMessage[]) => void;
  /** Wipe ALL in-memory state. Called by Quick Exit before navigating away. */
  wipe: () => void;
}

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("budget");
  const [lang, setLang] = useState<Lang>("am");
  const [unlocked, setUnlocked] = useState(false);
  const [riskResult, setRiskResult] = useState<RiskResult | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const unlock = useCallback(() => setUnlocked(true), []);

  const wipe = useCallback(() => {
    setUnlocked(false);
    setRiskResult(null);
    setMessages(() => []);
    setView("budget");
  }, []);

  const value = useMemo<AppState>(
    () => ({
      view,
      lang,
      unlocked,
      riskResult,
      messages,
      setView,
      setLang,
      unlock,
      setRiskResult,
      setMessages,
      wipe,
    }),
    [view, lang, unlocked, riskResult, messages, unlock, wipe],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
