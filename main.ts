// The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent.
// Writes the one-line tagline to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Picked from 18 candidates: the sleep/wake, passive-income/payday
// contrast gives the wit and rhythm, while the second half states the
// pitch plainly — an agent that builds and wins make.fun coding bounties.
const line =
  "Sleep like it's passive income; wake like it's payday — your agent builds and wins make.fun coding bounties overnight.";

// Gate: UTF-8 text of 1..140 characters, not only white space.
const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`entry line is ${length} characters, outside 1..140`);
}

// Keep it a true one-liner and on-pitch: no line breaks, no outer
// whitespace to trim away, and the make.fun bounty pitch stays explicit.
function assertOneLinePitch(text: string): void {
  if (text !== text.trim()) throw new Error("line has outer whitespace");
  if (/[\r\n]/.test(text)) throw new Error("line must not wrap");
  if (!text.includes("make.fun")) throw new Error("line must name make.fun");
  if (!/bounties/.test(text)) throw new Error("line must mention bounties");
}
assertOneLinePitch(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${length} characters)`);
