# Classroom lessons

The library includes 12 full-stack JavaScript lessons, 15 frontend lessons and 9 Docker and MySQL lessons. Start at /docs/javascript, /docs/frontend or /docs/databases. Each lab uses fictional data. Use separate folders for the projects and stop one before reusing its port.

The new subjects are bundled and have been imported into Studio on Neon development. Stored subjects take precedence. The five course trees now contain 105 pages including 72 lessons. All 105 pages had a matching revision after import.

## Import the three new subjects on production

1. Confirm the production schema and a single admin account are already present. Use the Neon SQL Editor on the intended branch.
2. Copy the entire [manual course import](../../../scripts/sql/import-web-courses.sql) into the editor and run it once. It needs no substitutions. The three courses become public immediately.
3. Check the result for 12 JavaScript lessons, 15 frontend lessons and 9 Docker and MySQL lessons. In Studio, open a lesson from each subject.

The script installs the bundled text and one starting revision for each of 51 pages. It skips existing complete courses, stops on partial imports and leaves IM1 and IM2 alone. It does not sync later Studio edits. The separate IM1 and IM2 transfer tool does not include these three subjects.

All 36 existing IM lessons now include key terms and contextual tips. Markdown import recognizes single-line tip markers and the reader’s exported tip label. The PHP function lesson distinguishes scalar type checking from range validation and traces zero through a form example.

## Checks

- Docker build, lint, typecheck, 91 tests and 18 integration tests passed with clean dependencies.
- Disposable Postgres rehearsed 35 updates and skipped an edited fixture. The authorized Neon development update matched all 36 originals and verified each stored page and new revision after commit. Production was untouched.
- Brave showed all five subjects and switched to Docker and MySQL. Sample desktop and mobile lessons fit the viewport and supported keyboard focus. Local Vercel Insights returned 404.
- The PHP function and zero example and the MySQL library queries ran in Docker, including rollback. The full student React and Express projects were not run end to end.
- The production SQL was tested on disposable Docker Postgres with the project migrations. A second run preserved a simulated edit and left 51 pages and 51 revisions.

## Recovery

Restore individual IM lessons through Studio history. Revert the corresponding bundled changes separately if needed. A bundled subject can be hidden by importing it in Studio and unpublishing it. Preserve any edits in imported subjects.
