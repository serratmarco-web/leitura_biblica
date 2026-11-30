// Bíblia 365 — service worker: funciona offline e permite instalar o app
const PREFIX = 'biblia365-';
const CACHE = PREFIX + 'v5';
const TIMEOUT_MS = 3000;
const ASSETS = ['./', './index.html', './manifest.json', './topicos.json', './icon-192.png', './icon-512.png',
  './inter.woff2', './playfair.woff2', './playfair-italic.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    // apaga só versões antigas deste app: outros PWAs podem dividir a mesma origem
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Rede primeiro (pega atualizações); cache se estiver offline ou se a rede demorar
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  const network = fetch(req).then(async res => {
    if (res.ok) {
      const copy = res.clone();
      try { await (await caches.open(CACHE)).put(req, copy); } catch (err) {}
    }
    return res;
  });
  // mantém o worker ativo para atualizar o cache mesmo após responder pelo cache
  e.waitUntil(network.catch(() => {}));

  // verificação de atualização precisa da resposta real da rede
  if (req.cache === 'no-store' || req.cache === 'reload') { e.respondWith(network); return; }

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // o index.html só serve de reserva para navegação
    const cached = await cache.match(req) || (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);
    if (!cached) return network;

    let timer;
    const slow = new Promise(resolve => { timer = setTimeout(() => resolve(cached), TIMEOUT_MS); });
    try { return await Promise.race([network, slow]); }
    catch (err) { return cached; }
    finally { clearTimeout(timer); }
  })());
});
