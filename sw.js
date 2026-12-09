// Service worker mínimo: permite instalar a app. Não guarda nada em cache
// (a página vem sempre da internet, por isso as atualizações aparecem logo).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
