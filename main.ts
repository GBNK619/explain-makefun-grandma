import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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

// Read-back validation: the file on disk must be exactly the line,
// 1-280 characters, and not only whitespace.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line");
}
if (written.length < 1 || written.length > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${written.length}`);
}
if (written.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
console.log(`wrote entry.txt (${LINE.length} characters): ${LINE}`);
