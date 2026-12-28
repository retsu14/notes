# Running Notebook

## Run locally with Docker

Use Docker Desktop with Compose. The app reads the development database URL and Better Auth settings from the ignored `.env.local` file. Set `DATABASE_URL` to the development database and use a distinct `BETTER_AUTH_SECRET` of at least 32 characters. The development app sets its local sign-in URL automatically.

```sh
docker compose up -d --build app
```

Open [the homepage](http://localhost:3000/docs), [the catalog](http://localhost:3000/lessons) or [Studio](http://localhost:3000/studio). Compose runs the app against the configured database. It does not create a local Postgres server. Keep private setup files in the ignored `.notebook/` folder.

## Production setup

Course content and the owner login are separate. If the courses are already in production and sign-in is missing, **skip directly to owner setup**.

### Copy IM1 and IM2 from development

Only use this for an initial copy of the stored courses. Finish all edits and check the Neon production branch before proceeding. The development project needs its existing private `.notebook/setup.json` and `.env.local`.

```sh
docker compose run --rm transfer-courses
```

**Pressing Enter after pasting the production Neon URL starts the operation immediately.** The command applies pending project migrations, copies both course trees with drafts and revision history, and verifies the result in one transaction. Conflicts stop the copy. Accounts, passwords and sessions stay separate. See the [transfer guide](2026-12-28/course-transfer/README.md).

### Create the first production Studio owner

Run this once after the application tables exist. Both the user and account tables must be empty. If an account already exists, check its owner configuration before attempting any recovery.

1. With the local Docker app running, generate the SQL on your own computer.

   ```sh
   docker compose exec app node scripts/owner-sql.mjs
   ```

2. Enter a new production password of 12–128 characters at the hidden prompt. The generator uses the owner email and ID in your private setup. It checks the ID against the running app and writes a timestamped SQL file in `.notebook/`. The password is hashed by Better Auth locally. No database connection is opened.
3. Open **`.notebook/studio-owner-<timestamp>.sql`** using the exact filename printed by Docker. Copy the entire file. Keep it private because it contains your password hash. The file under `scripts/sql/` is only a template.
   If the SQL Editor displays **ROLLBACK required**, click **ROLLBACK** first. Clear the old query before pasting the generated SQL.
4. In the Neon SQL Editor, select the production branch and database. Run the entire generated file as one transaction. It creates the admin user and matching credential together and refuses to replace an existing account.
5. Set the production application's `DOCS_OWNER_ID` to the ID printed by the generator. Confirm that `DATABASE_URL` points to production, `BETTER_AUTH_URL` is `https://notes.eliesertajanlangit.com`, and `BETTER_AUTH_SECRET` is a private production value. Apply the environment changes by restarting or redeploying the production app.
6. Sign in at [Studio](https://notes.eliesertajanlangit.com/studio) using the configured owner email and the new password. Confirm that the organizer opens. Protect the generated file and never commit it.

## Checks

```sh
docker compose exec -T app npm run lint
docker compose exec -T app npm run typecheck
docker compose exec -T app npm test
docker compose exec -T app sh -c 'node --test scripts/*.test.mjs'
docker build --target builder .
```

Run integration tests only against a dedicated disposable local test database. They clear test tables. See the [architecture guide](architecture/README.md) and [project runbooks](agents/runbooks.md).
