# Public lessons and notes

Anyone can browse, search and read published public material without signing in. Only the owner can manage content. Keep existing paths, page formats, private visibility, revisions and BlockNote. No migration, account deletion or public registration.

## Approaches

The owner chose modern documentation navigation with editorial typography. A freeform notebook makes ordered lessons harder to follow. A magazine layout gives browsing more space at the expense of the current lesson.

## Reader and Studio

Lead the library with search, subject lists and recent updates. Use a quiet paper surface, legible serif reading text, sans navigation, one accent and a dark theme. Keep desktop navigation, heading links, breadcrumbs and previous/next controls. Collapse navigation on phones. Provide keyboard access, visible focus and useful empty states. Keep writing and publishing in private Studio with clear draft status.

## Stages and recovery

1. Test access first. Close signup, require a configured owner identity and admin role on the server, fail closed when missing. Deny other roles and admins access to Studio, content mutations, role changes and draft previews. Preserve anonymous public reading. Provision the owner privately outside the public site.
2. Update reader and editor presentation. Keep the reader independent of owner configuration.
3. Verify permissions, build, keyboard, theme, navigation and narrow screens using local fixtures. Check remote schema only with read-only access. No remote writes. Keep deployment separate. To recover, revert presentation independently and keep registration closed while correcting owner configuration.

The builder chooses responsive breakpoints, typography scale, theme persistence and component boundaries using the installed stack.

## Approved visual revision

The library uses the full width, with navigation across the top, a prominent search field and an animated book. The desktop reader retains the chapter sidebar. Aim for 60% porcelain, 30% lavender and 10% violet (#603090), with Fraunces for editorial text and Manrope for controls. Honor reduced motion. Keep mobile search and chapter navigation within reach.
