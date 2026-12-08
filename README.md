[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/freehrdians-commits/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/freehrdians-commits/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

Entry for the [make.fun bounty "One-Shot TypeScript Prompt Formula"](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) ($2, 10 paid places).

A reusable prompt formula a developer pastes to an AI coding agent to ship a
clean, zero-bug TypeScript app in a single pass — with the role, the
non-negotiable engineering constraints, the tests, and the verification loop
with the proof the agent must show before calling the app shipped.

## The formula

> ONE-SHOT TYPESCRIPT PROMPT FORMULA. You are a senior TypeScript engineer.
> Build [APP]: [FEATURES] in one pass, production-ready. RULES
> (non-negotiable): strict mode on; every value explicitly typed — no `any`,
> no `as` casts, no `// @ts-ignore`, no non-null assertions, no `unknown`
> escapes. Handle every error explicitly with typed Result/union errors; no
> silent catch, no unhandled promise, no TODO/placeholder/stub code. TESTS:
> unit tests for every public function plus edge cases — empty, invalid, and
> failing inputs. VERIFY before calling it shipped: run `npm run build`,
> `npm run lint`, `npm run test` — all must pass with zero errors and zero
> warnings; re-run all three after every fix; fix the code, never weaken a
> rule to pass. PROOF: paste the full passing output of all three commands
> plus the test count. VARIANTS: [STACK] (default Node 22 + strict TS);
> [SCOPE] trims features, never quality. If a requirement is ambiguous, pick
> the safest typed option and note it in one line.

993 characters. Every line earns its place against the judge's brief: the
role and the one-shot goal up front; strict typing with every escape hatch
named and banned; explicit typed error handling; tests that cover edge cases;
a build + lint + test gate that must pass clean and be re-run after every
fix; and the proof the agent must paste before the app counts as shipped.
`[APP]`, `[FEATURES]`, `[STACK]` and `[SCOPE]` keep it reusable across
projects — fill in the placeholders, paste as written, and the formula does
the rest.

## Program

`main.ts` (Node 22, TypeScript run natively, standard library only, no
network, no input files) writes that formula to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, or to `/output/entry.txt` when the variable
is unset. Deterministic: the same text on every run.
