# Lesson navigation

The desktop reader fixes the masthead, chapter list and section links to the viewport. The article scrolls with the document. Below 1181px the section links move into the article. At 860px and below the chapters move into a drawer. The Markdown action is beside the update date.

In isolated Brave on /docs/writing at 1905 by 620, the article moved 256px and all three navigation positions stayed constant. No horizontal overflow at 390, 861, 1024, 1181, 1440 or 1905px. Keyboard search and closing the mobile menu passed. Very long navigation trees were not exercised.

Docker lint, typecheck, unit tests and builder passed. Prerendering still logs missing runtime database and auth variables in the isolated build. For rollback, reverse only these layout changes in reader/reader.css and the Markdown action placement in the lesson route. Preserve earlier skeleton work.
