const CACHE_NAME = "cbse-physics-042-v5.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./admin.html",
  "./manifest.json",
  "./icon.svg",
  "./css/styles.css?v=5.0",
  "./js/app.js?v=5.0",
  "./js/admin.js?v=5.0",
  "./js/firebase-service.js?v=5.0",
  "./js/firebase-config.js",
  "./js/drive-utils.js?v=5.0",
  "./js/physics-vault.js?v=5.0",
  "./js/mini-labs.js?v=5.0",
  "./js/mock-test.js?v=5.0",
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
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Skip Firebase / Google APIs so auth & Firestore always stay live
  if (
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("firebaseio.com") ||
    url.hostname.includes("gstatic.com")
  ) {
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
