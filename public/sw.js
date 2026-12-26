// Pages: newest copy first, saved copy when offline. Files with a hash in the name never change, so the saved copy is used.
const base = new URL('./', self.location).pathname;
self.addEventListener('install', (e) => { e.waitUntil(caches.open('fwc-pages').then((c) => c.add(`${base}desk/`)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(base) || u.pathname.startsWith(`${base}admin/`) || e.request.headers.has('range')) return;
  const fixed = u.pathname.startsWith(`${base}_astro/`), name = fixed ? 'fwc-files' : 'fwc-pages';
  const keep = (r) => { if (r.ok) { const copy = r.clone(); caches.open(name).then((c) => c.put(e.request, copy)).catch(() => {}); } return r; };
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(fixed ? saved().then((r) => r || fetch(e.request).then(keep))
    : fetch(e.request).then(keep).catch(async () => (await saved()) || (e.request.mode === 'navigate' && (await caches.match(`${base}desk/`))) || Response.error()));
});
