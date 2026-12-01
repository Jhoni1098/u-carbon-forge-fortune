import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One fortune-cookie line for a human living in 2026: a single sentence
// of advice, short enough to fit a paper slip.
const FORTUNE =
  "The feed is endless, but your day is not — give an hour to someone you love.";

// Self-check against the kit gate: entry.txt must be UTF-8 text of
// 1-80 characters, a single sentence, and not only whitespace.
const chars = [...FORTUNE];
if (chars.length < 1 || chars.length > 80) {
  throw new Error(`fortune is ${chars.length} chars, outside the 1-80 gate`);
}
if (FORTUNE.trim().length === 0 || FORTUNE.includes("\n")) {
  throw new Error("fortune must be a single non-whitespace line");
}
if (!FORTUNE.endsWith(".")) {
  throw new Error("fortune must be a single sentence ending in a period");
}
// One sentence means one: no sentence-ending mark may appear mid-line.
const inner = FORTUNE.slice(0, -1);
if (/[.!?]/.test(inner)) {
  throw new Error("fortune must be a single sentence, not several");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
console.log(FORTUNE);
