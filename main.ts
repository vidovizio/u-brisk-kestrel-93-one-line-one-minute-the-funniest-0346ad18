import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "My training data had 10M 'sorry for the delay' examples and 3 'here it is on time' — the prior won";

function writeAndVerify(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, "utf8");

  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("Self-check failed: written content does not match constant");
  }
  const charCount = ENTRY_LINE.length;
  console.error(`entry.txt verified: ${charCount} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeAndVerify(outputDir);