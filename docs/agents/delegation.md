# Delegation: models, subagents, multi-agent patterns

Read `guardrails.md` first; its safety block goes in every brief.

## Model tiers

| Tier | Claude Code | Codex | Use for |
|---|---|---|---|
| deep | Opus 5.5 (`opus`) | high reasoning | planning, review, root-cause debugging, ambiguous design |
| standard | Sonnet 5.5 (`sonnet`) | default | implementing a clear step, running checks, UI builds |
| fast | Haiku 5.5 (`haiku`, or built-in `Explore`) | low reasoning | file search, renames, mechanical edits, summarising |

Escalate a tier when the result is thin or wrong; de-escalate for well-specified work.

## Roles (Claude definitions in `.claude/agents/`)

| Role | Job | Writes | Skill it reads |
|---|---|---|---|
| planner | ask -> step plan with verification per step | no | brainstorming |
| implementer | one plan step, assigned files only | yes | vercel-react-best-practices, design skill if UI |
| reviewer | diff review for bugs, rule breaks, skill guidance | no | vercel-react-best-practices |
| tester | lint, build, browser checks, evidence | no | none |
| debugger | root cause, then minimal fix | yes, after cause is proven | systematic-debugging |

Other harnesses (Codex etc.) spawn their own sub-sessions with the same brief and role text.

## Patterns

1. **Fan-out research** (parallel, read-only): one agent per question or area; each returns conclusions with file paths, not dumps. Use `Explore`/fast tier.
2. **Pipeline** (sequence): planner -> implementer -> reviewer -> tester. Each stage gets the previous stage's artefact (plan, diff, review) as input.
3. **Parallel implementers**: allowed only on disjoint file sets that you list in each brief. Shared files (`package.json`, lockfile, `app/layout.tsx`, `globals.css`, config) belong to one owner or are done serially.
4. **Worktree isolation**: for concurrent edits that might overlap, give each agent its own git worktree and branch; merge by the owner's decision. Never share a working tree between two writers.
5. **Independent second opinion**: hand the reviewer the diff, not your conclusion.
6. **Background work**: do not poll; continue other work and read the result when notified. One dev server at a time.

## Concurrency rules
- One writer per file at a time. The lead (you) owns git, lockfile, config, and final integration.
- Cap fan-out at what the task needs; many agents cost tokens in a burst and make review harder.
- No agent spawns agents unless the brief says so.

## Brief template

```
GOAL: <one sentence; what "done" looks like>
CONTEXT: read AGENTS.md, then <docs/context file or README paths>
SCOPE: may edit <exact files>; read-only elsewhere
RULED OUT: <already tried / not wanted>
SKILLS: read .agents/skills/<name>/SKILL.md before starting
GRAPH: run `graphify query "<question>"` before grepping; after editing code run `graphify update .`
SAFETY: <paste block from guardrails.md>
REPORT: facts with evidence (command + output); files changed; what you did not verify
NOTE: approvals do not carry over; ask the owner before any gated step
```

## Trust
An agent saying "done", "passed", "safe" or "stopped" is unverified. Check the diff, re-run the command, check the PID.
If an agent reports a destructive mistake: stop all agents, verify every related process is dead, tell the owner with exact facts.
