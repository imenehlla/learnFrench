/*
  Fait marcher l'appli sans connexion.
  - Les pages et les leçons : on essaie Internet d'abord (pour avoir les nouveautés),
    sinon on prend la copie gardée sur le téléphone.
  - Les vocaux et les polices : on garde une copie dès la première écoute.
  Tu n'as normalement jamais besoin de modifier ce fichier.
*/
const CACHE = 'petit-cahier';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'lessons.js', 'manifest.json',
              'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isAudio = url.pathname.includes('/audio/');
  const isFont = url.host.includes('fonts.googleapis.com') || url.host.includes('fonts.gstatic.com');

  if (isAudio || isFont) {
    // copie locale d'abord
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  // Internet d'abord, copie locale si pas de réseau
  e.respondWith(caches.open(CACHE).then(async c => {
    try {
      const res = await fetch(req, {cache: 'no-cache'});
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch {
      return (await c.match(req, {ignoreSearch: true}))
          || (req.mode === 'navigate' ? await c.match('index.html') : undefined)
          || Response.error();
    }
  }));
});
