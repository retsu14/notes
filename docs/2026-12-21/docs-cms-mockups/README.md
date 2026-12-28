# Docs CMS: six design mockups (Phase 1)

## Asked
A dynamic, CMS-styled documentation site for anyone reading this project, everything database-driven. Design to be
chosen from a list of mockups first, benchmarked against other documentation sites.

## What changed
- `design/mockups/index.html`: gallery (cards with live previews, side-by-side compare).
- `design/mockups/{a-reference,b-editorial,c-workspace,d-hub,e-terminal,f-handbook}/index.html`: six self-contained mockups, each with Home, Article and Studio (CMS) views, search palette, dark mode.
- `design/mockups/_content.md`: shared content and behaviour spec. `design/mockups/README.md`: how to open.
- `.graphifyignore`: `design/` added so throwaway mockups stay out of the knowledge graph.
- No change to `src/`, `package.json`, DB, env or Docker. No new dependencies. Nothing committed.

## Benchmark (web research; mostly vendor blogs, so opinion)
Stripe (prose tied to a sticky code column), GitBook (change requests, diff, version history, roles), Mintlify
(hub landing, AI-agent readability), Fumadocs (Cmd+K, TOC scrollspy, `llms.txt`), Docusaurus (versions), BlockNote
(Notion-style editor, MPL-2.0 core), Postgres `tsvector` for search. Sources are listed in the plan file.

## Decisions (owner, 2026-12-21)
BlockNote block editor; public to read, staff to edit. Design: owner picks from the mockups (pending).

## Verification
Static check on all six files (PowerShell): sizes 44-60 KB, zero external links, zero fetch/@import, all three views, Ctrl/Cmd+K handler, localStorage theme. Each agent ran `node --check` on its script (passed). Gallery created as a private artifact: https://claude.ai/artifact/R1PSZv555oUPN9PVyw6Mkr. The separate reviewer agent pass from the plan was skipped; the owner's visual review replaces it.

## Not verified
Visual result at 375/768/1280 px was not seen by me (no Brave connection used). Owner review in Brave needed.

## Phase 2 (after the pick)
New `src/modules/docs` context (Space, Page, PageRevision, Feedback), `/docs/[...slug]` with `use cache`, `/studio`
behind Better Auth roles, BlockNote editor, Postgres full-text search, `llms.txt`, seed from `docs/**/*.md`.
New dependencies are asked for then.
