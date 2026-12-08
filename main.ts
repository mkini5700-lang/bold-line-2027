// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry.
//
// This program writes a single bold, specific, checkable prediction for
// crypto and AI in 2027 to entry.txt inside the output directory
// ($MAKEFUN_OUTPUT_DIR, or /output in the grader's sandbox).
//
// Usage: MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: one bold prediction, 119 characters.
const LINE =
  "In 2027 an AI agent will close its first $1B crypto trade autonomously, and the SEC will sue the model, not the trader.";

// Gate limits from the bounty: a single line of 1-200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function charCount(text: string): number {
  return [...text].length;
}

function fail(message: string): never {
  throw new Error(message);
}

function validateLine(text: string): void {
  const length = charCount(text);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    fail(`line is ${length} characters, not ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("line must be a single line, no line breaks");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function verifyWritten(path: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== LINE) {
    fail(`entry.txt does not match the validated line (${charCount(written)} chars read back)`);
  }
}

function writeEntry(): void {
  validateLine(LINE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  verifyWritten(target);
}

writeEntry();
