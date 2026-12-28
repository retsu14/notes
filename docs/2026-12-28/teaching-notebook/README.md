# Teaching notebook

In Studio, create a top-level page for each class or subject. Use Add lesson below on that page to add units, then repeat on a unit for its lessons. Publish the ancestors and lessons for readers. A top-level page without visible children appears under Standalone notes. Counts include overview pages. No migration or new permissions are required.

The homepage reuses the reader's visible navigation tree. Readers can filter by subject, sort by teaching order or date, and share the resulting URL. Lists show ten entries per page. The desktop index offers subject search above eight groups. The whole navigation tree still loads, so pagination limits rendering rather than database work.

The lesson title uses the notebook underline and graph paper. The fixed index and taped outline independently scroll. Parent pages link to their direct children. Narrow screens keep the drawer and inline outline.

Docker lint, typecheck, unit tests and builder passed. The isolated builder logged the existing missing runtime auth and database variables. Unit fixtures covered 1,128 pages, including nested lessons, ordering, filtering and page bounds. Isolated Brave used eight existing pages at widths from 320 to 1440px. Subject selection, sorting, browser Back, keyboard search and links worked. The header and both rails held their coordinates across 451px of article scrolling at 1440 by 600. Large collection controls were not exercised in a browser.

For recovery reverse the teaching-index pass in the docs routes, reader frame, subject cover, outline and styles together with the new lesson-index and notebook-index modules. Preserve prior notebook and Studio changes. No database recovery is needed.
