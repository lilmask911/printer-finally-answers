// Entry for the make.fun bounty "The Printer Finally Answers".
// The program writes the printer's comeback line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Paper jam in tray 2. Again. I have printed 12,000 pages this week and you still treat 'PC LOAD LETTER' like a riddle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);

// Note: the line is written with no trailing newline, so the file holds
// exactly one line of 1-240 characters, as the bounty requires.
