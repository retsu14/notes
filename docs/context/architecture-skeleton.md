# Context: architecture skeleton for `notes`

Supersedes `docs/context/agent-setup.md` for current state (that file still describes the agent setup).

## 1. Goal
Clean Architecture + DDD skeleton, API-first, with Drizzle/Postgres (Neon deployed), Better Auth, TanStack Query, Zustand, Docker, dev/prod env. Product goal **TBD**; `src/modules/notes` is a removable example. No ticket.

## 2. Owner's rules
Ask before any delete. Commit/push only when asked. Agents use only the local Docker DB; never Neon, never `.env.production`. Docs per fix under `docs/<date>/<slug>/`. Brave only for browser work. Full text: `docs/agents/guardrails.md`.

## 3. Where
Repo `C:\Users\Glophics\Desktop\projects\past time\notes`. App `http://localhost:3000` (dev server not running). DB `127.0.0.1:5433` (container `notes-dev-db-1`).

## 4. Current state (2026-12-21)
- Branch `master`, last commit `d218f67 wip` (made by the owner, single-commit history; remote `origin/master` exists).
- Uncommitted, **ours**: edits to `AGENTS.md`, `docs/agents/guardrails.md`, `docs/agents/runbooks.md`, `docs/architecture/README.md`, plus new `docs/2026-12-21/architecture-skeleton/` and this file.
- Uncommitted, **not ours**: none seen.
- Containers: `notes-dev-db-1` up and healthy. Dev server stopped (PID check done). Image `notes-app:verify` left behind.

## 5. Done
Everything in `docs/2026-12-21/architecture-skeleton/README.md` (layers, ESLint rules, notes module, auth, client, migration, Docker, env files, docs). Evidence: lint, typecheck, build, 28 unit + 7 integration tests, API journey, production image health.

## 6. Decisions and approvals
Approved 2026-12-21: TanStack Query; Route Handlers REST; local Docker DB + Neon deployed; Better Auth; the architecture plan; copying expense-tracker's Docker setup; dev and prod env files.
**Not approved / not done:** commit or push by Claude, creating `.env.production`, connecting to Neon, removing `notes-app:verify`, any DB drop.

## 7. Next steps
1. Owner tells the product goal; replace `Goal: TBD` in `AGENTS.md`, then reshape or remove the `notes` module (keep the layers).
2. Do the UI check in Brave (sign up, add, delete a note): start `npm run dev`, open your own tab.
3. Owner creates `.env.production` and migrates Neon (README "Deploy notes").
4. Decide: security headers (as expense-tracker), `src/proxy.ts` once protected pages exist, outbox for events.
5. Run `/code-review` or the reviewer agent on `d218f67..HEAD` before the next commit.

## 8. Traps already hit
- `Get-Random -Count 64` over 16 hex digits returns 16 characters; generate secrets with the cryptographic RNG (32 bytes -> 64 hex).
- `.next/types` goes stale after moving `app/`; `npm run build` regenerates it.
- Vitest 5 needs `@types/node` >= 22; `vite-tsconfig-paths` is unnecessary on Vite 8 (`resolve.tsconfigPaths`).
- drizzle-kit does not resolve `@/` aliases: `drizzle.config.ts` uses relative imports.
- `next build` loads `.env.local` and `.env.production`, not `.env.development`.
- Vitest config files load as CJS and print a Vite warning (harmless; fix = rename to `.mts`, not done).

## 9. Local data changed
Local Postgres volume `notes-dev_notes_pgdata`: test users alice/bob in `notes`. Cleanup not done; ask before deleting.

## 10. SQL + deploy notes
No hand-written SQL. Migration `drizzle/0000_*.sql`. Deploy steps: README "Deploy notes".

## 11. Not verified
Brave UI flow; anything on Neon; dev app container (`--profile app`); prod compose; fresh-volume setup from zero.

## 12. Read order
`AGENTS.md` -> `docs/architecture/README.md` -> `docs/2026-12-21/architecture-skeleton/README.md` -> `docs/agents/runbooks.md`.
