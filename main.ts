// One Line, 2027 — make.fun entry
//
// Writes the entry (one sentence, at most 200 characters, predicting
// something about Bitcoin, gold or AI in 2027) to /output/entry.txt,
// where the sealed scorer reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "In 2027 Bitcoin trades above $100,000 while gold bugs still explain why it should be worthless.";

// The gate only accepts 1-200 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() === "") {
  throw new Error(`entry must be 1-200 non-whitespace characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
