// The Funniest One-Line Late Excuse — entry for make.fun
// One sentence, gate 1-160 chars (entry is in the 50-65% band).
// Two beats: train waits 9 minutes,
// then the passenger gets off again. Countable absurdity, short kicker.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My train waited 9 minutes for a passenger who boarded, apologized, and got off again.";

const MAX_CHARS = 160;
function validateEntry(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${count}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
