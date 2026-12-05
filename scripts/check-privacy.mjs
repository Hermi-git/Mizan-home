/*
 * Automated privacy guard (issue #16 — Do No Harm).
 *
 * Fails the build if client code introduces any browser persistence or
 * history/URL manipulation that could leave a trace on a survivor's device.
 * This is a static scan — it complements, not replaces, the manual on-device
 * checklist in docs/DO_NO_HARM_CHECKLIST.md.
 *
 * Run: npm run audit:privacy
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");

// Forbidden in client components. Each entry: [regex, why].
const FORBIDDEN = [
  [/\blocalStorage\b/, "localStorage persists data on the device"],
  [/\bsessionStorage\b/, "sessionStorage persists data for the tab session"],
  [/document\.cookie/, "cookies persist data and are sent to the server"],
  [/\bindexedDB\b/, "IndexedDB persists structured data on the device"],
  [/\bwindow\.name\s*=/, "window.name leaks data across navigations"],
  [/history\.(pushState|replaceState)/, "history manipulation leaves a URL trace"],
  [/location\.assign\s*\(/, "location.assign keeps the page in Back history (use location.replace for Quick Exit)"],
];

// Lines containing these markers are comments/invariants describing the rule,
// not violations — skip any line that also matches one of these.
const ALLOW_LINE = [/INVARIANT/, /MUST NOT/, /NEVER/, /\bnot\b.*(localStorage|history)/i, /^\s*\*/, /^\s*\/\//];

/** @type {{file:string,line:number,text:string,why:string}[]} */
const violations = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) {
      walk(p);
      continue;
    }
    if (![".ts", ".tsx", ".js", ".jsx"].includes(extname(p))) continue;
    const lines = readFileSync(p, "utf8").split("\n");
    lines.forEach((text, i) => {
      if (ALLOW_LINE.some((re) => re.test(text))) return;
      for (const [re, why] of FORBIDDEN) {
        if (re.test(text)) {
          violations.push({ file: p.replace(ROOT, "."), line: i + 1, text: text.trim(), why });
        }
      }
    });
  }
}

walk(SRC);

if (violations.length > 0) {
  console.error("\n✗ Privacy guard FAILED — forbidden persistence/history APIs found:\n");
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line}\n    ${v.text}\n    → ${v.why}\n`);
  }
  console.error(`${violations.length} violation(s). Mizan must leave zero trace on the device.\n`);
  process.exit(1);
}

console.log("✓ Privacy guard passed — no browser-persistence or history APIs in src/.");
