// Tracker service worker: works offline, and picks up new versions when online.
const C = 'trk28-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-180.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  // Never touch sync calls or non-GET requests
  if (r.method !== 'GET' || !/^https?:/.test(r.url) || u.host === 'script.google.com' || u.host.endsWith('script.googleusercontent.com')) return;
  // Pages: network first so new versions show up straight away, cache when offline
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(x => { if (x.ok) { const cp = x.clone(); caches.open(C).then(c => c.put('./', cp)); } return x; })
      .catch(() => caches.match('./').then(m => m || caches.match('./index.html'))));
    return;
  }
  // Everything else (icons, fonts): cached copy first, refreshed in the background
  e.respondWith(caches.match(r).then(m => {
    const n = fetch(r).then(x => { if (x.ok || x.type === 'opaque') { const cp = x.clone(); caches.open(C).then(c => c.put(r, cp)); } return x; }).catch(() => m);
    return m || n;
  }));
});
