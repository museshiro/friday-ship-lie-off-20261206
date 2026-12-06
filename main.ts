// The Friday Ship Lie-Off — entry program.
//
// Writes exactly one line (1-140 UTF-8 characters) to /output/entry.txt:
// the most convincing lie a developer tells themselves right before
// shipping on a Friday.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "If it breaks over the weekend, that\u2019s Monday-me\u2019s problem \u2014 and Monday-me is a stranger with fresh coffee and zero memory of this deploy.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE + "\n", "utf8");
  console.log(`wrote ${chars} characters to ${OUT_FILE}`);
}

main();
