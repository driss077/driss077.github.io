/* Hors connexion : l'application est relue sur le réseau quand il est là, les matchs déjà ouverts restent disponibles. */
const V = 'ligne-1';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(V).then((c) => c.addAll(['./', 'app.css', 'app-donnees.json', 'js/app.js', 'js/outils.js', 'js/terrain.js', 'js/match.js', 'js/equipes.js', 'js/simulateur.js', 'js/etude.js', 'icones/signe.svg']))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('ligne-') && n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !(e.request.url.startsWith(self.registration.scope) || /fonts\.g/.test(e.request.url))) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(V).then((k) => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
