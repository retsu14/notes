# Public scrolling controls

The reader header stays fixed across warm-up, catalog and article pages. After 180px of scrolling a circular button returns to the top and focuses main. Reduced motion skips smooth scrolling. Shared styles give the document, sidebars and Studio panels slim violet scrollbars with a native fallback for forced colors and browser limitations.

Docker lint, typecheck, 81 tests and builder passed. The health route still logs missing runtime variables during the build. Isolated Brave verified fixed positions, keyboard and pointer activation, reduced motion and computed scrollbar styles. A development prerender diagnostic about randomBytes appeared on the first catalog visit and did not recur on reload. Other browsers and native OS dropdown menus were not tested.

To recover, reverse the BackToTop component and header spacing in docs-frame.tsx and reader.css together. Shared scrollbar rules in docs.css are independent.
