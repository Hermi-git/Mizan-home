/**
 * Regex PII scrubber. Runs on the server BEFORE any text reaches an LLM and
 * before anything is logged. Strips phone numbers and obvious identifiers so
 * survivor narratives never leave the trust boundary intact.
 *
 * This is intentionally aggressive (false positives are acceptable; leaks are not).
 */

const ETH_PHONE =
  /(\+?251[-\s]?)?0?9\d[-\s]?\d{3}[-\s]?\d{4}\b|\b0\d{9}\b/g;
const GENERIC_PHONE = /\b\d{7,15}\b/g;
const EMAIL = /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g;
// Ethiopian national ID (FAN/FIN) rough pattern: long digit runs already caught above.

export function scrubPII(input: string): string {
  return input
    .replace(EMAIL, "[redacted-email]")
    .replace(ETH_PHONE, "[redacted-phone]")
    .replace(GENERIC_PHONE, "[redacted-number]")
    .trim();
}

/** True if the raw input appeared to contain PII (for telemetry flags only). */
export function containsPII(input: string): boolean {
  return EMAIL.test(input) || ETH_PHONE.test(input) || GENERIC_PHONE.test(input);
}
