/* Latrom - offline support */
const CACHE = "latrom-v1";
const HOSTS = [self.location.hostname, "cdnjs.cloudflare.com", "cdn.jsdelivr.net"];

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !HOSTS.includes(url.hostname)) return;
  e.respondWith(
    fetch(e.request).then(response => {
      if (response.ok || response.type === "opaque") {
        const copy = response.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
      }
      return response;
    }).catch(async () => (await caches.match(e.request)) || Response.error())
  );
});
// END OF SW
