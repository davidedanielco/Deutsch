// Service worker mínimo: permite instalar a app. Não guarda nada em cache.
// Só trata pedidos do próprio site; o resto (Firebase, letras, ícones) segue normal.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
    if (new URL(e.request.url).origin !== self.location.origin) return;
    e.respondWith(fetch(e.request));
});
