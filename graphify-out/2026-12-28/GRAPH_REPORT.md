# Graph Report - notes  (2026-12-28)

## Corpus Check
- 245 files · ~94,839 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 3, .ico 1)

## Summary
- 1287 nodes · 3217 edges · 81 communities (55 shown, 26 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `63a96346`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- studio/layout.tsx
- Dev Docker Compose
- notes-panel.tsx
- domain/errors.ts
- Agent Setup & Architecture Docs
- react
- docs-frame.tsx
- auth/auth.ts
- AGENTS.md Operating Guide
- docs/page.tsx
- page.ts
- package.json
- TypeScript Config
- provision-owner.mjs
- setup.mjs
- npm Scripts
- PageRevision
- drizzle-docs-repositories.int.test.ts
- transfer-courses.mjs
- Boilerplate README
- createDocsController
- container.ts
- docsControllers
- catalog.ts
- page-editor.tsx
- lesson-catalog/README.md
- dto.ts
- blocks.ts
- .execute
- lessons/page.tsx
- next
- authoring.ts
- skeletons.tsx
- Docs CMS (dynamic documentation site)
- DrizzleUserDirectory
- FeedbackRepository
- block-editor.tsx
- notebook-home/README.md
- handlePublic
- drizzle-docs-repositories.ts
- use-cases.ts
- auth-panel.tsx
- Docs CMS: six design mockups (Phase 1)
- pages/[id]/route.ts
- docs/layout.tsx
- notes/[id]/route.ts
- teaching-notebook/README.md
- @tanstack/react-query
- pages/route.ts
- studio-organizer/README.md
- problem.ts
- Public library and Studio
- notebook-seo/README.md
- dto.ts
- open-book.tsx
- handler.ts
- drag-and-discovery/README.md
- course-import/README.md
- lesson-layout/README.md
- admin-panels.tsx
- php-foundations/README.md
- use-cases.ts
- scroll-controls/README.md
- docs/application/testing/in-memory.ts
- start
- docs.controller.ts
- subject-search/README.md
- docs/page.tsx
- studio-owl/README.md
- vitest
- night-reader/README.md
- subject-navigation/README.md
- seed-docs.ts
- course-transfer/README.md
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

## Communities (81 total, 26 thin omitted)

### Community 0 - "studio/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, StudioLayout(), StudioShell()

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (42): build, env_file, environment, healthcheck, image, init, ports, restart (+34 more)

### Community 2 - "notes-panel.tsx"
Cohesion: 0.16
Nodes (17): zustand@^5.1.0, zustand, ApiError, notesApi, Problem, request(), RFC-9457, errorText() (+9 more)

### Community 3 - "domain/errors.ts"
Cohesion: 0.14
Nodes (10): requireAdmin(), MAX_LINKS, parseSettings(), SiteSettings, text(), Actor, AppError, ConflictError (+2 more)

### Community 4 - "Agent Setup & Architecture Docs"
Cohesion: 0.05
Nodes (43): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files (+35 more)

### Community 5 - "react"
Cohesion: 0.18
Nodes (18): react, Article(), DocsPage(), generateMetadata(), metadataFor(), GET(), getArticle(), getPublicArticle (+10 more)

### Community 6 - "docs-frame.tsx"
Cohesion: 0.21
Nodes (14): NavLink, NotebookMark(), BackToTop(), Brand(), containsPath(), DocsFrame(), FrameProps, LibrarySearch() (+6 more)

### Community 7 - "auth/auth.ts"
Cohesion: 0.13
Nodes (19): server-only, GET, POST, GET(), authHandlers, reportError(), checkHealth(), Auth (+11 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "docs/page.tsx"
Cohesion: 0.29
Nodes (6): DEFAULT_SETTINGS, challengePages(), visit(), question(), NightOwl(), Discovery()

### Community 10 - "page.ts"
Cohesion: 0.05
Nodes (25): InMemoryPages, cleanSummary(), cleanTitle(), cleanVisibility(), PageCreated, PageDeleted, PagePublished, PageUpdated (+17 more)

### Community 11 - "package.json"
Cohesion: 0.09
Nodes (27): architecture, eslintConfig, FRAMEWORKS, devDependencies, drizzle-kit@^0.31.11, eslint@^10, eslint-config-next@16.5.3, tailwindcss@4.3.3 (+19 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "provision-owner.mjs"
Cohesion: 0.16
Nodes (10): better-auth@^1.7.31, pg@^8.23.1, zod@^4.6.7, better-auth, pg, zod, start(), main() (+2 more)

### Community 14 - "setup.mjs"
Cohesion: 0.23
Nodes (9): insertOwner(), main(), promptPassword(), readSetup(), setup(), SetupError, empty, fixture (+1 more)

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "PageRevision"
Cohesion: 0.19
Nodes (4): InMemoryRevisions, PageRevision, RevisionRepository, DrizzleRevisionRepository

### Community 17 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.10
Nodes (18): drizzle-orm, DrizzleCourseWriter, DrizzleSettingsRepository, id(), t0, t0, Row, notesTable (+10 more)

### Community 18 - "transfer-courses.mjs"
Cohesion: 0.24
Nodes (19): applyMigrations(), ask(), checkDestination(), connections(), describe(), endpoint(), inspectSchema(), main() (+11 more)

### Community 22 - "createDocsController"
Cohesion: 0.12
Nodes (16): createDocsController(), changeRole(), changeStatus(), createPage(), movePage(), updatePage(), updateSettings(), segmentsOf() (+8 more)

### Community 23 - "container.ts"
Cohesion: 0.09
Nodes (35): build(), Container, globalForContainer, ChangeUserRole, ListUsers, UpdateSiteSettings, ChangePageStatus, CreatePage (+27 more)

### Community 24 - "docsControllers"
Cohesion: 0.14
Nodes (12): POST, POST, GET, GET, POST, PATCH, GET, docsLazy() (+4 more)

### Community 25 - "catalog.ts"
Cohesion: 0.18
Nodes (11): coursePages(), add(), courses, im1, im1Walkthroughs, im2, im2Walkthroughs, ImportCourse (+3 more)

### Community 26 - "page-editor.tsx"
Cohesion: 0.20
Nodes (15): @tanstack/react-query@^5.108.9, @tanstack/react-query, EditPage(), instant, studioApi, BlockEditor, Editor(), PageEditor() (+7 more)

### Community 28 - "dto.ts"
Cohesion: 0.14
Nodes (19): StudioHome(), placement(), [math, algebra, x, y, geometry, art, paint, note], OrganizeDialog(), Task, destinations(), draft(), Kind (+11 more)

### Community 29 - "blocks.ts"
Cohesion: 0.05
Nodes (45): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), Verified later the same day (Docker app on :3000, fresh local DB), What was asked, What was built (+37 more)

### Community 30 - ".execute"
Cohesion: 0.31
Nodes (8): add(), main(), loadPage(), revisionOf(), slugTaken(), uniqueSlug(), toPageDto(), pathSegments()

### Community 31 - "lessons/page.tsx"
Cohesion: 0.19
Nodes (16): Catalog(), catalogInfo, generateMetadata(), LessonsPage(), CoverArt(), coverFor(), date, Entry (+8 more)

### Community 32 - "next"
Cohesion: 0.16
Nodes (11): nextConfig, next, GET(), GET(), home, library, origin, Publication (+3 more)

### Community 33 - "authoring.ts"
Cohesion: 0.14
Nodes (17): available(), readingSource(), toNavDto(), PublicDocEntry, viewerOf(), pageId(), buildTree(), bySiblingOrder() (+9 more)

### Community 34 - "skeletons.tsx"
Cohesion: 0.31
Nodes (10): SearchResultDto, flatten(), SearchPalette(), FrameSkeleton(), LessonSkeleton(), LibrarySkeleton(), Lines(), RouteSkeleton() (+2 more)

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 36 - "DrizzleUserDirectory"
Cohesion: 0.11
Nodes (3): InMemoryUsers, UserDirectory, DrizzleUserDirectory

### Community 37 - "FeedbackRepository"
Cohesion: 0.22
Nodes (4): InMemoryFeedback, FeedbackEntry, FeedbackRepository, DrizzleFeedbackRepository

### Community 38 - "block-editor.tsx"
Cohesion: 0.11
Nodes (18): dependencies, @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, next@16.5.3, react@19.3.1 (+10 more)

### Community 41 - "handlePublic"
Cohesion: 0.16
Nodes (10): POST, GET, GET, GET, GET, GET, PUT, GET (+2 more)

### Community 42 - "drizzle-docs-repositories.ts"
Cohesion: 0.27
Nodes (7): docsFeedback, docsPageRevisions, docsPages, docsSettings, DrizzlePageSearch, escapeLike(), PageRow

### Community 43 - "use-cases.ts"
Cohesion: 0.05
Nodes (33): loadOwnedNote(), NoteDto, toNoteDto(), InMemoryNoteRepository, CreateNote, DeleteNote, GetNote, ListMyNotes (+25 more)

### Community 44 - "auth-panel.tsx"
Cohesion: 0.36
Nodes (4): metadata, NotesTracer(), authClient, AuthGate()

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 47 - "pages/[id]/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, GET, PATCH

### Community 48 - "docs/layout.tsx"
Cohesion: 0.24
Nodes (6): Chrome(), DocsLayout(), body, code, fontClasses, ui

### Community 49 - "notes/[id]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, PATCH, GET, POST, notesControllers

### Community 51 - "@tanstack/react-query"
Cohesion: 0.22
Nodes (8): @tanstack/react-query-devtools@^5.108.9, @tanstack/react-query-devtools, geistMono, geistSans, metadata, RootLayout(), viewport, Providers()

### Community 55 - "problem.ts"
Cohesion: 0.33
Nodes (6): ErrorKind, ValidationIssue, ProblemDetails, STATUS, TITLE, RFC-9457

### Community 56 - "Public library and Studio"
Cohesion: 0.50
Nodes (3): Evidence, Public library and Studio, Recovery

### Community 58 - "dto.ts"
Cohesion: 0.16
Nodes (15): UserDto, CourseWriter, NavDto, PageDto, PageViewDto, toRevisionDto(), Block, Heading (+7 more)

### Community 60 - "handler.ts"
Cohesion: 0.12
Nodes (17): ForbiddenError, UnauthorizedError, Controller, createHandler(), createHandlers(), wrap(), HandlerDeps, HttpContext (+9 more)

### Community 65 - "admin-panels.tsx"
Cohesion: 0.24
Nodes (8): instant, SettingsPage(), instant, UsersPage(), ROLE_HELP, SettingsEditor(), SettingsForm(), UsersTable()

### Community 68 - "use-cases.ts"
Cohesion: 0.17
Nodes (12): deps(), makeDocsDeps(), FixedClock, makeDeps(), PassthroughTransaction, RecordingPublisher, SequenceIds, NoteDeps (+4 more)

### Community 70 - "docs/application/testing/in-memory.ts"
Cohesion: 0.14
Nodes (15): Bundle, InMemorySearch, InMemorySettings, canSee(), isAdminViewer(), Viewer, visible(), DirectoryUser (+7 more)

### Community 71 - "start"
Cohesion: 0.57
Nodes (7): start(), draw(), finish(), key(), locate(), move(), stop()

### Community 72 - "docs.controller.ts"
Cohesion: 0.29
Nodes (10): SearchInput, content, createPageBody, feedbackBody, moveBody, roleBody, searchParams, settingsBody (+2 more)

### Community 75 - "docs/page.tsx"
Cohesion: 0.33
Nodes (7): DocsHome(), metadata, Notebook(), JsonLd(), importCourse(), instant, getCurrentActor

### Community 83 - "seed-docs.ts"
Cohesion: 0.18
Nodes (9): actor, create, ctx, deps, publish, Handler, InProcessEventPublisher, systemClock (+1 more)

## Knowledge Gaps
- **16 isolated node(s):** `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)`, `Claude subagents (planner, implementer, reviewer, tester, debugger)`, `Better Auth` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 406 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `drizzle-orm` connect `drizzle-docs-repositories.int.test.ts` to `block-editor.tsx`, `auth/auth.ts`, `drizzle-docs-repositories.ts`, `package.json`, `provision-owner.mjs`, `transfer-courses.mjs`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `build()` (e.g. with `reportError()` and `coursePages()`) actually correct?**
  _`build()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `studio/layout.tsx`, `admin-panels.tsx`, `skeletons.tsx`, `block-editor.tsx`, `docs-frame.tsx`, `docs/page.tsx`, `docs/page.tsx`, `package.json`, `auth-panel.tsx`, `docs/layout.tsx`, `@tanstack/react-query`, `page-editor.tsx`, `open-book.tsx`, `dto.ts`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `domain/errors.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14204545454545456 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `next`, `authoring.ts`, `domain/errors.ts`, `auth/auth.ts`, `docs/page.tsx`, `page.ts`, `package.json`, `use-cases.ts`, `handler.ts`, `drizzle-docs-repositories.int.test.ts`, `container.ts`, `catalog.ts`, `dto.ts`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._