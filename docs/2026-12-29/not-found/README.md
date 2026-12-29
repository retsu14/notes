# Missing pages

The root Next.js not-found boundary uses Notebook’s animated owl and theme. It has no database dependency of its own. Readers can open the lesson library or return home.

In isolated Brave, a missing site URL returned HTTP 404. A missing lesson rendered the same screen with noindex after the existing streamed layout sent HTTP 200. Changing that status would require an earlier route check. The page preserves the current reader access checks.

Verified keyboard focus and both links, light and dark themes, and layouts at 1340 × 800 and 375 × 720. Docker build, lint, typecheck and 91 tests passed. Production was not tested.

Reverting the missing-page commit restores the framework fallback and leaves the dropdown fix in place.
