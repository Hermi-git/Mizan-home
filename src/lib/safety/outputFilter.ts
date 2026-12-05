/**
 * Output filter for LLM responses (issue #10) — defense in depth.
 *
 * Even though the model is instructed never to invent numbers, we redact any
 * long phone-like sequence or email it emits, EXCEPT the verified public
 * helpline numbers. Short codes (7711, 991) are too short to match the
 * phone pattern, so they pass through untouched.
 */

const EMAIL = /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g;
// 7+ char runs of digits/spaces/dashes with an optional leading +.
const PHONE = /\+?\d[\d\s-]{5,}\d/g;

// Allowed (verified) numbers, by their digit-only form or a distinctive suffix.
const ALLOWED_DIGITS = ["251115508394", "0115508394", "115508394"];

function digitsOnly(s: string): string {
  return s.replace(/\D/g, "");
}

export function filterLlmOutput(text: string): string {
  let out = text.replace(EMAIL, "[removed]");
  out = out.replace(PHONE, (match) => {
    const digits = digitsOnly(match);
    if (ALLOWED_DIGITS.some((a) => digits.includes(a))) return match;
    return "[removed]";
  });
  return out;
}
