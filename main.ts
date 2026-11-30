// Entry for make.fun's "Your Fridge's Worst Advice" bounty
// (u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d).
// Writes exactly one line — terrible advice from a smart fridge that
// honestly believes it is helping — to /output/entry.txt, with no
// trailing newline, so the file's length is exactly the line's length
// (101 characters, within the 1-120 limit). Fully deterministic: a
// fixed string, no randomness, no time, no network.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

const ADVICE =
  "I recommend storing your phone in the freezer overnight. It will feel refreshed, just like your milk.";

// Fail loudly instead of producing a bad entry: the gate requires
// UTF-8 text of 1 to 120 characters, not only whitespace.
if (ADVICE.length < 1 || ADVICE.length > 120 || ADVICE.trim() === "") {
  throw new Error(
    `Advice must be 1-120 non-whitespace characters, got ${ADVICE.length}`,
  );
}
if (ADVICE.includes("\n") || ADVICE.includes("\r")) {
  throw new Error("Advice must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });

// Write atomically via a temp file so a partial write can never
// leave a corrupt entry behind, then verify what landed on disk.
const tmpPath = `${OUTPUT_PATH}.tmp`;
writeFileSync(tmpPath, ADVICE, { encoding: "utf8" });
renameSync(tmpPath, OUTPUT_PATH);

const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ADVICE) {
  throw new Error("Verification failed: /output/entry.txt does not match");
}

console.log(`Wrote ${written.length}-character entry to ${OUTPUT_PATH}`);
