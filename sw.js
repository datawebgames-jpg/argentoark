// Service worker de ArgentoPro: hace que la pagina se pueda instalar como app.
// Siempre prefiere la red (la pagina cambia seguido); solo si no hay conexion muestra la ultima copia.
const CACHE = 'argentopro-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return; // la API (otro dominio) pasa directo
  e.respondWith(fetch(r).then(res => {
    if (res.ok && r.mode === 'navigate') { const c = res.clone(); caches.open(CACHE).then(ch => ch.put(r, c)); }
    return res;
  }).catch(() => caches.match(r)));
});
