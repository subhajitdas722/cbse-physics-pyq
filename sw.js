const CACHE_NAME = "cbse-phy-pyq-v13-4";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./admin.html",
  "./manifest.json",
  "./icon.svg",
  "./css/styles.css?v=13.4",
  "./js/app.js?v=13.4",
  "./js/admin.js?v=13.4",
  "./js/firebase-service.js?v=13.4",
  "./js/firebase-config.js",
  "./js/drive-utils.js?v=13.4",
  "./js/physics-vault.js?v=13.4",
  "./js/mock-test.js?v=13.4",
  "./js/ai-tutor.js?v=13.4",
  "./js/student-tools.js?v=13.4",
  "./js/textbook-diagrams.js?v=13.4",
  "./js/theory-data.js?v=13.4",
  "./js/theory-hub.js?v=13.4",
  "./js/ncert-hub.js?v=13.4",
  "./js/usage-pro.js?v=13.4",
  "./js/pdf-importer.js?v=13.4",
  "./js/pro-features.js?v=13.4",
  "./js/board-mastery-suite.js?v=13.4",
  "./js/dashboard-pro.js?v=13.4",
  "./js/custom-exam.js?v=13.4",
  "./js/board-boosters.js?v=13.4",
  "./assets/formula_visuals/unit_electrostatics.jpg?v=13.4",
  "./assets/formula_visuals/unit_magnetism_ac.jpg?v=13.4",
  "./assets/formula_visuals/unit_optics.jpg?v=13.4",
  "./assets/formula_visuals/unit_modern_physics.jpg?v=13.4",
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
