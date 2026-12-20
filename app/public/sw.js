// Service worker DeepMine. Cache versionné : changer VERSION à chaque publication.
// Réseau d'abord (version publiée), cache si hors-ligne. La sauvegarde (localStorage) n'est jamais touchée.
const VERSION = 'deepmine-shell-2026-12-20-g';
// Fichiers nécessaires au démarrage : si l'un manque, l'installation échoue (on réessaie plus tard).
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/app/main.js',
  './src/app/hold.js',
  './src/core/game.js',
  './src/core/bignum.js',
  './src/save/save.js',
  './src/render/theme.js',
  './src/render/view.js',
  './src/render/hud-fx.js',
];
// Images et SVG : précachés au mieux (un échec ne bloque pas l'installation).
const ASSETS = [
  'assets/machine-drill.svg',
  'assets/miner.svg',
  'assets/v4-etalon/icon.svg',
  'assets/v4-etalon/miner.svg',
  'assets/v4-etalon/ore-copper.svg',
  'assets/v4-etalon/ore-crystal.svg',
  'assets/v4-etalon/ore-gold.svg',
  'assets/v4-etalon/ore-iron.svg',
  'assets/v4-etalon/pebble-p0-a.svg',
  'assets/v4-etalon/pebble-p0-b.svg',
  'assets/v4-etalon/pebble-p0-c.svg',
  'assets/v4-etalon/pebble-p1-a.svg',
  'assets/v4-etalon/pebble-p1-b.svg',
  'assets/v4-etalon/pebble-p1-c.svg',
  'assets/v4-etalon/pebble-p2-a.svg',
  'assets/v4-etalon/pebble-p2-b.svg',
  'assets/v4-etalon/pebble-p2-c.svg',
  'assets/v4-etalon/pebble-p3-a.svg',
  'assets/v4-etalon/pebble-p3-b.svg',
  'assets/v4-etalon/pebble-p3-c.svg',
  'assets/v4-etalon/pickaxe-1.svg',
  'assets/v4-etalon/pickaxe-2.svg',
  'assets/v4-etalon/pickaxe-3.svg',
  'assets/v4-etalon/pickaxe-4.svg',
  'assets/v4-etalon/rock-p0.svg',
  'assets/v4-etalon/rock-p1.svg',
  'assets/v4-etalon/rock-p2.svg',
  'assets/v4-etalon/rock-p3.svg',
  'assets/v4-etalon/shop-bg.svg',
  'assets/v4-etalon/treasures/bourse.svg',
  'assets/v4-etalon/treasures/coffre.svg',
  'assets/v4-etalon/treasures/fossile.svg',
  'assets/v4-etalon/treasures/gemme.svg',
  'assets/v4-etalon/treasures/geode.svg',
  'assets/v4-etalon/treasures/pepite-geante.svg',
  'assets/v4-etalon/treasures/relique.svg',
  'assets/v4-etalon/treasures/rune.svg',
  'assets/v5-gemini/miner_base_0.png',
  'assets/v5-gemini/miner_base_1.png',
  'assets/v5-gemini/miner_base_1_hit.png',
  'assets/v5-gemini/miner_base_1_up.png',
  'assets/v5-gemini/miner_base_2.png',
  'assets/v5-gemini/miner_base_3.png',
  'assets/v5-gemini/miner_base_4.png',
  'assets/v5-gemini/miner_foreur_0.png',
  'assets/v5-gemini/miner_foreur_1.png',
  'assets/v5-gemini/miner_foreur_2.png',
  'assets/v5-gemini/miner_foreur_3.png',
  'assets/v5-gemini/miner_foreur_4.png',
  'assets/v5-gemini/miner_prospecteur_0.png',
  'assets/v5-gemini/miner_prospecteur_1.png',
  'assets/v5-gemini/miner_prospecteur_2.png',
  'assets/v5-gemini/miner_prospecteur_3.png',
  'assets/v5-gemini/miner_prospecteur_4.png',
  'assets/v5-gemini/pebble-p0-a.png',
  'assets/v5-gemini/pebble-p1-a.png',
  'assets/v5-gemini/pebble-p2-a.png',
  'assets/v5-gemini/pebble-p3-a.png',
  'assets/v5-gemini/pickaxe-1.png',
  'assets/v5-gemini/pickaxe-2.png',
  'assets/v5-gemini/pickaxe-3.png',
  'assets/v5-gemini/pickaxe-4.png',
  'assets/v5-ui/btn-danger.svg',
  'assets/v5-ui/btn-primary.svg',
  'assets/v5-ui/btn-secondary.svg',
  'assets/v5-ui/btn-shop.svg',
  'assets/v5-ui/gauge-cursor.png',
  'assets/v5-ui/gauge-fill.png',
  'assets/v5-ui/gauge-frame.png',
  'assets/v5-ui/gauge-milestone.png',
  'assets/v5-ui/gauge-record.png',
  'assets/v5-ui/icon-prestige-recraft.webp',
  'assets/v5-ui/panel.svg',
  'assets/v5-ui/shop-bg.svg',
  'assets/v5-ui/tab-mineurs.svg',
  'assets/v5-ui/tab-pioche.svg',
  'assets/v5-ui/tab-prestige.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL);
    await Promise.all(ASSETS.map((u) => c.add(u).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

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
    }).catch(async () => {
      const hit = await caches.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      // Page de repli : on rend la page principale hors-ligne
      if (e.request.mode === 'navigate') return (await caches.match('./index.html')) || Response.error();
      return Response.error();
    }),
  );
});
