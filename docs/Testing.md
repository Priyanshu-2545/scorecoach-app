# Verification
Run npm test to compile test/index.ts and its imports into .test and execute node:test. Covers weighted health, bounds, missing limit, ranked actions, previews, EMI, savings, invalid numbers, seed indices, language keys and storage parsing. Run npm run typecheck and npm run build separately.

## Manual checklist
- Tab through all fields at desktop and 360px. Check focus, labels, Hindi wrapping and the persistent disclaimer.
- Clear a number, try negatives and fractional counts, then restore the sample. Verify 57, ₹42,000 and a preview of 75.
- Toggle overdue and all scenarios. Confirm the current profile stays independent. Check a healthy empty plan.
- Save seven times, reload, reset and delete. Check six remain before deletion and none after. Block storage and check the warning.
- Test zero rate, equal rates and a higher new rate. Inspect network requests for form values.

## Local smoke test record
Headless Edge checked the production app at 360px in both languages and 1366px in English. Sample values, the card switch, history after reload, deletion, Tab between the first fields, negative-input recovery and six retained saves passed. HTTP returned 200 with the five configured security headers. This was an automated local check. Full assistive technology testing, physical devices and a hosted deployment remain unverified.
