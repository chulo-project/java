const CACHE_VERSION = 'v1';
const CACHE_NAME = `aj-study-hub-${CACHE_VERSION}`;

const PRECACHE = [
  './',
  './index.html',
  './css/index.css',
  './data/syllabus.js',
  './data/papers/2077.js',
  './data/papers/2078.js',
  './data/papers/2079.js',
  './data/papers/2080.js',
  './data/papers/2081.js',
  './data/papers/model-i.js',
  './data/papers/model-ii.js',
  './data/papers/collection.js',
  './data/engine.js',
  './data/notes/unit1.js',
  './data/notes/unit2.js',
  './data/notes/unit3.js',
  './data/notes/unit4.js',
  './data/notes/unit5.js',
  './data/notes/unit6.js',
  './data/notes/unit7.js',
  './data/notes/unit8.js',
  './data/answers/2077.js',
  './data/answers/2078.js',
  './data/answers/2079.js',
  './data/answers/2080.js',
  './data/answers/2081.js',
  './data/answers/model-i.js',
  './data/answers/model-ii.js',
  './data/answers/collection.js',
  './js/search.js',
  './js/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys
        .filter(k => k.startsWith('aj-study-hub-') && k !== CACHE_NAME)
        .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      const fetchPromise = fetch(event.request).then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
