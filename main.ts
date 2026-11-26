// Laugh Track: The Crypto Trading Joke Contest
// Writes a single one-line joke about crypto and trading life to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt for local testing).
// Deterministic, no network, no secrets, no files read outside the repo.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the group chat is the one indicator every trader actually
// watches — and its silence on a crash day is the support level that
// never holds. Setup first, then the turn lands on the last word.
const JOKE =
  "The group chat only goes quiet when the market crashes — turns out silence is the real support level.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`joke is ${JOKE.length} characters, must be 1-200`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

// The grader mounts the output directory root-owned: never remove the
// directory itself, only clear its contents before writing.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
