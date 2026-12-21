# SOP: standard steps per task type

Each step ends on a completion criterion; do not move on until it holds. Skill paths: `.agents/skills/<name>/SKILL.md`.

**Definition of done (all tasks):** `npm run lint` and `npm run build` pass; the change is seen working in the browser
(Brave, own tab); `docs/<YYYY-MM-DD>/<slug>/README.md` written; owner told what is unverified.

## Feature or new behaviour
1. Read `brainstorming`. *Done when* the owner confirmed what they want and why, in their words.
2. Read the Next docs page for each Next API involved (`node_modules/next/dist/docs/`). *Done when* each API you will use was read this session.
3. Write a plan: files to touch, steps, how each step is verified. *Done when* the owner approved it.
4. Read `vercel-react-best-practices`. Implement one step at a time. *Done when* the step runs and lints.
5. UI work: read `frontend-design` (or `design-taste-frontend` for a whole page). *Done when* the page was viewed at mobile and desktop widths.
6. Review the diff (reviewer role). *Done when* every finding is fixed or explicitly deferred with the owner's yes.
7. Verify (definition of done), then document.

## Bug or failing check
1. Read `systematic-debugging`. Reproduce. *Done when* you can trigger the failure on demand.
2. Find the root cause with evidence (output, trace). *Done when* you can state the cause and show proof.
3. Fix the cause, smallest change. *Done when* the repro no longer fails and lint/build pass.
4. Add a guard (test or check) where the project has a harness. Document cause, fix, evidence.

## UI or visual change
1. Pick one design skill (heuristics.md). Read it fully.
2. Build against the real content, not lorem ipsum.
3. Check in the browser at 375, 768 and 1280 px, light and dark if supported, keyboard focus visible.
4. Done when screenshots or notes of those checks exist in the docs README.

## Refactor
1. State the behaviour that must not change. 2. Change in steps that each keep lint/build green.
3. Done when behaviour is identical (same pages, same output) and the diff has no unrelated edits.

## Dependency or Next.js upgrade
1. Ask first (name the package, version, reason). 2. Read the release notes or docs for breaking changes.
3. Install, run lint and build, check the pages. 4. Done when `package.json` + lockfile are the only manifest changes and everything passes. Rollback path: `rollback.md` level 4.

## Skill change
1. Read `skill-creator`. 2. Edit or add under `.agents/skills/`; update `skills-lock.json` only through the install tool. 3. Done when the skill triggers on a sample prompt and AGENTS.md router still matches.

## Documentation rule
- One folder per day, one subfolder per fix: `docs/2026-12-21/<slug>/README.md` (no date in the slug).
- Contents: what was asked or wrong, cause, files changed, how verified (evidence), what is not verified, rollback, deploy notes. Plain language first.
- Written before reporting done. Same-day changes update the same folder.
