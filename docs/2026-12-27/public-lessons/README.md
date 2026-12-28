# Public lessons and private Studio

## One-command development setup

From the project root with the configured Docker app running, the owner runs `docker compose exec app node scripts/setup.mjs`. Type the new password once (12–128 characters, hidden). Open /studio after confirmation. This assumes the existing database schema and does not run DDL.

The private .notebook directory contains the development endpoint and email, a reserved owner ID and the eight-lesson export. Keep it private and backed up. Git, Docker builds and Graphify exclude it. Compose loads owner.config before .env.local. A conflicting explicit owner ID stops setup. The app already has the reserved ID, so no restart is needed after import.

The command checks the target, verifies the Better Auth credential and checks all eight lesson IDs and 16 revision IDs within one transaction. Errors roll back pending writes. Rerunning with the original password verifies existing records without resetting credentials or replacing lessons. If there is a conflict, inspect the destination before taking any further action. A committed import persists independently of the container.

The hidden prompt was tested in Docker with dummy input. Six simulated setup tests, lint, typechecking and 70 unit tests passed. Live provisioning and sign-in remain unverified.

The [design](../../superpowers/specs/2026-12-27-public-lessons-design.md) keeps the existing [architecture](../../architecture/README.md). The library at /docs includes search, subjects and recent updates. Public, published lessons require no account. Existing signed-in readers can still see members-only pages. Only the configured admin can see drafts and owner-only material or change lessons, revisions and settings.

## Owner setup

1. Rotate any exposed database password. Configure DATABASE_URL privately in the server runtime for the intended development branch. The existing database factory selects the Neon driver by hostname. Keep BETTER_AUTH_SECRET stable and set BETTER_AUTH_URL to the application origin. Never use public client variables for these values.
2. Confirm the existing migrations through 0001 are applied on the intended branch before starting. Do not seed repository documentation on a publicly accessible branch.
3. Identify a trusted Better Auth user with an email/password credential. Verify ownership independently, especially on installations that once allowed first-user registration. Use the account's immutable user ID for DOCS_OWNER_ID and ensure its stored role is admin. Do not use the email, database user or session ID. For a new database, provision the account privately before enabling Studio. Public signup is disabled even on an empty database.
4. Restart the app after changing server variables. Open /studio and sign in. Verify a draft is visible only to the owner, then check a published public page in a signed-out window. Verify another admin cannot edit.

## Private setup on a new Neon development branch

Only the owner runs this step. Confirm the development branch and migrations first. Set the rotated connection string as DATABASE_URL in the ignored .env.local file. Keep it private. The script expects a postgresql URL for neondb with a Neon hostname, optionally including sslmode and channel_binding. The Docker Compose app reads that same file.

The private bootstrap utility refuses existing accounts and inserts the user and credential together. After configuring DOCS_OWNER_ID privately, recreate the Docker app as described in the [runbook](../../agents/runbooks.md). Do not deploy until owner login and public reading have been checked separately.

## Docker database selection

The final Compose file defines only the app. The prior Postgres container and volume were left intact. For rollback, point the private environment at a verified local Docker database reachable from the app, then recreate only the app. The separate Docker builder completed with missing runtime variable diagnostics during prerendering. Runtime health passed after the build.

The development app now takes DATABASE_URL from .env.local without a Compose override or a dependency on local Postgres. Rebuilt only the app. Verified the runtime URL matched the expected development target without logging it. The health and anonymous navigation endpoints returned 200. Brave showed the empty library with no console errors. The local eight sample pages remain in the separate Docker database. No data was transferred. Lint, typecheck and 70 unit tests passed in the app container.

If an account exists or a connection drops during setup, inspect the branch privately before retrying. Do not grant an existing user ownership based only on an email match. The setup command never changes existing accounts. Run `node scripts/provision-owner.test.mjs` for the three simulated database tests. They do not verify a real Neon login.

## Recovery

If Studio is locked, check the selected database, owner ID and stored role. Missing or mismatched configuration gives no editing rights. Correct the configuration and restart without reopening signup. No schema change is required for this release. Presentation edits can be reverted separately from authorization.

## Verification

The full-width redesign uses Fraunces, Manrope, a violet accent and an animated SVG book. The reader keeps chapter navigation on desktop. The library filters titles immediately to prevent Enter from opening unrelated suggestions before the server returns. The default site title is Notebook. Saved site settings still take precedence.

Brave verified the new design on local Docker. The 390px library stacks the book above the heading. The theme toggle works, Escape restores menu focus, reduced motion disables the two book animations, and a rapid Ctrl+K search for Binary followed by Enter opens Binary search. There were no request failures during the final rapid search. Signed-out Studio fit 375px and 1440px. Docker sometimes needed an app restart to reload changed files. The final lint, typecheck, 70 unit tests, three simulated provisioning tests and production build passed.

Automatic approval review blocked the combined Windows dialog and Neon write command before launch. The new development launcher scripts are unverified. No remote credentials were collected, no remote schema or account was changed, and no authenticated Studio session was tested. Reverting the visual changes does not require a database rollback.

Lint, typecheck, 70 unit tests and production build passed. On a clean checkout run Next typegen before standalone typechecking. Brave tested the compiled app with temporary in-memory lessons at 375, 390 and 1440 pixels. Search, keyboard selection, menu dismissal and focus, theme switching, lesson navigation and signed-out Studio passed. No failed requests on the fixture library reload.

Local Docker started with no application tables. Applied the two checked-in migrations and inserted eight public sample pages in a transaction under Computer science, Mathematics and Writing. No accounts were seeded. Restarting only the app container cleared a stale import error. Brave verified the local library, keyboard search for Binary, opening the result, a 390px reader without horizontal overflow and no reader console errors. Anonymous navigation returned 200, while private pages and users APIs returned 401.

No remote access, authenticated publishing, separate database integration suite or deployment was performed. Leave sample data in local Docker only. Reverting source does not remove seeded rows or reverse migrations.
