# Notebook search and social previews

Public links use https://notes.eliesertajanlangit.com independently of the auth origin. The home page, catalog and public readings have canonical links, Open Graph and Twitter cards, a generated 1200 by 630 owl preview, and escaped JSON-LD. The icons and manifest use the Notebook book mark. The root redirects permanently to /docs.

Only the anonymous reader supplies the lesson metadata, breadcrumb list and learning resource. Studio, the notes tracer and restricted lessons use noindex. Catalog pages have crawlable previous and next links and distinct canonical URLs. Filter and alternate sort views use noindex with follow. The sitemap includes public modification dates. Both text exports link to the canonical host.

Docker builder, lint, typecheck and 90 unit tests passed. The existing health route still logs missing runtime settings during the builder stage. A disposable standalone build and Postgres fixture served the icons, manifest, images, crawler files and 56 sitemap entries. A draft was absent from exports and previews. Its streamed reader shell returned 200 with noindex and no private content. The image route returned 404. Isolated Brave confirmed rendered JSON-LD, one description, social artwork, mobile keyboard pagination and filtering.

No production deployment, analytics or search console submission. After deploying, validate the public URLs with search and social crawlers and submit /sitemap.xml. Roll back by deploying the previous application image. No database migration is required for SEO.
