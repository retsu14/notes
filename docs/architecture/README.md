# Architecture: Clean Architecture + DDD

Decision record: `adr/0001-clean-architecture-ddd.md`. Product scope is TBD; the `notes` module is a removable tracer bullet.

## Stack
Next.js 16.5 (App Router, `src/app`) · React 19 · TypeScript strict · Tailwind 4 · Drizzle ORM · Postgres (local Docker 17 for dev/tests, Neon when deployed) · Zod · Better Auth · TanStack Query · Zustand · Vitest.

## Layers (dependency points inward only)

```
domain          entities, value objects, aggregates, domain events, repository interfaces, domain errors. Pure TypeScript.
application     use cases (commands/queries), DTOs, ports (CurrentUser, Clock, IdGenerator, TransactionManager).
infrastructure  Drizzle schema/repositories/mappers, Better Auth adapter, DB client, env, logger.
presentation    http: Zod schemas, controllers, error->HTTP mapping.  ui: TanStack hooks, Zustand stores, components.
src/app         Next route.ts and pages. Thin. Calls presentation and the composition root only.
```

| Layer | May import | Must not import |
|---|---|---|
| domain | `src/shared/domain`, own module's domain | application, infrastructure, presentation, `next`, `react`, `drizzle-orm`, `zod`, `better-auth`, `pg` |
| application | domain, `src/shared/{domain,application}` | infrastructure, presentation, `next`, `react`, `drizzle-orm`, `better-auth` |
| infrastructure | domain, application, `src/shared/*` | presentation, `src/app` |
| presentation | application (types/use cases through the container), domain types | infrastructure directly (go through the container) |
| `src/app` | presentation, `src/composition`, `src/shared/http` | domain, infrastructure, application internals |

These rules are enforced by `no-restricted-imports` overrides in `eslint.config.mjs`; a violation fails `npm run lint`.

## Folder map

```
src/
  app/                          Next routes and pages (thin)
    api/v1/<resource>/route.ts  REST controllers wired with handle()
    api/auth/[...all]/route.ts  Better Auth
  composition/container.ts      composition root: builds repos + ports + use cases
  shared/
    domain/                     Entity, AggregateRoot, ValueObject, Result, DomainError, Id
    application/                UseCase type, AppError kinds, shared ports
    infrastructure/             db client, env, auth, logger
    http/                       handle() wrapper, problem+json mapper
  modules/<context>/            one bounded context
    domain/  application/  infrastructure/  presentation/{http,ui}
drizzle/                        generated migrations (committed)
```

## Request flow (REST)
`route.ts` -> `handle()` (resolve actor, map errors) -> controller (Zod-parse params/query/body) -> use case (loads aggregate via repository interface, runs domain behaviour, saves, publishes events) -> DTO -> JSON.

## Rules
1. **Aggregate = consistency boundary.** One repository per aggregate root; change state only through root methods; reference other aggregates by id.
2. **Value objects validate on construction** and are immutable. Invalid input is a `ValidationError`, not a bare `Error`.
3. **Use cases take the actor** (`CurrentUser`) and check ownership in the application layer. Authorization is never left to the proxy or the UI.
4. **Errors**: domain/application raise typed `AppError`s; `handle()` maps NotFound 404, Validation 422, Conflict 409, Unauthorized 401, Forbidden 403, anything else a generic 500 (detail logged, never sent). Body is RFC 9457 `application/problem+json`.
5. **Transactions** go through the `TransactionManager` port; domain events are dispatched in process after commit. No outbox yet.
6. **API is versioned** under `/api/v1`. Response shapes are DTOs, never DB rows or entities.
7. **Client state**: server data lives in TanStack Query; Zustand holds UI-only state (drafts, filters, open panels).
8. **Next specifics** (verified in `node_modules/next/dist/docs`): `cacheComponents` is on, so Server Components reading data need `<Suspense>` or `'use cache'`; Route Handlers are uncached by default; middleware is `proxy.ts`.

## Add a module
1. Make `src/modules/<ctx>/{domain,application,infrastructure,presentation}`.
2. Domain first: value objects, aggregate, repository interface, errors, with unit tests (no I/O).
3. Application: use cases against the interface, tested with an in-memory fake.
4. Infrastructure: Drizzle table in `infrastructure/db/schema.ts`, repository + mapper, then `npm run db:generate`; integration test on `notes_test`.
5. Presentation: Zod schemas + controller; add routes in `src/app/api/v1/<resource>/`; add hooks and store under `presentation/ui`.
6. Register the use cases in `src/composition/container.ts`. Run lint, typecheck, tests, build.

## Environments
| File | Used by | Holds |
|---|---|---|
| `.env.development` | `next dev`, drizzle-kit, integration tests | local Docker DB URLs, dev auth secret (git-ignored) |
| `.env.local` | overrides, wins in dev | personal overrides (git-ignored) |
| `.env.production` | `next build/start`, `docker-compose.prod.yml` | Neon pooled URL, production secret; **owner only** |
| `*.example` | committed templates | placeholders only |

Docker: `docker-compose.yml` (local DB, plus the dev app under `--profile app`) and `docker-compose.prod.yml` (standalone production image, Neon). The `Dockerfile` has `development` and `production` targets, copied from the expense-tracker project and adapted (no `--webpack`: this project's Tailwind runs through Turbopack).

## Decisions made while building (differences from the plan)
- No `src/proxy.ts`: the single page already shows the sign-in form when signed out, so a redirect adds nothing. Add it when there are protected pages.
- No extra security headers yet (expense-tracker has them); add when the product is defined.
- `owner_id` on notes is a plain id, not a foreign key to the auth tables, to keep the notes context independent of user storage.
- Better Auth tables are hand-written in `src/shared/infrastructure/auth/auth.schema.ts` (the package ships no CLI); they were checked against the installed `@better-auth/core` schema. Re-check on a Better Auth upgrade.
- `@types/node` moved to ^24 (Vitest 5 requires ^22 or >=24; the machine runs Node 24).

## Database safety
Dev and tests use the **local Docker** Postgres only (`npm run db:up`, host port 5433). Neon is a deployed environment: agents never connect to it; migrations there are applied by the owner. See `docs/agents/runbooks.md`.
