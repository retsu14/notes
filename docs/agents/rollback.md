# Rollback

Pick the lowest level that fixes it. Every destructive step (anything that discards work) needs the owner's yes first,
with exact paths or commits named (see `guardrails.md`). Log each rollback in the day's `docs/<date>/<slug>/README.md`.

| Level | Situation | Action |
|---|---|---|
| 1 | Uncommitted edit is wrong | `git diff -- <path>` and show it. After a yes: `git restore -- <path>` (one path, never `.`). Or fix forward. |
| 2 | Committed, not pushed | Prefer `git revert <sha>` (keeps history). `git reset` only with a yes naming the commit. |
| 3 | Pushed | `git revert <sha>` on a branch + PR. No force push, ever. |
| 4 | Bad dependency or upgrade | `git diff -- package.json package-lock.json`; after a yes restore both from git (`git restore -- package.json package-lock.json`), then `npm ci`; rerun lint and build. |
| 5 | Bad skill update | Skills are pinned in `skills-lock.json` (commit per skill). Restore that file and `.agents/skills/<name>` from git, or reinstall the pinned commit. |
| 6 | Generated output wrong (`.next/`) | It is rebuilt by `npm run build`; ask before deleting `.next/`. |

## Before risky work
- Start with a clean `git status`; if not clean, report the unrelated files as "not ours" and do not stash.
- Work on a branch (not `main`); commit small steps when the owner asks, so each one is revertable.
- Note the last good commit (`git log -1 --oneline`) in the context file.

## After a rollback
Re-run `npm run lint` and `npm run build`, view the app, and write what was undone and why. Unverified parts go in the README.
