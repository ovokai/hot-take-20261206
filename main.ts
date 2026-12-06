import { existsSync, mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Hot Take: one line, 1 to 199 characters, a controversial but true take on
// AI coding agents, stated as a single sentence with no hedging.
const LINE =
  "AI coding agents won't save a bad engineer; they turn a good engineer into a full-time reviewer of code they never wrote.";

function outputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE + "\n", "utf8");
  chmodSync(file, 0o644);
  const back = readFileSync(file, "utf8");
  if (back !== LINE + "\n") throw new Error("read-back mismatch");
}

main();
