/**
 * Awareness-video content (Module 1, issue #06).
 *
 * Each "explainer" is a sequence of scenes rendered as an in-browser animated
 * motion-graphic (see AnimatedExplainer.tsx). This keeps the videos tiny, works
 * offline/low-bandwidth, and downloads nothing to the device — a better fit for
 * the zero-trace requirement than shipping MP4s.
 *
 * A real recorded clip can still be used instead: set `videoSrc` on an explainer
 * and the player will render a native <video> with subtitle tracks.
 *
 * Captions are provided in Amharic (am) and English (en). Afaan Oromoo (om) and
 * Tigrinya (ti) must be added with native speakers (issue #13) — until then the
 * player falls back to Amharic/English.
 *
 * All content is GREEN (public, grounded in cited instruments). No PII.
 */

import type { Lang } from "@/lib/types";

/** Keys mapped to a Lucide icon in Illustration.tsx. */
export type IllustrationKey =
  | "awareness"
  | "emotional"
  | "economic"
  | "online"
  | "isolation"
  | "shield"
  | "scales"
  | "family"
  | "work"
  | "helpline"
  | "heart";

export interface Scene {
  id: string;
  illustration: IllustrationKey;
  durationMs: number;
  /** Caption text per language. am + en required; others fall back. */
  text: Partial<Record<Lang, string>> & { am: string; en: string };
}

export interface Explainer {
  id: string;
  title: Partial<Record<Lang, string>> & { am: string; en: string };
  /** One-line summary for the list card. */
  summary: Partial<Record<Lang, string>> & { am: string; en: string };
  /** Legal/service grounding shown under the player. */
  source?: string;
  /** Optional real recorded video; if set, the player uses <video> instead. */
  videoSrc?: string;
  poster?: string;
  scenes: Scene[];
}

