// The Easiest Bounty in the World — make.fun entry.
//
// Writes exactly one word to /output/entry.txt. The word was chosen for
// beauty, freshness and standalone force: the smell of rain on dry earth.
// Deterministic: every run writes the same word. Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;
const ENTRY = "Petrichor";

function validate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`entry is ${count} chars, gate allows 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single word on one line");
  }
  for (const ch of text) {
    if (ch.codePointAt(0)! < 0x20) {
      throw new Error("entry must not contain control characters");
    }
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt differs from ENTRY after write");
}
console.log(back);
console.log(`entry: ${[...ENTRY].length} of max ${MAX_CHARS} characters, ${Buffer.byteLength(ENTRY)} bytes`);
