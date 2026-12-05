"use client";

import { PlayCircle, ShieldQuestion, MessageCircle, PhoneCall, Home } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import type { MsgKey } from "@/lib/i18n/strings";
import type { View } from "@/lib/types";
import { AwarenessVideos } from "@/components/safe/AwarenessVideos";
import { DangerQuiz } from "@/components/safe/DangerQuiz";
import { Chatbot } from "@/components/safe/Chatbot";
import { ReferralDirectory } from "@/components/safe/ReferralDirectory";

/** Safe-space shell: a hub plus the four modules, switched in memory only. */
export function SafeSpace() {
  const { view, setView } = useAppState();
  const { t } = useT();

  return (
    <div className="mx-auto min-h-screen max-w-md bg-safe-bg px-4 py-6">
      <div className="mb-3 flex justify-end">
        <LanguageSwitcher compact />
      </div>
      <nav className="mb-4 flex items-center gap-2 overflow-x-auto text-xs">
        <NavBtn target="home" current={view} onGo={setView} icon={<Home size={16} />} label={t("nav.home")} />
        <NavBtn target="videos" current={view} onGo={setView} icon={<PlayCircle size={16} />} label={t("nav.learn")} />
        <NavBtn target="quiz" current={view} onGo={setView} icon={<ShieldQuestion size={16} />} label={t("nav.quiz")} />
        <NavBtn target="chat" current={view} onGo={setView} icon={<MessageCircle size={16} />} label={t("nav.chat")} />
        <NavBtn target="referral" current={view} onGo={setView} icon={<PhoneCall size={16} />} label={t("nav.help")} />
      </nav>

      {view === "home" && <Hub onGo={setView} />}
      {view === "videos" && <AwarenessVideos />}
      {view === "quiz" && <DangerQuiz />}
      {view === "chat" && <Chatbot />}
      {view === "referral" && <ReferralDirectory />}
    </div>
  );
}

function Hub({ onGo }: { onGo: (v: View) => void }) {
  const { t } = useT();
  return (
    <section>
      <h1 className="text-lg font-bold text-safe-accent">{t("hub.title")}</h1>
      <p className="mt-1 text-sm text-gray-600">{t("hub.subtitle")}</p>
      <div className="mt-4 grid grid-cols-1 gap-3">
        <Card onClick={() => onGo("videos")} titleKey="hub.learn.title" descKey="hub.learn.desc" />
        <Card onClick={() => onGo("quiz")} titleKey="hub.quiz.title" descKey="hub.quiz.desc" />
        <Card onClick={() => onGo("chat")} titleKey="hub.chat.title" descKey="hub.chat.desc" />
        <Card onClick={() => onGo("referral")} titleKey="hub.help.title" descKey="hub.help.desc" />
      </div>
    </section>
  );
}

function Card({ titleKey, descKey, onClick }: { titleKey: MsgKey; descKey: MsgKey; onClick: () => void }) {
  const { t } = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl bg-white p-4 text-left shadow-sm hover:shadow"
    >
      <h3 className="font-semibold text-safe-accent">{t(titleKey)}</h3>
      <p className="mt-1 text-sm text-gray-600">{t(descKey)}</p>
    </button>
  );
}

function NavBtn({
  target,
  current,
  onGo,
  icon,
  label,
}: {
  target: View;
  current: View;
  onGo: (v: View) => void;
  icon: React.ReactNode;
  label: string;
}) {
  const active = current === target;
  return (
    <button
      type="button"
      onClick={() => onGo(target)}
      className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 ${
        active ? "bg-safe-accent text-white" : "bg-white text-gray-600"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
