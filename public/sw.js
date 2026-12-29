// Keep the fallback in the worker itself. Never cache reader or Studio responses.
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || request.mode !== "navigate") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !/^\/(?:docs(?:\/.*)?|lessons|privacy|terms)?$/.test(url.pathname)) return;

  event.respondWith(fetch(request).catch(() => new Response(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Offline | Notebook</title>
<style>
  body { margin:0; min-height:100svh; display:grid; place-items:center; font:1rem/1.6 system-ui;
         background:#fcfafd; color:#271b37; text-align:center }
  main { padding:24px; max-width:34ch }
  h1 { font: bold 2.5rem/1.1 Georgia,serif; margin:16px 0 }
  button { font:inherit; font-weight:650; cursor:pointer; border:0; border-radius:12px;
           background:#603090; color:white; padding:12px 24px }
  @media (prefers-color-scheme:dark) {
    body { background:#181420; color:#f7f2fb }
    button { background:#cda6ff; color:#181420 }
  }
</style>
<main>
  <strong>Notebook</strong>
  <h1>You’re offline</h1>
  <p>Check your connection, then try loading this page again.</p>
  <button onclick="location.reload()">Try again</button>
</main>
</html>`, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } })));
});
