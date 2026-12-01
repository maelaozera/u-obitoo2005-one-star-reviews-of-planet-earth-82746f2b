// One-Star Reviews of Planet Earth — make.fun entry.
//
// Writes a single-line, one-star review of Planet Earth to
// /output/entry.txt. The program is fully deterministic: every run
// writes the exact same text, uses no network, and reads no files
// outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

// The review, written as an Airbnb-style listing complaint: the planet
// was advertised with ocean views and great light, but the ocean is
// rising, the light is on fire, and the host never replies.
const ENTRY =
  "One star. Listed as ocean views and great light. " +
  "The ocean is rising, the light is on fire, and the host never replies.";

// The gate requires UTF-8 text of 1 to 159 characters, a single line,
// and more than whitespace.
const MAX_CHARS = 159;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(ENTRY);

// The entry is 119 characters: well inside the 1-159 gate, and short
// enough that nothing in it is wasted.
console.log(`wrote ${ENTRY.length}-character review to /output/entry.txt`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
