import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Language Roast: a single sentence roasting one programming
// language, 1-160 characters. The sealed scorer reads the text from
// /output/entry.txt, so this program writes the roast there.
const LIMIT = 160;

// Tightened so the punch lands in the last few words: the mutable
// default is the true Python quirk, the bartender carries the joke.
const roast =
  "Python seems friendly until a mutable default argument remembers every caller like a bartender holding a grudge.";

const count = [...roast].length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (count < 1) fail("roast is empty");
if (count > LIMIT) fail(`roast is ${count} characters, over the ${LIMIT} limit`);
if (roast.includes("\n") || roast.includes("\r")) {
  fail("roast must stay on one line");
}
if (roast.trim().length === 0) fail("roast is only whitespace");
if (roast.startsWith(" ") || roast.endsWith(" ")) {
  fail("roast must not start or end with a space");
}
if (!/[.!?]$/.test(roast)) {
  fail("roast must end with terminal punctuation (. ! or ?)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");

console.log(roast);
console.log(`OK: ${count}/${LIMIT} characters, written to /output/entry.txt`);
