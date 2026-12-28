# Graph Report - notes  (2026-12-29)

## Corpus Check
- 254 files · ~107,517 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 3, .ico 1)

## Summary
- 1312 nodes · 3285 edges · 88 communities (62 shown, 26 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 72 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03347eb4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- studio/layout.tsx
- Dev Docker Compose
- notes-panel.tsx
- [...slug]/page.tsx
- Agent setup README (2026-12-21)
- .field
- use-cases.ts
- auth/auth.ts
- AGENTS.md Operating Guide
- dependencies
- page.ts
- package.json
- TypeScript Config
- transfer-courses.mjs
- domain/errors.ts
- npm Scripts
- import-course.ts
- docs-frame.tsx
- reading.ts
- running-notebook.md
- docs.controller.ts
- container.ts
- http.ts
- drizzle-note-repository.int.test.ts
- page-editor.tsx
- lesson-catalog/README.md
- dto.ts
- blocks.ts
- admin.ts
- lessons/page.tsx
- next
- authoring.ts
- docs/layout.tsx
- Docs CMS (dynamic documentation site)
- drizzle-docs-repositories.ts
- note.ts
- block-editor.tsx
- notebook-home/README.md
- drizzle-docs-repositories.int.test.ts
- auth.schema.ts
- Note
- eslint.config.mjs
- Docs CMS: six design mockups (Phase 1)
- NoteDto
- DbContext
- docs/page.tsx
- teaching-notebook/README.md
- @tanstack/react-query
- subject.tsx
- studio-organizer/README.md
- drop.test.ts
- Public library and Studio
- notebook-seo/README.md
- ADR 0001: Clean Architecture + DDD, API-first
- Architecture: Clean Architecture + DDD
- handler.ts
- drag-and-discovery/README.md
- course-import/README.md
- lesson-layout/README.md
- admin-panels.tsx
- php-foundations/README.md
- auth-panel.tsx
- DomainEvent
- scroll-controls/README.md
- requireAdmin
- start
- DrizzleUserDirectory
- subject-search/README.md
- DrizzlePageRepository
- PageManager
- studio-owl/README.md
- vitest
- night-reader/README.md
- seed-docs.ts
- subject-navigation/README.md
- DrizzleRevisionRepository
- Architecture skeleton README (2026-12-21)
- Public lessons and private Studio
- Public lessons and notes
- [...all]/route.ts
- Classroom lessons
- teaching-courses/README.md

## God Nodes (most connected - your core abstractions)
1. `Actor` - 43 edges
2. `build()` - 42 edges
3. `DocsDeps` - 41 edges
4. `Page` - 31 edges
5. `react` - 29 edges
6. `next` - 27 edges
7. `Note` - 27 edges
8. `UseCase` - 27 edges
9. `PageId` - 26 edges
10. `ValidationError` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Cause of a bug found on the way` --references--> `blocksToMarkdown()`  [INFERRED]
  docs/2026-12-21/docs-cms/README.md → src/modules/docs/domain/blocks.ts
- `Hard rules (ask before delete, git, secrets)` --semantically_similar_to--> `Guardrails`  [INFERRED] [semantically similar]
  AGENTS.md → docs/agents/guardrails.md
- `README (create-next-app boilerplate)` --references--> `Architecture: Clean Architecture + DDD`  [EXTRACTED]
  README.md → docs/architecture/README.md
- `Agent roles and model tiers` --references--> `planner agent`  [EXTRACTED]
  AGENTS.md → .claude/agents/planner.md
- `debugger agent` --conceptually_related_to--> `Next.js agent rules block (read bundled docs)`  [INFERRED]
  .claude/agents/debugger.md → AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Planner-implementer-reviewer-tester-debugger role set** — claude_agents_planner, claude_agents_implementer, claude_agents_reviewer, claude_agents_tester, claude_agents_debugger [EXTRACTED 1.00]
- **Agent operating docs (SOP, heuristics, runbooks, rollback)** — docs_agents_sop, docs_agents_heuristics, docs_agents_runbooks, docs_agents_rollback [INFERRED 0.85]
- **Agent safety rules set** — agents_hard_rules, docs_agents_guardrails, docs_agents_guardrails_subagent_safety_block, docs_agents_guardrails_delete_policy, docs_agents_guardrails_database_rule [INFERRED 0.85]
- **Clean Architecture layering decisions** — docs_architecture_readme_layers, docs_architecture_readme_dependency_rule, docs_architecture_readme_composition_root, docs_architecture_adr_0001_clean_architecture_ddd_module_per_context [INFERRED 0.85]

## Communities (88 total, 26 thin omitted)

### Community 0 - "studio/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, StudioLayout(), StudioShell()

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (42): build, env_file, environment, healthcheck, image, init, ports, restart (+34 more)

### Community 2 - "notes-panel.tsx"
Cohesion: 0.18
Nodes (15): ApiError, notesApi, Problem, request(), RFC-9457, errorText(), NotesPanel(), notesKeys (+7 more)

### Community 3 - "[...slug]/page.tsx"
Cohesion: 0.15
Nodes (18): react, Article(), DocsPage(), generateMetadata(), GET(), getArticle(), getPublicArticle, readArticle() (+10 more)

### Community 4 - "Agent setup README (2026-12-21)"
Cohesion: 0.23
Nodes (10): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Heuristics: decision rules, Which skill to use, Rollback levels, SOP: standard steps per task type (+2 more)

### Community 5 - ".field"
Cohesion: 0.22
Nodes (5): cleanSummary(), cleanTitle(), cleanVisibility(), Slug, make()

### Community 6 - "use-cases.ts"
Cohesion: 0.20
Nodes (11): makeDocsDeps(), FixedClock, makeDeps(), PassthroughTransaction, RecordingPublisher, SequenceIds, NoteDeps, Clock (+3 more)

### Community 7 - "auth/auth.ts"
Cohesion: 0.20
Nodes (14): server-only@^0.0.1, server-only, Auth, createAuth(), getActorFromHeaders(), getActorFromRequest(), getAuth(), globalForAuth (+6 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, better-auth@^1.7.31, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, next@16.5.3, pg@^8.23.1, react@19.3.1, react-dom@19.3.1 (+5 more)

### Community 10 - "page.ts"
Cohesion: 0.07
Nodes (18): InMemoryPages, PageCreated, PageDeleted, PagePublished, PageUpdated, PageId, pageId(), Page (+10 more)

### Community 11 - "package.json"
Cohesion: 0.13
Nodes (20): devDependencies, drizzle-kit@^0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19, @types/react-dom@^19 (+12 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "transfer-courses.mjs"
Cohesion: 0.09
Nodes (37): better-auth, pg, zod, start(), main(), ownerSql(), insertOwner(), main() (+29 more)

### Community 14 - "domain/errors.ts"
Cohesion: 0.11
Nodes (11): RESERVED, SLUG_MAX, Body, BODY_MAX, id, t0, t1, Title (+3 more)

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "import-course.ts"
Cohesion: 0.19
Nodes (6): available(), CourseWriter, InMemoryRevisions, PageSnapshot, PageRevision, ConflictError

### Community 17 - "docs-frame.tsx"
Cohesion: 0.23
Nodes (13): NavLink, NotebookMark(), BackToTop(), Brand(), containsPath(), DocsFrame(), FrameProps, LibrarySearch() (+5 more)

### Community 18 - "reading.ts"
Cohesion: 0.16
Nodes (14): readingSource(), toNavDto(), toPageDto(), PublicDocEntry, viewerOf(), buildTree(), neighbours(), walk() (+6 more)

### Community 19 - "running-notebook.md"
Cohesion: 0.33
Nodes (6): Checks, Copy IM1 and IM2 from development, Create the first production Studio owner, Production setup, Run locally with Docker, Running Notebook

### Community 22 - "docs.controller.ts"
Cohesion: 0.08
Nodes (31): CreatePageInput, UpdatePageInput, SearchInput, SearchResultDto, createDocsController(), changeRole(), changeStatus(), createPage() (+23 more)

### Community 23 - "container.ts"
Cohesion: 0.05
Nodes (54): build(), Container, globalForContainer, ChangeUserRole, ListUsers, UpdateSiteSettings, ChangePageStatus, CreatePage (+46 more)

### Community 24 - "http.ts"
Cohesion: 0.06
Nodes (40): GET(), POST, GET, GET, GET, POST, POST, GET (+32 more)

### Community 25 - "drizzle-note-repository.int.test.ts"
Cohesion: 0.19
Nodes (7): drizzle-orm, DrizzleNoteRepository, t0, Row, toDomain(), notesTable, Database

### Community 26 - "page-editor.tsx"
Cohesion: 0.23
Nodes (13): EditPage(), instant, studioApi, BlockEditor, Editor(), PageEditor(), Save, Inner() (+5 more)

### Community 28 - "dto.ts"
Cohesion: 0.25
Nodes (13): NavDto, slugify(), OrganizeDialog(), Task, destinations(), draft(), Kind, kinds (+5 more)

### Community 29 - "blocks.ts"
Cohesion: 0.06
Nodes (45): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), Verified later the same day (Docker app on :3000, fresh local DB), What was asked, What was built (+37 more)

### Community 30 - "admin.ts"
Cohesion: 0.12
Nodes (13): UserDto, InMemorySettings, Block, ROLES, DEFAULT_SETTINGS, MAX_LINKS, parseSettings(), SiteSettings (+5 more)

### Community 31 - "lessons/page.tsx"
Cohesion: 0.17
Nodes (19): Catalog(), catalogInfo, generateMetadata(), LessonsPage(), JsonLd(), metadataFor(), CoverArt(), coverFor() (+11 more)

### Community 32 - "next"
Cohesion: 0.18
Nodes (7): nextConfig, next, home, library, origin, Publication, structuredData()

### Community 33 - "authoring.ts"
Cohesion: 0.18
Nodes (16): add(), main(), loadPage(), revisionOf(), slugTaken(), uniqueSlug(), PageDto, RevisionDto (+8 more)

### Community 34 - "docs/layout.tsx"
Cohesion: 0.17
Nodes (10): Chrome(), DocsLayout(), importCourse(), instant, StudioHome(), getCurrentActor, body, code (+2 more)

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 36 - "drizzle-docs-repositories.ts"
Cohesion: 0.09
Nodes (20): InMemoryFeedback, InMemorySearch, InMemoryUsers, Viewer, DirectoryUser, FeedbackEntry, FeedbackRepository, PageSearch (+12 more)

### Community 37 - "note.ts"
Cohesion: 0.41
Nodes (6): NoteCreated, NoteDeleted, NoteUpdated, NoteId, NoteSnapshot, Brand

### Community 38 - "block-editor.tsx"
Cohesion: 0.18
Nodes (9): @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, @blocknote/core, @blocknote/mantine, @blocknote/react, createCallout, KINDS (+1 more)

### Community 41 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.29
Nodes (6): id(), t0, createDb(), assertLocalDatabase(), isNeonUrl(), LOCAL_HOSTS

### Community 42 - "auth.schema.ts"
Cohesion: 0.40
Nodes (4): account, session, user, verification

### Community 43 - "Note"
Cohesion: 0.14
Nodes (5): InMemoryNoteRepository, Note, NoteRepository, make(), make()

### Community 44 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (7): architecture, eslintConfig, FRAMEWORKS, eslint@^10, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 47 - "NoteDto"
Cohesion: 0.29
Nodes (4): loadOwnedNote(), NoteDto, toNoteDto(), noteId()

### Community 48 - "DbContext"
Cohesion: 0.14
Nodes (3): DrizzleFeedbackRepository, DrizzleSettingsRepository, DbContext

### Community 49 - "docs/page.tsx"
Cohesion: 0.35
Nodes (9): flatten(), SearchPalette(), FrameSkeleton(), LessonSkeleton(), LibrarySkeleton(), Lines(), RouteSkeleton(), SearchSkeleton() (+1 more)

### Community 51 - "@tanstack/react-query"
Cohesion: 0.18
Nodes (10): @vercel/analytics@^2.0.1, @tanstack/react-query-devtools@^5.108.9, @tanstack/react-query-devtools, @vercel/analytics, geistMono, geistSans, metadata, RootLayout() (+2 more)

### Community 52 - "subject.tsx"
Cohesion: 0.23
Nodes (8): DocsHome(), metadata, Notebook(), challengePages(), visit(), question(), NightOwl(), Discovery()

### Community 55 - "drop.test.ts"
Cohesion: 0.29
Nodes (6): placement(), [math, algebra, x, y, geometry, art, paint, note], Row, Preview, Target, useOutlineDrag()

### Community 56 - "Public library and Studio"
Cohesion: 0.50
Nodes (3): Evidence, Public library and Studio, Recovery

### Community 58 - "ADR 0001: Clean Architecture + DDD, API-first"
Cohesion: 0.20
Nodes (6): notes module (removable tracer bullet), ADR 0001: Clean Architecture + DDD, API-first, Drizzle ORM persistence behind repository interfaces, Composition root (src/composition/container.ts), Layers: domain, application, infrastructure, presentation, REST request flow (route, handle, controller, use case)

### Community 59 - "Architecture: Clean Architecture + DDD"
Cohesion: 0.21
Nodes (10): Copy the IM1 and IM2 Studio snapshot, Studio owner SQL and reader navigation, Runbooks, Database runbook (local Docker only, Neon off-limits to agents), Architecture: Clean Architecture + DDD, Aggregate as consistency boundary, Client state split: TanStack Query vs Zustand, Database safety (local Docker only) (+2 more)

### Community 60 - "handler.ts"
Cohesion: 0.09
Nodes (23): ForbiddenError, UnauthorizedError, AppError, ErrorKind, ValidationIssue, createHandler(), createHandlers(), wrap() (+15 more)

### Community 65 - "admin-panels.tsx"
Cohesion: 0.20
Nodes (10): @tanstack/react-query@^5.108.9, @tanstack/react-query, instant, SettingsPage(), instant, UsersPage(), ROLE_HELP, SettingsEditor() (+2 more)

### Community 67 - "auth-panel.tsx"
Cohesion: 0.36
Nodes (4): metadata, NotesTracer(), authClient, AuthGate()

### Community 68 - "DomainEvent"
Cohesion: 0.27
Nodes (3): DomainEvent, AggregateRoot, Entity

### Community 70 - "requireAdmin"
Cohesion: 0.27
Nodes (6): requireAdmin(), canSee(), isAdminViewer(), visible(), isAdmin(), parseRole()

### Community 71 - "start"
Cohesion: 0.57
Nodes (7): start(), draw(), finish(), key(), locate(), move(), stop()

### Community 79 - "seed-docs.ts"
Cohesion: 0.18
Nodes (9): actor, create, ctx, deps, publish, Handler, InProcessEventPublisher, systemClock (+1 more)

### Community 82 - "Architecture skeleton README (2026-12-21)"
Cohesion: 0.29
Nodes (8): Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files, Neon deploy notes (owner migrates), Shared kernel src/shared, Environments and Docker runbook, Context: architecture skeleton for notes

### Community 83 - "Public lessons and private Studio"
Cohesion: 0.29
Nodes (7): Docker database selection, One-command development setup, Owner setup, Private setup on a new Neon development branch, Public lessons and private Studio, Recovery, Verification

### Community 84 - "Public lessons and notes"
Cohesion: 0.29
Nodes (5): Approaches, Approved visual revision, Public lessons and notes, Reader and Studio, Stages and recovery

### Community 85 - "[...all]/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, authHandlers

### Community 86 - "Classroom lessons"
Cohesion: 0.50
Nodes (3): Checks, Classroom lessons, Recovery

## Knowledge Gaps
- **15 isolated node(s):** `RFC-9457`, `RFC-9457`, `Claude subagents (planner, implementer, reviewer, tester, debugger)`, `Definition of done`, `Drizzle ORM persistence behind repository interfaces` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 412 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `next`, `auth/auth.ts`, `drizzle-docs-repositories.int.test.ts`, `page.ts`, `package.json`, `domain/errors.ts`, `handler.ts`, `reading.ts`, `subject.tsx`, `drop.test.ts`, `container.ts`, `drizzle-note-repository.int.test.ts`, `dto.ts`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `build()` (e.g. with `reportError()` and `coursePages()`) actually correct?**
  _`build()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-9457`, `RFC-9457`, `Claude subagents (planner, implementer, reviewer, tester, debugger)` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `drizzle-note-repository.int.test.ts` to `drizzle-docs-repositories.ts`, `dependencies`, `drizzle-docs-repositories.int.test.ts`, `package.json`, `auth.schema.ts`, `transfer-courses.mjs`, `http.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `[...slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._
- **Why does `DocsDeps` connect `container.ts` to `authoring.ts`, `drizzle-docs-repositories.ts`, `use-cases.ts`, `page.ts`, `seed-docs.ts`, `import-course.ts`, `reading.ts`, `admin.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._