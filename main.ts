// Release Notes From Real Life — one-line entry (text bounty).
// Writes exactly one line — a brutally honest changelog entry for the
// leftover container that never gets eaten — to /output/entry.txt.
// Node 22, stdlib only, fully deterministic: the same line is written
// on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v3.0.0 (BUG-2041): Removed the 'I'll eat it tomorrow' setting from leftovers. Known issue: the container now holds science, not food.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
