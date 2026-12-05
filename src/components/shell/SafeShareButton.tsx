"use client";

import { Share2 } from "lucide-react";
import { useT } from "@/lib/i18n/useT";

/**
 * "Share Budget Tool" — spreads access via a DISGUISED preview. The shared card
 * reads as a free household budget tool, never as a GBV resource, so forwarding
 * it on a monitored phone is safe. Uses the Web Share API with a neutral fallback.
 */
const SHARE_DATA = {
  title: "Free Ethiopian Household Budget & Savings Tool",
  text: "A free tool to plan your family's monthly budget and savings.",
  url: typeof window !== "undefined" ? window.location.origin : "https://mizan.app",
};

export function SafeShareButton() {
  const { t } = useT();
  async function share() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(SHARE_DATA);
      } catch {
        /* user cancelled — nothing stored, nothing logged */
      }
    } else if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(SHARE_DATA.url);
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs text-gray-600 hover:bg-gray-50"
    >
      <Share2 size={14} aria-hidden /> {t("common.share")}
    </button>
  );
}
