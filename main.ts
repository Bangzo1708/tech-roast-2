// One-Line Tech Roast — round 2 (replacement entry).
//
// The program writes exactly one roast line to /output/entry.txt.
// Fully deterministic: no randomness, no clock, no network, no input.
// The line is a fixed constant; the gate below refuses to write anything
// that is not 1-160 characters, not only whitespace, and a single line.
//
// ---------------------------------------------------------------------------
// CANDIDATE VARIANTS (3), written and judged in this session:
// ---------------------------------------------------------------------------
// V1 — AI hallucination, sources that do not exist:
//   "My AI assistant cited three sources for its answer, and all three were imaginary."
//   Setup builds trust ("cited three sources"), snap destroys it ("all three
//   were imaginary"). Specific, current AI failure; clean final beat.
//
// V2 — Cloud storage as rent for forgetfulness:
//   "My cloud storage is full of files I forgot, so now I pay rent for my own amnesia."
//   Relatable setup, vivid snap ("rent for my own amnesia"), but the cloud
//   is one of the judge's named tired targets, so it risks reading as the
//   oldest joke even with a fresh twist.
//
// V3 — Autocorrect overcorrecting:
//   "Autocorrect changed my typo into a word I have never once used in my life."
//   Short and clean, but autocorrect jokes are well-trodden ground; the snap
//   is milder than V1's, and "never once used" is a weaker final beat.
//
// SELECTION — V1 wins on the brief's own criteria, in order:
//   1. On-topic: a direct jab at AI itself (hallucination), not a gadget.
//   2. Surprise: "cited three sources" sets up authority, "all three were
//      imaginary" snaps it somewhere the reader did not see coming.
//   3. Specific: fake citations are a recognisable, current AI behaviour —
//      not printers, robots or the cloud.
//   4. Economy: 86 characters, every word earns its place.
//   5. Rhythm: reads cleanly out loud, final beat lands on "imaginary".
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My AI assistant cited three sources for its answer, and all three were imaginary.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;
const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`entry gate refused: ${message}`);
}

// Count characters the way the gate counts them: Unicode code points,
// so an emoji or accented letter is one character, not several bytes.
const length = [...ENTRY].length;

if (length < MIN_CHARS || length > MAX_CHARS) {
  fail(`entry is ${length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`);
}

if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}

// One line means one line: a newline inside the text would make it two
// entries, so refuse it outright rather than silently writing a broken file.
if (/[\r\n]/.test(ENTRY)) {
  fail("entry must be a single line (no newline characters)");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
