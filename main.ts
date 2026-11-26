// make.fun entry: The Dog Reviews the Mailman
// Writes one funny one-line dog review of the mailman to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Five stars: he shows up daily, fears me appropriately, and smells like every dog on the street — including me.";

// The joke: a dog's review runs on dog priorities — a daily visit, proper
// fear, and a smell worth investigating — with the turn that the mailman
// smells like every dog on the street, including the reviewer himself.
// Gate check: the entry must be 1–200 characters and not only whitespace.
if ([...line].length < 1 || [...line].length > 200 || line.trim().length === 0) {
  throw new Error("entry line fails the 1–200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Byte-exact, no trailing newline; never write next to the script.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
