/* Service worker do Partner — Laudo de Ruído Externo
 * Isolado dos demais apps do mesmo domínio (Contratos, Área de Trabalho...):
 *  - só atua dentro da pasta deste app (escopo "./" = /laudo-ruido/);
 *  - usa caches com prefixo próprio e só apaga os seus;
 *  - não intercepta CDNs nem endereços externos.
 * A página é buscada na rede primeiro (sempre a versão mais nova) e usa o cache só sem internet.
 */
const PREFIXO = 'partner-laudo-ruido-';
const VERSAO = 'v5';
const CACHE = PREFIXO + VERSAO;
const ESCOPO = self.registration.scope;
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/maskable-192.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(ESCOPO)) return; // fora da pasta do app: não mexe
  e.respondWith(
    fetch(req).then(r => {
      if (r.ok && r.type === 'basic') { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
