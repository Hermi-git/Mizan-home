"use client";

import {
  PlayCircle,
  ShieldQuestion,
  MessageCircle,
  PhoneCall,
  Home,
  ShieldCheck,
  BookOpen,
  LifeBuoy,
} from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import type { MsgKey } from "@/lib/i18n/strings";
import type { View } from "@/lib/types";
import { AwarenessVideos } from "@/components/safe/AwarenessVideos";
import { DangerQuiz } from "@/components/safe/DangerQuiz";
import { Chatbot } from "@/components/safe/Chatbot";
import { ReferralDirectory } from "@/components/safe/ReferralDirectory";

type Tab = { target: View; icon: React.ReactNode; labelKey: MsgKey };

const TABS: Tab[] = [
  { target: "home", icon: <Home size={24} />, labelKey: "nav.home" },
  { target: "videos", icon: <PlayCircle size={24} />, labelKey: "nav.learn" },
  { target: "quiz", icon: <ShieldQuestion size={24} />, labelKey: "nav.quiz" },
  { target: "chat", icon: <MessageCircle size={24} />, labelKey: "nav.chat" },
  { target: "referral", icon: <PhoneCall size={24} />, labelKey: "nav.help" },
];

/** Safe-space shell: a hub plus the four modules, switched in memory only. */
export function SafeSpace() {
  const { view, setView } = useAppState();
  const { t } = useT();

  return (
    <div className="min-h-screen w-full bg-safe-bg pb-24 text-safe-ink">
      {/* Full-width sticky navigation — equal 5-column grid, no scroll, no cut-off. */}
      <nav className="sticky top-0 z-30 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-5">
          {TABS.map((tab) => (
            <NavBtn
              key={tab.target}
              target={tab.target}
              current={view}
              onGo={setView}
              icon={tab.icon}
              label={t(tab.labelKey)}
            />
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="mb-5 flex justify-end">
          <LanguageSwitcher compact />
        </div>

        {view === "home" && <Hub onGo={setView} />}
        {view === "videos" && <AwarenessVideos />}
        {view === "quiz" && <DangerQuiz />}
        {view === "chat" && <Chatbot />}
        {view === "referral" && <ReferralDirectory />}
      </div>
    </div>
  );
}

function Hub({ onGo }: { onGo: (v: View) => void }) {
  const { t } = useT();
  return (
    <section>
      {/* Calm reassurance banner. */}
      <div className="flex items-center gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
        <ShieldCheck size={17} className="shrink-0" aria-hidden />
        {t("hub.banner")}
      </div>

      <h1 className="mt-6 text-2xl font-bold tracking-tight text-safe-accent sm:text-3xl">
        {t("hub.title")}
      </h1>
      <p className="mt-1.5 text-base leading-relaxed text-stone-500 sm:text-lg">{t("hub.subtitle")}</p>

      {/* Responsive card grid with distinct colored icon badges. */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          onClick={() => onGo("videos")}
          titleKey="hub.learn.title"
          descKey="hub.learn.desc"
          icon={<BookOpen size={24} />}
          tone="plum"
        />
        <Card
          onClick={() => onGo("quiz")}
          titleKey="hub.quiz.title"
          descKey="hub.quiz.desc"
          icon={<ShieldQuestion size={24} />}
          tone="teal"
        />
        <Card
          onClick={() => onGo("chat")}
          titleKey="hub.chat.title"
          descKey="hub.chat.desc"
          icon={<MessageCircle size={24} />}
          tone="indigo"
        />
        <Card
          onClick={() => onGo("referral")}
          titleKey="hub.help.title"
          descKey="hub.help.desc"
          icon={<LifeBuoy size={24} />}
          tone="rose"
        />
      </div>
    </section>
  );
}

const TONES: Record<string, string> = {
  plum: "bg-violet-100 text-violet-700",
  teal: "bg-teal-100 text-teal-700",
  indigo: "bg-indigo-100 text-indigo-700",
  rose: "bg-rose-100 text-rose-700",
};

function Card({
  titleKey,
  descKey,
  onClick,
  icon,
  tone,
}: {
  titleKey: MsgKey;
  descKey: MsgKey;
  onClick: () => void;
  icon: React.ReactNode;
  tone: keyof typeof TONES | string;
}) {
  const { t } = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col rounded-2xl border border-stone-200/80 bg-safe-card p-4 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-safe-accent/40"
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${TONES[tone] ?? TONES.plum}`}
      >
        {icon}
      </span>
      <h3 className="mt-3 text-xl font-semibold text-safe-ink">{t(titleKey)}</h3>
      <p className="mt-1 text-base leading-relaxed text-stone-500">{t(descKey)}</p>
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
      aria-current={active ? "page" : undefined}
      className={`relative flex flex-col items-center justify-start gap-1.5 px-1 pb-2.5 pt-3 text-center transition ${
        active ? "text-safe-accent" : "text-stone-400 hover:text-stone-600"
      }`}
    >
      {/* Active top indicator bar. */}
      <span
        className={`absolute inset-x-3 top-0 h-0.5 rounded-full transition ${
          active ? "bg-safe-accent" : "bg-transparent"
        }`}
        aria-hidden
      />
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
          active ? "bg-safe-soft" : "bg-transparent"
        }`}
      >
        {icon}
      </span>
      <span className="text-xs font-medium leading-tight sm:text-sm">{label}</span>
    </button>
  );
}
