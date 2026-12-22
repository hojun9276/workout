// 인터넷 없이 쓰기 위한 저장 장치 (자동 생성 파일, 직접 고치지 말 것)
const CACHE = 'workout-aec54f49c0';
const ASSETS = ["./", "app.js", "exercises.js", "fig/e004.webp", "fig/e004_t.webp", "fig/e005.webp", "fig/e005_t.webp", "fig/e010.webp", "fig/e010_t.webp", "fig/e016.webp", "fig/e016_t.webp", "fig/e035.webp", "fig/e035_t.webp", "fig/e041.webp", "fig/e041_t.webp", "fig/e043.webp", "fig/e043_t.webp", "fig/e058.webp", "fig/e058_t.webp", "fig/e063.webp", "fig/e063_t.webp", "fig/e064.webp", "fig/e064_t.webp", "fig/e066.webp", "fig/e066_t.webp", "fig/e072.webp", "fig/e072_t.webp", "fig/e086.webp", "fig/e086_t.webp", "fig/e092.webp", "fig/e092_t.webp", "fig/e094.webp", "fig/e094_t.webp", "fig/e130.webp", "fig/e130_t.webp", "fig/e132.webp", "fig/e132_t.webp", "fig/e134.webp", "fig/e134_t.webp", "fig/e150.webp", "fig/e150_t.webp", "fig/e153.webp", "fig/e153_t.webp", "fig/e157.webp", "fig/e157_t.webp", "icons/badge-96.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "manifest.webmanifest", "style.css"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => req.mode === 'navigate' ? caches.match('./') : Response.error())));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./')));
});
