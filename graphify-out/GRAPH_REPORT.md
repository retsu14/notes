# Graph Report - notes  (2026-12-29)

## Corpus Check
- 250 files · ~96,548 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 3, .ico 1)

## Summary
- 1300 nodes · 3246 edges · 88 communities (61 shown, 27 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc287032`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Dev Docker Compose
- notes-panel.tsx
- [...slug]/page.tsx
- Agent setup README (2026-12-21)
- page.ts
- makeDocsDeps
- auth/auth.ts
- AGENTS.md Operating Guide
- dependencies
- page.ts
- package.json
- TypeScript Config
- transfer-courses.mjs
- slug.ts
- npm Scripts
- PageRevision
- docs-frame.tsx
- health.ts
- running-notebook.md
- createDocsController
- container.ts
- docsControllers
- DocsDeps
- page-editor.tsx
- lesson-catalog/README.md
- dto.ts
- blocks.ts
- docs/application/testing/in-memory.ts
- lessons/page.tsx
- next
- dto.ts
- docs/layout.tsx
- Docs CMS (dynamic documentation site)
- DrizzleUserDirectory
- FeedbackRepository
- block-editor.tsx
- notebook-home/README.md
- handlePublic
- drizzle-docs-repositories.ts
- use-cases.ts
- eslint.config.mjs
- Docs CMS: six design mockups (Phase 1)
- pages/[id]/route.ts
- drizzle-docs-repositories.int.test.ts
- docs/page.tsx
- teaching-notebook/README.md
- @tanstack/react-query
- subject.tsx
- studio-organizer/README.md
- domain/errors.ts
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
- types.ts
- deps.ts
- scroll-controls/README.md
- admin.ts
- start
- docs.controller.ts
- subject-search/README.md
- notes.controller.ts
- PageManager
- studio-owl/README.md
- vitest
- night-reader/README.md
- InProcessEventPublisher
- subject-navigation/README.md
- notes/[id]/route.ts
- Architecture skeleton README (2026-12-21)
- Public lessons and private Studio
- Public lessons and notes
- [...all]/route.ts
- README (create-next-app boilerplate)
- teaching-courses/README.md

## God Nodes (most connected - your core abstractions)
1. `Actor` - 43 edges
2. `build()` - 42 edges
3. `DocsDeps` - 41 edges
4. `Page` - 31 edges
5. `react` - 29 edges
6. `Note` - 27 edges
7. `UseCase` - 27 edges
8. `next` - 27 edges
9. `PageId` - 26 edges
10. `ValidationError` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Cause of a bug found on the way` --references--> `blocksToMarkdown()`  [INFERRED]
  docs/2026-12-21/docs-cms/README.md → src/modules/docs/domain/blocks.ts
- `Hard rules (ask before delete, git, secrets)` --semantically_similar_to--> `Guardrails`  [INFERRED] [semantically similar]
  AGENTS.md → docs/agents/guardrails.md
- `Agent roles and model tiers` --references--> `planner agent`  [EXTRACTED]
  AGENTS.md → .claude/agents/planner.md
- `debugger agent` --conceptually_related_to--> `Next.js agent rules block (read bundled docs)`  [INFERRED]
  .claude/agents/debugger.md → AGENTS.md
- `debugger agent` --conceptually_related_to--> `Skill router`  [INFERRED]
  .claude/agents/debugger.md → AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Planner-implementer-reviewer-tester-debugger role set** — claude_agents_planner, claude_agents_implementer, claude_agents_reviewer, claude_agents_tester, claude_agents_debugger [EXTRACTED 1.00]
- **Agent operating docs (SOP, heuristics, runbooks, rollback)** — docs_agents_sop, docs_agents_heuristics, docs_agents_runbooks, docs_agents_rollback [INFERRED 0.85]
- **Agent safety rules set** — agents_hard_rules, docs_agents_guardrails, docs_agents_guardrails_subagent_safety_block, docs_agents_guardrails_delete_policy, docs_agents_guardrails_database_rule [INFERRED 0.85]
- **Clean Architecture layering decisions** — docs_architecture_readme_layers, docs_architecture_readme_dependency_rule, docs_architecture_readme_composition_root, docs_architecture_adr_0001_clean_architecture_ddd_module_per_context [INFERRED 0.85]

## Communities (88 total, 27 thin omitted)

### Community 0 - "react"
Cohesion: 0.18
Nodes (7): react, @tanstack/react-query, metadata, StudioLayout(), OpenBook(), StudioShell(), authClient

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (42): build, env_file, environment, healthcheck, image, init, ports, restart (+34 more)

### Community 2 - "notes-panel.tsx"
Cohesion: 0.14
Nodes (18): metadata, NotesTracer(), ApiError, notesApi, Problem, request(), RFC-9457, errorText() (+10 more)

### Community 3 - "[...slug]/page.tsx"
Cohesion: 0.16
Nodes (17): Article(), DocsPage(), generateMetadata(), GET(), getArticle(), getPublicArticle, readArticle(), blocksToText() (+9 more)

### Community 4 - "Agent setup README (2026-12-21)"
Cohesion: 0.23
Nodes (10): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Heuristics: decision rules, Which skill to use, Rollback levels, SOP: standard steps per task type (+2 more)

### Community 5 - "page.ts"
Cohesion: 0.15
Nodes (17): cleanSummary(), cleanTitle(), cleanVisibility(), PageCreated, PageDeleted, PagePublished, PageUpdated, PageId (+9 more)

### Community 6 - "makeDocsDeps"
Cohesion: 0.19
Nodes (7): deps(), makeDocsDeps(), FixedClock, makeDeps(), PassthroughTransaction, RecordingPublisher, SequenceIds

### Community 7 - "auth/auth.ts"
Cohesion: 0.21
Nodes (13): server-only, Auth, createAuth(), getActorFromHeaders(), getActorFromRequest(), getAuth(), globalForAuth, sessionActor() (+5 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, better-auth@^1.7.31, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, next@16.5.3, react@19.3.1, react-dom@19.3.1, server-only@^0.0.1 (+5 more)

### Community 10 - "page.ts"
Cohesion: 0.08
Nodes (5): InMemoryPages, Page, PageRepository, DrizzlePageRepository, toPage()

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, drizzle-kit@^0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @tanstack/react-query-devtools@^5.108.9, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19 (+14 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "transfer-courses.mjs"
Cohesion: 0.08
Nodes (39): pg@^8.23.1, zod@^4.6.7, better-auth, pg, zod, start(), main(), ownerSql() (+31 more)

### Community 14 - "slug.ts"
Cohesion: 0.17
Nodes (6): RESERVED, Slug, SLUG_MAX, BODY_MAX, TITLE_MAX, ValueObject

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "PageRevision"
Cohesion: 0.17
Nodes (5): CourseWriter, InMemoryRevisions, PageRevision, RevisionRepository, DrizzleRevisionRepository

### Community 17 - "docs-frame.tsx"
Cohesion: 0.16
Nodes (17): SearchResultDto, NavLink, NotebookMark(), BackToTop(), Brand(), containsPath(), DocsFrame(), FrameProps (+9 more)

### Community 18 - "health.ts"
Cohesion: 0.70
Nodes (3): GET(), reportError(), checkHealth()

### Community 19 - "running-notebook.md"
Cohesion: 0.18
Nodes (8): Copy the IM1 and IM2 Studio snapshot, Studio owner SQL and reader navigation, Checks, Copy IM1 and IM2 from development, Create the first production Studio owner, Production setup, Run locally with Docker, Running Notebook

### Community 22 - "createDocsController"
Cohesion: 0.18
Nodes (12): createDocsController(), changeRole(), changeStatus(), createPage(), movePage(), updatePage(), updateSettings(), segmentsOf() (+4 more)

### Community 23 - "container.ts"
Cohesion: 0.06
Nodes (71): add(), main(), build(), Container, globalForContainer, ChangeUserRole, ListUsers, UpdateSiteSettings (+63 more)

### Community 24 - "docsControllers"
Cohesion: 0.12
Nodes (14): POST, POST, GET, GET, POST, GET, POST, PATCH (+6 more)

### Community 26 - "page-editor.tsx"
Cohesion: 0.24
Nodes (12): EditPage(), instant, BlockEditor, Editor(), PageEditor(), Save, Inner(), Icon() (+4 more)

### Community 28 - "dto.ts"
Cohesion: 0.16
Nodes (19): NavDto, slugify(), placement(), [math, algebra, x, y, geometry, art, paint, note], OrganizeDialog(), Task, destinations(), draft() (+11 more)

### Community 29 - "blocks.ts"
Cohesion: 0.06
Nodes (40): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), Verified later the same day (Docker app on :3000, fresh local DB), What was asked, What was built (+32 more)

### Community 30 - "docs/application/testing/in-memory.ts"
Cohesion: 0.22
Nodes (6): InMemorySearch, InMemorySettings, PageSearch, SearchHit, SettingsRepository, SiteSettings

### Community 31 - "lessons/page.tsx"
Cohesion: 0.17
Nodes (19): Catalog(), catalogInfo, generateMetadata(), LessonsPage(), JsonLd(), metadataFor(), CoverArt(), coverFor() (+11 more)

### Community 32 - "next"
Cohesion: 0.16
Nodes (11): nextConfig, next, GET(), GET(), home, library, origin, Publication (+3 more)

### Community 33 - "dto.ts"
Cohesion: 0.36
Nodes (8): PageDto, Block, PageSnapshot, PageStatus, bySiblingOrder(), PageNode, TreeNode, Visibility

### Community 34 - "docs/layout.tsx"
Cohesion: 0.19
Nodes (9): Chrome(), DocsLayout(), importCourse(), instant, getCurrentActor, body, code, fontClasses (+1 more)

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 37 - "FeedbackRepository"
Cohesion: 0.33
Nodes (3): InMemoryFeedback, FeedbackEntry, FeedbackRepository

### Community 38 - "block-editor.tsx"
Cohesion: 0.18
Nodes (9): @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, @blocknote/core, @blocknote/mantine, @blocknote/react, createCallout, KINDS (+1 more)

### Community 41 - "handlePublic"
Cohesion: 0.16
Nodes (10): POST, GET, GET, GET, GET, GET, PUT, GET (+2 more)

### Community 42 - "drizzle-docs-repositories.ts"
Cohesion: 0.20
Nodes (10): docsFeedback, docsPageRevisions, docsPages, docsSettings, escapeLike(), PageRow, account, session (+2 more)

### Community 43 - "use-cases.ts"
Cohesion: 0.06
Nodes (30): drizzle-orm, loadOwnedNote(), NoteDto, toNoteDto(), InMemoryNoteRepository, Body, NoteCreated, NoteDeleted (+22 more)

### Community 44 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (7): architecture, eslintConfig, FRAMEWORKS, eslint@^10, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 47 - "pages/[id]/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, GET, PATCH

### Community 48 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.08
Nodes (18): actor, create, ctx, deps, publish, DrizzleCourseWriter, DrizzleFeedbackRepository, DrizzlePageSearch (+10 more)

### Community 49 - "docs/page.tsx"
Cohesion: 0.35
Nodes (9): DocsHome(), metadata, Notebook(), FrameSkeleton(), LessonSkeleton(), LibrarySkeleton(), Lines(), RouteSkeleton() (+1 more)

### Community 51 - "@tanstack/react-query"
Cohesion: 0.29
Nodes (6): geistMono, geistSans, metadata, RootLayout(), viewport, Providers()

### Community 52 - "subject.tsx"
Cohesion: 0.29
Nodes (6): DEFAULT_SETTINGS, challengePages(), visit(), question(), NightOwl(), Discovery()

### Community 55 - "domain/errors.ts"
Cohesion: 0.22
Nodes (10): MAX_LINKS, parseSettings(), text(), ErrorKind, ValidationError, ValidationIssue, ProblemDetails, STATUS (+2 more)

### Community 56 - "Public library and Studio"
Cohesion: 0.50
Nodes (3): Evidence, Public library and Studio, Recovery

### Community 58 - "ADR 0001: Clean Architecture + DDD, API-first"
Cohesion: 0.20
Nodes (6): notes module (removable tracer bullet), ADR 0001: Clean Architecture + DDD, API-first, Drizzle ORM persistence behind repository interfaces, Composition root (src/composition/container.ts), Layers: domain, application, infrastructure, presentation, REST request flow (route, handle, controller, use case)

### Community 59 - "Architecture: Clean Architecture + DDD"
Cohesion: 0.27
Nodes (8): Runbooks, Database runbook (local Docker only, Neon off-limits to agents), Architecture: Clean Architecture + DDD, Aggregate as consistency boundary, Client state split: TanStack Query vs Zustand, Database safety (local Docker only), Typed AppErrors mapped to problem+json (RFC 9457), Context: architecture skeleton for notes

### Community 60 - "handler.ts"
Cohesion: 0.12
Nodes (17): ForbiddenError, UnauthorizedError, AppError, createHandler(), createHandlers(), wrap(), HandlerDeps, HttpContext (+9 more)

### Community 65 - "admin-panels.tsx"
Cohesion: 0.13
Nodes (14): instant, SettingsPage(), instant, UsersPage(), UserDto, ROLE_HELP, SettingsEditor(), SettingsForm() (+6 more)

### Community 67 - "types.ts"
Cohesion: 0.29
Nodes (5): im1Walkthroughs, im2Walkthroughs, Course, Lesson, semesters

### Community 68 - "deps.ts"
Cohesion: 0.33
Nodes (6): NoteDeps, Clock, EventPublisher, IdGenerator, TransactionManager, Handler

### Community 70 - "admin.ts"
Cohesion: 0.16
Nodes (10): canSee(), isAdminViewer(), Viewer, visible(), DirectoryUser, isAdmin(), parseRole(), Role (+2 more)

### Community 71 - "start"
Cohesion: 0.57
Nodes (7): start(), draw(), finish(), key(), locate(), move(), stop()

### Community 72 - "docs.controller.ts"
Cohesion: 0.20
Nodes (16): CreatePageInput, UpdatePageInput, PageViewDto, RevisionDto, SearchInput, Heading, DocsUseCases, content (+8 more)

### Community 74 - "notes.controller.ts"
Cohesion: 0.24
Nodes (5): createNotesController(), NotesUseCases, createNoteBody, updateNoteBody, Controller

### Community 81 - "notes/[id]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, PATCH, GET, POST, notesControllers

### Community 82 - "Architecture skeleton README (2026-12-21)"
Cohesion: 0.33
Nodes (7): Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files, Neon deploy notes (owner migrates), Shared kernel src/shared, Environments and Docker runbook

### Community 83 - "Public lessons and private Studio"
Cohesion: 0.29
Nodes (7): Docker database selection, One-command development setup, Owner setup, Private setup on a new Neon development branch, Public lessons and private Studio, Recovery, Verification

### Community 84 - "Public lessons and notes"
Cohesion: 0.40
Nodes (5): Approaches, Approved visual revision, Public lessons and notes, Reader and Studio, Stages and recovery

### Community 85 - "[...all]/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, authHandlers

## Knowledge Gaps
- **16 isolated node(s):** `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)`, `Claude subagents (planner, implementer, reviewer, tester, debugger)`, `Better Auth` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 410 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `drizzle-orm` connect `use-cases.ts` to `dependencies`, `drizzle-docs-repositories.ts`, `package.json`, `transfer-courses.mjs`, `drizzle-docs-repositories.int.test.ts`, `health.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `build()` (e.g. with `reportError()` and `coursePages()`) actually correct?**
  _`build()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `next`, `page.ts`, `auth/auth.ts`, `package.json`, `use-cases.ts`, `handler.ts`, `drizzle-docs-repositories.int.test.ts`, `subject.tsx`, `domain/errors.ts`, `container.ts`, `dto.ts`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `notes-panel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14333333333333334 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `admin-panels.tsx`, `docs/layout.tsx`, `[...slug]/page.tsx`, `block-editor.tsx`, `dependencies`, `package.json`, `docs/page.tsx`, `docs-frame.tsx`, `subject.tsx`, `page-editor.tsx`, `dto.ts`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._