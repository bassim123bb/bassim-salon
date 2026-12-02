// Service worker: makes the site installable, network-first with offline fallback,
// and shows phone notifications ("your turn is near" / "it's your turn").
const C = 'salon-v4';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(
    fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || new Response('أنت خارج الشبكة', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })))
  );
});

self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) { d = { title: 'الدور ديالك', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'الدور ديالك', {
    body: d.body || '', tag: d.tag, renotify: true, requireInteraction: true, dir: 'rtl', lang: 'ar',
    icon: '/icons/icon-192.png', badge: '/icons/icon-192.png', vibrate: [300, 100, 300, 100, 300],
    data: { url: d.url || '/' },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data || {}).url || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.split('?')[0] === url.split('?')[0] && 'focus' in c) return c.focus();
    return self.clients.openWindow(url);
  }));
});
