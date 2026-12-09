// The Funniest Lazy One-Liner — make.fun entry
// Competition: u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Prize: $2. One line about being lazy, capped at 200 characters.
//
// This program writes a single lazy one-liner to /output/entry.txt.
// It is fully deterministic: every run writes the exact same text.
// Node 22, standard library only, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a standing desk bought to fight laziness, defeated step by
// step — chair for the desk, then a nap schedule for the chair. The
// escalation is the punchline: every fix for laziness just gets lazier.
// (96 characters: short enough to read in one breath, long enough to land.)
const ENTRY =
  "I bought a standing desk, then a chair for the standing desk, then a nap schedule for the chair.";

// The gate requires 1-200 characters of UTF-8 text, a single line, and
// not only whitespace. Fail loudly here instead of shipping bad output.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`Entry is ${chars} characters; the gate needs 1-200.`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("Entry must be one non-blank line.");
}

// /output is a mount point in the grader sandbox: never delete it, just
// create it if missing and overwrite entry.txt inside it.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

console.log(`Wrote ${chars} characters to /output/entry.txt`);
