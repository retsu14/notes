# Graph Report - notes  (2026-12-29)

## Corpus Check
- 255 files · ~123,367 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 3, .ico 1)

## Summary
- 1313 nodes · 3286 edges · 82 communities (58 shown, 24 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 72 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03347eb4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- catalog.test.ts
- Dev Docker Compose
- notes-panel.tsx
- [...slug]/page.tsx
- Agent setup README (2026-12-21)
- .field
- use-cases.ts
- seed-docs.ts
- AGENTS.md Operating Guide
- dependencies
- Page
- package.json
- TypeScript Config
- transfer-courses.mjs
- InMemoryUsers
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
- docs.controller.ts
- lessons/page.tsx
- next
- authoring.ts
- docs/layout.tsx
- Docs CMS (dynamic documentation site)
- drizzle-docs-repositories.ts
- note.ts
- block-editor.tsx
- notebook-home/README.md
- pageId
- health.ts
- Note
- eslint.config.mjs
- Docs CMS: six design mockups (Phase 1)
- notes/application/use-cases.test.ts
- open-book.tsx
- docs/page.tsx
- teaching-notebook/README.md
- InMemorySearch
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
- react
- page.ts
- scroll-controls/README.md
- start
- subject-search/README.md
- drizzle-docs-repositories.int.test.ts
- studio-owl/README.md
- vitest
- night-reader/README.md
- subject-navigation/README.md
- Architecture skeleton README (2026-12-21)
- Public lessons and private Studio
- Public lessons and notes
- Classroom lessons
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

## Communities (82 total, 24 thin omitted)

### Community 0 - "catalog.test.ts"
Cohesion: 0.18
Nodes (12): courses, deps(), databases, frontend, im1, im1Walkthroughs, im2, im2Walkthroughs (+4 more)

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (42): build, env_file, environment, healthcheck, image, init, ports, restart (+34 more)

### Community 2 - "notes-panel.tsx"
Cohesion: 0.18
Nodes (15): ApiError, notesApi, Problem, request(), RFC-9457, errorText(), NotesPanel(), notesKeys (+7 more)

### Community 3 - "[...slug]/page.tsx"
Cohesion: 0.22
Nodes (13): Article(), DocsPage(), generateMetadata(), GET(), getArticle(), getPublicArticle, readArticle(), lesson() (+5 more)

### Community 4 - "Agent setup README (2026-12-21)"
Cohesion: 0.23
Nodes (10): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Heuristics: decision rules, Which skill to use, Rollback levels, SOP: standard steps per task type (+2 more)

### Community 5 - ".field"
Cohesion: 0.24
Nodes (8): parseBlocks(), walk(), cleanSummary(), cleanTitle(), cleanVisibility(), make(), make(), segmentsOf()

### Community 6 - "use-cases.ts"
Cohesion: 0.15
Nodes (12): makeDocsDeps(), FixedClock, makeDeps(), PassthroughTransaction, RecordingPublisher, SequenceIds, NoteDeps, Clock (+4 more)

### Community 7 - "seed-docs.ts"
Cohesion: 0.05
Nodes (33): server-only, actor, add(), body(), create, ctx, deps, main() (+25 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, better-auth@^1.7.31, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, next@16.5.3, pg@^8.23.1, react@19.3.1, react-dom@19.3.1 (+8 more)

### Community 10 - "Page"
Cohesion: 0.10
Nodes (3): InMemoryPages, Page, toPage()

### Community 11 - "package.json"
Cohesion: 0.11
Nodes (23): devDependencies, drizzle-kit@^0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @tanstack/react-query-devtools@^5.108.9, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19 (+15 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "transfer-courses.mjs"
Cohesion: 0.09
Nodes (37): better-auth, pg, zod, start(), main(), ownerSql(), insertOwner(), main() (+29 more)

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "import-course.ts"
Cohesion: 0.19
Nodes (4): CourseWriter, InMemoryRevisions, PageRevision, DrizzleRevisionRepository

### Community 17 - "docs-frame.tsx"
Cohesion: 0.23
Nodes (13): NavLink, NotebookMark(), BackToTop(), Brand(), containsPath(), DocsFrame(), FrameProps, LibrarySearch() (+5 more)

### Community 18 - "reading.ts"
Cohesion: 0.14
Nodes (19): available(), readingSource(), canSee(), isAdminViewer(), Viewer, viewerOf(), buildTree(), bySiblingOrder() (+11 more)

### Community 19 - "running-notebook.md"
Cohesion: 0.33
Nodes (6): Checks, Copy IM1 and IM2 from development, Create the first production Studio owner, Production setup, Run locally with Docker, Running Notebook

### Community 22 - "docs.controller.ts"
Cohesion: 0.13
Nodes (15): createDocsController(), changeRole(), changeStatus(), createPage(), movePage(), updatePage(), updateSettings(), createNotesController() (+7 more)

### Community 23 - "container.ts"
Cohesion: 0.08
Nodes (34): build(), Container, globalForContainer, ChangeUserRole, ListUsers, UpdateSiteSettings, ChangePageStatus, CreatePage (+26 more)

### Community 24 - "http.ts"
Cohesion: 0.07
Nodes (30): POST, GET, GET, GET, POST, POST, GET, GET (+22 more)

### Community 25 - "drizzle-note-repository.int.test.ts"
Cohesion: 0.19
Nodes (7): drizzle-orm, DrizzleNoteRepository, t0, Row, toDomain(), notesTable, Database

### Community 26 - "page-editor.tsx"
Cohesion: 0.24
Nodes (12): EditPage(), instant, BlockEditor, Editor(), PageEditor(), Save, Inner(), Icon() (+4 more)

### Community 28 - "dto.ts"
Cohesion: 0.25
Nodes (13): slugify(), OrganizeDialog(), Task, destinations(), draft(), Kind, kinds, outline() (+5 more)

### Community 29 - "blocks.ts"
Cohesion: 0.07
Nodes (36): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), Verified later the same day (Docker app on :3000, fresh local DB), What was asked, What was built (+28 more)

### Community 30 - "docs.controller.ts"
Cohesion: 0.12
Nodes (27): CreatePageInput, UpdatePageInput, NavDto, PageDto, PageViewDto, RevisionDto, SearchInput, SearchResultDto (+19 more)

### Community 31 - "lessons/page.tsx"
Cohesion: 0.18
Nodes (18): Catalog(), catalogInfo, generateMetadata(), LessonsPage(), metadataFor(), CoverArt(), coverFor(), date (+10 more)

### Community 32 - "next"
Cohesion: 0.10
Nodes (20): nextConfig, next, geistMono, geistSans, metadata, RootLayout(), viewport, GET() (+12 more)

### Community 33 - "authoring.ts"
Cohesion: 0.18
Nodes (13): loadPage(), revisionOf(), slugTaken(), uniqueSlug(), ImportCourse, requireAdmin(), toNavDto(), toPageDto() (+5 more)

### Community 34 - "docs/layout.tsx"
Cohesion: 0.13
Nodes (11): Chrome(), DocsLayout(), importCourse(), instant, StudioHome(), getCurrentActor, body, code (+3 more)

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 36 - "drizzle-docs-repositories.ts"
Cohesion: 0.08
Nodes (25): UserDto, InMemoryFeedback, InMemorySettings, DirectoryUser, FeedbackEntry, FeedbackRepository, PageRepository, PageSearch (+17 more)

### Community 37 - "note.ts"
Cohesion: 0.27
Nodes (11): loadOwnedNote(), NoteCreated, NoteDeleted, NoteUpdated, NoteId, noteId(), NoteSnapshot, id (+3 more)

### Community 38 - "block-editor.tsx"
Cohesion: 0.18
Nodes (9): @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, @blocknote/core, @blocknote/mantine, @blocknote/react, createCallout, KINDS (+1 more)

### Community 41 - "pageId"
Cohesion: 0.18
Nodes (6): pageId(), ID, T0, T1, id(), Brand

### Community 42 - "health.ts"
Cohesion: 0.70
Nodes (3): GET(), reportError(), checkHealth()

### Community 43 - "Note"
Cohesion: 0.10
Nodes (7): InMemoryNoteRepository, Body, Note, NoteRepository, make(), Title, make()

### Community 44 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (7): architecture, eslintConfig, FRAMEWORKS, eslint@^10, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 47 - "notes/application/use-cases.test.ts"
Cohesion: 0.13
Nodes (11): NoteDto, toNoteDto(), CreateNote, DeleteNote, GetNote, ListMyNotes, alice, bob (+3 more)

### Community 49 - "docs/page.tsx"
Cohesion: 0.35
Nodes (9): flatten(), SearchPalette(), FrameSkeleton(), LessonSkeleton(), LibrarySkeleton(), Lines(), RouteSkeleton(), SearchSkeleton() (+1 more)

### Community 52 - "subject.tsx"
Cohesion: 0.22
Nodes (9): DocsHome(), metadata, Notebook(), JsonLd(), challengePages(), visit(), question(), NightOwl() (+1 more)

### Community 55 - "drop.test.ts"
Cohesion: 0.31
Nodes (5): placement(), [math, algebra, x, y, geometry, art, paint, note], Preview, Target, useOutlineDrag()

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
Cohesion: 0.06
Nodes (33): DEFAULT_SETTINGS, MAX_LINKS, parseSettings(), text(), RESERVED, Slug, SLUG_MAX, BODY_MAX (+25 more)

### Community 65 - "admin-panels.tsx"
Cohesion: 0.18
Nodes (11): @tanstack/react-query@^5.108.9, @tanstack/react-query, instant, SettingsPage(), instant, UsersPage(), ROLE_HELP, SettingsEditor() (+3 more)

### Community 67 - "react"
Cohesion: 0.21
Nodes (8): react, metadata, NotesTracer(), metadata, StudioLayout(), StudioShell(), authClient, AuthGate()

### Community 68 - "page.ts"
Cohesion: 0.20
Nodes (12): PageCreated, PageDeleted, PagePublished, PageUpdated, PageId, PAGE_STATUSES, SUMMARY_MAX, TITLE_MAX (+4 more)

### Community 71 - "start"
Cohesion: 0.57
Nodes (7): start(), draw(), finish(), key(), locate(), move(), stop()

### Community 74 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.15
Nodes (6): DrizzlePageRepository, t0, account, session, user, verification

### Community 77 - "vitest"
Cohesion: 0.22
Nodes (8): vitest, coursePages(), add(), InlineText, cells(), markdownToBlocks(), nextId(), parseInline()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 413 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `next`, `catalog.test.ts`, `note.ts`, `seed-docs.ts`, `pageId`, `drizzle-docs-repositories.int.test.ts`, `package.json`, `dto.ts`, `notes/application/use-cases.test.ts`, `reading.ts`, `subject.tsx`, `drop.test.ts`, `container.ts`, `drizzle-note-repository.int.test.ts`, `handler.ts`, `blocks.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `build()` (e.g. with `reportError()` and `coursePages()`) actually correct?**
  _`build()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-9457`, `RFC-9457`, `Claude subagents (planner, implementer, reviewer, tester, debugger)` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `drizzle-note-repository.int.test.ts` to `drizzle-docs-repositories.ts`, `seed-docs.ts`, `dependencies`, `health.ts`, `package.json`, `drizzle-docs-repositories.int.test.ts`, `transfer-courses.mjs`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `seed-docs.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05254237288135593 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `docs/layout.tsx`, `[...slug]/page.tsx`, `react`, `seed-docs.ts`, `dependencies`, `package.json`, `docs-frame.tsx`, `docs/page.tsx`, `subject.tsx`, `page-editor.tsx`, `dto.ts`, `lessons/page.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._