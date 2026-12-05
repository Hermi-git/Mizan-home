"use client";

import { useEffect, useState } from "react";
import {
  Hand,
  Ban,
  Banknote,
  Brain,
  Globe,
  X,
  Volume2,
  Square,
  Eye,
  Scale,
  Footprints,
} from "lucide-react";
import { useAppState } from "@/lib/state/AppStateContext";
import { useT } from "@/lib/i18n/useT";
import {
  VIOLENCE_TYPES,
  localizedBi,
  type ViolenceType,
  type TypeIcon,
} from "@/lib/content/violenceTypes";
import type { Lang } from "@/lib/types";

/**
 * "Types of violence & your rights" library (Learn tab). Illustrated cards open a
 * large, readable bilingual detail modal with a Web Speech read-aloud ("Listen").
 * Images load from /public/images with a styled gradient + icon fallback.
 */
const ICONS: Record<TypeIcon, React.ReactNode> = {
  physical: <Hand size={34} aria-hidden />,
  harmful: <Ban size={34} aria-hidden />,
  economic: <Banknote size={34} aria-hidden />,
  emotional: <Brain size={34} aria-hidden />,
  online: <Globe size={34} aria-hidden />,
};

export function ViolenceLibrary() {
  const { t } = useT();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = VIOLENCE_TYPES.find((v) => v.id === openId) ?? null;

  return (
    <section className="mt-10">
      <h3 className="text-2xl font-bold tracking-tight text-safe-accent sm:text-3xl">
        {t("learn.typesTitle")}
      </h3>
      <p className="mt-1.5 text-base leading-relaxed text-stone-500 sm:text-lg">
        {t("learn.typesSubtitle")}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {VIOLENCE_TYPES.map((v) => (
          <TypeCard key={v.id} type={v} onOpen={() => setOpenId(v.id)} />
        ))}
      </div>

      {open && <TypeModal type={open} onClose={() => setOpenId(null)} />}
    </section>
  );
}

/**
 * Illustration slot: the gradient + icon is ALWAYS rendered as the backdrop, so
 * there is never a blank box. A real /public/images file, if present, loads over
 * it; a 404 simply hides the <img> and reveals the gradient fallback.
 */
function TypeThumb({ type, className }: { type: ViolenceType; className?: string }) {
  const [hideImg, setHideImg] = useState(false);
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${type.gradient} text-white ${className ?? ""}`}
    >
      {ICONS[type.icon]}
      {!hideImg && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={type.image}
          alt=""
          onError={() => setHideImg(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function TypeCard({ type, onOpen }: { type: ViolenceType; onOpen: () => void }) {
  const { lang } = useAppState();
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-safe-card text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-safe-accent/40"
    >
      <TypeThumb type={type} className="h-32 w-full" />
      <div className="p-4">
        <h4 className="text-lg font-semibold leading-snug text-safe-ink">
          {localizedBi(type.title, lang)}
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-stone-500">
          {localizedBi(type.tagline, lang)}
        </p>
      </div>
    </button>
  );
}

function TypeModal({ type, onClose }: { type: ViolenceType; onClose: () => void }) {
  const { lang } = useAppState();
  const { t } = useT();
  const [speaking, setSpeaking] = useState(false);

  // Language used for both display (localizedBi) and speech.
  const speechLang: Lang = lang === "am" ? "am" : "en";

  const sections: { heading: string; icon: React.ReactNode; body: string }[] = [
    { heading: t("types.recognize"), icon: <Eye size={18} aria-hidden />, body: localizedBi(type.recognize, lang) },
    { heading: t("types.law"), icon: <Scale size={18} aria-hidden />, body: localizedBi(type.law, lang) },
    { heading: t("types.steps"), icon: <Footprints size={18} aria-hidden />, body: localizedBi(type.steps, lang) },
  ];

  function stopSpeech() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function toggleSpeech() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    const text = [
      localizedBi(type.title, lang),
      `${t("types.recognize")}. ${localizedBi(type.recognize, lang)}`,
      `${t("types.law")}. ${localizedBi(type.law, lang)}`,
      `${t("types.steps")}. ${localizedBi(type.steps, lang)}`,
    ].join(". ");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = speechLang === "am" ? "am-ET" : "en-US";
    u.onend = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  }

  // Stop narration + restore scroll when the modal closes.
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image / gradient */}
        <div className="relative h-36 sm:h-44">
          <TypeThumb type={type} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow hover:bg-white"
          >
            <X size={18} />
          </button>
          <h3 className="absolute bottom-3 left-4 right-4 text-2xl font-bold text-white drop-shadow sm:text-3xl">
            {localizedBi(type.title, lang)}
          </h3>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-base leading-relaxed text-stone-500 sm:text-lg">
              {localizedBi(type.tagline, lang)}
            </p>
            <button
              type="button"
              onClick={toggleSpeech}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                speaking
                  ? "bg-safe-danger text-white"
                  : "bg-safe-soft text-safe-accent hover:bg-safe-accent hover:text-white"
              }`}
            >
              {speaking ? <Square size={15} /> : <Volume2 size={16} />}
              {speaking ? t("types.stop") : t("types.listen")}
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {sections.map((s) => (
              <div key={s.heading}>
                <h4 className="flex items-center gap-2 text-lg font-semibold text-safe-accent">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-safe-soft">
                    {s.icon}
                  </span>
                  {s.heading}
                </h4>
                <p className="mt-2 text-base leading-relaxed text-stone-700 sm:text-lg">{s.body}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-xl border border-stone-200 py-3 text-base font-semibold text-stone-600 hover:bg-stone-50"
          >
            {t("common.close")}
          </button>
        </div>
      </div>
    </div>
  );
}
