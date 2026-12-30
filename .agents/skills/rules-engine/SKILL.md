---
name: rules-engine
description: Use when changing credit or EMI rules.
---

## When to use
Use when changing credit or EMI rules.

## Steps
Write a failing node:test case in test/engine.ts. Run npm test, change pure functions in lib/engine.ts, rerun and tidy. Update docs/Assumptions.md.

## Checks
Check thresholds, sample values, effort ordering and the three-action cap.
