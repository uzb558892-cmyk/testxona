// Testxona xizmat fayli: faqat sahifani oflayn zaxiralaydi.
// Supabase, AI va boshqa saytlarga (API) umuman tegmaydi.
const CACHE = "testxona-v1";

self.addEventListener("install", (e) => { self.skipWaiting(); });

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // faqat o'z saytimizning GET so'rovlari; API va tashqi so'rovlar o'tib ketadi
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  // har doim avval internetdan oladi (yangilanish darrov ko'rinadi), internet yo'q bo'lsa zaxiradan
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
