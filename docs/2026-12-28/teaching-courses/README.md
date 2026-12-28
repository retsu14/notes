# Teaching courses and subject switching

IM1-F2F and IM2-F2F informed the weekly readings at /docs/im1 and /docs/im2. Use the teacher's current cohorts (year 2 semester 2 and year 3 semester 1). Each has an overview, eight units and 18 lessons with examples, practice and self-checks. The code excerpts assume a classroom project and have not been executed as complete applications.

The reader subject selector opens the chosen overview and resets search to that subject. Homepage and browse search remain global. The public reading layer includes bundled pages in navigation, search, Markdown and exports. Feedback requires a stored page.

Studio offers a preview and confirmed admin import. Each import inserts 27 published pages and initial revisions in a single transaction. Stored roots take precedence even when hidden. To hide an imported course, unpublish its root. Removing the entire stored course brings back the bundled copy and loses edits. To withdraw a bundled edition before import, remove its registration from composition and the Studio offer together.

Docker lint, typecheck, 86 unit tests, 18 integration tests with disposable Postgres and the builder target passed. Tests covered all 36 lesson paths, subject search, import authorization, duplicate rejection, revisions and unpublishing. Isolated Brave checked desktop and mobile switching, scoped suggestions and the Studio prompt with a mock session. The prompt was dismissed. Studio and IM2 week 12 fit 390px. Studio reported a development cache warning. No live import, deployment or independent review.
