self.oninstall = (e) => self.skipWaiting();
self.onactivate = (e) => e.waitUntil(self.clients.claim());
self.onfetch = (e) => {
  let u = new URL(e.request.url);
  if (
    e.request.method !== "GET" ||
    u.origin !== location.origin ||
    u.pathname.startsWith("/listen/") || u.pathname === "/status"
  )
    return;
  e.respondWith(
    caches.open("uw1").then(async (c) => {
      try {
        let r = await fetch(e.request);
        if (r.ok) await c.put(e.request, r.clone());
        return r;
      } catch {
        return (await c.match(e.request)) || Response.error();
      }
    }),
  );
};
