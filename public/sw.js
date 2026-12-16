
const CACHE_NAME = 'avatar-image-cache-v11';
// Keep the offline avatar collection, without competing with the initial view
// or downloading full-size mockup photos that this worker never serves.
const AVATAR_URLS = [
  '/assets/avatars/t3_headshot.jpg',
  ...Array.from({ length: 59 }, (_, i) => '/assets/avatars/male_' + (i + 1) + '.webp'),
  ...Array.from({ length: 109 }, (_, i) => '/assets/avatars/female_' + (i + 1) + '.webp')
];

async function cacheAvatars() {
  const cache = await caches.open(CACHE_NAME);
  const saved = new Set((await cache.keys()).map(request => new URL(request.url).pathname));
  const remaining = AVATAR_URLS.filter(url => !saved.has(url));
  for (let i = 0; i < remaining.length; i += 4) {
    await Promise.allSettled(remaining.slice(i, i + 4).map(url =>
      cache.add(new Request(url, { priority: 'low' }))
    ));
  }
}

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(cacheAvatars());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter(key => key.startsWith('avatar-image-cache-') && key !== CACHE_NAME).map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  const isAvatarRequest = url.includes('/assets/avatars/');
  
  if (isAvatarRequest && event.request.method === 'GET') {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return networkResponse;
        }).catch(() => {
          return caches.match('/assets/avatars/female_1.webp');
        });
      })
    );
  }
});
