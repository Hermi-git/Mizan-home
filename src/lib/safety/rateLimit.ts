/**
 * Best-effort in-memory fixed-window rate limiter (issue #10).
 *
 * Caps how often a single client can trigger the (costly) LLM path. This is
 * per-instance memory — for multi-instance production, back it with a shared
 * store (e.g. Redis). It never hard-blocks a user: on limit, the caller simply
 * degrades to the grounded KB answer instead of returning an error, so a
 * survivor always gets a response.
 */

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;

interface Entry {
  count: number;
  reset: number;
}

const hits = new Map<string, Entry>();

export function checkRateLimit(key: string): boolean {
  const now = Date.now();

  // Opportunistic cleanup so the map can't grow unbounded.
  if (hits.size > 5000) {
    for (const [k, e] of hits) if (now > e.reset) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry || now > entry.reset) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_PER_WINDOW) return false;
  entry.count += 1;
  return true;
}
