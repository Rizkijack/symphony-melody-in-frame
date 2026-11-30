/**
 * SYMPHONY "Your Melody" — entry for make.fun's Melody in Frame bounty.
 *
 * The deliverable is a single 1024x1024 PNG of the Your Melody section,
 * showing eight notes and the Melody No.  The image was rendered offline with
 * Pillow from a real Prelude-registered BNB Chain address using SYMPHONY's
 * published Open Score recipe (keccak-256 of the 20 address bytes -> eight
 * C-major-pentatonic notes plus their durations).  This program simply emits
 * that deterministic image into the grader's output mount.
 *
 * No network, no model, no dependencies, no state carried between runs.
 */

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repository");
}
if (statSync(source).size > 1_048_576) {
  throw new Error("entry.png exceeds the 1 MiB gate");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// A second run must produce byte-identical output: the shipped image is fixed.
