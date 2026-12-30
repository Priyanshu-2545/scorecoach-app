# Build prompt: ScoreCoach

You are the engineer on this project. Build it end to end in the current folder. Work in phases, run the checks after each phase, and do not continue while a check fails. Explain each phase to me in simple words so that I can defend the code in an interview.

## 1. Goal
"Create a solution that helps users improve their credit score." ScoreCoach takes a few credit details and shows: a health index, what is weak, the top three actions, a what-if view and a home loan EMI comparison. Users: salaried people who pay or plan to take a home loan. It must be deployable on Vercel and demonstrable in 3 to 8 minutes.

## 2. Fixed stack
Next.js (latest stable, App Router), TypeScript strict, plain CSS with CSS variables, built-in node:test, localStorage. No backend, database, login, paid service, API key, analytics or LLM call at runtime. Add no dependency beyond next, react, react-dom, typescript and their types without asking me.

## 3. Business rules (implement exactly; pure functions in lib/engine.ts)
Profile: overdueNow, missedLast12, cardLimit, cardBalance, oldestYears, securedLoans, unsecuredAccounts, enquiries6m, reportChecked.
Weights: payment 35, utilisation 30, age 15, mix 10, enquiries 10. These are our assumption, not CIBIL's formula.
Health of each factor (0 to 100, rounded and clamped):
- payment: 100 - 25 x missedLast12 - (overdueNow ? 50 : 0)
- utilisation u = balance / limit x 100: limit <= 0 gives 60; u <= 30 gives 100; else 100 - (u - 30) x 1.4
- age: 20 + 16 x oldestYears
- mix: secured and unsecured both present 100, one present 60, none 30
- enquiries: 100 - 25 x max(0, enquiries6m - 1)
Index = round(sum of health x weight / 100).
Actions (only when the condition holds):
- overdueNow: "Clear the overdue amount today", effort Medium, gain 100 (always first)
- missedLast12 > 0: "Turn on autopay for every EMI and card", Easy, gain = lost points of payment
- u > 30: "Pay Rs X before the statement date", X = ceil(balance - 30% of limit), Medium, gain = lost points of utilisation
- enquiries6m > 1: "Pause new loan and card applications for 6 months", Easy, gain = lost points of enquiries
- oldestYears < 3: "Keep your oldest card open", Slow, gain = lost points of age
- not reportChecked: "Get your free yearly credit report and dispute errors", Easy, gain 6
Lost points = (100 - health) x weight / 100. Priority = gain / effort cost (Easy 1, Medium 1.5, Slow 3). Show the top 3.
What-if toggles: card usage to 30% (balance = min(balance, 30% of limit)); no new applications (enquiries 0); pay everything on time for 12 months (missed 0, overdue false).
EMI = P r (1+r)^n / ((1+r)^n - 1), r = annual rate / 12 / 100, n = years x 12; r = 0 gives P / n; P or n <= 0 gives 0. Interest saved = (old EMI - new EMI) x n.
Sample profile: overdueNow false, missed 1, limit 100000, balance 72000, oldest 2, secured 0, unsecured 2, enquiries 3, reportChecked false. Loan: 5000000, 9.5%, 8.5%, 20 years.
Acceptance values: index 57; card toggle gives 75; amount to pay 42000; EMI about 46607 and 43391; saved about 771695.

## 4. Features
1. Input form with labels, no negative or non-numeric values.
2. Index with five factor bars, each with a one line reason.
3. Top three actions with reason and effort; a friendly empty state.
4. What-if toggles showing current and new index.
5. Snapshot history, last 6, in localStorage (read inside useEffect, wrap in try/catch).
6. Home loan EMI comparison.
7. "Load sample", "Reset" and "Delete my data" buttons.
8. English and Hindi toggle.
9. Always visible note: demo, not a CIBIL score, data stays in this browser.

## 5. Structure
app/ (layout.tsx, page.tsx, globals.css), components/ (ProfileForm, HealthIndex, Actions, WhatIf, LoanCompare, LanguageToggle), lib/ (engine.ts, types.ts, storage.ts, i18n/en.ts, i18n/hi.ts, i18n/index.ts, seed.ts), test/, docs/, .agents/skills/.

## 6. Method: TDD
For every rule: write a failing test, run it, write the smallest code, run again, then tidy. Show me the failing and passing output.

## 7. Documents to create (short, specific, true to the code)
- README.md: what, screenshot placeholder, run, test, deploy, limits.
- docs/PRD.md: problem, user, goals, non-goals, user stories with acceptance criteria, success metrics (form completion, action done, 30 day return), risks.
- docs/Architecture.md: Mermaid diagram of the current browser-only app, a separate diagram clearly marked PROPOSED (API, PostgreSQL, queue, cache, consent based bureau partner), and the reason for each choice.
- docs/DataModel.md: TypeScript types, localStorage keys, proposed SQL tables users, profiles, snapshots, actions.
- docs/ImplementationPlan.md: phases with a checklist and a check for each.
- docs/DesignSystem.md: colour, spacing and type tokens, components, states, mobile layout, accessibility (labels, keyboard, contrast).
- docs/Security.md: threats, input validation, no personal data leaves the browser, security headers, no secrets, what is needed before real user data (consent, encryption, deletion, DPDP Act).
- docs/CodeStyle.md: strict types, no any, small pure functions, naming, comments only for why.
- docs/Testing.md: what is tested, how to run, manual test list.
- docs/TDD.md: the cycle used, with one real example from this project.
- docs/AI.md: how AI was used to build, how output was verified, why rules and no LLM at runtime, a safe future LLM design.
- docs/Assumptions.md: every assumption, including the weights.
- docs/I18N.md: how strings are organised and how to add a language.
- docs/deployment.md: GitHub and Vercel steps, checks after deploy, rollback.
- CHANGELOG.md: Keep a Changelog format.
- AGENTS.md: stack, commands, rules above, definition of done, never commit secrets, never claim CIBIL accuracy.
- CLAUDE.md: one line "@AGENTS.md" plus anything specific to Claude Code.

## 8. Project skills
Create each as .agents/skills/<name>/SKILL.md with YAML front matter (name, description), when to use, steps and checks. Copy the same folders to .claude/skills/.
- rules-engine: change a rule test first; update Assumptions.md.
- design-system: use tokens and shared components; accessibility checks.
- i18n: every visible string in en.ts and hi.ts; a test that both have the same keys.
- seed-data: only invented sample profiles (healthy, stretched, overdue) with expected results; never real personal data.
- release-checklist: test, type check, build, mobile check, docs, changelog, deploy check.

## 9. Scripts and tests
package.json scripts: dev, build, start, test, typecheck. Tests: every acceptance value, no card limit, zero rate, negative input, overdue first, maximum three actions, translation keys match.

## 10. Order of work
1 scaffold and config. 2 types and engine with TDD. 3 i18n and seed data. 4 UI. 5 storage. 6 documents and skills. 7 security headers in next.config. 8 run npm test, npm run typecheck, npm run build and fix everything.

## 11. Finish
Do not say it is done unless those three commands pass; show their output. Then give me: files created, a 10 line explanation of the code, what is not built, and 5 questions an interviewer may ask with answers from this code. Never invent user testing or results.
