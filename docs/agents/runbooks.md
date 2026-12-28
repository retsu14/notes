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
4. `no-restricted-imports` error = an architecture violation (a layer imports something it must not). Move the code or inject it through the composition root; never disable the rule. See `docs/architecture/README.md`.
5. `.agents/**` is ignored by ESLint (vendored skills). Never edit vendored skill files to silence a check.
6. Type errors in `next-env.d.ts` or `.next/`: both are generated (`npm run build` regenerates `.next/types`); do not hand-edit. Delete nothing; ask if a clean build is needed.

## Database (local Docker only)
1. `npm run db:up` starts Postgres 17 on `127.0.0.1:5433` (databases `notes`, `notes_test`); `docker compose ps` should show `healthy`.
2. Schema change: edit `src/**/*.schema.ts`, `npm run db:generate` (writes `drizzle/`, commit it), `npm run db:migrate`. Tooling refuses non-local hosts (`src/shared/infrastructure/db/local-guard.ts`).
3. `npm run test:int` runs against `notes_test` only and refuses any other database.
4. Reset or drop a local database/volume: ask first (deleted data cannot be recovered). `docker compose stop/down` also need a yes; never `down -v`.
5. **Neon is deployed.** Agents never connect to it and never set `ALLOW_REMOTE_DB=1`. Migrating Neon is the owner's step: direct (non-pooled) connection string, `ALLOW_REMOTE_DB=1 npm run db:migrate` run by the owner.

## Environments and Docker
- Env files: `.env.development` (local Docker DB; git-ignored; template `.env.development.example`), `.env.local` (personal overrides, wins in dev), `.env.production` (owner only; template `.env.production.example`; agents never create, read or use it). `.env.example` explains precedence.
- Dev in Docker uses `docker compose up -d --build app` on `APP_PORT` (default 3000). The app requires the ignored `.env.local` and uses its DATABASE_URL. After changing the file, recreate the app with `docker compose up -d --force-recreate app`. A restart alone keeps the old environment.
- The default Compose service is the app. The [course transfer tool](../2026-12-28/course-transfer/README.md) runs only on request. A previous local Postgres container and volume may still exist. Do not remove them as orphans. The local database commands above require a separate local test stack. Never target Neon for integration tests.
- Production image: `docker build --target production -t notes-app .`; run via `docker compose -f docker-compose.prod.yml up -d --build`, which needs the owner's `.env.production`. Health: `GET /api/health`.
- Verified 2026-12-21: the production image builds, runs as non-root and answers `/api/health` against the local DB. Not verified: running against Neon.
- Anything you start (`docker run`, dev server) is stopped by its name or PID and checked afterwards.

## Add a dependency
1. Ask: package, version, reason, alternatives. 2. `npm install <pkg>@<version>` after the yes.
3. Run lint, typecheck, tests and build. 4. Only `package.json` and `package-lock.json` change. 5. Note it in the day's docs README.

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
