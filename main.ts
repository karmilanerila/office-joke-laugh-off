// One-Line Office Joke Laugh-Off — V1
// Writes one single-line office joke (121 chars) to /output/entry.txt.
// Angle: the standing desk as an actor — it rises at 16:47 and refuses to
// come down until its owner leaves, so the furniture ends up with better
// boundaries than the human. Specific object + concrete scene (16:47) +
// surprising mechanism (desk refuses) + second beat (boundaries).
import { chmodSync, closeSync, mkdirSync, openSync, writeSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My standing desk rose to full height at 16:47 and refused to come down until I left — it has better boundaries than I do.";

// Zero-defect pre-check: the gate only accepts UTF-8 text of 1-200 chars,
// not only whitespace, on a single line. Fail loudly here, never ship bad output.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`joke is ${chars.length} chars, must be 1-200`);
}
if (JOKE.trim().length === 0 || JOKE.includes("\n")) {
  throw new Error("joke must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// Write directly to the final path (no tempfile: the grader's collector
// runs as another user and must be able to read the file), then chmod 0644.
const fd = openSync(target, "w");
try {
  writeSync(fd, JOKE, null, "utf8");
} finally {
  closeSync(fd);
}
chmodSync(target, 0o644);
