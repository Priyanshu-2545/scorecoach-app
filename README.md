# ScoreCoach
A bilingual, browser-only credit health and home loan demo for salaried borrowers. The index uses invented weights and has no CIBIL affiliation or predictive validation.

[Dashboard screenshot placeholder]

Use Node 22 LTS and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000.
Run `npm test`, `npm run typecheck`, `npm run build` and `npm start` for a production check.
Import the GitHub repository into Vercel with the Next.js preset. See [deployment](docs/deployment.md).

## Three-minute demo
1. Load sample. Compare card usage of 72% with its health of 41/100. Explain the ₹42,000 action.
2. Save 57. Try 30% usage for a preview of 75. Switch to Hindi. Change the real balance to 30000 and save again.
3. Compare the two EMIs, reload to see saved history and delete it.

Only six timestamped indices persist in the current browser. Avoid real data on shared devices. No account sync, bureau connection, rate offer or guarantee.
