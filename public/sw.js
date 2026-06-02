var CACHE_NAME = 'devxtools-v2';
var URLS_TO_CACHE = [
  '/',
  '/tools/',
  '/tools/json-formatter',
  '/tools/jwt-decoder',
  '/tools/token-counter',
  '/tools/password-generator',
  '/tools/base64-encoder',
  '/tools/url-encoder',
  '/tools/text-case-converter',
  '/tools/hash-generator',
  '/tools/timestamp-converter',
  '/tools/cron-generator',
  '/tools/regex-tester',
  '/tools/css-unit-converter',
  '/tools/qr-generator',
  '/tools/markdown-to-html',
  '/tools/color-contrast',
  '/tools/text-diff',
  '/tools/aspect-ratio',
  '/tools/number-base',
  '/tools/html-entity-encoder'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(URLS_TO_CACHE);
    }).then(function() {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(e) {
  // For non-GET requests, just fetch
  if (e.request.method !== 'GET') {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then(function(response) {
        // If valid response, clone and update cache
        if (response && response.status === 200 && response.type === 'basic') {
          var responseClone = response.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(e.request, responseClone);
          });
        }
        return response;
      })
      .catch(function() {
        return caches.match(e.request);
      })
  );
});
