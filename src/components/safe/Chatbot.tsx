"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import type { ChatApiResponse, ChatMessage } from "@/lib/types";
import { EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";

/**
 * Guardrailed assistant UI. Messages live only in React memory (wiped on exit).
 * The server runs the crisis gate + PII scrubber + grounded RAG; this component
 * just renders. A "Talk to a person" action is ALWAYS visible.
 */
export function Chatbot() {
  const { messages, setMessages, lang, riskResult, setView } = useAppState();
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
        text: data.answer + (data.sources.length ? `\n\nSources: ${data.sources.join("; ")}` : ""),
        crisis: data.crisis,
      };
      setMessages((p) => [...p, botMsg]);
    } catch {
      setMessages((p) => [
        ...p,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: "Something went wrong. You can call 7711 (free) to talk to a trained person any time.",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="flex min-h-[70vh] flex-col">
      <h2 className="text-lg font-bold text-safe-accent">Ask a question</h2>
      <p className="mt-1 text-xs text-gray-500">
        Automated assistant — answers from verified Ethiopian law & services. Not legal advice.
      </p>

      <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-3 py-2 text-sm ${
              m.role === "user"
                ? "ml-auto bg-safe-accent text-white"
                : m.crisis
                  ? "bg-safe-danger/10 text-safe-danger"
                  : "bg-white text-gray-700 shadow-sm"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <a
        href={`tel:${EMERGENCY_CONTACTS.gbvHelpline.number}`}
        className="mt-3 block rounded-lg border border-safe-accent py-2 text-center text-sm font-semibold text-safe-accent"
      >
        Talk to a person — call 7711
      </a>

      <div className="mt-2 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Type your question…"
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
        See all help options
      </button>
    </section>
  );
}
