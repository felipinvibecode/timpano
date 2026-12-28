const V = 'timpano-c283f27245', LISTA = ["./", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "icone-m.png", "som/piano.bin", "som/violao.bin", "som/cordas.bin", "som/sopros.bin", "som/orgao.bin", "som/perc.bin", "som/voz.bin"];
// o que já foi guardado não é baixado de novo: se a rede cair, a próxima tentativa continua de onde parou
const guarda = async (c, u) => { if (await c.match(u)) return; const r = await fetch(new Request(u, { cache: 'reload' })); if (!r.ok) throw r.status; const b = await r.blob(); await c.put(u, new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || b.type || 'application/octet-stream' } })); };
const conta = async m => { for (const w of await clients.matchAll({ includeUncontrolled: true })) w.postMessage(m); };
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V), tudo = ['lista.json', ...LISTA]; let n = 0;
  for (const u of tudo) {
    for (let t = 0; ; t++) { try { await guarda(c, u); break; } catch (x) { if (t > 3) throw x; await new Promise(k => setTimeout(k, 600 * (t + 1))); } }
    await conta({ tp: 'guarda', p: ++n / tudo.length });
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('timpano-') && k !== V) await caches.delete(k); await clients.claim(); })()));
// a cópia guardada vem sempre primeiro: funciona sem rede e mesmo se o site sair do ar
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => (await caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request))());
});
