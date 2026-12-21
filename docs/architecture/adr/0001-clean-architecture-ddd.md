# ADR 0001: Clean Architecture + DDD, API-first

Status: accepted by the owner, 2026-12-21. Product scope: TBD (a tracer-bullet `notes` module proves the skeleton).

## Context
The owner wants Clean Architecture and DDD, especially in the API, on Next.js 16.5 with Drizzle, Neon, Zustand, a data-fetching library, and Tailwind (already installed). Business rules must outlive framework and database choices, and be testable without Next or a database.

## Decisions
| Topic | Decision | Why |
|---|---|---|
| Structure | Bounded-context modules `src/modules/<ctx>/{domain,application,infrastructure,presentation}` plus `src/shared` kernel and `src/composition` root | Context boundaries stay visible; new product areas become new modules |
| Dependency rule | Inward only, enforced by ESLint `no-restricted-imports` | A rule nobody enforces erodes; lint fails the build |
| API serving | Next Route Handlers under `/api/v1/**` as thin controllers | No extra framework; matches Next docs (backend-for-frontend); use cases stay framework-free |
| Validation | Zod at the edge (controllers) and in value objects | One schema language; domain rules stay in the domain |
| Persistence | Drizzle ORM; schema per module; migrations in `drizzle/` | Typed SQL, repositories hide it behind domain interfaces |
| Database | Local Docker Postgres 17 (dev, tests, port 5433); Neon when deployed. Driver chosen from the URL: `pg` locally, Neon serverless Pool on Neon | Owner's rule: agents only touch a local DB. The Neon Pool driver supports transactions |
| Auth | Better Auth behind a `CurrentUser` port; every use case checks ownership | Auth is infrastructure; domain ownership rules stay testable |
| Client data | TanStack Query for server data; Zustand for UI-only state | Clear split; no server data duplicated in stores |
| Errors | Typed `AppError`s mapped to RFC 9457 `problem+json` | Stable contract; no internals leak in 500s |
| DI | Plain factory functions in `src/composition/container.ts` | No container library to learn or bundle |
| Events | In-process domain events after commit; outbox deferred | Enough for now; revisit when a second consumer or reliability need appears |
| Tests | Vitest: domain/application unit tests with in-memory fakes; integration tests against local `notes_test` | Fast feedback on rules; real SQL checked once |
| Tailwind | Already installed (v4.3.3); no change | |

## Approaches considered
1. **Layered folders by type** (`/domain`, `/application` ... at the top, all contexts mixed): simple, but contexts blur as the product grows. Rejected.
2. **Module per bounded context with layers inside (chosen):** boundaries are explicit; cost is a few more folders for tiny features.
3. **Separate API service (Hono/Nest) beside Next:** cleanest runtime split, but a second deployable before the product exists. Rejected for now; the layering keeps it possible to extract later.

Fetching: TanStack Query over SWR (mutations, invalidation, optimistic updates) and over Server-Actions-only (this must be a real REST API).

## Consequences
- More files per feature, in exchange for testable rules and swappable infrastructure.
- `app/` moves to `src/app/` and `@/*` maps to `./src/*`.
- `cacheComponents` stays on; data-reading Server Components need `<Suspense>` or `'use cache'`.
- Deploying to Neon needs the owner to run migrations (agents do not connect to Neon).

## Revisit when
A second consumer needs events reliably (outbox) · the API needs a non-Next client at scale (extract service) · a context's model diverges (split module) · read performance needs CQRS read models.
