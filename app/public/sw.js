// Service worker DeepMine (audit S9). Cache versionné : changer VERSION à chaque publication
// pour que les téléphones prennent la nouvelle version. La sauvegarde (localStorage) n'est jamais touchée.
const VERSION = 'deepmine-shell-2026-12-20-f';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/app/main.js',
  './src/core/game.js',
  './src/core/bignum.js',
  './src/save/save.js',
  './src/render/theme.js',
  './src/render/view.js',
  './src/render/hud-fx.js',
  './src/app/hold.js',
  './assets/v4-etalon/icon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Réseau d'abord (pour recevoir la version publiée), cache si hors-ligne.
// Évite le mélange d'anciens et de nouveaux fichiers : tout ce qui est lu remplace la copie du cache.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then((resp) => {
      if (resp.ok) {
        const copy = resp.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
      }
      return resp;
    }).catch(() => caches.match(e.request)),
  );
});
