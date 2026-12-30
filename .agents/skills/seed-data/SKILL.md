---
name: seed-data
description: Use when changing invented sample profiles.
---

## When to use
Use when changing invented sample profiles.

## Steps
Use fictional values only in lib/seed.ts. Never use personal data. Calculate expected indices independently.

## Checks
Run test/content.ts via npm test. Expect healthy 100, stretched 57 and overdue 40 for current fixtures.
