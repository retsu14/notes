# Graph Report - notes  (2026-12-21)

## Corpus Check
- Corpus is ~18,394 words - fits in a single context window. You may not need a graph.

## Summary
- 500 nodes · 947 edges · 22 communities (18 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Composition Root & Use Cases
- Dev Docker Compose
- Domain Core & Errors
- Auth & Route Handlers
- Agent Setup & Architecture Docs
- In-Memory Repo & Body VO
- Drizzle Persistence
- Client API & Notes Page
- AGENTS.md Operating Guide
- Prod Docker Compose
- Note Aggregate & Events
- Dev Dependencies
- TypeScript Config
- Runtime Dependencies
- React Layout & Providers
- npm Scripts
- ESLint Layer Rules
- Vitest Config
- Next Config
- Boilerplate README

## God Nodes (most connected - your core abstractions)
1. `Note` - 27 edges
2. `NoteId` - 22 edges
3. `DomainEvent` - 16 edges
4. `compilerOptions` - 16 edges
5. `Notes agent operating guide (AGENTS.md)` - 16 edges
6. `ValidationError` - 13 edges
7. `app` - 12 edges
8. `scripts` - 12 edges
9. `build()` - 12 edges
10. `NoteRepository` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Hard rules (ask before delete, git, secrets)` --semantically_similar_to--> `Guardrails`  [INFERRED] [semantically similar]
  AGENTS.md → docs/agents/guardrails.md
- `debugger agent` --conceptually_related_to--> `Next.js agent rules block (read bundled docs)`  [INFERRED]
  .claude/agents/debugger.md → AGENTS.md
- `debugger agent` --conceptually_related_to--> `Skill router`  [INFERRED]
  .claude/agents/debugger.md → AGENTS.md
- `implementer agent` --conceptually_related_to--> `Skill router`  [INFERRED]
  .claude/agents/implementer.md → AGENTS.md
- `Agent roles and model tiers` --references--> `planner agent`  [EXTRACTED]
  AGENTS.md → .claude/agents/planner.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Planner-implementer-reviewer-tester-debugger role set** — claude_agents_planner, claude_agents_implementer, claude_agents_reviewer, claude_agents_tester, claude_agents_debugger [EXTRACTED 1.00]
- **Agent safety rules set** — agents_hard_rules, docs_agents_guardrails, docs_agents_guardrails_subagent_safety_block, docs_agents_guardrails_delete_policy, docs_agents_guardrails_database_rule [INFERRED 0.85]
- **Clean Architecture layering decisions** — docs_architecture_readme_layers, docs_architecture_readme_dependency_rule, docs_architecture_readme_composition_root, docs_architecture_adr_0001_clean_architecture_ddd_module_per_context [INFERRED 0.85]
- **Agent operating docs (SOP, heuristics, runbooks, rollback)** — docs_agents_sop, docs_agents_heuristics, docs_agents_runbooks, docs_agents_rollback [INFERRED 0.85]

## Communities (22 total, 4 thin omitted)

### Community 0 - "Composition Root & Use Cases"
Cohesion: 0.07
Nodes (37): build(), Container, globalForContainer, loadOwnedNote(), NoteDto, toNoteDto(), FixedClock, makeDeps() (+29 more)

### Community 1 - "Dev Docker Compose"
Cohesion: 0.05
Nodes (44): build, depends_on, env_file, environment, healthcheck, image, init, ports (+36 more)

### Community 2 - "Domain Core & Errors"
Cohesion: 0.08
Nodes (27): id, t0, t1, TITLE_MAX, ForbiddenError, UnauthorizedError, AppError, ConflictError (+19 more)

### Community 3 - "Auth & Route Handlers"
Cohesion: 0.08
Nodes (32): better-auth@^1.7.31, server-only@^0.0.1, better-auth, server-only, GET, POST, GET(), DELETE (+24 more)

### Community 4 - "Agent Setup & Architecture Docs"
Cohesion: 0.08
Nodes (31): Agent setup README (2026-12-21), AGENTS.md skill router and agent roles, Claude subagents (planner, implementer, reviewer, tester, debugger), Vendored skills in .agents/skills (7, pinned in skills-lock.json), Architecture skeleton README (2026-12-21), Better Auth, Docker setup (copied from expense-tracker), Dev and production env files (+23 more)

### Community 5 - "In-Memory Repo & Body VO"
Cohesion: 0.08
Nodes (8): InMemoryNoteRepository, Body, BODY_MAX, Note, make(), Title, make(), ValueObject

### Community 6 - "Drizzle Persistence"
Cohesion: 0.12
Nodes (13): drizzle-orm, DrizzleNoteRepository, t0, Row, toDomain(), notesTable, createDb(), Database (+5 more)

### Community 7 - "Client API & Notes Page"
Cohesion: 0.13
Nodes (18): Home(), ApiError, notesApi, Problem, request(), RFC-9457, errorText(), NotesPanel() (+10 more)

### Community 8 - "AGENTS.md Operating Guide"
Cohesion: 0.16
Nodes (19): Notes agent operating guide (AGENTS.md), Agent roles and model tiers, Next.js agent rules block (read bundled docs), src/modules/notes tracer-bullet example, Skill router, Workflow and definition of done, debugger agent, implementer agent (+11 more)

### Community 9 - "Prod Docker Compose"
Cohesion: 0.09
Nodes (22): build, env_file, environment, healthcheck, image, init, ports, restart (+14 more)

### Community 10 - "Note Aggregate & Events"
Cohesion: 0.18
Nodes (9): NoteCreated, NoteDeleted, NoteUpdated, NoteId, NoteSnapshot, Brand, DomainEvent, AggregateRoot (+1 more)

### Community 11 - "Dev Dependencies"
Cohesion: 0.13
Nodes (20): devDependencies, drizzle-kit@^0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^24.19.5, @types/pg@^8.23.1, @types/react@^19, @types/react-dom@^19 (+12 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "Runtime Dependencies"
Cohesion: 0.14
Nodes (14): dependencies, drizzle-orm@^0.45.4, @neondatabase/serverless@^1.2.2, pg@^8.23.1, react-dom@19.3.1, @tanstack/react-query@^5.108.9, zod@^4.6.7, zustand@^5.1.0 (+6 more)

### Community 14 - "React Layout & Providers"
Cohesion: 0.20
Nodes (9): react@19.3.1, @tanstack/react-query-devtools@^5.108.9, react, @tanstack/react-query-devtools, geistMono, geistSans, metadata, RootLayout() (+1 more)

### Community 15 - "npm Scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:generate, db:migrate, db:studio, db:up, dev, lint (+4 more)

### Community 16 - "ESLint Layer Rules"
Cohesion: 0.22
Nodes (7): architecture, eslintConfig, FRAMEWORKS, eslint@^10, eslint-config-next@16.5.3, eslint, eslint-config-next

### Community 18 - "Next Config"
Cohesion: 0.50
Nodes (3): nextConfig, next@16.5.3, next

## Knowledge Gaps
- **16 isolated node(s):** `RFC-9457`, `RFC-9457`, `src/modules/notes tracer-bullet example`, `README (create-next-app boilerplate)`, `Multi-agent patterns (fan-out, pipeline, worktree)` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 188 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Vitest Config` to `Composition Root & Use Cases`, `Domain Core & Errors`, `Dev Dependencies`, `Drizzle Persistence`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `RFC-9457`, `RFC-9457`, `src/modules/notes tracer-bullet example` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Composition Root & Use Cases` be split into smaller, more focused modules?**
  _Cohesion score 0.06881287726358148 - nodes in this community are weakly interconnected._
- **Why does `server-only` connect `Auth & Route Handlers` to `Composition Root & Use Cases`, `Dev Dependencies`, `Drizzle Persistence`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Dev Docker Compose` be split into smaller, more focused modules?**
  _Cohesion score 0.048484848484848485 - nodes in this community are weakly interconnected._
- **Why does `Note` connect `In-Memory Repo & Body VO` to `Composition Root & Use Cases`, `Note Aggregate & Events`, `Domain Core & Errors`, `Drizzle Persistence`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Domain Core & Errors` be split into smaller, more focused modules?**
  _Cohesion score 0.08416389811738649 - nodes in this community are weakly interconnected._