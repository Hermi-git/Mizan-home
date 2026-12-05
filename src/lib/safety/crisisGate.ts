/**
 * Deterministic crisis gate.
 *
 * Runs BEFORE any LLM call. If the user's message matches an immediate-danger
 * keyword in any supported language, we bypass the model entirely and return a
 * hard-coded emergency card. An AI must never be the thing that decides whether
 * someone in acute danger gets help.
 *
 * Keyword lists are intentionally conservative and MUST be reviewed by a GBV
 * domain specialist (see issue #16). Expand per-language with native speakers.
 */

import type { Lang } from "@/lib/types";

const CRISIS_KEYWORDS: Record<Lang, string[]> = {
  en: [
    "kill me",
    "kill her",
    "going to die",
    "he has a gun",
    "has a knife",
    "weapon",
    "beating me",
    "locked in",
    "can't breathe",
    "suicide",
    "want to die",
    "bleeding",
    "right now",
    "help me now",
  ],
  am: [
    "ሊገድለኝ",
    "ሊገድላት",
    "ልሞት",
    "ይደበድበኛል",
    "ቢላ",
    "ሽጉጥ",
    "መሳሪያ",
    "ዘግቶኛል",
    "አሁኑኑ",
    "እርዱኝ",
    "ራሴን ላጠፋ",
  ],
  om: [
    "na ajjeesuu",
    "na reebaa",
    "meeshaa lolaa",
    "billaa",
    " amma",
    "na gargaaraa",
  ],
  ti: [
    "ክቐትለኒ",
    "ይጎድኣኒ",
    "ኣጽዋር",
    "ሕጂ",
    "ሓግዙኒ",
  ],
};

export interface CrisisCheck {
  crisis: boolean;
  matched?: string;
}

export function detectCrisis(input: string, lang: Lang): CrisisCheck {
  const haystack = input.toLowerCase();
  // Always also check English + Amharic, since users mix scripts.
  const langsToCheck: Lang[] = Array.from(new Set<Lang>([lang, "en", "am"]));
  for (const l of langsToCheck) {
    for (const kw of CRISIS_KEYWORDS[l]) {
      if (haystack.includes(kw.toLowerCase())) {
        return { crisis: true, matched: kw };
      }
    }
  }
  return { crisis: false };
}

/** Emergency contacts surfaced on a crisis match. Verified GREEN (public) data. */
export const EMERGENCY_CONTACTS = {
  police: { label: "Police Emergency", number: "991" },
  gbvHelpline: { label: "National GBV Helpline (Toll-Free)", number: "7711" },
  ewla: { label: "EWLA Legal Aid", number: "+251115508394" },
} as const;
