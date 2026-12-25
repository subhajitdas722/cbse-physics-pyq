const CACHE_NAME = "cbse-phy-pyq-v5-2-3";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./admin.html",
  "./manifest.json",
  "./icon.svg",
  "./css/styles.css?v=5.2",
  "./js/app.js?v=5.2",
  "./js/admin.js?v=5.2",
  "./js/firebase-service.js?v=5.2",
  "./js/firebase-config.js",
  "./js/drive-utils.js?v=5.2",
  "./js/physics-vault.js?v=5.2",
  "./js/mock-test.js?v=5.2",
  "./js/ai-tutor.js?v=5.2",
  "./js/student-tools.js?v=5.2",
  "./data/cbse_physics_2023_2026_website_data.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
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
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc =
    event.request.mode === "navigate" ||
    /\.(html|js|css|json)$/i.test(url.pathname) ||
    url.pathname.endsWith("/");

  if (isCodeOrDoc) {
    // Network-First: always fetch latest GitHub Pages updates immediately; fall back to cache offline
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-First for static diagrams/icons
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      });
    })
  );
});
