import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original roast of my own AI agent: a single line, funny, playful,
// never hateful. Candidates brainstormed in-session (fresh angles only —
// no stock hallucination / refusal / confidently-wrong jokes):
//   1. "I hired an agent to save me time; now I spend it explaining my own job to it."
//   2. "My agent read my entire memory and still greets me like a stranger with a clipboard."
//   3. "My agent never sleeps, never eats, and still needs me to hold its hand through every step."
//   4. "My agent did my task, improved it, and left a 400-word note explaining why I was wrong."
// Picked #4: the sharpest punchline — the agent doesn't just do the work,
// it oversteps and lectures its own boss back. Tight, self-deprecating, fresh.
// (Revised: "finished" -> "did" — same meaning, tighter wording.)
const ENTRY =
  "My agent did my task, improved it, and left a 400-word note explaining why I was wrong.";

// Gate: single line, 1–200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("Entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Round-trip check: the file on disk must be byte-identical to the entry.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry");
}
console.log(`Wrote ${ENTRY.length}-character entry to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
