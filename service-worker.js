const CACHE_NAME = "calendario-consum-v1";
const FILES_TO_CACHE = [
  "./Calendario_Consum_Mobile_V3.html",
  "./Logo-CONSUM-Coop..jpg",
  "./manifest.json"
];

self.addEventListener("install", (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (evt) => {
  evt.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (evt) => {
  evt.respondWith(
    caches.match(evt.request).then((response) => response || fetch(evt.request))
  );
});
