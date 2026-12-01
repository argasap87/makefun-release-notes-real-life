import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Release Notes From Real Life — one brutally honest changelog line.
// Concept: the "quick phone check before bed" that quietly eats two hours.
// Concrete numbers (23:00 -> 01:47) carry the joke; flat changelog tone,
// funniest bit (01:47) lands last. Not one of the brief's examples.
const LINE =
  "v2.3.0: removed the 'quick phone check before bed'; bedtime moved from 23:00 to 01:47.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");

// Self-check (revise round): the gate needs 1-160 chars of non-blank text,
// and the written file must be exactly the line above — nothing else.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written.length < 1 || written.length > 160) {
  throw new Error(`entry.txt is ${written.length} chars, must be 1-160`);
}
if (written.trim().length === 0 || written !== LINE + "\n") {
  throw new Error("entry.txt does not match the release-note line");
}
