"use client";

import {
  AlertTriangle,
  HeartCrack,
  Banknote,
  Smartphone,
  Users,
  ShieldCheck,
  Scale,
  Home,
  Briefcase,
  PhoneCall,
  Heart,
  type LucideIcon,
} from "lucide-react";
import type { IllustrationKey } from "@/lib/content/awarenessContent";

const ICONS: Record<IllustrationKey, LucideIcon> = {
  awareness: AlertTriangle,
  emotional: HeartCrack,
  economic: Banknote,
  online: Smartphone,
  isolation: Users,
  shield: ShieldCheck,
  scales: Scale,
  family: Home,
  work: Briefcase,
  helpline: PhoneCall,
  heart: Heart,
};

/**
 * A single motion-graphic "scene" illustration. Rendered as a large Lucide icon
 * inside a soft animated disc. Decorative only (aria-hidden) — the caption text
 * carries the meaning for screen readers.
 */
export function Illustration({ which }: { which: IllustrationKey }) {
  const Icon = ICONS[which] ?? AlertTriangle;
  return (
    <div
      aria-hidden
      className="mizan-pop-in flex aspect-video w-full items-center justify-center rounded-2xl bg-gradient-to-br from-safe-accent/10 to-safe-calm/10"
    >
      <span className="mizan-float text-safe-accent">
        <Icon size={88} strokeWidth={1.5} />
      </span>
    </div>
  );
}
