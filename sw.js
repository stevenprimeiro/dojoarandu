/* Arandu · service worker
   Estratégia: network-first para o app, com cache de fallback
   (o app precisa da versão mais nova; usar offline é um bônus). */
/* A versão entra no nome do cache: com o cache fixo em 'arandu-v3' o
   service worker servia o index.html antigo do cache em qualquer falha de
   rede, e quem abrisse o app depois de uma atualização continuava na versão
   velha — inclusive numa versão com falha de segurança já corrigida. */
const VERSAO = new URL(self.location.href).searchParams.get('v') || '3.3.56';
const CACHE = 'arandu-' + VERSAO;
const ASSETS = ['./index.html', './manifest.webmanifest', './assets/icon-192.png', './assets/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; /* Supabase e WhatsApp passam direto */
  e.respondWith(
    fetch(e.request)
      .then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return r;
      })
      .catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
  );
});
