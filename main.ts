// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). One bold, specific, checkable prediction for crypto and AI in 2027.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 an AI agent will close its first $1B crypto trade autonomously, and the SEC will sue the model, not the trader.";

// The gate only accepts 1 to 200 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-200`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
