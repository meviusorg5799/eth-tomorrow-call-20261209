import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const entry = readFileSync(join(scriptDir, "entry.txt"), "utf8");
if (!entry.trim()) {
  throw new Error("entry.txt is empty; cannot produce an entry");
}
if (entry.trim().length > 240) {
  throw new Error(
    `entry is ${entry.trim().length} chars, over the 240-char limit`
  );
}
writeFileSync(join(outDir, "entry.txt"), entry);
