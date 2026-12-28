const CACHE = 'study-tracker-v1';
const PAGES = [
  "./",
  "./index.html",
  "./goals.html",
  "./progress.html",
  "./schedule.html",
  "./tips.html"
];
const ASSETS = [
  "./apple-touch-icon.png",
  "./css/main.css",
  "./fonts/amiri-400.woff2",
  "./fonts/amiri-700.woff2",
  "./fonts/tajawal-400.woff2",
  "./fonts/tajawal-500.woff2",
  "./fonts/tajawal-700.woff2",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./images/favicon.svg",
  "./images/hero-study.svg",
  "./images/logo.svg",
  "./js/goals.js",
  "./js/main.js",
  "./js/progress.js",
  "./js/schedule.js",
  "./js/store.js",
  "./js/tips.js",
  "./manifest.webmanifest"
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(PAGES.concat(ASSETS)); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const accept = request.headers.get('accept') || '';
  const isPage = request.mode === 'navigate' || accept.indexOf('text/html') !== -1;
  if (isPage) {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          const copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
          return response;
        })
        .catch(function () {
          return caches.match(request, { ignoreSearch: true })
            .then(function (hit) { return hit || caches.match('./index.html'); });
        })
    );
    return;
  }
  event.respondWith(
    caches.match(request, { ignoreSearch: true })
      .then(function (hit) {
        if (hit) return hit;
        return fetch(request).then(function (response) {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
          }
          return response;
        });
      })
  );
});
