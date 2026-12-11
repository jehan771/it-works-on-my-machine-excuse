// it-works-on-my-machine-excuse
// Writes one line — the excuse after "it works on my machine" — to /output/entry.txt.
// The line is a single constant: no input, no network, no randomness, so every
// run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "because at 3:04 a.m., in front of the CFO, production found out the app only runs when WORKS_ON_MY_MACHINE=true — set once, on this laptop, never written down.";

// The gate wants 1-200 UTF-8 characters, not whitespace only; the line is 159.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
