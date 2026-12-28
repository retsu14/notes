# Graph Report - notes  (2026-12-27)

## Corpus Check
- 183 files · ~49,146 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 3, .ico 1)

## Summary
- 1092 nodes · 2618 edges · 52 communities (42 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `07fbb1ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Dev Docker Compose
- createDocsController
- Note
- Agent Setup & Architecture Docs
- domain/errors.ts
- admin-panels.tsx
- Client API & Notes Page
- AGENTS.md Operating Guide
- Prod Docker Compose
- container.ts
- Dev Dependencies
- TypeScript Config
- Runtime Dependencies
- dto.ts
- npm Scripts
- ESLint Layer Rules
- use-cases.ts
- auth/auth.ts
- Boilerplate README
- docs.controller.ts
- authoring.ts
- docsControllers
- DomainEvent
- drizzle-docs-repositories.ts
- provision-owner.mjs
- note.test.ts
- docs/application/testing/in-memory.ts
- page.ts
- blocks.ts
- setup.mjs
- Page
- drizzle-docs-repositories.int.test.ts
- Docs CMS (dynamic documentation site)
- .field
- admin.ts
- Dynamic documentation site (CMS)
- page-id.ts
- DrizzlePageRepository
- PageManager
- RevisionRepository
- application/ports.ts
- InMemoryPages
- Docs CMS: six design mockups (Phase 1)
- setup.test.mjs
- DbContext
- PageRepository
- SiteSettings

## God Nodes (most connected - your core abstractions)
1. `Actor` - 40 edges
2. `build()` - 39 edges
3. `DocsDeps` - 37 edges
4. `Page` - 28 edges
5. `Note` - 27 edges
6. `UseCase` - 27 edges
7. `ValidationError` - 26 edges
8. `PageId` - 24 edges
9. `NoteId` - 22 edges
10. `NotFoundError` - 21 edges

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

## Communities (52 total, 10 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (42): nextConfig, @tanstack/react-query-devtools@^5.108.9, next, react, @tanstack/react-query-devtools, Chrome(), DocsLayout(), date (+34 more)

### Community 1 - "Dev Docker Compose"
Cohesion: 0.07
Nodes (29): build, env_file, environment, healthcheck, image, init, ports, restart (+21 more)

### Community 2 - "createDocsController"
Cohesion: 0.13
Nodes (15): createDocsController(), changeRole(), changeStatus(), createPage(), movePage(), updatePage(), updateSettings(), createNotesController() (+7 more)

### Community 3 - "Note"
Cohesion: 0.10
Nodes (6): InMemoryNoteRepository, Body, Note, NoteRepository, DrizzleNoteRepository, toDomain()

### Community 4 - "Agent Setup & Architecture Docs"
Cohesion: 0.05
Nodes (43): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files (+35 more)

### Community 5 - "domain/errors.ts"
Cohesion: 0.06
Nodes (33): vitest, walk(), sample, RESERVED, Slug, SLUG_MAX, slugify(), BODY_MAX (+25 more)

### Community 6 - "admin-panels.tsx"
Cohesion: 0.22
Nodes (9): @tanstack/react-query, instant, SettingsPage(), instant, UsersPage(), ROLE_HELP, SettingsEditor(), SettingsForm() (+1 more)

### Community 7 - "Client API & Notes Page"
Cohesion: 0.18
Nodes (15): ApiError, notesApi, Problem, request(), RFC-9457, errorText(), NotesPanel(), notesKeys (+7 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "Prod Docker Compose"
Cohesion: 0.09
Nodes (22): build, env_file, environment, healthcheck, image, init, ports, restart (+14 more)

### Community 10 - "container.ts"
Cohesion: 0.06
Nodes (43): build(), Container, globalForContainer, ChangeUserRole, ListUsers, UpdateSiteSettings, ChangePageStatus, CreatePage (+35 more)

### Community 11 - "Dev Dependencies"
Cohesion: 0.12
Nodes (23): devDependencies, drizzle-kit@^0.31.11, eslint@^10, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19 (+15 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, better-auth@^1.7.31, @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, next@16.5.3 (+15 more)

### Community 14 - "dto.ts"
Cohesion: 0.12
Nodes (23): EditPage(), instant, NavDto, PageDto, PageViewDto, Block, Heading, PageStatus (+15 more)

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "ESLint Layer Rules"
Cohesion: 0.29
Nodes (5): architecture, eslintConfig, FRAMEWORKS, eslint-config-next@16.5.3, eslint-config-next

### Community 17 - "use-cases.ts"
Cohesion: 0.36
Nodes (8): NoteCreated, NoteDeleted, NoteUpdated, NoteId, noteId(), NoteSnapshot, make(), t0

### Community 18 - "auth/auth.ts"
Cohesion: 0.14
Nodes (20): server-only, GET, POST, sitemap(), authHandlers, getSiteOrigin(), getCurrentActor, Auth (+12 more)

### Community 22 - "docs.controller.ts"
Cohesion: 0.24
Nodes (13): CreatePageInput, UpdatePageInput, RevisionDto, SearchResultDto, DocsUseCases, content, createPageBody, feedbackBody (+5 more)

### Community 23 - "authoring.ts"
Cohesion: 0.10
Nodes (32): add(), main(), loadPage(), revisionOf(), slugTaken(), uniqueSlug(), requireAdmin(), toNavDto() (+24 more)

### Community 24 - "docsControllers"
Cohesion: 0.06
Nodes (39): GET(), POST, GET, GET, GET, POST, POST, GET (+31 more)

### Community 25 - "DomainEvent"
Cohesion: 0.19
Nodes (4): DomainEvent, AggregateRoot, Entity, InProcessEventPublisher

### Community 26 - "drizzle-docs-repositories.ts"
Cohesion: 0.31
Nodes (7): docsFeedback, docsPageRevisions, docsPages, docsSettings, DrizzlePageSearch, escapeLike(), PageRow

### Community 27 - "provision-owner.mjs"
Cohesion: 0.22
Nodes (8): zod@^4.6.7, better-auth, pg, zod, start(), main(), provision(), target()

### Community 28 - "note.test.ts"
Cohesion: 0.20
Nodes (6): id, make(), t0, t1, Title, TITLE_MAX

### Community 29 - "docs/application/testing/in-memory.ts"
Cohesion: 0.16
Nodes (8): InMemoryFeedback, InMemorySearch, DirectoryUser, FeedbackEntry, FeedbackRepository, PageSearch, SearchHit, DrizzleFeedbackRepository

### Community 30 - "page.ts"
Cohesion: 0.32
Nodes (10): PageCreated, PageDeleted, PagePublished, PageUpdated, PageId, PAGE_STATUSES, PageSnapshot, SUMMARY_MAX (+2 more)

### Community 31 - "blocks.ts"
Cohesion: 0.06
Nodes (40): actor, body(), create, ctx, deps, publish, Article(), DocsPage() (+32 more)

### Community 32 - "setup.mjs"
Cohesion: 0.35
Nodes (7): insertOwner(), main(), promptPassword(), readSetup(), setup(), SetupError, verifyOwner()

### Community 34 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.25
Nodes (6): id(), t0, account, session, user, verification

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 36 - ".field"
Cohesion: 0.23
Nodes (9): blocksToText(), parseBlocks(), walk(), cleanSummary(), cleanTitle(), cleanVisibility(), make(), make() (+1 more)

### Community 37 - "admin.ts"
Cohesion: 0.10
Nodes (10): UserDto, InMemoryUsers, isAdminViewer(), Viewer, UserDirectory, isAdmin(), parseRole(), Role (+2 more)

### Community 38 - "Dynamic documentation site (CMS)"
Cohesion: 0.22
Nodes (8): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), Verified later the same day (Docker app on :3000, fresh local DB), What was asked, What was built

### Community 39 - "page-id.ts"
Cohesion: 0.29
Nodes (4): ID, T0, T1, Brand

### Community 41 - "PageManager"
Cohesion: 0.33
Nodes (4): instant, StudioHome(), flatten(), PageManager()

### Community 42 - "RevisionRepository"
Cohesion: 0.19
Nodes (4): InMemoryRevisions, PageRevision, RevisionRepository, DrizzleRevisionRepository

### Community 43 - "application/ports.ts"
Cohesion: 0.17
Nodes (12): makeDocsDeps(), FixedClock, makeDeps(), PassthroughTransaction, RecordingPublisher, SequenceIds, NoteDeps, Clock (+4 more)

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 48 - "DbContext"
Cohesion: 0.14
Nodes (8): drizzle-orm, Row, notesTable, Database, DbContext, assertLocalDatabase(), isNeonUrl(), LOCAL_HOSTS

### Community 52 - "SiteSettings"
Cohesion: 0.20
Nodes (7): InMemorySettings, SettingsRepository, MAX_LINKS, parseSettings(), SiteSettings, text(), DrizzleSettingsRepository

## Knowledge Gaps
- **16 isolated node(s):** `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)`, `Claude subagents (planner, implementer, reviewer, tester, debugger)`, `Better Auth` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 358 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `react` to `Dev Dependencies`, `Runtime Dependencies`, `dto.ts`, `auth/auth.ts`, `blocks.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05115089514066496 - nodes in this community are weakly interconnected._
- **Why does `Actor` connect `authoring.ts` to `admin.ts`, `domain/errors.ts`, `container.ts`, `application/ports.ts`, `use-cases.ts`, `auth/auth.ts`, `docs/application/testing/in-memory.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `domain/errors.ts` to `drizzle-docs-repositories.int.test.ts`, `page-id.ts`, `container.ts`, `Dev Dependencies`, `use-cases.ts`, `auth/auth.ts`, `authoring.ts`, `note.test.ts`, `blocks.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `createDocsController` be split into smaller, more focused modules?**
  _Cohesion score 0.12698412698412698 - nodes in this community are weakly interconnected._