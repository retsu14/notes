# Graph Report - notes  (2026-12-29)

## Corpus Check
- 267 files · ~125,715 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 3, .ico 1)

## Summary
- 1346 nodes · 3344 edges · 90 communities (59 shown, 31 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 74 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `518af5a9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- use-cases.ts
- Dev Docker Compose
- notes-panel.tsx
- [...slug]/page.tsx
- Agent setup README (2026-12-21)
- .create
- DocsDeps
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
- authoring.ts
- running-notebook.md
- domain/errors.ts
- build
- http.ts
- (information)/layout.tsx
- PageManager
- lesson-catalog/README.md
- dto.ts
- blocks.ts
- catalog.ts
- lessons/page.tsx
- next
- page-editor.tsx
- docs/layout.tsx
- Docs CMS (dynamic documentation site)
- docs/application/testing/in-memory.ts
- page.ts
- block-editor.tsx
- notebook-home/README.md
- drizzle-docs-repositories.int.test.ts
- seed-docs.ts
- Note
- eslint.config.mjs
- Docs CMS: six design mockups (Phase 1)
- site-settings.ts
- DrizzleUserDirectory
- docs/page.tsx
- teaching-notebook/README.md
- drizzle-docs-repositories.ts
- DrizzlePageRepository
- studio-organizer/README.md
- drizzle-docs-repositories.int.test.ts
- Public library and Studio
- notebook-seo/README.md
- ADR 0001: Clean Architecture + DDD, API-first
- Architecture: Clean Architecture + DDD
- docs/page.tsx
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
- vitest
- subject-search/README.md
- dropdowns/README.md
- DbContext
- studio-owl/README.md
- NightOwl
- night-reader/README.md
- drop.test.ts
- subject-navigation/README.md
- InMemoryPages
- Architecture skeleton README (2026-12-21)
- Public lessons and private Studio
- Public lessons and notes
- Public notices and app installation
- Classroom lessons
- teaching-courses/README.md
- not-found/README.md

## God Nodes (most connected - your core abstractions)
1. `Actor` - 43 edges
2. `build()` - 42 edges
3. `DocsDeps` - 41 edges
4. `next` - 32 edges
5. `Page` - 31 edges
6. `react` - 31 edges
7. `Note` - 27 edges
8. `UseCase` - 27 edges
9. `ValidationError` - 26 edges
10. `PageId` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Cause of a bug found on the way` --references--> `blocksToMarkdown()`  [INFERRED]
  docs/2026-12-21/docs-cms/README.md → src/modules/docs/domain/blocks.ts
- `Hard rules (ask before delete, git, secrets)` --semantically_similar_to--> `Guardrails`  [INFERRED] [semantically similar]
  AGENTS.md → docs/agents/guardrails.md
- `body()` --calls--> `markdownToBlocks()`  [EXTRACTED]
  scripts/seed-docs.ts → src/modules/docs/domain/markdown-import.ts
- `README (create-next-app boilerplate)` --references--> `Architecture: Clean Architecture + DDD`  [EXTRACTED]
  README.md → docs/architecture/README.md
- `Agent roles and model tiers` --references--> `planner agent`  [EXTRACTED]
  AGENTS.md → .claude/agents/planner.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Planner-implementer-reviewer-tester-debugger role set** — claude_agents_planner, claude_agents_implementer, claude_agents_reviewer, claude_agents_tester, claude_agents_debugger [EXTRACTED 1.00]
- **Agent operating docs (SOP, heuristics, runbooks, rollback)** — docs_agents_sop, docs_agents_heuristics, docs_agents_runbooks, docs_agents_rollback [INFERRED 0.85]
- **Agent safety rules set** — agents_hard_rules, docs_agents_guardrails, docs_agents_guardrails_subagent_safety_block, docs_agents_guardrails_delete_policy, docs_agents_guardrails_database_rule [INFERRED 0.85]
- **Clean Architecture layering decisions** — docs_architecture_readme_layers, docs_architecture_readme_dependency_rule, docs_architecture_readme_composition_root, docs_architecture_adr_0001_clean_architecture_ddd_module_per_context [INFERRED 0.85]

## Communities (90 total, 31 thin omitted)

### Community 0 - "use-cases.ts"
Cohesion: 0.15
Nodes (16): deps(), makeDocsDeps(), FixedClock, makeDeps(), PassthroughTransaction, RecordingPublisher, SequenceIds, NoteDeps (+8 more)

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (42): build, env_file, environment, healthcheck, image, init, ports, restart (+34 more)

### Community 2 - "notes-panel.tsx"
Cohesion: 0.14
Nodes (18): metadata, NotesTracer(), ApiError, notesApi, Problem, request(), RFC-9457, errorText() (+10 more)

### Community 3 - "[...slug]/page.tsx"
Cohesion: 0.19
Nodes (16): Article(), DocsPage(), generateMetadata(), JsonLd(), getArticle(), getPublicArticle, readArticle(), lesson() (+8 more)

### Community 4 - "Agent setup README (2026-12-21)"
Cohesion: 0.23
Nodes (10): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Heuristics: decision rules, Which skill to use, Rollback levels, SOP: standard steps per task type (+2 more)

### Community 5 - ".create"
Cohesion: 0.26
Nodes (8): blocksToText(), parseBlocks(), walk(), cleanSummary(), cleanTitle(), cleanVisibility(), make(), make()

### Community 6 - "DocsDeps"
Cohesion: 0.10
Nodes (3): Bundle, ImportCourse, DocsDeps

### Community 7 - "auth/auth.ts"
Cohesion: 0.16
Nodes (16): server-only, GET, POST, authHandlers, Auth, createAuth(), getActorFromHeaders(), getActorFromRequest() (+8 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, better-auth@^1.7.31, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, next@16.5.3, react@19.3.1, react-dom@19.3.1, server-only@^0.0.1 (+6 more)

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, drizzle-kit@^0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @tanstack/react-query-devtools@^5.108.9, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19 (+14 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "transfer-courses.mjs"
Cohesion: 0.09
Nodes (37): pg@^8.23.1, better-auth, pg, start(), main(), ownerSql(), insertOwner(), main() (+29 more)

### Community 14 - "catalog.test.ts"
Cohesion: 0.14
Nodes (19): Container, globalForContainer, courses, databases, frontend, im1, im1Walkthroughs, im2 (+11 more)

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "import-course.ts"
Cohesion: 0.27
Nodes (3): InMemoryRevisions, PageRevision, DrizzleRevisionRepository

### Community 17 - "docs-frame.tsx"
Cohesion: 0.24
Nodes (13): NavLink, BackToTop(), Brand(), containsPath(), DocsFrame(), FrameProps, LibrarySearch(), NavItem() (+5 more)

### Community 18 - "authoring.ts"
Cohesion: 0.06
Nodes (61): UserDto, CreatePageInput, loadPage(), revisionOf(), slugTaken(), uniqueSlug(), UpdatePageInput, CourseWriter (+53 more)

### Community 19 - "running-notebook.md"
Cohesion: 0.33
Nodes (6): Checks, Copy IM1 and IM2 from development, Create the first production Studio owner, Production setup, Run locally with Docker, Running Notebook

### Community 22 - "domain/errors.ts"
Cohesion: 0.05
Nodes (42): zod@^4.6.7, zod, createDocsController(), changeRole(), changeStatus(), createPage(), movePage(), updatePage() (+34 more)

### Community 23 - "build"
Cohesion: 0.10
Nodes (28): build(), ChangeUserRole, ListUsers, UpdateSiteSettings, ChangePageStatus, CreatePage, DeletePage, GetPageForEditing (+20 more)

### Community 24 - "http.ts"
Cohesion: 0.06
Nodes (40): GET(), POST, GET, GET, GET, POST, POST, GET (+32 more)

### Community 25 - "(information)/layout.tsx"
Cohesion: 0.20
Nodes (7): InformationLayout(), metadata, metadata, InstallNotebook(), NotebookMark(), contactUrl, SiteFooter()

### Community 28 - "dto.ts"
Cohesion: 0.26
Nodes (12): OrganizeDialog(), Task, destinations(), draft(), Kind, kinds, outline(), walk() (+4 more)

### Community 29 - "blocks.ts"
Cohesion: 0.06
Nodes (40): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), Verified later the same day (Docker app on :3000, fresh local DB), What was asked, What was built (+32 more)

### Community 30 - "catalog.ts"
Cohesion: 0.21
Nodes (6): available(), Lesson, ID, T0, T1, Brand

### Community 31 - "lessons/page.tsx"
Cohesion: 0.17
Nodes (18): Catalog(), catalogInfo, generateMetadata(), LessonsPage(), metadataFor(), semesters, CoverArt(), coverFor() (+10 more)

### Community 32 - "next"
Cohesion: 0.17
Nodes (8): nextConfig, next, home, library, origin, Publication, structuredData(), GET()

### Community 33 - "page-editor.tsx"
Cohesion: 0.24
Nodes (12): EditPage(), instant, BlockEditor, Editor(), PageEditor(), Save, Inner(), Icon() (+4 more)

### Community 34 - "docs/layout.tsx"
Cohesion: 0.27
Nodes (6): Chrome(), DocsLayout(), importCourse(), instant, StudioHome(), getCurrentActor

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 36 - "docs/application/testing/in-memory.ts"
Cohesion: 0.08
Nodes (17): InMemoryFeedback, InMemorySearch, InMemorySettings, InMemoryUsers, DirectoryUser, FeedbackEntry, FeedbackRepository, PageRepository (+9 more)

### Community 37 - "page.ts"
Cohesion: 0.22
Nodes (5): PAGE_STATUSES, SUMMARY_MAX, TITLE_MAX, VISIBILITIES, Slug

### Community 38 - "block-editor.tsx"
Cohesion: 0.18
Nodes (9): @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, @blocknote/core, @blocknote/mantine, @blocknote/react, createCallout, KINDS (+1 more)

### Community 41 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.25
Nodes (6): id(), t0, account, session, user, verification

### Community 42 - "seed-docs.ts"
Cohesion: 0.18
Nodes (9): actor, add(), body(), create, ctx, deps, main(), publish (+1 more)

### Community 43 - "Note"
Cohesion: 0.06
Nodes (27): RESERVED, SLUG_MAX, loadOwnedNote(), NoteDto, toNoteDto(), InMemoryNoteRepository, Body, BODY_MAX (+19 more)

### Community 44 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (7): architecture, eslintConfig, FRAMEWORKS, eslint@^10, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 47 - "site-settings.ts"
Cohesion: 0.24
Nodes (5): DEFAULT_SETTINGS, MAX_LINKS, parseSettings(), text(), DrizzleSettingsRepository

### Community 49 - "docs/page.tsx"
Cohesion: 0.31
Nodes (10): SearchResultDto, flatten(), SearchPalette(), FrameSkeleton(), LessonSkeleton(), LibrarySkeleton(), Lines(), RouteSkeleton() (+2 more)

### Community 51 - "drizzle-docs-repositories.ts"
Cohesion: 0.39
Nodes (6): docsFeedback, docsPageRevisions, docsPages, docsSettings, escapeLike(), PageRow

### Community 55 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.21
Nodes (9): drizzle-orm, t0, Row, notesTable, createDb(), Database, assertLocalDatabase(), isNeonUrl() (+1 more)

### Community 56 - "Public library and Studio"
Cohesion: 0.50
Nodes (3): Evidence, Public library and Studio, Recovery

### Community 58 - "ADR 0001: Clean Architecture + DDD, API-first"
Cohesion: 0.20
Nodes (6): notes module (removable tracer bullet), ADR 0001: Clean Architecture + DDD, API-first, Drizzle ORM persistence behind repository interfaces, Composition root (src/composition/container.ts), Layers: domain, application, infrastructure, presentation, REST request flow (route, handle, controller, use case)

### Community 59 - "Architecture: Clean Architecture + DDD"
Cohesion: 0.21
Nodes (10): Copy the IM1 and IM2 Studio snapshot, Studio owner SQL and reader navigation, Runbooks, Database runbook (local Docker only, Neon off-limits to agents), Architecture: Clean Architecture + DDD, Aggregate as consistency boundary, Client state split: TanStack Query vs Zustand, Database safety (local Docker only) (+2 more)

### Community 60 - "docs/page.tsx"
Cohesion: 0.28
Nodes (7): DocsHome(), metadata, Notebook(), challengePages(), visit(), question(), Discovery()

### Community 65 - "admin-panels.tsx"
Cohesion: 0.18
Nodes (11): @tanstack/react-query@^5.108.9, @tanstack/react-query, instant, SettingsPage(), instant, UsersPage(), ROLE_HELP, SettingsEditor() (+3 more)

### Community 67 - "react"
Cohesion: 0.20
Nodes (6): react, metadata, StudioLayout(), OpenBook(), StudioShell(), authClient

### Community 68 - "page.ts"
Cohesion: 0.19
Nodes (8): PageCreated, PageDeleted, PagePublished, PageUpdated, PageId, DomainEvent, AggregateRoot, Entity

### Community 70 - "app/layout.tsx"
Cohesion: 0.17
Nodes (9): geistMono, geistSans, metadata, RootLayout(), viewport, Providers(), InstallContext, InstallPrompt (+1 more)

### Community 71 - "start"
Cohesion: 0.57
Nodes (7): start(), draw(), finish(), key(), locate(), move(), stop()

### Community 77 - "NightOwl"
Cohesion: 0.21
Nodes (7): metadata, NotFound(), body, code, fontClasses, ui, NightOwl()

### Community 79 - "drop.test.ts"
Cohesion: 0.31
Nodes (5): placement(), [math, algebra, x, y, geometry, art, paint, note], Preview, Target, useOutlineDrag()

### Community 82 - "Architecture skeleton README (2026-12-21)"
Cohesion: 0.29
Nodes (8): Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files, Neon deploy notes (owner migrates), Shared kernel src/shared, Environments and Docker runbook, Context: architecture skeleton for notes

### Community 83 - "Public lessons and private Studio"
Cohesion: 0.29
Nodes (7): Docker database selection, One-command development setup, Owner setup, Private setup on a new Neon development branch, Public lessons and private Studio, Recovery, Verification

### Community 84 - "Public lessons and notes"
Cohesion: 0.29
Nodes (5): Approaches, Approved visual revision, Public lessons and notes, Reader and Studio, Stages and recovery

### Community 85 - "Public notices and app installation"
Cohesion: 0.50
Nodes (3): Public notices and app installation, Recovery, Verification

### Community 86 - "Classroom lessons"
Cohesion: 0.40
Nodes (4): Checks, Classroom lessons, Import the three new subjects on production, Recovery

## Knowledge Gaps
- **15 isolated node(s):** `RFC-9457`, `RFC-9457`, `Claude subagents (planner, implementer, reviewer, tester, debugger)`, `Definition of done`, `Drizzle ORM persistence behind repository interfaces` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 431 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-panels.tsx`, `docs/layout.tsx`, `[...slug]/page.tsx`, `page-editor.tsx`, `app/layout.tsx`, `auth/auth.ts`, `block-editor.tsx`, `dependencies`, `package.json`, `dto.ts`, `drop.test.ts`, `docs-frame.tsx`, `docs/page.tsx`, `(information)/layout.tsx`, `docs/page.tsx`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `build()` (e.g. with `reportError()` and `coursePages()`) actually correct?**
  _`build()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-9457`, `RFC-9457`, `Claude subagents (planner, implementer, reviewer, tester, debugger)` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `use-cases.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14814814814814814 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `page-editor.tsx`, `docs/layout.tsx`, `[...slug]/page.tsx`, `react`, `app/layout.tsx`, `auth/auth.ts`, `dependencies`, `package.json`, `NightOwl`, `dto.ts`, `docs-frame.tsx`, `docs/page.tsx`, `(information)/layout.tsx`, `docs/page.tsx`, `lessons/page.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `next`, `auth/auth.ts`, `drizzle-docs-repositories.int.test.ts`, `package.json`, `Note`, `dto.ts`, `catalog.test.ts`, `site-settings.ts`, `drop.test.ts`, `authoring.ts`, `drizzle-docs-repositories.int.test.ts`, `domain/errors.ts`, `build`, `docs/page.tsx`, `blocks.ts`, `catalog.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._