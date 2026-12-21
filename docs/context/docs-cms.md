# Docs CMS (dynamic documentation site)

## 1. Goal
Dynamic, CMS-style documentation for the owner and their students; everything database-driven and editable in Studio. The look is a plain Next.js-docs clone and is explicitly NOT final.

## 2. Owner's rules
Commit/push only on request; never touch Neon or `.env.production`; no artifacts ever; Brave only; ask before deletes and new dependencies; BlockNote editor; public read, staff edit.

## 3. Where
Repo `C:\Users\Glophics\Desktop\projects\past time\notes`, branch `development`. Code: `src/modules/docs`, `src/app/docs`, `src/app/studio`, `src/app/api/v1/docs`, `src/composition/{session,docs-reader}.ts`, `scripts/seed-docs.ts`. Styles: `src/modules/docs/presentation/ui/docs.css`. Old mockups: `design/mockups/` (A-G).

## 4. Current state (2026-12-21)
Everything is uncommitted and ours (new module, routes, migration `drizzle/0001_*`, BlockNote deps in package.json, docs, design/). Local Docker DB `notes-dev-db-1` up, migrated, seeded. Dev server stopped (PID checked). Static server on 127.0.0.1:4000 (design mockups, PID 24312/17492) may still be running; stop only on the owner's say.

## 5. Done
Backend + HTTP + migration; reader; Studio (tree, editor, settings, people); llms.txt/sitemap/robots; seed; tests. Evidence: `docs/2026-12-21/docs-cms/README.md`. Gate: lint 0, typecheck clean, 69 unit, 17 integration, build passes.

## 6. Decisions
Owner chose BlockNote, public read/staff edit, clone of Next.js docs as starting point. My calls (stated): roles admin/teacher/student, first account = admin, page visibility public/members/staff, Postgres full-text search, no drag-and-drop (arrow buttons), no image upload.

## 7. Next steps
1. Owner reviews `/docs` and `/studio` in Brave (`npm run dev`, sign in) and says what to change in the look.
2. Click through the unverified screens (see section 11); fix findings.
3. Decide: image uploads, student comments, versions/i18n, `use cache` for reader pages.
4. Product goal line in AGENTS.md is still "TBD"; update when the owner says.
5. Review diff, then owner asks for a commit (stage by exact path; `graphify update .` first).

## 8. Traps
First-user-admin only works on an empty `user` table; existing accounts need `update "user" set role='admin' where email=...`. `server-only` breaks tsx scripts, so the seed wires repositories directly. `dynamic` route config is not allowed with cacheComponents; use `connection()`. Missing page returns HTTP 200 with a not-found body (streaming).

## 9. Local data changed
Local DB: docs tables seeded with 10 pages; test account `admin@example.test` (admin by SQL); two older test users alice/bob. Nothing removed.

## 10. SQL + deploy
Migration `drizzle/0001_nasty_lethal_legion.sql` (additive). Owner migrates Neon and promotes the first admin by SQL. Rollback in the feature README.

## 11. Not verified
Student account view in browser, mobile layout, other browsers, a11y audit, search palette in browser, publish/restore/settings/people clicked through, `use cache` caching.

## 12. Read order
This file, `docs/2026-12-21/docs-cms/README.md`, `docs/architecture/README.md`.
