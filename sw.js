// Anpfiff Service Worker: macht die App offline nutzbar (z. B. in der Halle ohne Netz)
const CACHE = 'anpfiff-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Live-Modus: Firebase / Google-APIs nie cachen, direkt durchreichen (Schriftarten von fonts.googleapis.com bleiben offline verfügbar)
  const u = new URL(req.url);
  if (/firebase|firebaseio\.com|firebasedatabase\.app|identitytoolkit|securetoken/.test(u.hostname + u.pathname) ||
      (u.hostname.endsWith('googleapis.com') && u.hostname !== 'fonts.googleapis.com') ||
      (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/'))) return;
  // Netz zuerst (immer neueste Version), bei fehlendem Netz aus dem Cache
  e.respondWith(fetch(req).then(res => {
    if (res.ok && (req.url.startsWith(self.location.origin) || req.url.includes('fonts.g'))) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
