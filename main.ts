/**
 * Cat Hotel Review — make.fun entry.
 *
 * Writes a single line to /output/entry.txt: the funniest one-line hotel
 * review a cat would leave for its human, rating the food, the bed and
 * the staff the way a guest rates a hotel stay. The joke rides on the
 * staff's one unforgivable offence: waking the guest at dawn to show it
 * a bird it had already seen.
 *
 * Node 22, stdlib only, no network, reads nothing outside this repo.
 */
import { mkdirSync, writeFileSync } from "node:fs";

/** The chosen review line. */
const ENTRY =
  "Five stars for the food, four for the bed, zero for the staff, who woke me at dawn to show me a bird I had already seen.";

/**
 * Validate the entry against the gate: UTF-8 text, a single line of
 * 1-159 characters (counted in code points), not only whitespace.
 * Exits non-zero with an error message when the entry is invalid.
 */
function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 159) {
    console.error(`entry must be 1-159 characters, got ${chars.length}`);
    process.exit(1);
  }
  if (text.trim().length === 0) {
    console.error("entry must not be blank");
    process.exit(1);
  }
  if (text.includes("\n")) {
    console.error("entry must be a single line");
    process.exit(1);
  }
}

/** Where the grader reads the entry from. */
const OUTPUT_PATH = "/output/entry.txt";

/** Write the validated entry to the output path. */
function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

validateEntry(ENTRY);
writeEntry(ENTRY);
console.log(`wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
