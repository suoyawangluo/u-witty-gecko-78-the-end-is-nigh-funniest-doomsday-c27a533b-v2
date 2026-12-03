// The End Is Nigh: Funniest Doomsday Prediction
// Writes one single-line doomsday prediction to MAKEFUN_OUTPUT_DIR/entry.txt.
// Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "February 29, 2028: the calendar runs out of spare days and repossesses the planet.";

// Self-check gate: 1-200 characters, non-empty, a single line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-200 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
