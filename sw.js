/* service worker مؤقت: بينضف أي كاش قديم ويحوّل أي فتح للنسخة الجديدة */
const NEW_URL = 'https://intensive-nursing.nursehub.workers.dev/';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        try {
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
        } catch (e) {}
        await self.clients.claim();
        try {
            const list = await self.clients.matchAll({ type: 'window' });
            list.forEach((c) => c.navigate(NEW_URL));
        } catch (e) {}
    })());
});

self.addEventListener('fetch', (event) => {
    if (event.request.mode === 'navigate') {
        event.respondWith(Response.redirect(NEW_URL, 302));
    }
});
