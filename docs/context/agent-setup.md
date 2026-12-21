# Context: agent setup for `notes`

## 1. Goal
Give every AI harness one entry point (`AGENTS.md`) covering rules, skill routing, agent roles/models, handoff, rollback.
Product goal is **TBD** (owner will say). No ticket.

## 2. Owner's rules
Ask before any delete. Commit/push only when asked. Docs per fix in `docs/<date>/<slug>/`. Brave for browser work. No live DBs.
Details: `docs/agents/guardrails.md`.

## 3. Where
Repo: `C:\Users\Glophics\Desktop\projects\past time\notes` (Next.js 16.5.3). Dev URL when running: http://localhost:3000.

## 4. Current state (2026-12-21)
- Branch `master`, last commit `f5ecfae chore: set up skills`. Main branch is `main`.
- Uncommitted, **ours**: `AGENTS.md` (modified), `CLAUDE.md`, `docs/`, `.claude/agents/` (new).
- Uncommitted, **not ours**: none seen.
- No dev server or background processes started by us.

## 5. Done
- Skills audited (7) and routed in AGENTS.md: `docs/2026-12-21/agent-setup/README.md`.
- Seven runbook/SOP docs in `docs/agents/`; five subagents in `.claude/agents/`.

## 6. Decisions and approvals
Approved 2026-12-21: lean AGENTS.md + `docs/agents/`; skills by path pointers; CLAUDE.md + `.claude/agents`.
**Not approved / not done:** commit, `.gitignore` change, `eslint.config.mjs` change, skills mirror into `.claude/skills`.

## 7. Next steps
1. Owner decides the ESLint ignore for `.agents/**` (README open decision 1).
2. Owner states the product goal; replace `Goal: TBD` in AGENTS.md and re-check the skill router (e.g. is `seo-audit` needed).
3. Open a new Claude session: run `/agents`, then smoke-test the planner ("skill for a broken build / new landing page").
4. Owner decides whether to commit these files.

## 8. Traps already hit
- `npm run lint` fails on vendored `.agents/` skills (1905 problems), not on project code.
- `next dev` rewrites the three `nextjs-agent-*` blocks in AGENTS.md; keep our text above them.
- Claude Code does not read `.agents/skills`; skills are reached by path from the router.

## 9. Local data changed
Only the new files listed in section 4. Nothing deleted.

## 10. Deploy notes
None (docs/config only).

## 11. Not verified
Codex reading AGENTS.md; `/agents` listing; planner smoke test; model names against vendor docs.

## 12. Read order
`AGENTS.md` -> `docs/2026-12-21/agent-setup/README.md` -> `docs/agents/*.md` as needed.
