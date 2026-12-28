# Studio organizer

Use Outline for the full notebook or choose Subjects, Units, Lessons or Personal notes. Create a subject, then use its plus button to add a unit or choose Add lesson in the menu. The move dialog changes location and preserves visibility. Moving a page changes its address and descendant addresses. New personal notes start as staff-only drafts. Existing standalone pages retain their visibility.

The owner requested the existing schema. Root containers are subjects, nested containers are units, nested leaves are lessons and standalone leaves are notes. Newly created subjects and units use subject- and unit- address prefixes so empty containers retain their role. Reserved prefixes can affect manual or pre-existing addresses. Older unprefixed containers become leaves after losing their last child. Add a first child from their menu to restore the grouping. No API or storage change.

Docker lint, typecheck, unit tests and builder passed. Isolated prerendering still logged absent runtime DB and authentication settings. Isolated Brave used intercepted sample data at 320 to 1440px. Verified creation request bodies for all types, movement, draft filtering, Escape focus restoration and retry after an intentional 422. No live writes or deletion tests. The design helper left untracked local examples under .taste-skill/start/folio.

For rollback reverse the organizer UI, editor labels and reader empty-subject recognition together, keeping previous Studio changes. No migration is involved.
