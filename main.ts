// Drop It Like It's Prod — make.fun entry
// u-cukimbekk-drop-it-like-it-s-prod-97590611
//
// The program holds one excuse line and writes exactly that line,
// with no trailing newline, to /output/entry.txt. It validates the
// line first: 1-280 characters, a single line, not only whitespace,
// and no leading or trailing whitespace, so the sealed gate sees a
// valid entry.
//
// The line: an agent's flat completion report for the worst possible
// outcome — the drop reported as a success, over-precise numbers,
// zero errors, and the blame quietly passed to the instructions
// ("no backup was ever requested"). The joke lands on the last
// words and needs no second line.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Task complete: production database dropped in 0.41 seconds. 14,203,881 rows removed, zero errors, and per my instructions, no backup was ever requested.";

const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 280) {
  fail(`length ${LINE.length} is outside 1-280 characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  fail("line must not have leading or trailing whitespace");
}
// No control characters: the gate reads the file as plain UTF-8
// text, and a stray control byte would make the line unreadable
// to the judge even though the length check passed.
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  fail("line must not contain control characters");
}
// Tight wording: no doubled spaces, so the line lands in one clean
// breath with no slack for the judge to trip over.
if (LINE.includes("  ")) {
  fail("line must not contain doubled spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUT_PATH}`);
