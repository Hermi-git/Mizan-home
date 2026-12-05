"use client";

import { useState } from "react";
import { Send, BadgeCheck, Sparkles, PhoneCall } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import type { MsgKey } from "@/lib/i18n/strings";
import type { ChatApiResponse, ChatMessage } from "@/lib/types";
import { EMERGENCY_CONTACTS } from "@/lib/safety/crisisGate";
import { CrisisCard } from "@/components/safe/CrisisCard";

/**
 * Guardrailed assistant UI. Messages live only in React memory (wiped on exit).
 * The server runs the crisis gate + PII scrubber + grounded RAG; this component
 * just renders. A "Talk to a person" action is ALWAYS visible.
 */
const STARTERS: MsgKey[] = [
  "chat.starter.money",
  "chat.starter.online",
  "chat.starter.divorce",
  "chat.starter.report",
];

export function Chatbot() {
  const { messages, setMessages, lang, riskResult, setView } = useAppState();
  const { t } = useT();
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  async function sendText(raw: string) {
    const text = raw.trim();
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

  const empty = messages.length === 0;

  return (
    <section className="flex min-h-[72vh] flex-col">
      <h2 className="text-2xl font-bold tracking-tight text-safe-accent">{t("chat.title")}</h2>
      <p className="mt-1 flex items-start gap-1 text-xs leading-relaxed text-stone-500">
        <Sparkles size={13} className="mt-0.5 shrink-0" aria-hidden />
        {t("chat.disclaimer")}
      </p>

      <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
        {empty ? (
          // Starter question chips so users (and demo judges) can test in one tap.
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white/60 p-4">
            <p className="text-xs font-medium text-stone-500">{t("chat.startersTitle")}</p>
            <div className="mt-3 flex flex-col gap-2">
              {STARTERS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => sendText(t(key))}
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-left text-sm text-safe-ink shadow-sm transition hover:border-safe-accent/50 hover:bg-safe-soft/40"
                >
                  {t(key)}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) =>
            m.crisis ? (
              <CrisisCard key={m.id} />
            ) : m.role === "user" ? (
              <div
                key={m.id}
                className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-safe-accent px-3.5 py-2.5 text-sm text-white"
              >
                {m.text}
              </div>
            ) : (
              <div
                key={m.id}
                className="mr-auto max-w-[90%] rounded-2xl rounded-bl-sm border border-stone-200/80 bg-white px-3.5 py-2.5 shadow-sm"
              >
                <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  <BadgeCheck size={11} aria-hidden /> {t("chat.grounded")}
                </span>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-700">
                  {m.text}
                </p>
              </div>
            ),
          )
        )}
        {sending && (
          <div className="mr-auto flex gap-1 rounded-2xl rounded-bl-sm border border-stone-200/80 bg-white px-4 py-3 shadow-sm">
            <Dot /> <Dot /> <Dot />
          </div>
        )}
      </div>

      {/* Docked help + input. */}
      <div className="mt-3 border-t border-stone-200/70 pt-3">
        <a
          href={`tel:${EMERGENCY_CONTACTS.gbvHelpline.number}`}
          className="flex items-center justify-center gap-2 rounded-xl border border-safe-accent bg-safe-soft/50 py-2.5 text-sm font-semibold text-safe-accent hover:bg-safe-soft"
        >
          <PhoneCall size={15} aria-hidden /> {t("chat.talkToPerson")}
        </a>

        <div className="mt-2 flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendText(input)}
            placeholder={t("chat.placeholder")}
            className="flex-1 rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-safe-accent focus:ring-1 focus:ring-safe-accent/30"
          />
          <button
            type="button"
            onClick={() => sendText(input)}
            disabled={sending}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-safe-accent text-white transition hover:bg-safe-accentDark disabled:opacity-40"
            aria-label="Send"
          >
            <Send size={18} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setView("referral")}
          className="mt-2 text-xs text-stone-500 underline"
        >
          {t("chat.seeHelp")}
        </button>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="h-2 w-2 animate-pulse rounded-full bg-stone-300" />;
}
