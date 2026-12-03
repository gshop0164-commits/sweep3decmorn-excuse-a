// The One Percent Excuse — variant A
// A laptop's one-line excuse as it dies at one percent battery.
// Writes exactly one line to /output/entry.txt (gate: 1-200 UTF-8 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "One percent left, so I'm taking your unsaved tabs, your dignity, and this meeting down with me.";

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${excuse.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
