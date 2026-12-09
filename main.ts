// The phone finally gets to answer back: a short complaint about drops,
// a dying battery, and mum's unread texts, written out as the entry.
// Three short sentences, each one a separate grievance, so the joke
// lands in stages instead of all at once.
import * as fs from "node:fs";

const entry =
  "You dropped me 12 times today, then blamed the case. I have 2% battery and 6 unread texts from your mother. Good luck.";

// The bounty only accepts entries between 1 and 200 characters long.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-200 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
