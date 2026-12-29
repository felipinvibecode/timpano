const V = 'timpano-81bae16ac0', LEVES = ["./", "manifest.webmanifest"], PESADOS = {"icone-180.png": "23d7c5ee3a710743", "icone-192.png": "0c123e9d00de6f7a", "icone-512.png": "3b78f02c05697991", "icone-m.png": "73578d32cbce5fc7", "som/piano.bin": "363264547dc10670", "som/violao.bin": "387183f5549d55a9", "som/cordas.bin": "121bfb61f3f07e27", "som/sopros.bin": "afd24d6312ef0d79", "som/orgao.bin": "b9543aefd16647df", "som/perc.bin": "d916fb9cd4f2107c", "som/voz.bin": "793bd3d3458e05f6"};
// LEVES são baixados a cada versão. PESADOS levam a impressão digital do arquivo: se ela não mudou, a cópia da versão anterior serve e nada é baixado de novo.
// O que já foi guardado não é baixado outra vez: se a rede cair, a próxima tentativa continua de onde parou.
const poe = async (c, u, r) => { const b = await r.blob(); await c.put(u, new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || b.type || 'application/octet-stream' } })); };
const digital = async r => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
const daAnterior = async u => { if (!PESADOS[u]) return null; for (const k of await caches.keys()) { if (!k.startsWith('timpano-') || k === V) continue; const r = await (await caches.open(k)).match(u); if (r && await digital(r.clone()) === PESADOS[u]) return r; } return null; };
const guarda = async (c, u) => {
  if (await c.match(u)) return; const velho = await daAnterior(u).catch(() => null); if (velho) return poe(c, u, velho);
  const r = await fetch(new Request(`${u}?${V}`, { cache: 'reload' })); if (!r.ok) throw r.status; await poe(c, u, r); // o ?versão evita uma cópia velha no caminho
};
const conta = async m => { for (const w of await clients.matchAll({ includeUncontrolled: true })) w.postMessage(m); };
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V), tudo = ['lista.json', ...LEVES, ...Object.keys(PESADOS)]; let n = 0;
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
