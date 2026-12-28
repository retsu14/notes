# Public library and Studio

The library now groups lessons by subject and supports keyboard search. The reader has a compact mobile contents menu. Studio groups lessons by subject with search, status filters and an editor with revision history. Public and owner views have loading skeletons.

Leaving via a Studio link or signing out now waits for queued lesson edits. A failed request keeps changes available for retry. Browser history offers only a best-effort flush. Closing the tab can still interrupt a pending request.

## Evidence

- Earlier read-only verification matched all eight public pages and sixteen revisions to the import. The configured owner had an active admin session. No changed page or additional revision was observed after the reported edit. A live save remains unconfirmed.
- Docker Compose app passed npm run lint, npm run typecheck and npm test. Docker build passed with the builder target. No persistence changes or integration database tests in this UI pass.
- Isolated Brave checked the public library, Ctrl+K search, Enter navigation, mobile contents menu and signed-out Studio. Desktop and phone widths were 1440 and 390 pixels.
- With mocked admin APIs, delayed loading displayed the list skeleton. Draft filtering and dark settings worked. Immediate navigation sent one PATCH. An intentional 422 kept the editor open and a second request saved the retained title. Next reported disabled development caches during interception.

## Recovery

Keep the reader routes and reader styles together. Revert the Studio layout, Studio components, styles and shared sign-in changes together if needed, preserving earlier owner access controls. No database rollback is required for these UI changes.
