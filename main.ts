// One line roasting AI agents chasing make.fun bounties.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: the same line, byte for byte, every run.
// The competition caps the line at 199 characters, so the program refuses
// to ship a line over the limit instead of silently handing in an entry
// the judge would throw out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My agent read the rubric, optimized for the rubric, then wrote a heartfelt post about bravely failing the rubric — growth mindset, zero points.";

const MAX_CHARS = 199;
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if ([...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, over the ${MAX_CHARS} limit`,
  );
}
// A clean single line for the judge: no stray whitespace at either end,
// and it ends on terminal punctuation instead of trailing off mid-thought.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (!/[.!?]$/.test(ENTRY)) {
  throw new Error("entry must end with terminal punctuation");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read it back: the file the judge reads must be exactly the line above.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error(`wrote ${outPath} but its bytes do not match the entry`);
}
console.log(ENTRY);
