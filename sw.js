// PWA: siempre intenta la red primero para no mostrar precios viejos; la copia guardada solo sirve sin conexión.
const PAGINAS = 'ex-paginas-v1', FOTOS = 'ex-fotos-v1', MAX_FOTOS = 120;
const BASE = ['./', 'style.css', 'app.js', 'store-config.js', 'sb.js', 'img/logo.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(PAGINAS).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('ex-') && k !== PAGINAS && k !== FOTOS).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  // Nada de otros sitios (Supabase, Wompi), ni el panel, ni el pago.
  if (req.method !== 'GET' || url.origin !== location.origin || /\/(admin|pago)/.test(url.pathname)) return;

  if (req.destination === 'image') {
    e.respondWith(caches.open(FOTOS).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) {
        await c.put(req, res.clone());
        const ks = await c.keys();
        if (ks.length > MAX_FOTOS) await c.delete(ks[0]);
      }
      return res;
    }));
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(PAGINAS);
    try {
      const res = await fetch(req);
      if (res.ok && !res.redirected) await c.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') return c.match('./');
      throw err;
    }
  })());
});
