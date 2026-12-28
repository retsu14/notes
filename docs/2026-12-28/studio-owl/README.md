# Notebook Studio and owl motion

Studio shares the public book mark and illustrated night sky. A top bar leaves room for nested titles. Subject, unit, lesson and note rows use distinct visual cues. The editor groups title and summary in a violet header. Sign-in, settings and loading states follow the same layout. The owl blinks, glances and tilts under twinkling stars. The reduced motion preference disables the animation.

Docker lint, typecheck, 81 tests and builder passed. The builder still reports missing runtime database and auth variables during prerendering. Isolated Brave used mocked Studio routes. Checked widths from 320 to 1440px, reorder, undo, cross-subject move payloads, keyboard actions, create dialog, settings, sign-in layout, dark editor and reduced motion. A malformed signed-out mock failed once and passed with a corrected response. The homepage and lesson each showed seven active owl animations. Live writes, credentials and physical touch were not tested.

For recovery reverse only the Studio presentation edits and shared mark extraction together. Owl motion can be reversed separately in night-owl.tsx and owl.module.css. Preserve earlier drag handling, reader and organizer work. No schema or API changes.
