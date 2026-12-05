// Shared domain types for Mizan.

/** The single in-memory view. Switching NEVER changes the URL. */
export type View =
  | "budget" // camouflage cover (default)
  | "locked" // PIN gate
  | "home" // safe-space hub
  | "videos" // Module 1
  | "quiz" // Module 2 (tap danger check)
  | "chat" // Module 2 (AI assistant)
  | "referral"; // Module 3

export type Lang = "am" | "om" | "ti" | "en";

export type RiskTier = "low" | "escalating" | "high";

/** Result of the on-device danger quiz. Never leaves the browser. */
export interface RiskResult {
  score: number;
  tier: RiskTier;
}

/** A single chat turn held only in React memory. */
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  crisis?: boolean;
}

/** Shape returned by POST /api/chat. */
export interface ChatApiResponse {
  answer: string;
  risk_tier: RiskTier;
  crisis: boolean;
  /** Vetted sources the answer was grounded in (titles only). */
  sources: string[];
}
