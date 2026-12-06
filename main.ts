import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The last slice speaks: the fridge light is its only audience,
// and even that audience leaves when the door closes.
const line =
  "The fridge light is my only audience now, and even it walks out when the door closes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // best effort: the file is already written
}
