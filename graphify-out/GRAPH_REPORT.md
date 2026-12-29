# Graph Report - notes  (2026-12-29)

## Corpus Check
- 259 files · ~124,222 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 3, .ico 1)

## Summary
- 1321 nodes · 3297 edges · 89 communities (63 shown, 26 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 72 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `61ea2e76`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- deps.ts
- Dev Docker Compose
- notes-panel.tsx
- [...slug]/page.tsx
- Agent setup README (2026-12-21)
- .create
- docs/application/testing/in-memory.ts
- auth/auth.ts
- AGENTS.md Operating Guide
- dependencies
- Page
- package.json
- TypeScript Config
- transfer-courses.mjs
- catalog.test.ts
- npm Scripts
- import-course.ts
- docs-frame.tsx
- Actor
- running-notebook.md
- docs.controller.ts
- container.ts
- http.ts
- handler.ts
- PageManager
- lesson-catalog/README.md
- dto.ts
- blocks.ts
- docs.controller.ts
- lessons/page.tsx
- next
- page-editor.tsx
- docs/layout.tsx
- Docs CMS (dynamic documentation site)
- domain/ports.ts
- authoring.ts
- block-editor.tsx
- notebook-home/README.md
- reading.ts
- seed-docs.ts
- Note
- eslint.config.mjs
- Docs CMS: six design mockups (Phase 1)
- SiteSettings
- open-book.tsx
- docs/page.tsx
- teaching-notebook/README.md
- drizzle-docs-repositories.ts
- handler.test.ts
- studio-organizer/README.md
- drizzle-docs-repositories.int.test.ts
- Public library and Studio
- notebook-seo/README.md
- ADR 0001: Clean Architecture + DDD, API-first
- Architecture: Clean Architecture + DDD
- vitest
- drag-and-discovery/README.md
- course-import/README.md
- lesson-layout/README.md
- admin-panels.tsx
- php-foundations/README.md
- react
- page.ts
- scroll-controls/README.md
- app/layout.tsx
- start
- notes.controller.ts
- subject-search/README.md
- dropdowns/README.md
- DbContext
- studio-owl/README.md
- NightOwl
- night-reader/README.md
- drop.test.ts
- subject-navigation/README.md
- access.ts
- Architecture skeleton README (2026-12-21)
- Public lessons and private Studio
- Public lessons and notes
- PageSearch
- Classroom lessons
- teaching-courses/README.md
- not-found/README.md

## God Nodes (most connected - your core abstractions)
1. `Actor` - 43 edges
2. `build()` - 42 edges
3. `DocsDeps` - 41 edges
4. `Page` - 31 edges
5. `react` - 29 edges
6. `next` - 28 edges
7. `Note` - 27 edges
8. `UseCase` - 27 edges
9. `ValidationError` - 26 edges
10. `PageId` - 26 edges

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

## Communities (89 total, 26 thin omitted)

### Community 0 - "deps.ts"
Cohesion: 0.15
Nodes (16): makeDeps(), PassthroughTransaction, CreateNote, DeleteNote, GetNote, ListMyNotes, NoteDeps, alice (+8 more)

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (42): build, env_file, environment, healthcheck, image, init, ports, restart (+34 more)

### Community 2 - "notes-panel.tsx"
Cohesion: 0.14
Nodes (18): metadata, NotesTracer(), ApiError, notesApi, Problem, request(), RFC-9457, errorText() (+10 more)

### Community 3 - "[...slug]/page.tsx"
Cohesion: 0.18
Nodes (16): Article(), DocsPage(), generateMetadata(), GET(), getArticle(), getPublicArticle, readArticle(), lesson() (+8 more)

### Community 4 - "Agent setup README (2026-12-21)"
Cohesion: 0.23
Nodes (10): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Heuristics: decision rules, Which skill to use, Rollback levels, SOP: standard steps per task type (+2 more)

### Community 5 - ".create"
Cohesion: 0.20
Nodes (5): cleanSummary(), cleanTitle(), cleanVisibility(), make(), Slug

### Community 6 - "docs/application/testing/in-memory.ts"
Cohesion: 0.14
Nodes (8): InMemoryFeedback, makeDocsDeps(), FeedbackEntry, FeedbackRepository, DrizzleFeedbackRepository, FixedClock, RecordingPublisher, SequenceIds

### Community 7 - "auth/auth.ts"
Cohesion: 0.13
Nodes (19): server-only, GET, POST, GET(), authHandlers, reportError(), checkHealth(), Auth (+11 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, better-auth@^1.7.31, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, next@16.5.3, pg@^8.23.1, react@19.3.1, react-dom@19.3.1 (+9 more)

### Community 10 - "Page"
Cohesion: 0.07
Nodes (5): InMemoryPages, Page, PageRepository, DrizzlePageRepository, toPage()

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (23): devDependencies, drizzle-kit@^0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @tanstack/react-query-devtools@^5.108.9, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19 (+15 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "transfer-courses.mjs"
Cohesion: 0.09
Nodes (37): better-auth, pg, zod, start(), main(), ownerSql(), insertOwner(), main() (+29 more)

### Community 14 - "catalog.test.ts"
Cohesion: 0.17
Nodes (13): Bundle, courses, deps(), databases, frontend, im1, im1Walkthroughs, im2 (+5 more)

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "import-course.ts"
Cohesion: 0.21
Nodes (4): InMemoryRevisions, PageRevision, RevisionRepository, DrizzleRevisionRepository

### Community 17 - "docs-frame.tsx"
Cohesion: 0.23
Nodes (13): NavLink, NotebookMark(), BackToTop(), Brand(), containsPath(), DocsFrame(), FrameProps, LibrarySearch() (+5 more)

### Community 18 - "Actor"
Cohesion: 0.17
Nodes (14): add(), main(), loadPage(), revisionOf(), slugTaken(), uniqueSlug(), available(), CourseWriter (+6 more)

### Community 19 - "running-notebook.md"
Cohesion: 0.33
Nodes (6): Checks, Copy IM1 and IM2 from development, Create the first production Studio owner, Production setup, Run locally with Docker, Running Notebook

### Community 22 - "docs.controller.ts"
Cohesion: 0.19
Nodes (11): createDocsController(), changeRole(), changeStatus(), createPage(), movePage(), updatePage(), updateSettings(), create() (+3 more)

### Community 23 - "container.ts"
Cohesion: 0.08
Nodes (32): build(), Container, globalForContainer, ChangeUserRole, ListUsers, UpdateSiteSettings, ChangePageStatus, CreatePage (+24 more)

### Community 24 - "http.ts"
Cohesion: 0.07
Nodes (30): POST, GET, GET, GET, POST, POST, GET, GET (+22 more)

### Community 25 - "handler.ts"
Cohesion: 0.18
Nodes (11): createHandlers(), wrap(), HandlerDeps, HttpContext, HttpResult, isFrameworkSignal(), PublicController, PublicHttpContext (+3 more)

### Community 26 - "PageManager"
Cohesion: 0.29
Nodes (4): importCourse(), instant, StudioHome(), PageManager()

### Community 28 - "dto.ts"
Cohesion: 0.24
Nodes (14): slugify(), OrganizeDialog(), Task, destinations(), draft(), Kind, kinds, outline() (+6 more)

### Community 29 - "blocks.ts"
Cohesion: 0.06
Nodes (44): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), Verified later the same day (Docker app on :3000, fresh local DB), What was asked, What was built (+36 more)

### Community 30 - "docs.controller.ts"
Cohesion: 0.23
Nodes (14): UserDto, CreatePageInput, UpdatePageInput, SearchInput, DocsUseCases, content, createPageBody, feedbackBody (+6 more)

### Community 31 - "lessons/page.tsx"
Cohesion: 0.15
Nodes (22): DocsHome(), metadata, Notebook(), Catalog(), catalogInfo, generateMetadata(), LessonsPage(), JsonLd() (+14 more)

### Community 32 - "next"
Cohesion: 0.13
Nodes (14): nextConfig, next, GET(), GET(), home, library, origin, Publication (+6 more)

### Community 33 - "page-editor.tsx"
Cohesion: 0.16
Nodes (12): EditPage(), instant, ApiError, PageEdit, Problem, request(), studioApi, BlockEditor (+4 more)

### Community 34 - "docs/layout.tsx"
Cohesion: 0.47
Nodes (3): Chrome(), DocsLayout(), getCurrentActor

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 36 - "domain/ports.ts"
Cohesion: 0.16
Nodes (5): InMemoryUsers, Viewer, DirectoryUser, UserDirectory, Role

### Community 37 - "authoring.ts"
Cohesion: 0.21
Nodes (16): NavDto, PageDto, RevisionDto, toNavDto(), toRevisionDto(), PageStatus, buildTree(), bySiblingOrder() (+8 more)

### Community 38 - "block-editor.tsx"
Cohesion: 0.18
Nodes (9): @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, @blocknote/core, @blocknote/mantine, @blocknote/react, createCallout, KINDS (+1 more)

### Community 41 - "reading.ts"
Cohesion: 0.22
Nodes (9): readingSource(), PageViewDto, PublicDocEntry, viewerOf(), Heading, pageId(), resolvePath(), visibleNodes() (+1 more)

### Community 42 - "seed-docs.ts"
Cohesion: 0.16
Nodes (10): actor, create, ctx, deps, publish, DrizzlePageSearch, Handler, InProcessEventPublisher (+2 more)

### Community 43 - "Note"
Cohesion: 0.05
Nodes (33): drizzle-orm, RESERVED, SLUG_MAX, loadOwnedNote(), NoteDto, toNoteDto(), InMemoryNoteRepository, Body (+25 more)

### Community 44 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (7): architecture, eslintConfig, FRAMEWORKS, eslint@^10, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 47 - "SiteSettings"
Cohesion: 0.24
Nodes (4): InMemorySettings, SettingsRepository, SiteSettings, DrizzleSettingsRepository

### Community 49 - "docs/page.tsx"
Cohesion: 0.31
Nodes (10): SearchResultDto, flatten(), SearchPalette(), FrameSkeleton(), LessonSkeleton(), LibrarySkeleton(), Lines(), RouteSkeleton() (+2 more)

### Community 51 - "drizzle-docs-repositories.ts"
Cohesion: 0.19
Nodes (11): SearchHit, docsFeedback, docsPageRevisions, docsPages, docsSettings, escapeLike(), PageRow, account (+3 more)

### Community 52 - "handler.test.ts"
Cohesion: 0.16
Nodes (12): ForbiddenError, UnauthorizedError, AppError, ErrorKind, ValidationIssue, createHandler(), request, setup() (+4 more)

### Community 55 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.20
Nodes (8): id(), make(), t0, createDb(), Database, assertLocalDatabase(), isNeonUrl(), LOCAL_HOSTS

### Community 56 - "Public library and Studio"
Cohesion: 0.50
Nodes (3): Evidence, Public library and Studio, Recovery

### Community 58 - "ADR 0001: Clean Architecture + DDD, API-first"
Cohesion: 0.20
Nodes (6): notes module (removable tracer bullet), ADR 0001: Clean Architecture + DDD, API-first, Drizzle ORM persistence behind repository interfaces, Composition root (src/composition/container.ts), Layers: domain, application, infrastructure, presentation, REST request flow (route, handle, controller, use case)

### Community 59 - "Architecture: Clean Architecture + DDD"
Cohesion: 0.21
Nodes (10): Copy the IM1 and IM2 Studio snapshot, Studio owner SQL and reader navigation, Runbooks, Database runbook (local Docker only, Neon off-limits to agents), Architecture: Clean Architecture + DDD, Aggregate as consistency boundary, Client state split: TanStack Query vs Zustand, Database safety (local Docker only) (+2 more)

### Community 60 - "vitest"
Cohesion: 0.18
Nodes (9): vitest, DEFAULT_SETTINGS, MAX_LINKS, parseSettings(), text(), challengePages(), visit(), question() (+1 more)

### Community 65 - "admin-panels.tsx"
Cohesion: 0.21
Nodes (10): instant, SettingsPage(), instant, UsersPage(), ROLE_HELP, SettingsEditor(), SettingsForm(), UsersTable() (+2 more)

### Community 67 - "react"
Cohesion: 0.21
Nodes (8): react, @tanstack/react-query, metadata, StudioLayout(), Inner(), StudioShell(), LeaveGuard, authClient

### Community 68 - "page.ts"
Cohesion: 0.13
Nodes (16): PageCreated, PageDeleted, PagePublished, PageUpdated, PageId, PAGE_STATUSES, PageSnapshot, SUMMARY_MAX (+8 more)

### Community 70 - "app/layout.tsx"
Cohesion: 0.29
Nodes (6): geistMono, geistSans, metadata, RootLayout(), viewport, Providers()

### Community 71 - "start"
Cohesion: 0.57
Nodes (7): start(), draw(), finish(), key(), locate(), move(), stop()

### Community 72 - "notes.controller.ts"
Cohesion: 0.28
Nodes (4): createNotesController(), createNoteBody, updateNoteBody, Controller

### Community 77 - "NightOwl"
Cohesion: 0.21
Nodes (7): metadata, NotFound(), body, code, fontClasses, ui, NightOwl()

### Community 79 - "drop.test.ts"
Cohesion: 0.31
Nodes (5): placement(), [math, algebra, x, y, geometry, art, paint, note], Preview, Target, useOutlineDrag()

### Community 81 - "access.ts"
Cohesion: 0.39
Nodes (6): canSee(), isAdminViewer(), visible(), isAdmin(), parseRole(), ROLES

### Community 82 - "Architecture skeleton README (2026-12-21)"
Cohesion: 0.29
Nodes (8): Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files, Neon deploy notes (owner migrates), Shared kernel src/shared, Environments and Docker runbook, Context: architecture skeleton for notes

### Community 83 - "Public lessons and private Studio"
Cohesion: 0.29
Nodes (7): Docker database selection, One-command development setup, Owner setup, Private setup on a new Neon development branch, Public lessons and private Studio, Recovery, Verification

### Community 84 - "Public lessons and notes"
Cohesion: 0.29
Nodes (5): Approaches, Approved visual revision, Public lessons and notes, Reader and Studio, Stages and recovery

### Community 86 - "Classroom lessons"
Cohesion: 0.40
Nodes (4): Checks, Classroom lessons, Import the three new subjects on production, Recovery

## Knowledge Gaps
- **15 isolated node(s):** `RFC-9457`, `RFC-9457`, `Claude subagents (planner, implementer, reviewer, tester, debugger)`, `Definition of done`, `Drizzle ORM persistence behind repository interfaces` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 419 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `next`, `deps.ts`, `page.ts`, `authoring.ts`, `auth/auth.ts`, `package.json`, `Note`, `catalog.test.ts`, `drop.test.ts`, `handler.test.ts`, `drizzle-docs-repositories.int.test.ts`, `container.ts`, `dto.ts`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `build()` (e.g. with `reportError()` and `coursePages()`) actually correct?**
  _`build()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-9457`, `RFC-9457`, `Claude subagents (planner, implementer, reviewer, tester, debugger)` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `deps.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14838709677419354 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `Note` to `auth/auth.ts`, `dependencies`, `package.json`, `transfer-courses.mjs`, `drizzle-docs-repositories.ts`, `drizzle-docs-repositories.int.test.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `admin-panels.tsx`, `docs/layout.tsx`, `[...slug]/page.tsx`, `page-editor.tsx`, `block-editor.tsx`, `auth/auth.ts`, `dependencies`, `package.json`, `dto.ts`, `drop.test.ts`, `open-book.tsx`, `docs-frame.tsx`, `docs/page.tsx`, `vitest`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._