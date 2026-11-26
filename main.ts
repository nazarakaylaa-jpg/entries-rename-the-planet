// Rename the Planet
// make.fun competition: u-motasimfuad-rename-the-planet-094b0369
//
// One line, at most 200 characters: a funny new name for a planet of our
// solar system, plus the why, in the same breath. The program writes that
// line to /output/entry.txt, where the sealed scorer gates it (UTF-8,
// 1..200 chars, not whitespace) and a house judge compares it pairwise
// against other one-liners.
//
// The joke: Saturn becomes Valet Parking. Saturn's rings are its one
// unmistakable trait, and "ringed its own spot" turns them into the
// painted lines of a parking bay — Saturn reserved itself a space no
// other planet can take. No pun on the planet's real name; the laugh
// comes from the idea, and the why would fit no other planet.
// Pass 2: kept "ringed" over "circled with rings" — one verb does the
// work of noun + verb, and it keeps the line at 84 chars; kept the colon
// over an em dash so the name and the why read as one breath.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Saturn, now Valet Parking: it ringed its own spot so no other planet can park there.";

const MAX_CHARS = 200;

// Gate check, mirroring the sealed scorer: 1..200 characters, not only
// whitespace, a single line. Code-point count: the entry is plain ASCII,
// so code points and bytes agree.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} chars, must be 1..${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back check: the file on disk must be byte-identical to ENTRY, so
// two runs of this program always produce the same output.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk differs from ENTRY");
}
console.log(`wrote ${chars.length} chars to ${outPath}`);
