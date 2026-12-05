"use client";

import { PlayCircle, ShieldQuestion, MessageCircle, PhoneCall, Home } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import type { View } from "@/lib/types";
import { AwarenessVideos } from "@/components/safe/AwarenessVideos";
import { DangerQuiz } from "@/components/safe/DangerQuiz";
import { Chatbot } from "@/components/safe/Chatbot";
import { ReferralDirectory } from "@/components/safe/ReferralDirectory";

/** Safe-space shell: a hub plus the four modules, switched in memory only. */
export function SafeSpace() {
  const { view, setView } = useAppState();

  return (
    <div className="mx-auto min-h-screen max-w-md bg-safe-bg px-4 py-6">
      <nav className="mb-4 flex items-center gap-2 overflow-x-auto text-xs">
        <NavBtn target="home" current={view} onGo={setView} icon={<Home size={16} />} label="Home" />
        <NavBtn target="videos" current={view} onGo={setView} icon={<PlayCircle size={16} />} label="Learn" />
        <NavBtn target="quiz" current={view} onGo={setView} icon={<ShieldQuestion size={16} />} label="Am I Safe?" />
        <NavBtn target="chat" current={view} onGo={setView} icon={<MessageCircle size={16} />} label="Ask" />
        <NavBtn target="referral" current={view} onGo={setView} icon={<PhoneCall size={16} />} label="Get help" />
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
  return (
    <section>
      <h1 className="text-lg font-bold text-safe-accent">Mizan Safe Space</h1>
      <p className="mt-1 text-sm text-gray-600">
        Private. Nothing you do here is saved. Use Quick Exit any time.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3">
        <Card onClick={() => onGo("videos")} title="Learn" desc="Short videos on your rights and safe reporting." />
        <Card onClick={() => onGo("quiz")} title="Am I Safe?" desc="A quick private check — answers never leave your phone." />
        <Card onClick={() => onGo("chat")} title="Ask a question" desc="Get grounded answers, or talk to a real person." />
        <Card onClick={() => onGo("referral")} title="Get help now" desc="Helplines, One-Stop Centres, and USSD for any phone." />
      </div>
    </section>
  );
}

function Card({ title, desc, onClick }: { title: string; desc: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl bg-white p-4 text-left shadow-sm hover:shadow"
    >
      <h3 className="font-semibold text-safe-accent">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{desc}</p>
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
