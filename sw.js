// Arecanut Challenge service worker: network first (updates arrive), cache fallback (works offline)
const CACHE = "arecanut-v9";
const FILES = ["./", "index.html", "manifest.webmanifest", "assets/board.jpg", "assets/poster.jpg", "assets/jungle.jpg", "assets/basket.png", "assets/basketFront.png", "assets/basketFull.png",
  "assets/nut.png", "assets/bat.png", "assets/monkey.png", "assets/net.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then((res) => { const c = res.clone(); caches.open(CACHE).then((x) => x.put(r, c)); return res; }).catch(() => caches.match(r).then((h) => h || caches.match("index.html"))));
});
