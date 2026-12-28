# Dynamic documentation site (CMS)

## What was asked
A very dynamic, database-driven documentation site for the owner and their students. Start from the plain Next.js-docs layout, but keep the look replaceable ("not the final design").

## What was built
- **Reader** `/docs`, `/docs/<path>`: sidebar tree, on-this-page list, breadcrumbs, previous/next, Copy as Markdown, helpful yes/no, search (Ctrl+K or `/`), dark mode, announcement banner, header links, footer. All text and structure come from the database. `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`, `/robots.txt`.
- **Studio** `/studio` (teacher and admin): page tree (create, nest, reorder, delete empty pages), BlockNote editor with autosave, Save version, Send for review, Publish/Unpublish, visibility per page (everyone / signed-in / staff), saved versions with restore. Admin only: `/studio/settings` (name, tagline, banner, accent colour, links, footer) and `/studio/users` (roles).
- **Roles:** admin, teacher, student. The first account created on a database becomes admin; later accounts are students. Hidden pages answer 404, never 403.
- **Backend:** new bounded context `src/modules/docs` (domain, application, infrastructure, HTTP) behind `/api/v1/docs/*`. Details in `docs/architecture/README.md` layering rules.
- **Look:** all CSS is one file, `src/modules/docs/presentation/ui/docs.css` (variables at the top). Restyling means editing it.
- `/` redirects to `/docs`; the notes tracer moved to `/notes` (nothing deleted).
- Seed: `npx tsx scripts/seed-docs.ts` imports `docs/architecture` and `docs/agents` into the local database (skips if pages exist, refuses non-local databases).
- New dependencies: `@blocknote/core`, `@blocknote/react`, `@blocknote/mantine` (the editor the owner chose).

## Cause of a bug found on the way
`blocksToMarkdown` wrote heading level 1 as `#`, clashing with the page title; now level + 1 (`##`). The shared HTTP handler also swallowed Next's prerender bail-out signal and logged it as an error; it now rethrows framework signals.

## Verification (2026-12-21)
- `npm run lint` 0 problems; `npm run typecheck` clean; `npm test` 69 passed; `npm run test:int` 17 passed (against `notes_test`); `npm run build` passes.
- Brave, local dev server: reader page renders from the database (tree, TOC, code block, table); Studio sign-in, page tree, editor load, title autosave written to Postgres and reverted; first-user-admin check done by SQL.

## Verified later the same day (Docker app on :3000, fresh local DB)
- Re-migrated and re-seeded after the owner's Docker run recreated the empty `notes` database. First sign-up became admin automatically. Created a page, published it, changed site name/tagline/banner/header link in Settings (all visible on `/docs`), search palette (`/`) returns results, a staff-only page is hidden from a signed-out visitor.

## Not verified
- Student account in the browser, Restore of a saved version in the browser (both covered by unit tests only).
- Mobile layout; Safari/Firefox; accessibility audit; search palette in browser; Publish/Unpublish/Restore/Settings/People screens clicked through; image upload does not exist (images by URL only); `/docs/<missing>` returns HTTP 200 with a not-found page body (streamed response), not a 404 status.
- Caching: reader pages are rendered per request (they read the session). `use cache` optimisation not done.
- Neon: not touched.

## SQL and deploy notes
- Migration `drizzle/0001_nasty_lethal_legion.sql` is additive: 4 `docs_*` tables and `user.role` (default `student`). Applied to the local database only. The owner migrates Neon.
- Existing accounts get role `student`. Make the first admin with: `update "user" set role='admin' where email='<owner email>';`
- Rollback: drop the four `docs_*` tables and `alter table "user" drop column role;` (deletes all docs content).
- Local test data: a test account `admin@example.test` (promoted to admin by SQL) and the seeded pages exist in the local dev database.
