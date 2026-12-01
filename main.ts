// Standup Alibi Sprint — writes one funny excuse for missing the morning
// standup to /output/entry.txt, then verifies it before exiting.
//
// Pure Node stdlib only: no external binaries, no network, no file reads
// outside this repository.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const LINE =
  "I missed standup because my Roomba escaped at 3 a.m. and I have spent the whole morning negotiating its surrender from under the couch — and it is winning.";

const OUT = "/output/entry.txt";

// The gate: UTF-8 text, 1 to 180 characters, not only white space.
function verify(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} is outside 1-180 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

verify(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification: the file must hold exactly the line, nothing else.
const written = readFileSync(OUT, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not hold the line exactly");
}
verify(written);
console.log(`Wrote ${written.length}-character entry to ${OUT}`);
