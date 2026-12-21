# Graph Report - notes  (2026-12-21)

## Corpus Check
- 166 files · ~41,051 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 4, .example 3, .css 2)

## Summary
- 1009 nodes · 2456 edges · 57 communities (48 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f04cfdc2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes/application/use-cases.test.ts
- Dev Docker Compose
- handler.ts
- auth/auth.ts
- Agent Setup & Architecture Docs
- In-Memory Repo & Body VO
- DbContext
- Client API & Notes Page
- AGENTS.md Operating Guide
- Prod Docker Compose
- DomainEvent
- Dev Dependencies
- TypeScript Config
- Runtime Dependencies
- React Layout & Providers
- npm Scripts
- ESLint Layer Rules
- Vitest Config
- next
- Boilerplate README
- container.ts
- docs.controller.ts
- docsControllers
- note.ts
- [...slug]/page.tsx
- seed-docs.ts
- use-cases.ts
- Role
- admin.ts
- blocks.ts
- page.ts
- docs/application/testing/in-memory.ts
- slug.ts
- Docs CMS (dynamic documentation site)
- PageRevision
- .field
- block-editor.tsx
- react
- DocsDeps
- FeedbackRepository
- deps.ts
- Page
- ValidationError
- Docs CMS: six design mockups (Phase 1)
- InMemoryPages
- docs-frame.tsx
- drizzle-docs-repositories.ts
- drizzle-docs-repositories.int.test.ts
- Dynamic documentation site (CMS)
- markdown-import.ts
- docs-reader.ts
- page-id.ts
- domain/errors.ts
- DrizzlePageRepository
- HandlerDeps

## God Nodes (most connected - your core abstractions)
1. `build()` - 39 edges
2. `Actor` - 39 edges
3. `DocsDeps` - 37 edges
4. `Page` - 28 edges
5. `Note` - 27 edges
6. `UseCase` - 27 edges
7. `ValidationError` - 26 edges
8. `PageId` - 24 edges
9. `NoteId` - 22 edges
10. `DomainEvent` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Cause of a bug found on the way` --references--> `blocksToMarkdown()`  [INFERRED]
  docs/2026-12-21/docs-cms/README.md → src/modules/docs/domain/blocks.ts
- `Hard rules (ask before delete, git, secrets)` --semantically_similar_to--> `Guardrails`  [INFERRED] [semantically similar]
  AGENTS.md → docs/agents/guardrails.md
- `send()` --indirect_call--> `pageId()`  [INFERRED]
  src/modules/docs/presentation/ui/reader/feedback.tsx → src/modules/docs/domain/page-id.ts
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

## Communities (57 total, 9 thin omitted)

### Community 0 - "notes/application/use-cases.test.ts"
Cohesion: 0.14
Nodes (12): loadOwnedNote(), NoteDto, toNoteDto(), makeDeps(), CreateNote, DeleteNote, GetNote, ListMyNotes (+4 more)

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (44): build, depends_on, env_file, environment, healthcheck, image, init, ports (+36 more)

### Community 2 - "handler.ts"
Cohesion: 0.15
Nodes (16): ForbiddenError, UnauthorizedError, AppError, createHandler(), createHandlers(), wrap(), HttpContext, HttpResult (+8 more)

### Community 3 - "auth/auth.ts"
Cohesion: 0.22
Nodes (11): better-auth, server-only, GET, POST, authHandlers, Auth, createAuth(), getActorFromHeaders() (+3 more)

### Community 4 - "Agent Setup & Architecture Docs"
Cohesion: 0.08
Nodes (31): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files (+23 more)

### Community 5 - "In-Memory Repo & Body VO"
Cohesion: 0.09
Nodes (7): InMemoryNoteRepository, Body, Note, NoteRepository, Title, DrizzleNoteRepository, toDomain()

### Community 6 - "DbContext"
Cohesion: 0.20
Nodes (5): createDb(), DbContext, getDbContext(), globalForDb, isNeonUrl()

### Community 7 - "Client API & Notes Page"
Cohesion: 0.11
Nodes (22): NotesTracer(), metadata, StudioLayout(), Inner(), StudioShell(), ApiError, notesApi, Problem (+14 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "Prod Docker Compose"
Cohesion: 0.09
Nodes (22): build, env_file, environment, healthcheck, image, init, ports, restart (+14 more)

### Community 10 - "DomainEvent"
Cohesion: 0.26
Nodes (4): RecordingPublisher, DomainEvent, AggregateRoot, Entity

### Community 11 - "Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, drizzle-kit@^0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19, @types/react-dom@^19 (+13 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (16): dependencies, better-auth@^1.7.31, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, pg@^8.23.1, react@19.3.1, react-dom@19.3.1, server-only@^0.0.1 (+8 more)

### Community 14 - "React Layout & Providers"
Cohesion: 0.24
Nodes (7): @tanstack/react-query-devtools@^5.108.9, @tanstack/react-query-devtools, geistMono, geistSans, metadata, RootLayout(), Providers()

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "ESLint Layer Rules"
Cohesion: 0.22
Nodes (7): architecture, eslintConfig, FRAMEWORKS, eslint@^10, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 18 - "next"
Cohesion: 0.25
Nodes (3): nextConfig, next@16.5.3, next

### Community 22 - "container.ts"
Cohesion: 0.05
Nodes (70): add(), main(), GET(), GET(), GET(), build(), Container, getContainer() (+62 more)

### Community 23 - "docs.controller.ts"
Cohesion: 0.06
Nodes (50): @tanstack/react-query, instant, StudioHome(), EditPage(), instant, instant, SettingsPage(), instant (+42 more)

### Community 24 - "docsControllers"
Cohesion: 0.06
Nodes (29): POST, GET, GET, GET, POST, POST, GET, GET (+21 more)

### Community 25 - "note.ts"
Cohesion: 0.17
Nodes (16): drizzle-orm, NoteCreated, NoteDeleted, NoteUpdated, NoteId, noteId(), NoteSnapshot, id (+8 more)

### Community 26 - "[...slug]/page.tsx"
Cohesion: 0.19
Nodes (16): Article(), DocsPage(), getArticle(), Inline, TableContent, BlockRenderer(), isTable(), LIST_TYPES (+8 more)

### Community 27 - "seed-docs.ts"
Cohesion: 0.13
Nodes (11): actor, create, ctx, deps, publish, assertLocalDatabase(), LOCAL_HOSTS, Handler (+3 more)

### Community 28 - "use-cases.ts"
Cohesion: 0.20
Nodes (9): makeDocsDeps(), FixedClock, PassthroughTransaction, SequenceIds, NoteDeps, Clock, EventPublisher, IdGenerator (+1 more)

### Community 29 - "Role"
Cohesion: 0.12
Nodes (4): InMemoryUsers, UserDirectory, Role, DrizzleUserDirectory

### Community 30 - "admin.ts"
Cohesion: 0.19
Nodes (8): InMemorySettings, SettingsRepository, ROLES, MAX_LINKS, parseSettings(), SiteSettings, text(), DrizzleSettingsRepository

### Community 31 - "blocks.ts"
Cohesion: 0.21
Nodes (14): blocksToMarkdown(), blocksToText(), blockText(), cellInline(), extractHeadings(), InlineLink, inlineMarkdown(), inlineText() (+6 more)

### Community 32 - "page.ts"
Cohesion: 0.21
Nodes (10): PageCreated, PageDeleted, PagePublished, PageUpdated, PageId, PAGE_STATUSES, PageSnapshot, SUMMARY_MAX (+2 more)

### Community 33 - "docs/application/testing/in-memory.ts"
Cohesion: 0.21
Nodes (7): InMemorySearch, PageNode, TreeNode, DirectoryUser, PageRepository, PageSearch, SearchHit

### Community 34 - "slug.ts"
Cohesion: 0.17
Nodes (6): RESERVED, Slug, SLUG_MAX, BODY_MAX, TITLE_MAX, ValueObject

### Community 35 - "Docs CMS (dynamic documentation site)"
Cohesion: 0.14
Nodes (13): 10. SQL + deploy, 11. Not verified, 12. Read order, 1. Goal, 2. Owner's rules, 3. Where, 4. Current state (2026-12-21), 5. Done (+5 more)

### Community 36 - "PageRevision"
Cohesion: 0.19
Nodes (4): InMemoryRevisions, PageRevision, RevisionRepository, DrizzleRevisionRepository

### Community 37 - ".field"
Cohesion: 0.27
Nodes (7): parseBlocks(), cleanSummary(), cleanTitle(), cleanVisibility(), make(), make(), segmentsOf()

### Community 38 - "block-editor.tsx"
Cohesion: 0.18
Nodes (9): @blocknote/core@^0.58.0, @blocknote/mantine@^0.58.0, @blocknote/react@^0.58.0, @blocknote/core, @blocknote/mantine, @blocknote/react, createCallout, KINDS (+1 more)

### Community 39 - "react"
Cohesion: 0.35
Nodes (8): react, Chrome(), DocsLayout(), DocsHome(), flat(), Landing(), metadata, getCurrentActor

### Community 41 - "FeedbackRepository"
Cohesion: 0.22
Nodes (4): InMemoryFeedback, FeedbackEntry, FeedbackRepository, DrizzleFeedbackRepository

### Community 42 - "deps.ts"
Cohesion: 0.40
Nodes (7): requireAdmin(), canSee(), isStaffViewer(), Viewer, isAdmin(), isStaff(), parseRole()

### Community 44 - "ValidationError"
Cohesion: 0.29
Nodes (6): NotesUseCases, createNoteBody, updateNoteBody, ValidationError, Controller, parseWith()

### Community 45 - "Docs CMS: six design mockups (Phase 1)"
Cohesion: 0.22
Nodes (8): Asked, Benchmark (web research; mostly vendor blogs, so opinion), Decisions (owner, 2026-12-21), Docs CMS: six design mockups (Phase 1), Not verified, Phase 2 (after the pick), Verification, What changed

### Community 47 - "docs-frame.tsx"
Cohesion: 0.36
Nodes (7): NavLink, containsPath(), DocsFrame(), FrameProps, NavItem(), NavItems(), ThemeToggle()

### Community 48 - "drizzle-docs-repositories.ts"
Cohesion: 0.33
Nodes (6): docsFeedback, docsPageRevisions, docsPages, docsSettings, escapeLike(), PageRow

### Community 49 - "drizzle-docs-repositories.int.test.ts"
Cohesion: 0.25
Nodes (6): id(), t0, account, session, user, verification

### Community 50 - "Dynamic documentation site (CMS)"
Cohesion: 0.25
Nodes (7): Cause of a bug found on the way, Dynamic documentation site (CMS), Not verified, SQL and deploy notes, Verification (2026-12-21), What was asked, What was built

### Community 51 - "markdown-import.ts"
Cohesion: 0.43
Nodes (6): body(), InlineText, cells(), markdownToBlocks(), nextId(), parseInline()

### Community 52 - "docs-reader.ts"
Cohesion: 0.39
Nodes (5): sitemap(), getSiteOrigin(), Env, getEnv(), schema

### Community 53 - "page-id.ts"
Cohesion: 0.29
Nodes (4): ID, T0, T1, Brand

### Community 54 - "domain/errors.ts"
Cohesion: 0.36
Nodes (6): ErrorKind, ValidationIssue, ProblemDetails, STATUS, TITLE, RFC-9457

## Knowledge Gaps
- **16 isolated node(s):** `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)`, `Claude subagents (planner, implementer, reviewer, tester, debugger)`, `Better Auth` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 321 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Vitest Config` to `notes/application/use-cases.test.ts`, `handler.ts`, `Dev Dependencies`, `drizzle-docs-repositories.int.test.ts`, `markdown-import.ts`, `page-id.ts`, `container.ts`, `note.ts`, `blocks.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **What connects `RFC-9457`, `RFC-9457`, `README (create-next-app boilerplate)` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes/application/use-cases.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `react`, `Client API & Notes Page`, `Dev Dependencies`, `React Layout & Providers`, `docs-frame.tsx`, `docs-reader.ts`, `docs.controller.ts`, `[...slug]/page.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048484848484848485 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `block-editor.tsx`, `Client API & Notes Page`, `Dev Dependencies`, `Runtime Dependencies`, `React Layout & Providers`, `docs-frame.tsx`, `docs.controller.ts`, `[...slug]/page.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Agent Setup & Architecture Docs` be split into smaller, more focused modules?**
  _Cohesion score 0.07823613086770982 - nodes in this community are weakly interconnected._