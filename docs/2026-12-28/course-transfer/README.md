# Copy the IM1 and IM2 Studio snapshot

Run from the project root in an interactive PowerShell window when ready.

```powershell
docker compose run --rm transfer-courses
```

The tools profile is selected automatically by targeting this service. The development URL and expected hostname come from the existing local setup. Use the production Neon PostgreSQL URL for neondb at the hidden prompt. Production can be empty. The command checks the Drizzle journal and project tables, previews the pending migrations and applies them after confirmation. Use a role with permission to create the schema, tables and indexes. Unknown or inconsistent migration history stops the command. Provision production authentication separately. No owner, password, session, feedback or settings rows are transferred.

Both project migrations and the course inserts share one transaction. A failed verification rolls back any migrations applied by this run. Future migrations require review before adding them to this tool.

Before starting, finish Studio saves, pause edits, and arrange a production recovery point. Check the displayed endpoints against Neon and review the counts. Leaves count pages with no children. All descendants of the original IM1 and IM2 root IDs are included, even drafts and new topics. Pages moved outside those trees are excluded. The source snapshot includes current content, IDs, original author IDs, visibility, ordering, dates and all linked revisions. Historical content may contain unpublished material.

Confirm by entering the displayed production endpoint ID only if it belongs to the intended branch. Any other answer cancels. Different endpoint IDs alone do not prove branch identity. Published public content becomes available on commit. The script verifies rows within one transaction. It never updates or deletes existing rows. Identical rows are skipped. Divergent production content stops the copy. This is an initial transfer, not continuous synchronization.

Check both courses in production Studio, compare revision history and open a published lesson signed out. If a connection drops during commit, check the next preview before deciding whether to retry. For unexpected published content, unpublish the affected course and review the recovery point.

Compose validation, syntax, script fixture tests and lint passed. No transfer execution or database connection was made for this work. The production SQL path remains untested.
