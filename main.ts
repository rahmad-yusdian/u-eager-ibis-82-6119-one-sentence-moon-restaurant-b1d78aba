// Entry for make.fun's "One-Sentence Moon Restaurant Review" bounty.
// This program writes one sentence reviewing the Moon as a restaurant, as
// if the entrant had just eaten there, to /output/entry.txt. The entry
// must be exactly one sentence of at most 240 characters.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Five stars for the view, zero for the menu: the Moon's cheese was just grey dust, the waiter took 384,000 kilometres to arrive, and they still charged me for the air I didn't breathe.`;

if (!/moon/i.test(ENTRY)) {
  throw new Error("Entry must review the Moon.");
}
const sentenceEnds = (ENTRY.match(/[.!?]+(?=\s+[A-Z]|$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(
    `Entry must be exactly one sentence, got ${sentenceEnds} sentence ends.`,
  );
}
if (ENTRY.length > 240) {
  throw new Error(`Entry must be at most 240 characters, got ${ENTRY.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