export const EXPLAINERS: Explainer[] = [
  {
    id: "hidden-violence",
    title: {
      am: "የተደበቀ ጥቃትን ማወቅ",
      en: "Recognizing hidden violence",
    },
    summary: {
      am: "ጥቃት ሁልጊዜ አካላዊ አይደለም — ስሜታዊ፣ ኢኮኖሚያዊ እና ዲጂታል ጥቃትን እወቂ።",
      en: "Violence isn't always physical — learn the emotional, economic, and online forms.",
    },
    scenes: [
      {
        id: "intro",
        illustration: "awareness",
        durationMs: 5000,
        text: {
          am: "ጥቃት ሁልጊዜ አካላዊ አይደለም። ብዙ ጊዜ ተደብቆ ይቆያል።",
          en: "Violence isn't always physical. Often it stays hidden.",
        },
      },
      {
        id: "emotional",
        illustration: "emotional",
        durationMs: 6000,
        text: {
          am: "ማዋረድ፣ ማስፈራራት እና ዘወትር መቆጣጠር — ይህ ስሜታዊ ጥቃት ነው።",
          en: "Insults, threats, and constant control — this is emotional abuse.",
        },
      },
      {
        id: "economic",
        illustration: "economic",
        durationMs: 6000,
        text: {
          am: "ገንዘብሽን መቆጣጠር ወይም ደሞዝሽን መውሰድ — ይህ ኢኮኖሚያዊ ጥቃት ነው።",
          en: "Controlling your money or taking your income — this is economic abuse.",
        },
      },
      {
        id: "online",
        illustration: "online",
        durationMs: 6500,
        text: {
          am: "ስልክሽን መከታተል፣ ማስፈራሪያ መልዕክቶች፣ ያለፈቃድሽ ምስል ማጋራት — ዲጂታል ጥቃት ነው።",
          en: "Tracking your phone, threatening messages, sharing images without consent — this is online abuse.",
        },
      },
      {
        id: "isolation",
        illustration: "isolation",
        durationMs: 6000,
        text: {
          am: "ከቤተሰብሽና ከጓደኞችሽ እንድትለዪ ማድረግ — የጥቃት ምልክት ነው።",
          en: "Being cut off from family and friends — this is a warning sign.",
        },
      },
      {
        id: "close",
        illustration: "heart",
        durationMs: 6000,
        text: {
          am: "እነዚህን ካስተዋልሽ፣ ብቻሽን አይደለሽም። እገዛ አለ።",
          en: "If you notice these, you are not alone. Help is here.",
        },
      },
    ],
  },
  {
    id: "rights-reporting",
    title: {
      am: "መብትሽ እና ደህንነቱ የተጠበቀ ሪፖርት",
      en: "Your rights & safe reporting",
    },
    summary: {
      am: "ሕጉ ከጎንሽ ነው — መብትሽን እና ደህንነቱ በተጠበቀ መንገድ ሪፖርት ማድረግን እወቂ።",
      en: "The law is on your side — know your rights and how to report safely.",
    },
    source:
      "FDRE Constitution Art. 34/35; Revised Family Code 2000; Criminal Code 2004; Labour Proclamation 1156/2019",
    scenes: [
      {
        id: "law-with-you",
        illustration: "scales",
        durationMs: 5000,
        text: {
          am: "ሕጉ ከጎንሽ ነው።",
          en: "The law is on your side.",
        },
      },
      {
        id: "constitution",
        illustration: "scales",
        durationMs: 6500,
        text: {
          am: "በኢፌዴሪ ሕገ መንግሥት አንቀጽ 34 እና 35 መሠረት ሴቶች እኩል መብት እና ጥበቃ አላቸው።",
          en: "Under the FDRE Constitution (Art. 34 & 35), women have equal rights and protection.",
        },
      },
      {
        id: "family-code",
        illustration: "family",
        durationMs: 6500,
        text: {
          am: "የ2000 የተሻሻለው የቤተሰብ ሕግ በጋብቻ ውስጥ እኩልነትን ያረጋግጣል። ደሞዝሽ ያንቺ ነው።",
          en: "The 2000 Revised Family Code guarantees equality in marriage. Your income is yours.",
        },
      },
      {
        id: "criminal-code",
        illustration: "shield",
        durationMs: 6500,
        text: {
          am: "የ2004 የወንጀል ሕግ አስገድዶ መድፈርን እና የቤት ውስጥ ጥቃትን ወንጀል አድርጓል። ዝም ማለት የለብሽም።",
          en: "The 2004 Criminal Code makes rape and domestic violence crimes. You don't have to stay silent.",
        },
      },
      {
        id: "workplace",
        illustration: "work",
        durationMs: 6000,
        text: {
          am: "በስራ ቦታ ወሲባዊ ትንኮሳ በአዋጅ ቁጥር 1156/2019 የተከለከለ ነው።",
          en: "Workplace sexual harassment is prohibited under Proclamation No. 1156/2019.",
        },
      },
      {
        id: "report",
        illustration: "helpline",
        durationMs: 7000,
        text: {
          am: "ደህንነቱ በተጠበቀ ሁኔታ እገዛ አግኚ፦ 7711 ደውዪ (ነጻ)፣ ወይም 991 (ፖሊስ)።",
          en: "Get help safely: call 7711 (free) or 991 (police).",
        },
      },
      {
        id: "services",
        illustration: "helpline",
        durationMs: 7000,
        text: {
          am: "ማስረጃ አስቀምጪ፣ ወደ One-Stop Centre ሂጂ፣ EWLA የሕግ እገዛ፦ +251 11 550 8394።",
          en: "Keep evidence, visit a One-Stop Centre, EWLA legal aid: +251 11 550 8394.",
        },
      },
      {
        id: "not-alone",
        illustration: "heart",
        durationMs: 5500,
        text: {
          am: "አንቺ ብቻሽን አይደለሽም።",
          en: "You are not alone.",
        },
      },
    ],
  },
];

/** Pick caption text for a language with am/en fallback. */
export function sceneText(scene: Scene, lang: Lang): string {
  return scene.text[lang] ?? scene.text.en ?? scene.text.am;
}

export function localized(
  field: Partial<Record<Lang, string>> & { am: string; en: string },
  lang: Lang,
): string {
  return field[lang] ?? field.en ?? field.am;
}
