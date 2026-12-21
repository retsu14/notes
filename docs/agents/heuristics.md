# Heuristics: decision rules

## Ask vs act
- **Act** when the step is reversible, inside the task, and the answer is in the code or docs.
- **Ask** (one concrete question, a recommendation attached) when: the choice changes product behaviour; it deletes or overwrites; it adds a dependency; two sources disagree; scope grows past the approved plan; the owner's words allow two readings.
- Product scope is **TBD**: ask before inventing features, data models or pages.

## Stop and ask
Sources disagree · a bug will not reproduce · scope grew · a check says no-go · unexpected files appear in `git status` or staging · a command behaves differently than expected · anything destructive looks necessary.

## Facts first
- Next.js here is newer than model memory. The docs in `node_modules/next/dist/docs/` win over recall; read the page, then code.
- Evidence beats belief: run the command, read the output, cite it. "Should work" is not a result.
- Root cause before fix (`systematic-debugging`). Two failed fixes in a row means stop and re-diagnose.

## Which skill
- Vague ask or new behaviour -> `brainstorming`. Broken behaviour -> `systematic-debugging`.
- Any React/Next code -> `vercel-react-best-practices` (server-first, small client islands, no waterfalls).
- Existing app UI, components -> `frontend-design`. A whole marketing or landing page, or full-site redesign -> `design-taste-frontend`. Never both in one task.
- Anything public and indexable (metadata, sitemap, headings, performance for ranking) -> `seo-audit`.

## Inline vs agent
- Inline: a lookup you can name, a one-file edit, a command with short output.
- Agent: 3+ independent subtasks; reading many files for one conclusion; a review that should not share your assumptions; work that can proceed while you do something else.
- Fresh agent knows only its brief. If the brief is hard to write, you do not understand the task yet.

## Parallel vs sequence
- Parallel: read-only work (search, review, tests) and implementers with **disjoint files**.
- Sequence: steps where one result feeds the next, anything touching the same file, `package.json`/lockfile/config, git operations, and one dev server at a time (port 3000).
- Concurrent writers on the same files need separate worktrees; otherwise serialize.

## Model choice
- deep tier: planning, review, root-cause debugging, ambiguous design. standard: implementing a clear step, running checks. fast: file search, renames, mechanical edits.
- Start one tier lower than your instinct for well-specified work; escalate when the agent returns a wrong or thin result.

## Size discipline
- Small diffs, one concern each. No drive-by edits. No new abstraction until the third use.
- Add a line to AGENTS.md only if it changes behaviour versus the default and cannot be found by looking at the repo.
