// Fortune in One Breath — make.fun entry program.
//
// This program is the whole entry. It loads the one-line fortune stored
// beside it in fortune.txt and writes that line, unchanged, to
// /output/entry.txt, where the sealed gate scorer reads it.
//
// The fortune lives in fortune.txt so the text the judge sees is exactly
// the text reviewed in this repository. Nothing is generated at run
// time: no model call, no randomness, no clock. Every run writes the
// same bytes, so the replay matches the live run exactly.
//
// The line in one sentence: the feed — the endless scroll of 2026 —
// will always wait for you, but the people sitting beside you will
// not, so the fortune turns the reader's eyes up from the screen
// toward the life happening in the room. One sentence, one breath,
// a turn of phrase that still holds a week later.
//
// The gate counts characters, so the 78-character line below stays
// inside its 80 cap with room to spare and no trailing newline in
// the output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Resolve the fortune file from this module's own URL, never from the
// working directory, so the program works wherever the grader runs it.
const FORTUNE_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  "fortune.txt",
);

const fortune = readFileSync(FORTUNE_PATH, "utf8").replace(/\r?\n$/, "");

// Self-check before finishing: the gate wants UTF-8 text of 1-80
// characters, not only whitespace, on a single line.
if (fortune.length < 1 || fortune.length > 80) {
  throw new Error(`fortune must be 1-80 characters, got ${fortune.length}`);
}
if (fortune.trim().length === 0 || fortune.includes("\n")) {
  throw new Error("fortune must be one non-blank line");
}
if (fortune !== fortune.trim()) {
  throw new Error("fortune must not start or end with whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, fortune, "utf8");

// Read back and confirm the file holds exactly what was written.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== fortune) {
  throw new Error("read-back mismatch: entry.txt is not the fortune");
}
console.log(`wrote ${fortune.length} characters to ${OUTPUT_FILE}`);
