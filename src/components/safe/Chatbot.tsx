"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import type { ChatApiResponse, ChatMessage } from "@/lib/types";
import { EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";
import { CrisisCard } from "@/components/safe/CrisisCard";

/**
 * Guardrailed assistant UI. Messages live only in React memory (wiped on exit).
 * The server runs the crisis gate + PII scrubber + grounded RAG; this component
 * just renders. A "Talk to a person" action is ALWAYS visible.
 */
export function Chatbot() {
  const { messages, setMessages, lang, riskResult, setView } = useAppState();
  const { t } = useT();
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  async function send() {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", text };
    setMessages((p) => [...p, userMsg]);
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang, risk_tier: riskResult?.tier }),
      });
      const data: ChatApiResponse = await res.json();
      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        text:
          data.answer +
          (data.sources.length ? `\n\n${t("chat.sources")}: ${data.sources.join("; ")}` : ""),
        crisis: data.crisis,
      };
      setMessages((p) => [...p, botMsg]);
    } catch {
      setMessages((p) => [
        ...p,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: t("chat.error"),
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="flex min-h-[70vh] flex-col">
      <h2 className="text-lg font-bold text-safe-accent">{t("chat.title")}</h2>
      <p className="mt-1 text-xs text-gray-500">{t("chat.disclaimer")}</p>

      <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
        {messages.map((m) =>
          m.crisis ? (
            // On detected danger, replace the plain bubble with the crisis card.
            <CrisisCard key={m.id} />
          ) : (
            <div
              key={m.id}
              className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-3 py-2 text-sm ${
                m.role === "user"
                  ? "ml-auto bg-safe-accent text-white"
                  : "bg-white text-gray-700 shadow-sm"
              }`}
            >
              {m.text}
            </div>
          ),
        )}
      </div>

      <a
        href={`tel:${EMERGENCY_CONTACTS.gbvHelpline.number}`}
        className="mt-3 block rounded-lg border border-safe-accent py-2 text-center text-sm font-semibold text-safe-accent"
      >
        {t("chat.talkToPerson")}
      </a>

      <div className="mt-2 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={t("chat.placeholder")}
          className="flex-1 rounded-lg border px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={send}
          disabled={sending}
          className="rounded-lg bg-safe-accent px-3 text-white disabled:opacity-40"
          aria-label="Send"
        >
          <Send size={18} />
        </button>
      </div>
      <button
        type="button"
        onClick={() => setView("referral")}
        className="mt-2 text-xs text-gray-500 underline"
      >
        {t("chat.seeHelp")}
      </button>
    </section>
  );
}
