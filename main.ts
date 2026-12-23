// The Christmas tree finally gets one sentence on Christmas morning.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I've held your crooked star, 214 ornaments and the cat's ambitions since December 1st, and nobody refilled my water bowl — but sure, act surprised that I'm shedding.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("empty line");
  if (trimmed.length > 200) throw new Error(`line too long: ${trimmed.length}`);
  if (trimmed.includes("\n")) throw new Error("must be one line");
  if (!/star|ornament|water bowl/.test(trimmed)) throw new Error("needs a concrete grievance");
  return trimmed;
}

const entry = validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
