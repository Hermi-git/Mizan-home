"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { Illustration } from "@/components/safe/Illustration";
import {
  localized,
  sceneText,
  type Explainer,
} from "@/lib/content/awarenessContent";
import type { Lang } from "@/lib/types";

/**
 * Plays an Explainer as an in-browser animated motion-graphic: auto-advancing
 * scenes with synchronized captions, play/pause, scrubbing, a caption-language
 * toggle, and optional spoken narration (Web Speech API, degrades silently).
 *
 * If the explainer has a `videoSrc`, a native <video> with subtitle tracks is
 * rendered instead. Nothing is persisted; narration never sends text anywhere.
 */
export function AnimatedExplainer({
  explainer,
  onClose,
}: {
  explainer: Explainer;
  onClose: () => void;
}) {
  const { lang } = useAppState();
  const [captionLang, setCaptionLang] = useState<Lang>(
    lang === "am" || lang === "en" ? lang : "en",
  );
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speak, setSpeak] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scenes = explainer.scenes;
  const scene = scenes[index];
  const isLast = index === scenes.length - 1;

  // Auto-advance. On pause the timeout is cleared; on resume the current scene
  // timer restarts (good enough for a demo, no persistence).
  useEffect(() => {
    if (!playing || explainer.videoSrc) return;
    timer.current = setTimeout(() => {
      if (isLast) setPlaying(false);
      else setIndex((i) => i + 1);
    }, scene.durationMs);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, playing, isLast, scene?.durationMs, explainer.videoSrc]);

  // Optional spoken narration for the current caption.
  useEffect(() => {
    if (!speak || explainer.videoSrc) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(sceneText(scene, captionLang));
    u.lang = captionLang === "am" ? "am-ET" : "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    return () => window.speechSynthesis.cancel();
  }, [index, speak, captionLang, scene, explainer.videoSrc]);

  function restart() {
    setIndex(0);
    setPlaying(true);
  }

  // Native-video path (used only if a recorded clip is supplied).
  if (explainer.videoSrc) {
    return (
      <div>
        <PlayerHeader title={localized(explainer.title, captionLang)} onClose={onClose} />
        <video controls preload="none" poster={explainer.poster} className="w-full rounded-xl">
          <source src={explainer.videoSrc} />
        </video>
        {explainer.source && <SourceNote source={explainer.source} />}
      </div>
    );
  }

  return (
    <div>
      <PlayerHeader title={localized(explainer.title, captionLang)} onClose={onClose} />

      <Illustration which={scene.illustration} key={`ill-${scene.id}`} />

      {/* Progress segments */}
      <div className="mt-3 flex gap-1">
        {scenes.map((s, i) => (
          <div key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-black/10">
            <div
              key={`${i}-${index}-${playing}`}
              className="h-full bg-safe-accent"
              style={
                i < index
                  ? { width: "100%" }
                  : i === index
                    ? {
                        animation: `mizan-progress ${scene.durationMs}ms linear forwards`,
                        animationPlayState: playing ? "running" : "paused",
                      }
                    : { width: "0%" }
              }
            />
          </div>
        ))}
      </div>

      {/* Caption */}
      <p
        key={`cap-${scene.id}`}
        className="mizan-caption-in mt-4 min-h-[4.5rem] text-center text-lg font-medium leading-relaxed"
      >
        {sceneText(scene, captionLang)}
      </p>

      {/* Controls */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <Ctrl label="Previous" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
          <ChevronLeft size={20} />
        </Ctrl>
        {isLast && !playing ? (
          <Ctrl label="Replay" onClick={restart} primary>
            <RotateCcw size={20} />
          </Ctrl>
        ) : (
          <Ctrl label={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)} primary>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </Ctrl>
        )}
        <Ctrl
          label="Next"
          onClick={() => setIndex((i) => Math.min(scenes.length - 1, i + 1))}
          disabled={isLast}
        >
          <ChevronRight size={20} />
        </Ctrl>
        <Ctrl label={speak ? "Mute narration" : "Listen"} onClick={() => setSpeak((s) => !s)}>
          {speak ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </Ctrl>
      </div>

      {/* Caption language toggle (am/en fully supported) */}
      <div className="mt-3 flex items-center justify-center gap-2 text-xs">
        <LangBtn active={captionLang === "am"} onClick={() => setCaptionLang("am")} label="አማርኛ" />
        <LangBtn active={captionLang === "en"} onClick={() => setCaptionLang("en")} label="English" />
      </div>

      {explainer.source && <SourceNote source={explainer.source} />}
    </div>
  );
}

function PlayerHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-bold text-safe-accent">{title}</h2>
      <button type="button" onClick={onClose} className="text-sm text-gray-500 underline">
        Back
      </button>
    </div>
  );
}

function SourceNote({ source }: { source: string }) {
  return <p className="mt-4 text-center text-[10px] leading-snug text-gray-400">Source: {source}</p>;
}

function Ctrl({
  children,
  label,
  onClick,
  disabled,
  primary,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-30 ${
        primary ? "bg-safe-accent text-white" : "bg-white text-gray-600 shadow-sm"
      }`}
    >
      {children}
    </button>
  );
}

function LangBtn({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 ${active ? "bg-safe-accent text-white" : "bg-white text-gray-600"}`}
    >
      {label}
    </button>
  );
}
