// One Day in Print — Thursday 26 November 2026.
//
// The front page is already drawn and checked in as entry.png beside this
// file (render.html is the source it was screenshotted from). This program
// only carries it into the grader's output directory: no network, no clock,
// no randomness, so every run writes the same bytes.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// The copy must be byte-for-byte the checked-in image, so the two grading
// runs can never disagree about what was submitted.
const original = readFileSync(source);
const written = readFileSync(target);
if (!original.equals(written)) {
  throw new Error("copied bytes differ from entry.png in the repository");
}
const isPng =
  written[0] === 0x89 &&
  written[1] === 0x50 &&
  written[2] === 0x4e &&
  written[3] === 0x47;
if (!isPng) {
  throw new Error("output is not a PNG");
}
if (written.length > 1048576) {
  throw new Error(`output is ${written.length} bytes, over the 1 MiB limit`);
}
console.log(`wrote ${target} (${statSync(target).size} bytes, PNG)`);
