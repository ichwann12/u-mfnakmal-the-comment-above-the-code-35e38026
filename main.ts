// The Comment Above the Code — u-mfnakmal-the-comment-above-the-code-35e38026
// Node 22 stdlib only. Reads the entry line from entry.txt in this repo and
// writes it to <output dir>/entry.txt. The output directory is resolved
// MAKEFUN_OUTPUT_DIR first, then MAKEFUN_BOT_DIR: the grader's /bot is
// read-only, so BOT_DIR-first would die EACCES and fail the grade run.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));

// Resolve the output directory: MAKEFUN_OUTPUT_DIR first, MAKEFUN_BOT_DIR second.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "/output";

const entry = readFileSync(join(repoDir, "entry.txt"), "utf8");

// The gate requires 1 to 200 characters of UTF-8 text, not only whitespace.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 non-whitespace characters, got ${entry.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

// Verify the write landed byte for byte before reporting success, so a
// silent short write or encoding slip fails loudly here instead of at the gate.
const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== entry) {
  throw new Error("entry.txt verification failed: written output differs from entry.txt");
}
console.log(`Wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
