/* Arandu · service worker
   Estratégia: network-first para o app, com cache de fallback
   (o app precisa da versão mais nova; usar offline é um bônus). */
/* A versão entra no nome do cache: com o cache fixo em 'arandu-v3' o
   service worker servia o index.html antigo do cache em qualquer falha de
   rede, e quem abrisse o app depois de uma atualização continuava na versão
   velha — inclusive numa versão com falha de segurança já corrigida. */
const VERSAO = new URL(self.location.href).searchParams.get('v') || '4.0.76';
const CACHE = 'arandu-' + VERSAO;
const ASSETS = ['./index.html', './manifest.webmanifest', './assets/icon-192.png', './assets/icon-512.png', './assets/icon-maskable-512.png', './assets/bars-waves.webp', './assets/logo/portal.png', './assets/logo/nuvem-1.png', './assets/logo/nuvem-2.png', './assets/logo/nuvem-1-cinza-dourado.png', './assets/logo/nuvem-2-cinza-dourado.png'];

self.addEventListener('install', e => {
  /* skipWaiting: assume já. O app instalado no celular raramente é fechado por
     completo, e sem isto o service worker novo ficava "esperando" — era por isso
     que o compartilhamento não funcionava mesmo com a versão publicada. */
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* endereço do app dentro do escopo deste service worker. Com o app em
   /dojoarandu/index.html o 303 tem de voltar para /dojoarandu/index.html —
   um caminho relativo errado devolvia /compartilhar de novo e o Chrome ficava
   na tela inicial sem abrir nada (o bug relatado em 08/12). */
const RAIZ = new URL('./', self.location.href);
const APP_URL = new URL('index.html?comprovante=1', RAIZ).href;

/* ---------- compartilhar de outro app (WhatsApp → Arandu) ----------
   O sistema operacional faz POST multipart em ./compartilhar com a imagem e o
   texto. O service worker precisa responder ALGO (senão o Android mostra erro),
   então: guarda a imagem e a legenda no cache e devolve um 303 para o app, que
   recolhe tudo ao abrir e mostra a folha "Novo comprovante". */
self.addEventListener('fetch', e => {
  const alvo = new URL(e.request.url);
  if (e.request.method === 'POST' && alvo.pathname.endsWith('/compartilhar')) {
    e.respondWith((async () => {
      try {
        const dados = await e.request.formData();
        const arquivo = dados.get('arquivo');
        const texto = String(dados.get('texto') || dados.get('titulo') || '');
        const c = await caches.open('arandu-share');
        await c.delete('/__comprovante/meta');
        await c.delete('/__comprovante/arquivo');
        if (arquivo && arquivo.size) {
          await c.put('/__comprovante/arquivo', new Response(arquivo, {
            headers: { 'content-type': arquivo.type || 'image/jpeg' }
          }));
        }
        await c.put('/__comprovante/meta', new Response(JSON.stringify({
          texto, tipo: arquivo && arquivo.type || '', quando: new Date().toISOString()
        }), { headers: { 'content-type': 'application/json' } }));
      } catch (_) { /* sem imagem: o app abre o formulário em branco */ }
      /* 303 leva o navegador para o app; o parâmetro só serve de sinal */
      return Response.redirect(APP_URL, 303);
    })());
    return;
  }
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
