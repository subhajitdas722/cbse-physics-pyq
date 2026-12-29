const CACHE_NAME = "cbse-phy-pyq-v12-6";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./admin.html",
  "./manifest.json",
  "./icon.svg",
  "./css/styles.css?v=12.6",
  "./js/app.js?v=12.6",
  "./js/admin.js?v=12.6",
  "./js/firebase-service.js?v=12.6",
  "./js/firebase-config.js",
  "./js/drive-utils.js?v=12.6",
  "./js/physics-vault.js?v=12.6",
  "./js/mock-test.js?v=12.6",
  "./js/ai-tutor.js?v=12.6",
  "./js/student-tools.js?v=12.6",
  "./js/textbook-diagrams.js?v=12.6",
  "./js/theory-data.js?v=12.6",
  "./js/theory-hub.js?v=12.6",
  "./js/ncert-hub.js?v=12.6",
  "./js/pro-features.js?v=12.6",
  "./js/board-mastery-suite.js?v=12.6",
  "./js/dashboard-pro.js?v=12.6",
  "./js/custom-exam.js?v=12.6",
  "./js/board-boosters.js?v=12.6",
  "./assets/formula_visuals/unit_electrostatics.jpg?v=12.6",
  "./assets/formula_visuals/unit_magnetism_ac.jpg?v=12.6",
  "./assets/formula_visuals/unit_optics.jpg?v=12.6",
  "./assets/formula_visuals/unit_modern_physics.jpg?v=12.6",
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
  const isFirebaseSdk =
    (url.origin === "https://www.gstatic.com" && url.pathname.startsWith("/firebasejs/10.12.5/")) ||
    (url.origin === "https://cdn.jsdelivr.net" && url.pathname.startsWith("/npm/firebase@10.12.5/"));

  if (isFirebaseSdk) {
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
    return;
  }

  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc =
    event.request.mode === "navigate" ||
    /\.(html|js|css|json)$/i.test(url.pathname) ||
    url.pathname.endsWith("/");

  if (isCodeOrDoc) {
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
