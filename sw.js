/* Cidade Dorme: guarda os arquivos do jogo no celular.
   Código (html/js): rede primeiro, com resposta guardada se a rede demorar (> 2,5 s) ou cair.
   Imagens e ícones: guardados na primeira vez e servidos direto do celular.
   Vídeos (.mp4) e servidores externos: não passam por aqui. */
var VERSAO = 'cd-v56';
var BASE = ['./', 'index.html', 'engine.js', 'app.js', 'online.js', 'ia.js', 'voz.js', 'detetive.html', 'detetive-motor.js', 'detetive-mapa.js', 'detetive-som.js', 'detetive.js', 'vendor/peerjs.min.js', 'vendor/qrcode.js', 'manifest.json', 'icons/apple-touch-icon.png', 'icons/icon-192.png'];
var IMAGENS = ['carta_verso', 'carta_inocente', 'carta_investigador', 'carta_medico', 'carta_vilao', 'carta_vingador', 'carta_anjo', 'carta_policial', 'carta_bobo', 'carta_fantasma',
  'noite', 'dia', 'mapa_noite', 'preso_poster', 'festa', 'vitoria_cidadaos', 'vitoria_viloes', 'ataque_poster', 'tempestade_poster', 'nave_poster', 'lua_sangue_poster', 'julgamento_poster', 'vinganca_poster',
  'avatar_1', 'avatar_2', 'avatar_3', 'avatar_4', 'avatar_5', 'avatar_6', 'avatar_7', 'avatar_8', 'avatar_1_medo', 'avatar_1_pavor', 'avatar_1_desconfiado', 'avatar_2_medo', 'avatar_2_pavor', 'avatar_2_desconfiado', 'avatar_3_medo', 'avatar_3_pavor', 'avatar_3_desconfiado', 'avatar_4_medo', 'avatar_4_pavor', 'avatar_4_desconfiado', 'avatar_5_medo', 'avatar_5_pavor', 'avatar_5_desconfiado', 'avatar_6_medo', 'avatar_6_pavor', 'avatar_6_desconfiado', 'avatar_7_medo', 'avatar_7_pavor', 'avatar_7_desconfiado', 'avatar_8_medo', 'avatar_8_pavor', 'avatar_8_desconfiado'].map(function (n) { return 'assets/' + n + '.jpg'; })
  .concat(['arma_faca', 'arma_corda', 'arma_veneno', 'arma_martelo', 'arma_tesoura', 'arma_taco', 'envelope', 'env_dentro', 'env_frente', 'env_aba', 'env_verso', 'env_lacre1', 'env_lacre2', 'mapa_caso', 'carro_1', 'carro_2', 'carro_3'].map(function (n) { return 'assets/' + n + '.webp'; }))
  .concat(['eliminado', 'protegido', 'saiu_de_casa', 'ficou_em_casa', 'tempo', 'voto'].map(function (n) { return 'assets/' + n + '.svg'; }));

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSAO).then(function (c) {
    return c.addAll(BASE).then(function () { return Promise.all(IMAGENS.map(function (u) { return c.add(u).catch(function () {}); })); });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSAO; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.clients.claim(); }));
});
function codigo(url) { return /\.(js|json|html)$/.test(url.pathname) || /\/$/.test(url.pathname); }
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || /\.mp4$/.test(url.pathname) || req.headers.has('range')) return;
  if (codigo(url)) {
    /* rede primeiro; se demorar ou falhar, usa a cópia guardada */
    e.respondWith(caches.open(VERSAO).then(function (c) {
      var chave = url.pathname.endsWith('/') ? './' : req;
      var daRede = fetch(req).then(function (r) { if (r.ok) c.put(chave === './' ? './' : req, r.clone()); return r; });
      var guardado = c.match(chave, { ignoreSearch: true });
      return new Promise(function (ok, falha) {
        var feito = false;
        var t = setTimeout(function () { guardado.then(function (g) { if (g && !feito) { feito = true; ok(g); } }); }, 2500);
        daRede.then(function (r) { if (!feito) { feito = true; clearTimeout(t); ok(r); } }, function () {
          clearTimeout(t); guardado.then(function (g) { if (!feito) { feito = true; g ? ok(g) : falha(new Error('offline')); } });
        });
      });
    }));
    return;
  }
  /* imagens e o resto: do celular primeiro */
  e.respondWith(caches.open(VERSAO).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (g) {
      return g || fetch(req).then(function (r) { if (r.ok) c.put(req, r.clone()); return r; });
    });
  }));
});
