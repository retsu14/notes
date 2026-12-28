# Lesson catalog

The warm-up at /docs previews the first three groups. The full card catalog at /lessons keeps subject, order and page in the URL. Old /docs#lessons and catalog query links forward after hydration. Existing article addresses are unchanged. Theme initialization runs once in the root layout. Shared single-select styling reserves 44px for the arrow with a 14px inset and retains native pickers.

Docker lint, typecheck, 81 tests and builder passed. The health route still logs missing runtime auth and database variables in the builder. Isolated Brave verified catalog navigation, keyboard sorting, mobile filters, dark theme persistence, old link handling and widths from 320 to 1440px. Mock Studio checks measured the select spacing in filters, creation and editor visibility. The callout and role selects were not exercised individually. No live writes.

For recovery reverse the catalog route, reader links, cards, skeletons and sitemap as a group. Revert theme placement across all three layouts together. Dropdown CSS can be reversed independently.
