import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "All night I held your glass angels, 300 blinking lights and a star that kept sliding into my eye, and this morning you called me dry—maybe because nobody watered the hero.";

function validate(text: string): void {
  if (text.length === 0 || text.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (!/\bI\b/.test(text) || !/\d/.test(text) || !/[.!?]$/.test(text)) {
    throw new Error("line must be first-person, include a concrete detail, and end with punctuation");
  }
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
