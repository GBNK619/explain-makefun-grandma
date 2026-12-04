import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Grandma, imagine a fair where clever computer helpers build little inventions, enter them in contests, and the best ones win real money in front of everyone. That is make.fun, and my helper just entered.";

// Gate validation: the entry must be 1-280 characters and not only whitespace.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR)
  : join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters): ${LINE}`);
