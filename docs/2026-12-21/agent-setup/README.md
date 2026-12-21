# Agent setup (AGENTS.md, skills routing, subagents, runbooks)

## Asked
Check the skills added under `.agents/`, plan how to use them, and set up subagents, guardrails, handoffs, SOP,
heuristics, runbooks, model delegation, rollback and multi-agent/parallel rules, in `AGENTS.md`, so Codex, Claude and
any harness understand the project at once. Product goal not decided yet ("tell you afterwards").

## Found
- 7 skills in `.agents/skills/`, pinned in `skills-lock.json`: brainstorming, systematic-debugging, vercel-react-best-practices, frontend-design, design-taste-frontend, seo-audit, skill-creator.
- Claude Code does not auto-load `.agents/skills`; nothing told any agent when to use which skill.
- `npm run lint` reports 1905 problems (57 errors), all inside `.agents/` (ESLint scans the vendored skills). Project files lint clean.

## Changed (all new unless noted)
- `AGENTS.md` (edit): 74 lines added above the Next.js blocks (project, hard rules, workflow, skill router, agent roles/tiers, pointers). Next blocks untouched (0 lines removed).
- `CLAUDE.md`: imports `@AGENTS.md`.
- `docs/agents/`: `guardrails.md`, `sop.md`, `heuristics.md`, `delegation.md`, `handoff.md`, `runbooks.md`, `rollback.md`.
- `.claude/agents/`: `planner`, `implementer`, `reviewer`, `tester`, `debugger`.
- `docs/context/agent-setup.md`: hand-off file.

## Verified (evidence)
- `git diff --stat -- AGENTS.md`: 74 insertions, 0 deletions.
- Path check script: every `.agents/`, `docs/`, `node_modules/`, `.claude/` path named in the docs exists (all 7 SKILL.md included); only `docs/context/` was missing at that moment and was then created.
- All 5 agent files have `name`, `description`, `model`, `tools` frontmatter.
- `npx eslint app next.config.ts eslint.config.mjs --max-warnings 0`: exit 0.

## Not verified
- `/agents` listing and the planner smoke test need a **new Claude session** (agent files are read at session start).
- Codex behaviour: not tested; relies on it reading AGENTS.md.
- Model names (Opus 5.5, Sonnet 5.5, Haiku 5.5, Codex tiers) are as given in this environment, not checked against vendor docs.

## Open decisions
1. Add `.agents/**` to `globalIgnores` in `eslint.config.mjs` so `npm run lint` is meaningful (not done; config change needs a yes).
2. Whether `docs/` and `.claude/` are committed in this repo (nothing committed; no `.gitignore` change).
3. Product goal: AGENTS.md says `Goal: TBD`.

## Rollback
Nothing was deleted. Undo with `git restore -- AGENTS.md` (after a yes) and removing the new files `CLAUDE.md`, `docs/`, `.claude/` (ask first; list them, cannot be recovered).
