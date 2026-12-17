// this is the service worker. it runs in the background of the browser
// it saves all our files in a cache so the app also opens without internet
// IMPORTANT: it only works on localhost or https, NOT when you double click index.html (file://)

// if we change a file we should count this up (v2, v3 ...) so the old cache gets deleted
const CACHE_NAME = 'ssp-cache-v1';

// all files the app needs to start. the paths start with ./ so it also works in a sub folder
const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './lib/bootstrap/css/bootstrap.min.css',
  './lib/bootstrap/js/bootstrap.bundle.min.js',
  './js/storage.js',
  './js/tasks.js',
  './js/timetable.js',
  './js/reminders.js',
  './js/app.js',
  './js/timetable-view.js',
  './js/pwa.js',
  './img/logo.svg',
  './img/icons/icon-180.png',
  './img/icons/icon-192.png',
  './img/icons/icon-512.png'
];

// install: happens one time when the service worker is new -> put all files in the cache
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  // dont wait until all tabs are closed, use the new version right away
  self.skipWaiting();
});

// activate: delete old caches from older versions (for example ssp-cache-v0)
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.map(function (name) {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// fetch: happens every time the page loads a file
// we try the internet first (so we always get the newest code)
// if there is no internet we take the file from the cache
self.addEventListener('fetch', function (event) {
  // only GET requests can be cached
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        // it worked -> save a copy in the cache for next time
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy);
        });
        return response;
      })
      .catch(function () {
        // no internet -> look in the cache
        // ignoreSearch so index.html?something also finds index.html
        return caches.match(event.request, { ignoreSearch: true });
      })
  );
});
