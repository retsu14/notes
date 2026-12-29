# Public notices and app installation

The reader footer links to /privacy, /terms and the author's portfolio contact page. Existing Studio footer text remains visible. The optional feedback field links to /privacy#feedback and asks readers to omit student details. Review the notice if the contact, analytics, hosting or retention practices change. These pages do not certify legal compliance.

The manifest opens /docs in standalone mode and offers /lessons as a shortcut. Production registers /sw.js. Readers can use Install Notebook when the browser offers it, or the browser's installation menu. On iPhone, use Safari's Share menu and Add to Home Screen.

On a network failure during public page navigation, the worker serves a small built-in retry screen. It never saves page responses. Studio, API requests, form submissions and client-side data requests bypass the fallback. Lessons require a connection.

## Verification

Docker build, lint, typecheck and 91 tests passed. Isolated Brave checks covered desktop and mobile layouts, keyboard navigation, the feedback hint and target, both sitemap links, the 192px and 512px icons, service worker activation, a simulated install prompt, offline navigation, reconnection and a normal 404. Cache Storage stayed empty. The local standalone preview returned 404 for the Vercel Insights script. An actual device installation and deployed analytics were not tested.

## Recovery

The notices require no database changes. If retiring the worker, first serve a replacement at /sw.js that unregisters itself. Removing the registration code alone does not unregister existing installations.
