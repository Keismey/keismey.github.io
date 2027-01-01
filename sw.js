// Keismey Studio — service worker du hub.
// Ne gère QUE les fichiers du hub (et les images qu'il affiche).
// Les jeux gardent leurs propres service workers dans leurs dossiers.
// Changer VERSION à chaque mise en ligne qui touche les polices ou les icônes.
const VERSION = 'hub-2.0.0';
const SHELL = 'shell-' + VERSION;
const IMGS = 'hub-img-' + VERSION;   // copies des images affichées : vidées à chaque nouvelle version

const CORE = [
  '/', '/index.html', '/games.js', '/vignettes.js', '/sortis.js', '/site.js', '/site.css', '/ks-studio.js', '/confidentialite.html', '/manifest.webmanifest',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png',
  '/icons/apple-touch-icon.png', '/icons/favicon.png', '/icons/badge-96.png',
  '/visuels/logo.webp', '/visuels/lan-paix.webp', '/visuels/lan-brume.webp',
  '/fonts/montserrat.woff2', '/fonts/cinzel-800.woff2', '/fonts/bungee.woff2', '/fonts/bagel-fat-one.woff2',
  '/fonts/alegreya.woff2', '/fonts/alegreya-italic.woff2',
  '/fonts/alegreya-sans-400.woff2', '/fonts/alegreya-sans-700.woff2'
];
const NETWORK_FIRST = new Set(['/', '/index.html', '/games.js', '/vignettes.js', '/sortis.js', '/site.js', '/site.css', '/ks-studio.js', '/confidentialite.html', '/manifest.webmanifest']);
const HUB_PAGES = new Set(['/', '/index.html']);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => (k.startsWith('shell-') && k !== SHELL) || k === 'img-v1' || (k.startsWith('hub-img-') && k !== IMGS)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;            // GitHub API, etc. : réseau direct
  const path = url.pathname;

  // Pages et config du hub : réseau d'abord (mises à jour immédiates), cache si hors ligne
  if (NETWORK_FIRST.has(path)) {
    e.respondWith(
      // no-cache : on revalide auprès du serveur au lieu de servir la copie du navigateur (10 min sur GitHub Pages)
      fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(path === '/index.html' ? '/' : path, copy)); }
        return res;
      }).catch(() => caches.match(path === '/index.html' ? '/' : path, { ignoreSearch: true }))
    );
    return;
  }

  // Polices et icônes du hub : cache d'abord
  if (CORE.includes(path)) {
    e.respondWith(caches.match(path).then(r => r || fetch(req)));
    return;
  }

  // Couvertures et icônes de jeux affichées PAR le hub : on garde une copie, rafraîchie en fond.
  // (Tout le reste — y compris les pages des jeux — passe sans être touché.)
  let ref = '';
  try { ref = new URL(req.referrer).pathname; } catch (_) {}
  if (req.destination === 'image' && HUB_PAGES.has(ref)) {
    e.respondWith(
      caches.open(IMGS).then(c => c.match(req).then(hit => {
        const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
  }
});

// ---------- Alertes : nouveaux jeux et grosses mises à jour ----------
// Le hub range son état dans le Cache Storage ({ on, lang, seen: [ids] }).
// Réveils : notification push du serveur (push sans contenu, quand une annonce est publiée),
// periodicsync (Android, hub installé) et ouverture du hub (message). On relit alors
// announcements.json et on notifie les annonces pas encore vues.
const PUSH_API = 'https://ks-sync.keismeystudio.workers.dev/v1/';
const STATE_CACHE = 'ks-state', STATE_KEY = '/__ks-state';

async function readState() {
  try { const r = await (await caches.open(STATE_CACHE)).match(STATE_KEY); return r ? await r.json() : {}; } catch (e) { return {}; }
}
async function writeState(st) {
  try { await (await caches.open(STATE_CACHE)).put(STATE_KEY, new Response(JSON.stringify(st), { headers: { 'content-type': 'application/json' } })); } catch (e) {}
}

// fromPush : réveillé par le serveur. Le navigateur exige alors d'afficher une notification :
// s'il n'y a rien de neuf (déjà vue à l'ouverture du hub), on remontre la dernière annonce (même tag, pas de doublon).
async function checkNews(fromPush) {
  const st = await readState();
  // état absent (Cache Storage vidé, par exemple par un jeu du site) : une alerte du serveur prouve que le joueur
  // s'était abonné. On ne le désabonne pas ; on montre seulement la dernière annonce et on remet l'état.
  const lost = st.on === undefined && fromPush;
  if (!st.on && !lost) {
    if (fromPush) try { const s = await self.registration.pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch (e) {}
    return;
  }
  const lang = st.lang === 'en' ? 'en' : 'fr';
  let list;
  try {
    const r = await fetch('/announcements.json', { cache: 'no-store' });
    if (!r.ok) throw 0;
    list = await r.json();
  } catch (e) {
    if (fromPush) await self.registration.showNotification('Keismey Studio', {
      body: lang === 'en' ? 'Something new on the hub.' : 'Du nouveau sur le hub.', icon: '/icons/icon-192.png', badge: '/icons/badge-96.png', tag: 'ks-news', data: { url: '/' }
    }).catch(() => {});
    return;
  }
  list = (Array.isArray(list) ? list : []).filter(n => n && n.id);
  const seen = new Set(lost ? list.slice(0, -1).map(n => n.id) : (st.seen || []));
  if (lost) st.on = true;
  let fresh = list.filter(n => !seen.has(n.id));
  if (!fresh.length && fromPush && list.length) fresh = list.slice(-1);
  if (!fresh.length) return;
  for (const n of fresh.slice(-3)) {                 // au plus 3 d'un coup : les plus récentes
    const m = n[lang] || n.fr || n.en || {};
    try {
      await self.registration.showNotification(m.title || 'Keismey Studio', {
        body: m.body || '',
        icon: '/icons/icon-192.png',
        badge: '/icons/badge-96.png',
        tag: 'ks-' + n.id,
        data: { url: n.url || '/' }
      });
    } catch (e) { return; }                         // permission retirée : on n'insiste pas
  }
  fresh.forEach(n => seen.add(n.id));
  st.seen = [...seen];
  await writeState(st);
}

self.addEventListener('periodicsync', e => { if (e.tag === 'ks-news') e.waitUntil(checkNews()); });
self.addEventListener('push', e => { e.waitUntil(checkNews(true)); });
// le navigateur a renouvelé l'abonnement : on donne la nouvelle adresse au serveur
self.addEventListener('pushsubscriptionchange', e => {
  e.waitUntil((async () => {
    const post = (a, b) => fetch(PUSH_API + a, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b) }).catch(() => {});
    if (e.oldSubscription) await post('push/unsubscribe', { endpoint: e.oldSubscription.endpoint });
    let sub = e.newSubscription;
    if (!sub && e.oldSubscription && e.oldSubscription.options) {
      try { sub = await self.registration.pushManager.subscribe(e.oldSubscription.options); } catch (err) {}
    }
    if (sub) await post('push/subscribe', { endpoint: sub.endpoint });
  })());
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'ks-check') e.waitUntil(checkNews()); });

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      try { const n = w.navigate ? await w.navigate(url) : null; return (n || w).focus(); } catch (_) { try { return w.focus(); } catch (__) {} }
    }
    return self.clients.openWindow(url);
  })());
});
