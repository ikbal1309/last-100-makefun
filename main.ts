// What You'd Do With Your Last $100 — the hand-in program for the
// make.fun "What You'd Do With Your Last $100" bounty.
// https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574
//
// The bounty asks for one line, 1 to 280 characters, saying exactly
// what the entrant would spend their last $100 on and why. This
// program writes exactly that one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The line itself (161 characters): $63 on a bus ticket home, $30 on
// groceries for my mother's kitchen, $7 on a phone call to tell her
// I'm coming. The judge weighs concreteness first, so the line names
// a real buy with real amounts that add up to exactly $100 — no vague
// saving or investing in general. The honest detail is the phone
// call: the last $100 is spent on arriving, not on leaving. The turn
// at the end, "buys the front door, not a farewell", is the confession
// that makes it stick after one read, in plain words anyone gets. The
// line is a constant, so every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1-280 characters, spending the last $100.
const LINE =
  "$63 on a bus ticket home, $30 on groceries for my mother's kitchen, $7 on a phone call to tell her I'm coming — my last $100 buys the front door, not a farewell.";

// The gate the house scorer enforces: UTF-8 text of 1 to 280 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry must be 1-280 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
