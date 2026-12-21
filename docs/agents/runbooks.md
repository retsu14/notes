# Runbooks

Run commands from the repo root `C:\Users\Glophics\Desktop\projects\past time\notes` in PowerShell.

## Start / check the app
1. `npm run dev` (background). Default URL `http://localhost:3000`.
2. Port 3000 busy: find the owner with `Get-NetTCPConnection -LocalPort 3000 | Select OwningProcess`, then `Get-Process -Id <pid>`. If it is not yours, ask before stopping it; use `npm run dev -- -p 3001` as the alternative.
3. Stop only a server you started, by PID; confirm with `Get-Process -Id <pid>` (should error "not found").
4. View in the owner's Brave browser, in your own new tab.

## Build or lint fails
1. Read `systematic-debugging`. Copy the first error, not the last.
2. Reproduce: `npm run lint` / `npm run build`. 3. Find the cause (the first failing file and line), fix it, re-run both.
4. **Known issue (2026-12-21):** `npm run lint` also scans the vendored skills in `.agents/` and reports ~1900 problems there, none in project code. Until `eslint.config.mjs` ignores `.agents/**` (owner decision pending), judge lint on project files: `npx eslint app next.config.ts eslint.config.mjs --max-warnings 0`. Never edit vendored skill files to silence it.
5. Type errors in `next-env.d.ts` or `.next/`: both are generated; do not hand-edit. Delete nothing; ask if a clean build is needed.

## Add a dependency
1. Ask: package, version, reason, alternatives. 2. `npm install <pkg>@<version>` after the yes.
3. Run lint and build. 4. Only `package.json` and `package-lock.json` change. 5. Note it in the day's docs README.

## Next.js docs and upgrade reminders
- Docs: `node_modules/next/dist/docs/` (`index.md`, `llms.txt`, folders `app`, `pages`, `architecture`, `messages`).
- An upgrade reminder from `next dev` / `next build`: show it to the owner; follow it only with a yes.
- The three `nextjs-agent-*` blocks in AGENTS.md are rewritten by `next dev`; leave them untouched.

## Hung or runaway command
Stop it, then verify with `Get-Process` that the process (and its children) is gone; report the PID check. A tool's "stopped" message is not proof.

## Update or add a skill
1. Read `skill-creator` for authoring. 2. Install tool: `npx skills add <owner/repo>@<skill>`; it rewrites `skills-lock.json` and `.agents/skills/`.
3. Check the AGENTS.md skill router still matches; add a row for a new skill. 4. Rollback: `rollback.md` level 5.

## Docs that must exist before "done"
`docs/<date>/<slug>/README.md`; `docs/context/<slug>.md` if work is unfinished.
