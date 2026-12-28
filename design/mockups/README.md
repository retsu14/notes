# Notes Docs: design mockups

Six clickable, throwaway HTML mockups for the dynamic, CMS-styled documentation site. Same content in each
(`_content.md`); only the design differs. Nothing here is production code.

## Open
Double-click `index.html` (the gallery), or open any `<letter>-<name>/index.html`. Views: `#home`, `#article`, `#studio`.
Search: Ctrl/Cmd+K or `/`. No server, no network.

| # | Name | Reference | Best for |
|---|---|---|---|
| A | Reference | Stripe docs | API, architecture, runbooks |
| B | Editorial | Vercel, Linear | Guides read end to end |
| C | Workspace | Notion, GitBook | Non-developer authors |
| D | Hub | Mintlify | First impression, product feel |
| E | Terminal | dev-tool sites | Developer audience |
| F | Handbook | Read the Docs | Long formal docs with versions |

## Choose
Pick a letter, or mix ("A's article layout with D's home"). Phase 2 builds the real site in that style:
database-driven pages, BlockNote editor, roles, revisions, search, `llms.txt`.
