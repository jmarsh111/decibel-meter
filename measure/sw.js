// Room Measure moved to /room-measure/. This worker removes itself and its old cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(caches.delete('roommeasure-v1').then(() => self.registration.unregister())); });
