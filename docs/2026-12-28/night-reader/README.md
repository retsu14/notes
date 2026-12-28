# Illustrated lesson reader

The public lesson route shares the homepage NightOwl illustration. The reader uses a violet heading banner, matching loading skeleton, subject markers and section tracking that handles short pages. Above 1180px both sidebars and the header are fixed. Narrower layouts use inline sections and the mobile menu at 860px and below. Lessons with fewer than two headings omit section navigation.

Docker lint, typecheck, 81 tests and the builder target passed. The builder still logs missing database and Better Auth environment variables during prerender. Isolated Brave verified Binary search at widths from 320 to 1920px, fixed positions during a 336px scroll, both section links, search focus, Escape, mobile navigation, theme switching and the return to the homepage. One aborted request during restart did not recur on reload. No live edits, deployment or persistence checks.

For recovery, reverse only the reader changes in the lesson route, docs-frame, reader.css, skeletons, toc and shared owl extraction from subject together. Preserve unrelated in-progress changes. Restart only the Docker app if needed.
