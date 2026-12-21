# Shared content and behaviour spec for all six mockups

Product shown: **Notes Docs**, the living documentation of the `notes` project (Next.js, Clean Architecture + DDD).
Every mockup uses this same content so only the design differs. Copy it verbatim (you may shorten, not invent facts).

## Navigation tree (sidebar / page tree)
- Get started
  - Overview
  - Run it locally
- Architecture
  - Layers and the dependency rule  <- the ARTICLE
  - Bounded contexts
  - Errors as problem+json
  - Decision record 0001
- Guides
  - Add a module
  - Add an endpoint
- Operations
  - Runbooks
  - Rollback
- Changelog

## Home content
- Title: Notes Docs. Tagline: How this project is built, and how to change it safely.
- Section cards: Get started (Run it, understand the layout in 10 minutes) · Architecture (Layers, contexts, errors) · Guides (Add a module or endpoint) · Operations (Runbooks and rollback) · Changelog.
- Latest changes: 2026-12-21 "Docker setup for dev and production" · 2026-12-21 "Knowledge graph added" · 2026-12-21 "Architecture skeleton".

## ARTICLE: "Layers and the dependency rule"
Last updated 2026-12-21 by Maya Ortiz · 4 min read · Status: Published · Version 1.3
Intro: The code is split into four layers. Dependencies point inward only, so the domain never knows about Next.js, the database or the web.
Sections (use as headings for the on-this-page TOC):
1. The four layers
   Domain: entities, value objects, domain events. Pure TypeScript. Application: use cases and ports (interfaces). Infrastructure: Drizzle repositories, Better Auth. Presentation: controllers, Zod schemas, React UI.
2. The dependency rule
   Callout (Note): ESLint fails the build when an inner layer imports an outer one. Run `npm run lint` to see it.
   Table: Layer | May import | Must never import → Domain | nothing | Next, React, Drizzle, Zod · Application | domain | Drizzle, Next · Infrastructure | domain, application | presentation · Presentation | domain, application | infrastructure.
3. A request, end to end
   Code block (tabs: TypeScript / curl):
   ```ts
   // src/app/api/v1/notes/route.ts
   export const POST = handle(notesController.create);
   // controller -> Zod parse -> CreateNote use case -> Note aggregate -> DTO
   ```
   ```bash
   curl -X POST http://localhost:3000/api/v1/notes \
     -H "content-type: application/json" \
     -d '{"title":"Hello","body":"First note"}'
   # 201 {"id":"...","title":"Hello"}
   ```
   Callout (Warning): Routes stay thin. Business rules live in the domain, never in `route.ts`.
4. Where to go next
   Links: Bounded contexts, Add a module.
Feedback widget: "Was this helpful?" Yes / No. Prev: Overview · Next: Bounded contexts.

## Search palette sample results (Cmd/Ctrl+K or `/`)
Query "layer": Layers and the dependency rule (Architecture) · Add a module (Guides) · Decision record 0001 (Architecture).

## STUDIO (CMS admin) sample data
- Left: page tree with drag handles and status chips. Layers and the dependency rule = Published · Bounded contexts = In review · Errors as problem+json = Draft · Add a module = Published · Runbooks = Draft · Rollback = Published.
- Center: block editor (Notion-style) editing the article. An open slash menu near the cursor listing: Heading, Paragraph, Callout, Code block, Table, Image, Divider. Drag handle and "+" beside each block. Toolbar: bold, italic, code, link.
- Top bar: breadcrumb, "Saved just now", status chip, buttons **Preview**, **Publish** (primary), role badge "Editor".
- Right panel tabs: Page (slug `architecture/layers`, parent, icon, status), SEO (title, description with character counter, social image), Revisions.
- Revisions drawer: v1.3 Maya Ortiz today 10:42 (current) · v1.2 Jonas Weber yesterday · v1.1 Maya Ortiz 3 days ago. A diff view shows one removed line (red) and one added line (green): "- Domain: entities and value objects." / "+ Domain: entities, value objects, domain events."
- A "Review" strip: Ana Reyes requested changes on 1 block (inline comment bubble).

## Required behaviour (every mockup)
1. ONE self-contained `index.html`: inline CSS and JS, vanilla JS, no frameworks, no CDN, no external fonts or images (system font stacks only; emoji/inline SVG for icons), zero network requests, under 250 KB.
2. Three views switched without reload (tabs or nav, URL hash `#home`, `#article`, `#studio`): Home, Article, Studio. Clicking sidebar items may just move the active state.
3. Search palette: opens with Ctrl/Cmd+K and `/`, closes with Esc, focus-trapped, arrow keys move, filters the sample results live.
4. Light/dark toggle, persisted in localStorage, defaults to the system preference (E defaults to dark, F to light).
5. Article: sticky "On this page" TOC with scrollspy, working code-block Copy button with "Copied" confirmation, working code language tabs, feedback widget that thanks the user, prev/next links.
6. Studio: slash menu toggles when pressing `/` in the editor area; revisions drawer opens/closes; status chip menu changes status; Publish shows a confirmation toast "Published". All fake, no persistence required.
7. Responsive at 375, 768 and 1280 px: sidebar becomes a drawer on small screens, no horizontal page scroll.
8. Accessibility: semantic landmarks, visible focus ring, labels on icon buttons, contrast AA, `prefers-reduced-motion` respected, keyboard-operable everything.
9. Each mockup must look CLEARLY different from the other five: own type pairing (from system stacks such as Georgia/Charter/ui-serif, ui-monospace, system-ui, Iowan Old Style, Palatino, Segoe UI, Avenir Next), own palette, density, radius, motion. Avoid the generic AI look: no cream + terracotta default, no acid-green on black default, no identical rounded cards with soft grey shadows, no ALL-CAPS eyebrow above every heading, no gradient wash decoration.
10. Put a small fixed "Mockup X: Name" badge in a corner so the owner always knows which one is open, plus a link back to `../index.html`.
