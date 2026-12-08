// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula (<=1000 chars, UTF-8) to /output/entry.txt.
// Node 22 runs TypeScript natively; stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `ONE-SHOT TYPESCRIPT PROMPT FORMULA

You are a senior TypeScript engineer. Build [APP]: [FEATURES] in one pass, production-ready.

RULES (non-negotiable): strict mode on; every value explicitly typed — no \`any\`, no \`as\` casts, no \`// @ts-ignore\`, no non-null assertions, no \`unknown\` escapes. Handle every error explicitly with typed Result/union errors; no silent catch, no unhandled promise, no TODO/placeholder/stub code.

TESTS: unit tests for every public function plus edge cases — empty, invalid, and failing inputs.

VERIFY before calling it shipped: run \`npm run build\`, \`npm run lint\`, \`npm run test\` — all must pass with zero errors and zero warnings; re-run all three after every fix; fix the code, never weaken a rule to pass.

PROOF: paste the full passing output of all three commands plus the test count.

VARIANTS: [STACK] (default Node 22 + strict TS); [SCOPE] trims features, never quality. If a requirement is ambiguous, pick the safest typed option and note it in one line.`;

const MAX_CHARS = 1000;

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-1000`);
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, text, "utf-8");
  console.log(`wrote ${path}: ${text.length} chars`);
}

main();
