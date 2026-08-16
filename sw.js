const CACHE_NAME = "aud-verbal-drill-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./admin.html",
  "./app.css",
  "./app.js",
  "./admin.js",
  "./fsrs.js",
  "./data.js",
  "./sync-config.js",
  "./sync.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./mascot-welcome.png",
  "./mascot-celebrate.png",
  "./mascot-thinking.png",
];

// 問題データ・アプリ本体は毎回まずネットワークから取得し、更新を即座に反映する。
// オフライン時のみキャッシュにフォールバックする(ネットワーク優先)。
const NETWORK_FIRST = [
  "data.js",
  "app.js",
  "fsrs.js",
  "sync.js",
  "sync-config.js",
  "admin.js",
  "app.css",
  "index.html",
  "admin.html",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  const isNetworkFirst = NETWORK_FIRST.some((name) => url.pathname.endsWith(name));

  if (isNetworkFirst) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((res) => {
          const resClone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
        return res;
      }).catch(() => cached);
    })
  );
});
