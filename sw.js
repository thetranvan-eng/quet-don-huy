// Lưu app trên máy để mở nhanh. Luôn ưu tiên bản mới nhất trên mạng.
const KHO = 'don-huy-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const thuVien = u.hostname.endsWith('jsdelivr.net');
  if (!thuVien && u.origin !== location.origin) return;
  const khoa = u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(KHO);
    const cu = await c.match(khoa);
    if (thuVien && cu) return cu; // thư viện đã ghim phiên bản
    try {
      const r = await fetch(e.request);
      if (r.ok) c.put(khoa, r.clone());
      return r;
    } catch (err) {
      if (cu) return cu;
      throw err;
    }
  })());
});
