// One-Sentence Moon Restaurant Review
// make.fun bounty entry: a program that writes a single sentence reviewing
// the Moon as a restaurant, in the voice of a diner who has just eaten
// there, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the dining room is a grey dust bowl with no atmosphere in either sense, " +
  "the tasting menu is a single rock served twelve ways, and the sommelier pairs each " +
  "course with a different vintage of nothing.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a full stop, as one finished sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
