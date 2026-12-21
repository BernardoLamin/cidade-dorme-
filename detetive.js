/* O Caso da Cidade: telas do modo detetive (você contra a IA). Regras em detetive-motor.js. */
(function () {
'use strict';
var D = window.Caso, C = D.CARTAS, M = window.CasoMapa, A = window.CasoSom, Som = A.Som, app = document.getElementById('app'), folha = document.getElementById('folha');
function $(q, r) { return (r || document).querySelector(q); }
function ler(k, p) { try { var v = localStorage.getItem('cd_det_' + k); return v == null ? p : v; } catch (e) { return p; } }
function gravar(k, v) { try { localStorage.setItem('cd_det_' + k, v); } catch (e) {} }
function sorte(v) { return v[Math.floor(Math.random() * v.length)]; }
function maius(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

/* ---------- desenhos ---------- */
function svg(d, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>'; }
var ICO = M.ICO;
var I = {
  bloco: svg('<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>'), sair: svg('<path d="M15 5l-7 7 7 7"/>'),
  som: svg('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9c1.500 2 1.500 4 0 6"/>'), mudo: svg('<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>')
};
var BOLHAS = '<svg class="bolha" viewBox="0 0 64 64" fill="#6fe86a" stroke="#0b0a17" stroke-width="1.8" aria-hidden="true"><circle cx="50" cy="22" r="3.4"/><circle cx="56" cy="12" r="2.4"/><circle cx="11" cy="17" r="2.8"/></svg>';
function arma(id) { return '<img class="arma" src="assets/arma_' + id + '.webp" alt="">' + (id === 'veneno' ? BOLHAS : ''); }
var ENV = '<img src="assets/envelope.webp" alt="">';
/* envelope em camadas: fundo, cartas, frente, aba e as duas metades do lacre. cls: guarda, tensao ou abre */
function envelope(cls, cartas) {
  function c(n) { return '<img class="' + n + '" src="assets/env_' + n + '.webp" alt="">'; }
  return '<div class="env ' + cls + '">' + c('dentro') + (cartas || '') + c('frente') + '<div class="tampa">' + c('aba') + c('verso') + '</div>' + c('lacre1') + c('lacre2') + '</div>';
}
function av(n, hum, cls) { return '<img class="av ' + (cls || '') + '" src="assets/avatar_' + n + (hum ? '_' + hum : '') + '.jpg" alt="">'; }
function carta(id, at) {
  var c = C[id], tag = at ? 'button' : 'span';
  return '<' + tag + (at ? ' type="button" ' + at : '') + ' class="carta ' + c.tipo + ' k-' + id + '">' + (c.tipo === 's' ? '<img src="assets/avatar_' + c.av + '.jpg" alt="">' : c.tipo === 'a' ? '<div>' + arma(id) + '</div>' : '<div style="' + M.vista(id) + '"><i style="color:' + M.PRED[id].cor + '">' + svg(ICO[id]) + '</i></div>') + '<b' + (c.nome.length > 8 ? ' class="lg"' : '') + '>' + c.nome + '</b></' + tag + '>';
}
function dado(n) { var p = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] }[n]; return '<svg class="dado" viewBox="0 0 4 4" role="img" aria-label="' + n + '">' + p.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r=".4"/>'; }).join('') + '</svg>'; }

/* ---------- estado ---------- */
var g = null, mentes = [], EU = 0, notas = {}, fatos = {}, partida = 0, adiantar = null, pref = { av: +ler('av', 6), n: +ler('n', 4), nivel: +ler('nivel', 2) };
var escolha = null, alvoLug = null, trilho = [];

/* espera que dá para adiantar tocando na fala */
function espera(ms) { var p = partida; return new Promise(function (ok, sai) { var t = setTimeout(fim, ms); function fim() { clearTimeout(t); adiantar = null; if (p === partida) ok(); } adiantar = fim; }); }
function J(i) { return g.jogadores[i]; }
function nomeDe(i) { return i === EU ? 'Você' : J(i).nome; }

/* ---------- início ---------- */
function inicio() {
  partida++; g = null; fechar(); A.calar(); A.trilha('');
  app.innerHTML = '<div class="capa">' + ENV + '</div><div class="corpo"><div><h1>O Caso da Cidade</h1></div>' +
    '<p>O dono do jornal foi encontrado sem vida, e os oito vizinhos são suspeitos. Descubra <b>quem foi</b>, <b>com o quê</b> e <b>onde</b> antes dos outros detetives.</p>' +
    '<div><div class="rot">Quem é você?</div><div class="quem">' + D.SUSPEITOS.map(function (s) { return '<button type="button" data-a="av" data-v="' + s.av + '" aria-pressed="' + (pref.av === s.av) + '">' + av(s.av) + s.nome + '</button>'; }).join('') + '</div></div>' +
    '<div><div class="rot">Quantos detetives na mesa?</div><div class="lin">' + [3, 4, 5, 6].map(function (n) { return '<button type="button" class="seg" data-a="n" data-v="' + n + '" aria-pressed="' + (pref.n === n) + '">' + n + '</button>'; }).join('') + '</div></div>' +
    '<div><div class="rot">Dificuldade</div><div class="lin">' + ['Fácil', 'Normal', 'Difícil'].map(function (t, i) { return '<button type="button" class="seg" data-a="nivel" data-v="' + (i + 1) + '" aria-pressed="' + (pref.nivel === i + 1) + '">' + t + '</button>'; }).join('') + '</div></div>' +
    '<button type="button" class="btn" data-a="comecar">Abrir o caso</button><div class="lin"><button type="button" class="btn sec" data-a="regras">Como jogar</button><button type="button" class="btn sec" data-a="voltar">Outros jogos</button></div></div>';
}
function regras() {
  abrir('<div class="cab"><h2>Como jogar</h2><button type="button" class="ic" data-a="fechar" aria-label="Fechar">' + I.x + '</button></div>' +
    '<p><b>O segredo.</b> Um suspeito, uma arma e um lugar foram separados num envelope. As outras 20 cartas foram distribuídas: se você viu uma carta, ela não está no envelope.</p>' +
    '<p><b>Sua vez.</b> Jogue os dados e toque num prédio. Os acesos dá para alcançar agora; nos outros você chega mais perto. Padaria e clínica, teatro e delegacia são ligados por bueiros, sem dado. Fora da hora de andar, toque num prédio para ver o que você já sabe dele.</p>' +
    '<p><b>Palpite.</b> Dentro de um lugar, diga quem foi e com que arma. O lugar é sempre aquele em que você está. O primeiro detetive da ordem que tiver uma dessas cartas mostra uma, só para você.</p>' +
    '<p><b>Bloco.</b> Ele marca sozinho o que é certeza. O resto é com você: toque nos quadradinhos para anotar, e veja em Palpites quem mostrou carta para quem.</p>' +
    '<p><b>Acusação.</b> Quando tiver certeza, acuse. Se acertar, vence. Se errar, sai do caso e só continua mostrando cartas.</p>');
}
function comecar() {
  partida++;
  var outros = D.embaralhar(D.SUSPEITOS.filter(function (s) { return s.av !== pref.av; }), Math.random).slice(0, pref.n - 1);
  g = D.novo([{ av: pref.av, humano: true }].concat(outros.map(function (s) { return { av: s.av }; })));
  mentes = g.jogadores.map(function (j, i) { return i === EU ? null : new D.Mente(g, i, pref.nivel); });
  g.vez = Math.floor(Math.random() * g.jogadores.length);
  notas = {}; fatos = {};
  D.IDS.forEach(function (c) { notas[c] = {}; fatos[c] = {}; var minha = J(EU).mao.indexOf(c) >= 0; fatos[c][EU] = minha ? 'tem' : 'nao'; if (minha) donoCerto(c, EU); });
  escolha = null; alvoLug = null;
  montar(); abertura();
}
/* fim da narração (com mínimo e máximo), ou um toque na fala */
function esperaFala(min, max) {
  var p = partida, t0 = Date.now();
  return new Promise(function (ok) { var t = setInterval(function () { var d = Date.now() - t0; if (d > max || (d > min && !A.falando())) fim(); }, 80); function fim() { clearInterval(t); adiantar = null; if (p === partida) ok(); } adiantar = fim; });
}
async function abertura() {
  A.trilha('noir'); dizer(null, 'O dono do jornal está morto. A verdade está neste envelope.');
  A.preparar(['vez1', 'vez2'].concat(D.IDS, ['quem', 'como', 'onde', 'silencio', 'acusa', 'erro', 'venceu', 'perdeu', 'arquivo', 'bueiro']));
  var v = '<i></i>'; $('#cena').innerHTML = envelope('guarda', v + v + v); $('#tab').classList.add('noite');
  [500, 800, 1100].forEach(function (t) { setTimeout(Som.carta, t); }); setTimeout(Som.carimbo, 2620); setTimeout(function () { if (g) A.narrar('intro' + sorte([1, 2, 3])); }, 250);
  await esperaFala(3400, 9500); $('#cena').innerHTML = ''; $('#tab').classList.remove('noite'); A.calar(); dizer(null, 'As cartas foram distribuídas. As suas estão aqui embaixo.'); await espera(1500); turno();
}
function donoCerto(c, p) { g.jogadores.forEach(function (j) { fatos[c][j.id] = j.id === p ? 'tem' : 'nao'; }); }

/* ---------- mesa ---------- */
var CORES = ['#ffc22e', '#ff6b6b', '#4cc9f0', '#80ed99', '#c77dff', '#ff9f6e'], VISTA = { s: 0.5, x: 0, y: 0, W: 390, T: 60, livre: 400 };
function montar() {
  app.innerHTML = '<div class="jogo"><div id="tab"><div id="mundo">' + M.html(D, CALMO) +
    g.jogadores.map(function (j) { return '<div class="peao" id="pe' + j.id + '" style="--jog:' + CORES[j.id] + '"><div><span></span>' + av(j.av) + (j.id === EU ? '<b>você</b>' : '') + '</div></div>'; }).join('') + '</div><div class="chuva"></div><div class="raio"></div><div id="cena"></div><div id="dados3d"></div><div id="balao" hidden></div></div>' +
    '<div class="topo"><button type="button" class="ic" data-a="sair" aria-label="Sair do caso">' + I.sair + '</button><div class="mesa" id="mesa"></div><button type="button" class="ic" data-a="som" aria-label="Som" id="bsom"></button><button type="button" class="ic" data-a="bloco" aria-label="Bloco de anotações">' + I.bloco + '</button></div>' +
    '<div class="painel"><button type="button" class="fala" data-a="adiantar" id="fala" aria-live="polite"></button><div class="acoes" id="acoes"></div><div class="mao">' + J(EU).mao.map(function (c) { return carta(c, 'data-a="cutucar" data-v="' + c + '"'); }).join('') + '</div></div></div>';
  window.scrollTo(0, 0); pintar(); medir(); g.jogadores.forEach(function (j) { $('#pe' + j.id).classList.add('pronto'); }); tempestade(partida);
}
var CALMO = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
/* encaixa a cidade entre a barra de cima e o painel */
function medir() {
  var t = $('#tab'); if (!t) return; var W = t.clientWidth, H = t.clientHeight, T = $('.topo').offsetHeight, P = $('.mao').offsetHeight + 142, livre = H - P - T;
  var s = Math.max(W / 756 * 0.84, Math.min(W / 756, livre / 950));
  VISTA = { s: s, W: W, H: H, T: T, P: P, livre: livre, x: (W - 756 * s) / 2, y: Math.min(0, T + livre / 2 - 722 * s) };
  t.style.setProperty('--p', P + 'px'); t.style.setProperty('--t', T + 'px'); cam(1);
}
window.addEventListener('resize', medir);
/* câmera: z = aproximação; p = ponto da cidade; alt = altura dele na área livre (0 a 1) */
function cam(z, p, alt) {
  var m = $('#mundo'), v = VISTA; if (!m) return; var S = v.s * z, x = v.x, y = v.y;
  if (p) { x = v.W / 2 - p[0] * S; y = v.T + v.livre * (alt || 0.5) - p[1] * S; if (756 * S > v.W) x = Math.max(v.W - 756 * S, Math.min(0, x)); else x = (v.W - 756 * S) / 2; y = Math.max(v.H - v.P * 0.7 - 1344 * S, Math.min(0, y)); }
  m.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + S.toFixed(4) + ')'; v.z = [x, y, S]; balao();
}
function tempestade(p) { setTimeout(function () { if (p !== partida || !$('#tab')) return; if (!document.hidden) { if (!CALMO) reanimar($('.raio'), 'cai'); setTimeout(Som.trovao, 500); } tempestade(p); }, 16000 + Math.random() * 26000); }
function reanimar(e, cls) { if (!e) return; e.classList.remove(cls); void e.getBoundingClientRect(); e.classList.add(cls); }
function vibra(v) { try { if (navigator.vibrate) navigator.vibrate(v); } catch (e) {} }
/* balão com o que se sabe de um lugar */
function balao(h, p) {
  var b = $('#balao'); if (!b) return; if (!h) { b.hidden = true; return; } b.innerHTML = h; b.hidden = false;
  var z = VISTA.z, w = Math.min(230, VISTA.W - 24), x = Math.max(12, Math.min(VISTA.W - w - 12, z[0] + p[0] * z[2] - w / 2)), y = z[1] + p[1] * z[2]; b.style.cssText = 'width:' + w + 'px;left:' + x + 'px;top:' + Math.max(VISTA.T + 4, y) + 'px'; b.style.setProperty('--seta', (z[0] + p[0] * z[2] - x) + 'px'); reanimar(b, 'abre');
}
function espiar(l) {
  Som.toque(); var q = g.jogadores.filter(function (j) { return j.pos === l; }).map(function (j) { return j.id === EU ? 'você' : j.nome; }), dono = g.jogadores.filter(function (j) { return fatos[l][j.id] === 'tem'; })[0], t = D.TUNEL[l];
  balao('<b style="color:' + M.PRED[l].cor + '">' + C[l].nome + '</b>' + (dono ? 'Fora de suspeita: a carta está com ' + (dono.id === EU ? 'você' : dono.nome) + '.' : 'Ainda pode ser o lugar do crime.') + (q.length ? '<br>Aqui agora: ' + q.join(', ') + '.' : '') + (t ? '<br>Bueiro para ' + C[t].nome + '.' : ''), [M.PRED[l].topo[0], M.PRED[l].topo[1] + 48]);
}
/* dados: dois cubos rolando sobre a cidade */
var FACE = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
var rolagem = 0;
async function rolar(d) {
  var c = $('#dados3d'), p = partida; acoes(''); balao(); Som.dado(); vibra([20, 40, 20, 40, 30]);
  var rol = ++rolagem; c.classList.remove('some'); c.innerHTML = d.map(function () { return '<div class="queda"><div class="tomba"><div class="cubo">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<div class="f' + n + '">' + dado(n) + '</div>'; }).join('') + '</div></div></div>'; }).join('') + '<strong hidden>' + (d[0] + d[1]) + '</strong>';
  d.forEach(function (n, i) {
    var e = c.children[i], cb = $('.cubo', e), f = FACE[n], fim = 'rotateX(' + f[0] + 'deg) rotateY(' + f[1] + 'deg)'; cb.style.transform = fim; if (CALMO) return;
    var gx = (i ? -1 : 1) * 720 + f[0], gy = 1080 + f[1];
    cb.animate([{ transform: 'rotateX(' + gx + 'deg) rotateY(' + gy + 'deg)' }, { transform: fim }], { duration: 1050 + i * 130, easing: 'cubic-bezier(.15,.65,.35,1)' });
    e.animate([{ transform: 'translate(' + (i ? 210 : -210) + 'px,-330px) scale(1.7)', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'translate(' + (i ? 50 : -60) + 'px,20px) scale(1)', offset: 0.38, easing: 'cubic-bezier(.2,.5,.5,1)' }, { transform: 'translate(' + (i ? 20 : -30) + 'px,-64px) scale(1.12)', offset: 0.6, easing: 'cubic-bezier(.5,0,.8,.5)' }, { transform: 'translate(0,8px)', offset: 0.82 }, { transform: 'none' }], { duration: 1050 + i * 130 });
  });
  await new Promise(function (ok) { setTimeout(ok, CALMO ? 50 : 1220); }); if (p !== partida) return new Promise(function () {});
  $('strong', c).hidden = false; Som.toque(); setTimeout(function () { if (rol !== rolagem) return; c.classList.add('some'); setTimeout(function () { if (rol === rolagem) { c.innerHTML = ''; c.classList.remove('some'); } }, 260); }, 900); await espera(850);
}
/* carta voando de um rosto para outro, na barra de cima */
function voar(de, ate) {
  var a = document.querySelectorAll('.pess'); if (CALMO || !a[de] || !a[ate]) return;
  var x = a[de].getBoundingClientRect(), y = a[ate].getBoundingClientRect(), e = document.createElement('img'), dx = y.left - x.left;
  e.src = 'assets/carta_verso.jpg'; e.alt = ''; e.className = 'voa'; e.style.left = x.left + 8 + 'px'; e.style.top = x.top + 14 + 'px'; document.body.appendChild(e);
  e.animate([{ transform: 'scale(.5)' }, { transform: 'translate(' + dx / 2 + 'px,70px) scale(1.7) rotate(180deg)', offset: 0.5 }, { transform: 'translate(' + dx + 'px,0) scale(.5) rotate(360deg)' }], { duration: 1100, easing: 'ease-in-out' }).onfinish = function () { e.remove(); };
}
function reage(i, t) { var e = document.querySelectorAll('.pess')[i]; if (!e) return; var b = document.createElement('em'); b.textContent = t; b.className = t === '✕' ? 'n' : 's'; e.appendChild(b); reanimar(e, 'pula'); }
/* peões no mesmo ponto ficam lado a lado, na porta do lugar */
function lugarPeao(j) {
  var c = D.CASAS[j.pos], juntos = g.jogadores.filter(function (o) { return o.pos === j.pos; }), k = juntos.indexOf(j), n = juntos.length, passo = Math.min(62, 230 / n), meia = passo * (n - 1) / 2;
  return [c[0] + (k - (n - 1) / 2) * passo + Math.max(0, 46 + meia - c[0]) - Math.max(0, c[0] + meia - 710), c[1] + (D.ehLugar(j.pos) ? 14 : 2)];
}
function pintar() {
  if (!g || !$('#mesa')) return;
  $('#mesa').innerHTML = g.jogadores.map(function (j) { return '<button type="button" class="pess' + (g.vez === j.id && !g.fim ? ' vez' : '') + (j.fora ? ' fora' : '') + '" data-a="bloco" aria-label="' + nomeDe(j.id) + ', ' + j.mao.length + ' cartas' + (j.fora ? ', fora do caso' : '') + '" style="--jog:' + CORES[j.id] + '">' + av(j.av) + '<i>' + j.mao.length + '</i></button>'; }).join('');
  $('#bsom').innerHTML = A.pref.som || A.pref.musica || A.pref.narra ? I.som : I.mudo;
  g.jogadores.forEach(function (j) {
    var e = $('#pe' + j.id), p = lugarPeao(j), x = p[0].toFixed(0), y = p[1].toFixed(0), dx = Math.abs(x - (e.dataset.x || x)) + Math.abs(y - (e.dataset.y || y));
    if (dx) { e.style.transitionDuration = dx > 110 ? '.75s' : '.2s'; reanimar(e.firstElementChild, dx > 110 ? 'voo' : 'hop'); }
    e.dataset.x = x; e.dataset.y = y; e.style.transform = 'translate(' + x + 'px,' + y + 'px)'; e.style.zIndex = Math.round(+y / 10) + (g.vez === j.id ? 200 : 0); e.classList.toggle('vez', g.vez === j.id && !g.fim); e.classList.toggle('fora', j.fora);
  });
  var eu = J(EU).pos, pode = [];
  document.querySelectorAll('.lug').forEach(function (b) { var v = b.dataset.v, d = alvoLug ? D.distancia(eu, v) : 0, ok = !!alvoLug && d > 0 && d <= alvoLug; if (ok) pode.push(v); b.classList.toggle('pode', ok); b.classList.toggle('meio', !!alvoLug && d > alvoLug); });
  document.querySelectorAll('.placa').forEach(function (b) { b.classList.toggle('apaga', !!alvoLug && pode.indexOf(b.dataset.v) < 0); });
  M.foco(alvoLug ? pode : null);
  document.querySelectorAll('.piso path').forEach(function (e) { var c = e.dataset.c; e.classList.toggle('al', !!alvoLug && c !== eu && D.distancia(eu, c) <= alvoLug); e.classList.toggle('rota', trilho.indexOf(c) >= 0); });
}
function dizer(i, h, hum) { $('#fala').innerHTML = (i == null ? '' : av(J(i).av, hum)) + '<div>' + h + '</div>'; reanimar($('#fala'), 'nova'); }
function acoes(h) { $('#acoes').innerHTML = h || ''; }
function botao(a, t, c, off) { return '<button type="button" class="btn ' + (c || '') + '" data-a="' + a + '"' + (off ? ' disabled' : '') + '>' + t + '</button>'; }
/* espera a pessoa tocar numa das ações; devolve [ação, valor] */
function pedir() { return new Promise(function (ok) { escolha = ok; }); }
function responder(a, v) { var f = escolha; if (f) { escolha = null; f([a, v]); } }

async function andar(j, casas) {
  var p = partida, fim = j.pos;
  if (casas.length) { j.pos = casas[0]; trilho = casas.slice(); pintar(); cam(1.55, D.CASAS[j.pos], 0.55); Som.passo(); await espera(380); }
  for (var i = 1; i < casas.length; i++) { j.pos = casas[i]; trilho = casas.slice(i); pintar(); Som.passo(); cam(1.55, D.CASAS[j.pos], 0.55); await espera(215); if (p !== partida) return; }
  j.pos = fim; trilho = []; pintar(); if (casas.length) { if (D.ehLugar(fim)) acende(fim); await espera(500); }
}
function acende(l) { reanimar(document.querySelector('.lug[data-v="' + l + '"]'), 'chegou'); }
async function bueiro(j) {
  var e = $('#pe' + j.id); cam(1.6, D.CASAS[j.pos], 0.5); Som.bueiro(); A.narrar('bueiro', true); await espera(500); e.classList.add('toca'); await espera(480);
  D.usarTunel(g, j.id); cam(1.6, D.CASAS[j.pos], 0.5); pintar(); await espera(800); e.classList.remove('toca'); Som.bueiro(); acende(j.pos); await espera(600);
}

/* ---------- a vez de cada um ---------- */
async function turno() {
  if (g.fim) return final();
  var j = J(g.vez); pintar();
  if (j.id === EU) await minhaVez(j); else await vezDaIA(j);
  if (!g) return;
  if (g.fim) return final();
  D.proximo(g); alvoLug = null; turno();
}

async function minhaVez(j) {
  cam(1); balao(); Som.vez(); vibra(40); A.narrar(sorte(['vez1', 'vez2']), true); var jogou = false, palpitou = false;
  /* 1: andar, usar bueiro, ou palpitar se alguém te trouxe até aqui */
  while (!jogou) {
    var tun = D.TUNEL[j.pos], aqui = D.ehLugar(j.pos) && j.puxado;
    dizer(EU, aqui ? 'Sua vez. Um palpite te trouxe ' + C[j.pos].em + ': dá para palpitar daqui mesmo.' : 'Sua vez, detetive.' + (tun ? ' O bueiro daqui leva direto ' + C[tun].em.replace(/^na /, 'à ').replace(/^no /, 'ao ') + '.' : ''));
    acoes(botao('dados', 'Jogar os dados', 'forte') + (aqui ? botao('palpite', 'Palpite', 'sec') : '') + (tun ? botao('bueiro', 'Bueiro', 'sec') : '') + botao('acusar', 'Acusar', 'mau'));
    var r = await pedir();
    if (r[0] === 'acusar') { if (await acusarEu()) return; continue; }
    if (r[0] === 'bueiro') { acoes(''); await bueiro(j); jogou = true; }
    if (r[0] === 'palpite') { jogou = true; if (await palpitarEu()) palpitou = true; else jogou = false; }
    if (r[0] === 'dados') {
      var d = D.dados(g), n = d[0] + d[1]; 
      await rolar(d); cam(1); alvoLug = n; pintar();
      var perto = D.LUGARES.some(function (l) { var x = D.distancia(j.pos, l.id); return x > 0 && x <= n; });
      dizer(EU, 'Você tirou <b>' + n + '</b>. ' + (perto ? 'Toque num prédio aceso.' : 'Nenhum prédio ao alcance: toque em um para chegar mais perto.'));
      var q; do { q = await pedir(); } while (q[0] !== 'lugar' || q[1] === j.pos);
      Som.toque(); alvoLug = null; acoes(''); await andar(j, D.mover(g, EU, q[1], n)); jogou = true;
    }
  }
  j.puxado = false;
  /* 2: palpite, se estiver num lugar; depois, acusar ou encerrar */
  while (true) {
    var pode = !palpitou && D.ehLugar(j.pos);
    dizer(EU, pode ? 'Você está ' + C[j.pos].em + '. Qual é o seu palpite?' : palpitou ? 'Anote o que descobriu. Já tem certeza?' : 'Você parou no meio da rua. Na próxima você chega.');
    acoes((pode ? botao('palpite', 'Dar um palpite', 'forte') : '') + botao('passar', pode ? 'Passar' : 'Encerrar a vez', pode ? 'sec' : 'forte') + botao('acusar', 'Acusar', 'mau'));
    var s = await pedir();
    if (s[0] === 'passar') { acoes(''); return; }
    if (s[0] === 'acusar' && await acusarEu()) return;
    if (s[0] === 'palpite' && await palpitarEu()) palpitou = true;
  }
}

async function palpitarEu() {
  var lug = J(EU).pos, r = await escolherCartas('Seu palpite', 'Foi ' + C[lug].em + '. Quem, e com que arma?', ['s', 'a'], 'Dar o palpite'); if (!r) return false;
  acoes(''); await palpite(EU, r.s, r.a); return true;
}
async function acusarEu() {
  var r = await escolherCartas('A acusação', 'Se errar, você sai do caso. Escolha as três cartas do envelope.', ['s', 'a', 'l'], 'Acusar', 'mau'); if (!r) return false;
  acoes(''); await acusacao(EU, r); return true;
}
/* folha para escolher cartas; devolve null se fechar */
function escolherCartas(tit, txt, tipos, rot, cls) {
  var sel = {}, T = { s: 'Suspeito', a: 'Arma', l: 'Lugar' };
  abrir('<div class="cab"><h2>' + tit + '</h2><button type="button" class="ic" data-a="fechar" aria-label="Fechar">' + I.x + '</button></div><p>' + txt + '</p>' +
    tipos.map(function (t) { return '<div><div class="rot">' + T[t] + '</div><div class="g' + (t === 's' ? '' : ' arm') + '">' + D.doTipo(t).map(function (c) { return carta(c, 'data-a="marcar" data-v="' + c + '" aria-pressed="false"' + (eliminada(c) ? ' style="opacity:.45"' : '')); }).join('') + '</div></div>'; }).join('') +
    '<p style="font-size:14px">As apagadas você já sabe que estão com alguém.</p>' + botao('confirmar', rot, cls, true));
  return new Promise(function (ok) {
    folha.onmarca = function (c) { sel[C[c].tipo] = c; folha.querySelectorAll('.carta').forEach(function (e) { e.setAttribute('aria-pressed', sel[C[e.dataset.v].tipo] === e.dataset.v); }); $('[data-a=confirmar]', folha).disabled = !tipos.every(function (t) { return sel[t]; }); };
    folha.onfim = function (sim) { ok(sim ? sel : null); };
  });
}
function eliminada(c) { return g.jogadores.some(function (j) { return (fatos[c][j.id] || notas[c][j.id]) === 'tem'; }); }

var DIZ = {
  4: ['Ô meu filho, eu acho que foi {s}, com {a}, {l}.', 'Me contaram na feira: {s}, com {a}, {l}!'], 2: ['Pensando com calma: {s}, com {a}, {l}.', 'A lógica aponta para {s}, com {a}, {l}.'],
  1: ['Ai, gente! Foi {s}! Com {a}, {l}!', 'Tô tremendo, mas foi {s}, com {a}, {l}!'], 7: ['Aposto meu boné: {s}, com {a}, {l}.', 'Plot twist: {s}, com {a}, {l}.'],
  5: ['Foi {s}, com {a}, {l}. E quero ver negar.', 'Me expliquem: por que não seria {s}, com {a}, {l}?'], 6: ['Reparem bem: {s}, com {a}, {l}.', 'Os indícios sugerem {s}, com {a}, {l}.'],
  3: ['Então, tipo, sei lá, {s}? Com {a}, {l}?', 'Peraí, já sei! {s}, com {a}, {l}!'], 8: ['{s}. {a}. {L}.', 'Foi {s}, com {a}, {l}. Quem desmente?']
};
function frase(i, s, a, l) { return sorte(DIZ[J(i).av]).replace('{s}', '<b>' + (C[s].nome + (C[s].av === J(EU).av ? ' (você)' : '')) + '</b>').replace('{a}', '<b>' + C[a].com + '</b>').replace('{l}', '<b>' + C[l].em + '</b>').replace('{L}', '<b>' + maius(C[l].em) + '</b>').replace(/^<b>([a-z])|(\. )<b>([a-z])/g, function (m, x, y, z) { return x ? '<b>' + x.toUpperCase() : y + '<b>' + z.toUpperCase(); }); }

async function palpite(de, s, a) {
  var h = D.palpitar(g, de, s, a), tr = [h.s, h.a, h.l]; pintar(); balao(); var ct = M.PRED[h.l].v; cam(1.5, [ct[0], ct[1] - 20], 0.36); M.foco([h.l]); Som.arma(a); A.narrar([h.s, h.a, h.l]);
  $('#cena').innerHTML = tr.map(function (c) { return carta(c); }).join('');
  dizer(de, de === EU ? 'Palpite: <b>' + C[s].nome + '</b>, com <b>' + C[a].com + '</b>, <b>' + C[h.l].em + '</b>.' : frase(de, s, a, h.l), de === EU ? '' : 'desconfiado');
  await esperaFala(de === EU ? 1500 : 2700, 5200);
  for (var k = 0; k < h.passou.length; k++) {
    var p = h.passou[k]; dizer(p, p === EU ? 'Você não tem nenhuma dessas cartas.' : '<b>' + J(p).nome + '</b> não tem nenhuma dessas cartas.');
    tr.forEach(function (c) { if (!fatos[c][p]) fatos[c][p] = 'nao'; }); reage(p, '✕'); await espera(1150);
  }
  if (h.quem == null) { dizer(de, 'Ninguém mostrou nada. <b>Silêncio na mesa...</b>', 'medo'); A.narrar('silencio'); await esperaFala(2100, 4500); }
  else if (h.quem === EU) {
    dizer(de, 'Você tem carta desse palpite. Mostre uma, só para ' + J(de).nome + '.');
    abrir('<h2>Mostrar para ' + J(de).nome + '</h2><p>O palpite foi ' + C[s].nome + ', com ' + C[a].com + ', ' + C[h.l].em + '. Escolha a carta que ' + J(de).nome + ' vai ver.</p><div class="sol">' + h.opcoes.map(function (c) { return carta(c, 'data-a="mostrar" data-v="' + c + '"'); }).join('') + '</div>', true);
    var r = await pedir(); fechar(); h.carta = r[1]; mentes[de].viu(EU, h.carta); Som.carta(); voar(EU, de); dizer(de, 'Você mostrou <b>' + C[h.carta].nome + '</b>.'); await espera(1300);
  } else {
    h.carta = mentes[h.quem].mostrar(g, h);
    if (de === EU) {
      donoCerto(h.carta, h.quem); Som.carta(); voar(h.quem, de); reage(h.quem, '✓'); dizer(h.quem, '<b>' + J(h.quem).nome + '</b> tem uma dessas cartas...'); await espera(1250);
      abrir('<h2>' + J(h.quem).nome + ' te mostrou</h2><div class="grande"><div class="vira"><img src="assets/carta_verso.jpg" alt="">' + carta(h.carta) + '</div></div><p>Essa carta não está no envelope. Já marquei no seu bloco.</p>' + botao('ok', 'Entendi'), true);
      setTimeout(function () { var v = $('.vira'); if (v) { v.classList.add('ok'); if (C[h.carta].tipo === 'a') Som.arma(h.carta); } }, 550);
      await pedir(); fechar();
    } else { mentes[de].viu(h.quem, h.carta); Som.carta(); voar(h.quem, de); reage(h.quem, '✓'); dizer(h.quem, '<b>' + J(h.quem).nome + '</b> mostrou uma carta para ' + J(de).nome + '. Só ' + J(de).nome + ' viu.'); await espera(2100); }
  }
  mentes.forEach(function (m) { if (m) m.observar(h); });
  $('#cena').innerHTML = ''; cam(1); pintar();
}

async function acusacao(i, r) {
  dizer(i, (i === EU ? 'Você acusa' : '<b>' + J(i).nome + '</b> acusa') + ': <b>' + C[r.s].nome + '</b>, com <b>' + C[r.a].com + '</b>, <b>' + C[r.l].em + '</b>!'); cam(1); balao(); A.trilha('tensao'); A.narrar('acusa'); $('#tab').classList.add('noite'); $('#cena').innerHTML = envelope('tensao'); await esperaFala(3000, 5200);
  var ok = D.acusar(g, i, r.s, r.a, r.l); if (ok) return;
  $('#cena').innerHTML = ''; $('#tab').classList.remove('noite'); A.trilha('noir'); A.narrar('erro');
  reanimar($('#tab'), 'treme'); vibra([80, 50, 120]);
  Som.mau(); pintar();
  if (i !== EU) { dizer(i, '<b>' + J(i).nome + '</b> abriu o envelope... e errou! Está fora do caso.', 'pavor'); await espera(2600); return; }
  if (g.fim) return;
  abrir(av(J(EU).av, 'pavor', 'maior') + '<h2>Acusação errada</h2><p>Você viu o envelope e está fora do caso. Os outros continuam a investigação.</p>' + botao('assistir', 'Ver quem resolve') + botao('revelar', 'Mostrar a solução', 'sec'), true);
  var q = await pedir(); fechar(); if (q[0] === 'revelar') g.fim = { venceu: null, desistiu: true };
}

async function vezDaIA(j) {
  var m = mentes[j.id]; acoes(''); balao(); cam(1);
  var sol = m.solucao(); if (sol) return acusacao(j.id, sol);
  dizer(j.id, 'Vez de <b>' + J(j.id).nome + '</b>.'); await espera(900);
  if (!(j.puxado && D.ehLugar(j.pos) && g.rnd() < 0.7)) {
    if (m.querTunel(g)) { dizer(j.id, '<b>' + j.nome + '</b> entrou no bueiro ' + C[j.pos].em.replace(/^n/, 'd') + '...'); await bueiro(j); dizer(j.id, '... e saiu ' + C[j.pos].em + '.'); await espera(900); }
    else { var d = D.dados(g), dest = m.destino(g); await rolar(d); await andar(j, D.mover(g, j.id, dest, d[0] + d[1])); acoes(''); }
  }
  j.puxado = false;
  if (D.ehLugar(j.pos)) { var p = m.palpite(g); await palpite(j.id, p.s, p.a); }
  else { dizer(j.id, '<b>' + j.nome + '</b> ainda está a caminho.'); await espera(1000); }
  sol = m.solucao(); if (sol) await acusacao(j.id, sol);
}

async function final() {
  var v = g.fim.venceu, e = g.env, tres = [e.s, e.a, e.l]; pintar(); cam(1); acoes('');
  var fala = A.pref.narra, ps = fala ? 2300 : 1150; A.trilha('tensao'); $('#tab').classList.add('noite');
  dizer(v == null ? null : v, 'O envelope vai ser aberto...');
  $('#cena').innerHTML = envelope('abre', tres.map(function (c) { return carta(c); }).join('')); $('#cena .env').style.setProperty('--ps', ps + 'ms');
  await espera(420); vibra([30, 40, 60]); Som.lacre(); await espera(500);
  var PERG = [['quem', 'Quem?'], ['como', 'Com que arma?'], ['onde', 'E onde?']];
  for (var k = 0; k < 3; k++) { dizer(null, '<b>' + PERG[k][1] + '</b>'); A.narrar([PERG[k][0], tres[k]]); await espera(ps * 0.5); if (C[tres[k]].tipo === 'a') Som.arma(tres[k]); else Som.carta(); vibra(30); dizer(null, PERG[k][1] + ' <b>' + C[tres[k]].nome + '</b>.'); await espera(ps * 0.5); }
  await espera(1500); $('#tab').classList.remove('noite'); A.trilha('noir');
  $('#cena').innerHTML = ''; acoes(botao('comecar', 'Novo caso') + botao('sair', 'Voltar ao início', 'sec'));
  dizer(v == null ? null : v, v === EU ? 'Caso encerrado. Você resolveu!' : v == null ? 'O caso foi arquivado.' : '<b>' + J(v).nome + '</b> resolveu o caso.');
  if (v === EU) Som.bom(); else Som.mau(); setTimeout(function () { if (g && g.fim) A.narrar(v === EU ? 'venceu' : v == null ? 'arquivo' : 'perdeu'); }, 900);
  abrir((v == null ? '' : '<video src="assets/preso.mp4" poster="assets/preso_poster.jpg" autoplay muted playsinline></video>') +
    '<h2>' + (v === EU ? 'Você resolveu o caso!' : v == null ? (g.fim.desistiu ? 'O que tinha no envelope' : 'O culpado escapou') : J(v).nome + ' resolveu primeiro') + '</h2>' +
    '<div class="sol">' + [e.s, e.a, e.l].map(function (c) { return carta(c); }).join('') + '</div><p>Foi <b>' + C[e.s].nome + '</b>, com <b>' + C[e.a].com + '</b>, <b>' + C[e.l].em + '</b>.' + (C[e.s].av === J(EU).av ? ' Sim, era você.' : '') + '</p>' + botao('comecar', 'Novo caso') + botao('bloco', 'Conferir meu bloco', 'sec') + botao('sair', 'Voltar ao início', 'sec'), true);
}

/* ---------- bloco de anotações ---------- */
var aba = 'bloco', SINAL = { tem: '✓', nao: '✕', tal: '?' }, FALA = { tem: 'tem', nao: 'não tem', tal: 'talvez', '': 'vazio' };
function bloco() {
  var h = '<div class="cab"><h2>Bloco</h2><button type="button" class="ic" data-a="fechar" aria-label="Fechar">' + I.x + '</button></div><div class="lin"><button type="button" class="seg" data-a="aba" data-v="bloco" aria-pressed="' + (aba === 'bloco') + '">Cartas</button><button type="button" class="seg" data-a="aba" data-v="hist" aria-pressed="' + (aba === 'hist') + '">Palpites</button></div>';
  if (aba === 'hist') h += '<div class="hist">' + (g.hist.length ? g.hist.slice().reverse().map(function (x) {
    return '<div><b>' + nomeDe(x.de) + '</b>: ' + C[x.s].nome + ', ' + C[x.a].nome + ', ' + C[x.l].nome + '<br><span style="color:var(--muted)">' + (x.passou.length ? 'Sem carta: ' + x.passou.map(nomeDe).join(', ') + '. ' : '') + (x.quem == null ? 'Ninguém mostrou.' : (x.quem === EU ? 'Você mostrou' : J(x.quem).nome + ' mostrou') + (x.carta && (x.quem === EU || x.de === EU) ? ' <b>' + C[x.carta].nome + '</b>.' : ' uma carta.')) + '</span></div>';
  }).join('') : '<p>Nenhum palpite ainda.</p>') + '</div>';
  else h += '<p style="font-size:14px">Fundo claro é certeza. Toque nos outros para anotar: ✓ tem, ✕ não tem, ? talvez.</p><table class="bloco"><thead><tr><th></th>' + g.jogadores.map(function (j) { return '<th>' + av(j.av) + (j.id === EU ? 'Você' : j.nome.split(' ').pop()) + '</th>'; }).join('') + '</tr></thead><tbody>' +
    [['s', 'Suspeitos'], ['a', 'Armas'], ['l', 'Lugares']].map(function (t) {
      return '<tr class="secao"><td colspan="' + (g.jogadores.length + 1) + '">' + t[1] + '</td></tr>' + D.doTipo(t[0]).map(function (c) {
        return '<tr class="' + (eliminada(c) ? 'fora' : '') + '"><td>' + C[c].nome + '</td>' + g.jogadores.map(function (j) { var f = fatos[c][j.id], v = f || notas[c][j.id] || ''; return '<td><button type="button" class="' + v + (f ? ' fato' : '') + '" data-a="nota" data-v="' + c + '|' + j.id + '" aria-label="' + C[c].nome + ', ' + nomeDe(j.id) + ': ' + FALA[v] + '"' + (f ? ' disabled' : '') + '>' + (SINAL[v] || '') + '</button></td>'; }).join('') + '</tr>';
      }).join('');
    }).join('') + '</tbody></table>';
  var c = folha.firstElementChild, y = folha.hidden ? 0 : c.scrollTop; abrir(h); c.scrollTop = y;
}

function folhaSom() {
  abrir('<div class="cab"><h2>Som</h2><button type="button" class="ic" data-a="fechar" aria-label="Fechar">' + I.x + '</button></div>' + [['musica', 'Trilha e chuva', 'Jazz noir de fundo'], ['narra', 'Narrador', 'Fala os palpites e a solução'], ['som', 'Efeitos', 'Dados, passos, armas e trovões']].map(function (x) {
    return '<button type="button" class="chave" role="switch" aria-checked="' + A.pref[x[0]] + '" data-a="liga" data-v="' + x[0] + '"><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span><i></i></button>'; }).join(''));
}

/* ---------- folha (janela) ---------- */
function abrir(h, meio) { folha.className = meio ? 'meio' : ''; folha.firstElementChild.innerHTML = h; folha.hidden = false; folha.firstElementChild.scrollTop = 0; }
function fechar() { folha.hidden = true; folha.firstElementChild.innerHTML = ''; }
function largar(sim) { var f = folha.onfim; folha.onfim = null; fechar(); if (f) f(sim); }

document.addEventListener('click', function (e) {
  if (e.target === folha && folha.className !== 'meio') { largar(false); return; }
  var b = e.target.closest('[data-a]'); if (!b || b.dataset.a !== 'lugar') balao(); if (!b || b.disabled) return; var a = b.dataset.a, v = b.dataset.v;
  if (a === 'av' || a === 'n' || a === 'nivel') { pref[a] = +v; gravar(a, v); document.querySelectorAll('[data-a=' + a + ']').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === v); }); return; }
  if (a === 'comecar') { fechar(); window.scrollTo(0, 0); comecar(); return; }
  if (a === 'regras') return regras();
  if (a === 'voltar') { location.href = './'; return; }
  if (a === 'sair') {
    if (!g || g.fim) return inicio();
    if (folha.hidden) abrir('<h2>Sair do caso?</h2><p>A partida vai ser perdida.</p>' + botao('fechar', 'Continuar jogando') + botao('desistir', 'Sair', 'sec'), true); return;
  }
  if (a === 'desistir') return inicio();
  if (a === 'som') return folhaSom();
  if (a === 'liga') { A.ligar(v, !A.pref[v]); Som.toque(); folhaSom(); pintar(); return; }
  if (a === 'lugar') { if (alvoLug && escolha) { if (v !== J(EU).pos) return responder(a, v); } if (g && !g.fim) return espiar(v); return; }
  if (a === 'fechar') return largar(false);
  if (a === 'bloco') { if (!folha.hidden && !(g && g.fim)) return; return bloco(); }
  if (a === 'aba') { aba = v; return bloco(); }
  if (a === 'nota') { var q = v.split('|'), n = notas[q[0]], at = n[q[1]] || ''; n[q[1]] = { '': 'nao', nao: 'tem', tem: 'tal', tal: '' }[at]; return bloco(); }
  if (a === 'cutucar') { reanimar(b, 'mexe'); if (C[v].tipo === 'a') Som.arma(v); else Som.passo(); return; }
  if (a === 'marcar') { reanimar(b, 'mexe'); if (C[v].tipo === 'a') Som.arma(v); return folha.onmarca(v); }
  if (a === 'confirmar') return largar(true);
  if (a === 'adiantar') { if (adiantar) adiantar(); return; }
  responder(a, v);
});
document.addEventListener('keydown', function (e) { var l = (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.lug'); if (l) { e.preventDefault(); l.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; } if (e.key === 'Escape' && !folha.hidden && folha.className !== 'meio') largar(false); });
inicio();
})();
