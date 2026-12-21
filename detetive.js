/* O Caso da Cidade: telas do modo detetive (você contra a IA). Regras em detetive-motor.js. */
(function () {
'use strict';
var D = window.Caso, C = D.CARTAS, app = document.getElementById('app'), folha = document.getElementById('folha');
function $(q, r) { return (r || document).querySelector(q); }
function ler(k, p) { try { var v = localStorage.getItem('cd_det_' + k); return v == null ? p : v; } catch (e) { return p; } }
function gravar(k, v) { try { localStorage.setItem('cd_det_' + k, v); } catch (e) {} }
function sorte(v) { return v[Math.floor(Math.random() * v.length)]; }
function maius(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

/* ---------- desenhos ---------- */
function svg(d, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>'; }
var ICO = {
  d1: '<path d="M4 11c0-3 3-5 8-5s8 2 8 5c0 1-1 2-2 2v5H6v-5c-1 0-2-1-2-2zM10 9v3M14 9v3"/>',
  d2: '<path d="M3 18v-9M3 14h18v4M21 14c0-3-2-4-5-4h-5v4"/><circle cx="7" cy="11" r="1.6"/>',
  d3: '<path d="M5 5h14v7c0 4-3 7-7 7s-7-3-7-7zM9 10h.5M14.500 10h.5M8.500 14c2 2 5 2 7 0"/>',
  d5: '<path d="M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 19h18"/>',
  d7: '<path d="M12 6c-2-1.500-5-2-8-1.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500C17 4 14 4.500 12 6zM12 6v13"/>',
  p: '<path d="M5 15h14c0 3-3 4-7 4s-7-1-7-4zM12 15V8M12 8c0-3-4-3-5 0M12 8c0-3 4-3 5 0"/>',
  cli: '<path d="M9.500 4h5v5.500H20v5h-5.500V20h-5v-5.500H4v-5h5.500z"/>',
  d8: '<path d="M7 4v16M4.500 4v4c0 2 5 2 5 0V4M17 20V4c-3 1-4 5-3 9h3"/>',
  pol: '<path d="M12 3l7 2.500V11c0 5-3 8-7 10-4-2-7-5-7-10V5.500zM12 8l1.200 2.500 2.800.3-2 1.900.5 2.700-2.500-1.400-2.500 1.400.5-2.700-2-1.900 2.800-.3z"/>'
};
var I = {
  bloco: svg('<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>'), sair: svg('<path d="M15 5l-7 7 7 7"/>'),
  som: svg('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9c1.500 2 1.500 4 0 6"/>'), mudo: svg('<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>')
};
/* armas: luz de um lado, sombra do outro, contorno grosso */
function art(d) { return '<svg class="arma" viewBox="0 0 64 64" stroke="#0b0a17" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + d + '</svg>'; }
var ARTE = {
  faca: '<g transform="rotate(42 32 32)"><path d="M32 2l8 13-1 25H25l-1-23z" fill="#8fa3c4"/><path d="M32 2v38h-7l-1-23z" fill="#f1f5fd"/><path d="M29 16v18" stroke="#c3cfe4" stroke-width="2"/><path d="M19 39h26l-3 6H22z" fill="#ffc22e"/><path d="M26 45h12l-1 14-5 4-5-4z" fill="#7d211f"/><path d="M26 45h6v18l-5-4z" fill="#c43a35"/><path d="M27 50h10M27 55h10" stroke-width="2"/></g>',
  corda: '<ellipse cx="32" cy="42" rx="25" ry="14" fill="#8a5a2b"/><ellipse cx="32" cy="35" rx="25" ry="14" fill="#b97d3f"/><ellipse cx="32" cy="28" rx="25" ry="14" fill="#e2ab63"/><ellipse cx="32" cy="27" rx="13" ry="6.5" fill="#5c3818"/><path d="M12 22l5 6M20 17l4 6M30 14l1 7M41 15l-2 6M50 19l-5 5M55 26l-7 2M11 32l7 1M17 38l5-4M27 41l2-6M38 41l-2-6M48 37l-5-4" stroke-width="2"/><path d="M52 44c8 4 6 12-2 14" fill="none" stroke-width="8"/><path d="M52 44c8 4 6 12-2 14" fill="none" stroke="#e2ab63" stroke-width="3.5"/>',
  veneno: '<path d="M25 8h14v13l12 12v20l-6 7H19l-6-7V33l12-12z" fill="#1f6b45"/><path d="M25 8h7v52H19l-6-7V33l12-12z" fill="#3fae6a"/><path d="M16 38h32v14l-5 5H21l-5-5z" fill="#8dff8a" stroke="none"/><path d="M16 38c5-4 10 4 16 0s11 4 16 0" fill="none" stroke="#d9ffd0" stroke-width="2.5"/><path d="M23 3h18v7H23z" fill="#a86a35"/><path d="M32 36c-6 0-9 4-9 8 0 3 2 5 4 6v4h10v-4c2-1 4-3 4-6 0-4-3-8-9-8z" fill="#fbeed6"/><circle cx="28.5" cy="44.5" r="2.2" fill="#0b0a17"/><circle cx="35.5" cy="44.5" r="2.2" fill="#0b0a17"/><g class="bolha" fill="#8dff8a" stroke-width="1.8"><circle cx="47" cy="22" r="3.2"/><circle cx="54" cy="13" r="2.2"/><circle cx="16" cy="17" r="2.6"/></g>',
  martelo: '<g transform="rotate(-38 32 34)"><path d="M28 24h9v37h-9z" fill="#8a5a2b"/><path d="M28 24h4.5v37H28z" fill="#d1924e"/><path d="M27.5 46h10M27.5 51h10M27.5 56h10" stroke-width="2"/><path d="M14 8h26l4 4v12l-4 4H14z" fill="#59647f"/><path d="M14 8h26l4 4v5H14z" fill="#b9c5de"/><path d="M7 6h8v24H7z" fill="#8290b0"/><path d="M44 12l14 2c2 6-1 10-5 13l-9-3z" fill="#8290b0"/></g>',
  tesoura: '<g class="l1"><path d="M33 34L45 4l5 3-10 32z" fill="#8fa3c4"/><ellipse cx="22" cy="51" rx="9" ry="8" fill="none" stroke-width="8"/><ellipse cx="22" cy="51" rx="9" ry="8" fill="none" stroke="#e0353d" stroke-width="3.5"/><path d="M28 45l7-12 4 3-6 11z" fill="#8290b0"/></g><g class="l2"><path d="M31 34L19 4l-5 3 10 32z" fill="#f1f5fd"/><path d="M31 34L19 4l-1 20z" fill="#b9c5de"/><ellipse cx="42" cy="51" rx="9" ry="8" fill="none" stroke-width="8"/><ellipse cx="42" cy="51" rx="9" ry="8" fill="none" stroke="#e0353d" stroke-width="3.5"/><path d="M36 45l-7-12-4 3 6 11z" fill="#b9c5de"/></g><circle cx="32" cy="35" r="3" fill="#ffc22e"/>',
  taco: '<g transform="rotate(40 32 32)"><path d="M25 8c0-7 14-7 14 0l-3 34h-8z" fill="#a4672f"/><path d="M25 8c0-4 3-5.5 7-5.5V42h-4z" fill="#e6b06d"/><path d="M28 42h8v17h-8z" fill="#2c2653"/><path d="M28 46l8 3M28 51l8 3" stroke="#7a55c7" stroke-width="2"/><path d="M26 58h12v5H26z" fill="#e0353d"/><path d="M29 12v14" stroke="#fbd9a6" stroke-width="2"/></g>'
};
/* lugares: o próprio prédio, recortado do mapa */
var VISTA = { d1: [80, 640], d2: [190, 610], d3: [312, 545], d5: [485, 575], d7: [680, 670], p: [378, 795], cli: [628, 985], d8: [495, 1040], pol: [272, 1055] };
function vista(id) { var v = VISTA[id], w = 168, h = 140, x = Math.max(0, Math.min(756 - w, v[0] - w / 2)), y = v[1] - h / 2; return 'background-image:url(assets/mapa_noite.jpg);background-size:' + (75600 / w).toFixed(0) + '% auto;background-position:' + (x / (756 - w) * 100).toFixed(1) + '% ' + (y / (1344 - h) * 100).toFixed(1) + '%'; }
function av(n, hum, cls) { return '<img class="av ' + (cls || '') + '" src="assets/avatar_' + n + (hum ? '_' + hum : '') + '.jpg" alt="">'; }
function carta(id, at) {
  var c = C[id], tag = at ? 'button' : 'span';
  return '<' + tag + (at ? ' type="button" ' + at : '') + ' class="carta ' + c.tipo + ' k-' + id + '">' + (c.tipo === 's' ? '<img src="assets/avatar_' + c.av + '.jpg" alt="">' : c.tipo === 'a' ? '<div>' + art(ARTE[id]) + '</div>' : '<div style="' + vista(id) + '"></div>') + '<b' + (c.nome.length > 9 ? ' class="lg"' : '') + '>' + c.nome + '</b></' + tag + '>';
}
function dado(n) { var p = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] }[n]; return '<svg class="dado" viewBox="0 0 4 4" role="img" aria-label="' + n + '">' + p.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r=".4"/>'; }).join('') + '</svg>'; }

/* ---------- som ---------- */
var ctx = null, comSom = ler('som', '1') === '1';
function nota(f, t0, dur, tipo, vol) { if (!comSom || !ctx) return; var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + t0; o.type = tipo || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(vol || 0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur); }
var Som = { dado: function () { for (var i = 0; i < 6; i++) nota(180 + Math.random() * 200, i * 0.07, 0.05, 'square', 0.05); }, vez: function () { nota(520, 0, 0.15); nota(780, 0.12, 0.25); }, carta: function () { nota(330, 0, 0.12); nota(440, 0.09, 0.2); }, arma: function (a) { ({ faca: [[900, 0, 0.08, 'sawtooth', 0.04], [1500, 0.05, 0.12, 'sawtooth', 0.03]], corda: [[140, 0, 0.12], [110, 0.12, 0.16]], veneno: [[500, 0, 0.07, 'sine'], [700, 0.1, 0.07, 'sine'], [950, 0.2, 0.09, 'sine']], martelo: [[90, 0.12, 0.2, 'square', 0.12]], tesoura: [[1300, 0, 0.04, 'square', 0.04], [1000, 0.13, 0.04, 'square', 0.04]], taco: [[160, 0.12, 0.12, 'square', 0.1], [320, 0.13, 0.05, 'square', 0.06]] })[a].forEach(function (n) { nota.apply(null, n); }); }, passo: function () { nota(150 + Math.random() * 40, 0, 0.04, 'triangle', 0.05); }, bom: function () { [392, 494, 587, 784].forEach(function (f, i) { nota(f, i * 0.14, 0.4); }); }, mau: function () { nota(220, 0, 0.4, 'sawtooth', 0.07); nota(165, 0.3, 0.7, 'sawtooth', 0.07); } };
document.addEventListener('click', function () { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume(); } catch (e) {} }, true);

/* ---------- estado ---------- */
var g = null, mentes = [], EU = 0, notas = {}, fatos = {}, partida = 0, adiantar = null, pref = { av: +ler('av', 6), n: +ler('n', 4), nivel: +ler('nivel', 2) };
var escolha = null, alvoLug = null;

/* espera que dá para adiantar tocando na fala */
function espera(ms) { var p = partida; return new Promise(function (ok, sai) { var t = setTimeout(fim, ms); function fim() { clearTimeout(t); adiantar = null; if (p === partida) ok(); } adiantar = fim; }); }
function J(i) { return g.jogadores[i]; }
function nomeDe(i) { return i === EU ? 'Você' : J(i).nome; }

/* ---------- início ---------- */
function inicio() {
  partida++; g = null; fechar();
  app.innerHTML = '<div class="capa"></div><div class="corpo"><div><h1>O Caso da Cidade</h1></div>' +
    '<p>O dono do jornal foi encontrado sem vida, e os oito vizinhos são suspeitos. Descubra <b>quem foi</b>, <b>com o quê</b> e <b>onde</b> antes dos outros detetives.</p>' +
    '<div><div class="rot">Quem é você?</div><div class="quem">' + D.SUSPEITOS.map(function (s) { return '<button type="button" data-a="av" data-v="' + s.av + '" aria-pressed="' + (pref.av === s.av) + '">' + av(s.av) + s.nome + '</button>'; }).join('') + '</div></div>' +
    '<div><div class="rot">Quantos detetives na mesa?</div><div class="lin">' + [3, 4, 5, 6].map(function (n) { return '<button type="button" class="seg" data-a="n" data-v="' + n + '" aria-pressed="' + (pref.n === n) + '">' + n + '</button>'; }).join('') + '</div></div>' +
    '<div><div class="rot">Dificuldade</div><div class="lin">' + ['Fácil', 'Normal', 'Difícil'].map(function (t, i) { return '<button type="button" class="seg" data-a="nivel" data-v="' + (i + 1) + '" aria-pressed="' + (pref.nivel === i + 1) + '">' + t + '</button>'; }).join('') + '</div></div>' +
    '<button type="button" class="btn" data-a="comecar">Abrir o caso</button><div class="lin"><button type="button" class="btn sec" data-a="regras">Como jogar</button><button type="button" class="btn sec" data-a="voltar">Cidade Dorme</button></div></div>';
}
function regras() {
  abrir('<div class="cab"><h2>Como jogar</h2><button type="button" class="ic" data-a="fechar" aria-label="Fechar">' + I.x + '</button></div>' +
    '<p><b>O segredo.</b> Um suspeito, uma arma e um lugar foram separados num envelope. As outras 20 cartas foram distribuídas: se você viu uma carta, ela não está no envelope.</p>' +
    '<p><b>Sua vez.</b> Jogue os dados e toque no lugar aonde quer ir. Os que brilham dá para alcançar agora; nos outros você chega mais perto. Padaria e clínica, teatro e delegacia são ligados por bueiros, sem dado.</p>' +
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
  montar(); dizer(null, 'As cartas foram distribuídas. As suas estão aqui embaixo.');
  espera(2400).then(turno);
}
function donoCerto(c, p) { g.jogadores.forEach(function (j) { fatos[c][j.id] = j.id === p ? 'tem' : 'nao'; }); }

/* ---------- mesa ---------- */
var Y0 = 440, LARG = 756, ALT = 790;
function pct(p) { return 'left:' + (p[0] / LARG * 100).toFixed(2) + '%;top:' + ((p[1] - Y0) / ALT * 100).toFixed(2) + '%'; }
function montar() {
  var pontos = Object.keys(D.CASAS).filter(function (k) { return !D.ehLugar(k); }).map(function (k) { var c = D.CASAS[k]; return '<ellipse cx="' + c[0] + '" cy="' + (c[1] - Y0) + '" rx="9" ry="6"/>'; }).join('');
  app.innerHTML = '<div class="topo"><button type="button" class="ic" data-a="sair" aria-label="Sair do caso">' + I.sair + '</button><div class="mesa" id="mesa"></div><button type="button" class="ic" data-a="som" aria-label="Som" id="bsom"></button><button type="button" class="ic" data-a="bloco" aria-label="Bloco de anotações">' + I.bloco + '</button></div>' +
    '<div id="tab"><div id="mundo"><img class="fundo" src="assets/mapa_noite.jpg" alt="">' + clima() + '<svg class="casas" viewBox="0 0 ' + LARG + ' ' + ALT + '" fill="#fbeed6" fill-opacity=".62" stroke="#0b0a17" stroke-width="2" aria-hidden="true">' + pontos + '</svg>' +
    D.LUGARES.map(function (l) { var c = D.CASAS[l.id]; return '<button type="button" class="lug" data-a="lugar" data-v="' + l.id + '" style="' + pct([Math.max(48, Math.min(LARG - 84, c[0])), c[1] - 26]) + '"><span>' + svg(ICO[l.id]) + '</span><b>' + l.nome + '</b></button>'; }).join('') +
    g.jogadores.map(function (j) { return '<div class="peao" id="pe' + j.id + '"><div>' + av(j.av) + '</div></div>'; }).join('') + '</div><div class="chuva"></div><div id="cena"></div></div>' +
    '<div class="painel"><button type="button" class="fala" data-a="adiantar" id="fala" aria-live="polite"></button><div class="acoes" id="acoes"></div><div class="mao">' + J(EU).mao.map(function (c) { return carta(c, 'data-a="cutucar" data-v="' + c + '"'); }).join('') + '</div></div>';
  pintar();
}
var CALMO = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
function carro(d, cor, seg, ini) { return '<g><path d="M-17 3h-34" stroke="#ff9a3c" stroke-width="3.5" stroke-linecap="round" opacity=".75"/><path d="M-17 3h-18" stroke="#ffe08a" stroke-width="2" stroke-linecap="round"/><path d="M-15 2l5-6h13l6 5 6 1v4h-30z" fill="' + cor + '" stroke="#0b0a17" stroke-width="2" stroke-linejoin="round"/><path d="M-9 0l3-3h8l3 3z" fill="#bfe3ff"/><animateMotion path="' + d + '" dur="' + seg + 's" begin="' + ini + 's" repeatCount="indefinite" rotate="auto"/></g>'; }
function clima() {
  var cx = '<svg class="clima', vb = '" viewBox="0 0 ' + LARG + ' ' + ALT + '" aria-hidden="true">';
  var luz = [[282, 730], [472, 730], [358, 870], [175, 640], [502, 615], [640, 800], [440, 1105], [185, 1172]].map(function (p, i) { return '<circle class="luz" style="animation-delay:-' + (i * 0.7).toFixed(1) + 's" cx="' + p[0] + '" cy="' + (p[1] - Y0) + '" r="46" fill="url(#lz)"/>'; }).join('');
  function grad(id, c, o) { return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + o + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }
  return cx + ' brilho' + vb + '<defs>' + grad('lz', '#ffd27a', 0.6) + grad('az', '#4d9bff', 0.85) + grad('vd', '#52ff9c', 0.6) + '</defs>' + luz +
    '<circle class="sirene" cx="278" cy="' + (1005 - Y0) + '" r="95" fill="url(#az)"/><circle class="luz" cx="634" cy="' + (958 - Y0) + '" r="75" fill="url(#vd)"/></svg>' +
    cx + vb + '<g class="jato" fill="#c9f1ff"><circle cx="378" cy="' + (775 - Y0) + '" r="3"/><circle cx="366" cy="' + (780 - Y0) + '" r="2.5"/><circle cx="391" cy="' + (780 - Y0) + '" r="2.5"/></g>' +
    (CALMO ? '' : carro('M-80 70C200 20 500 110 840 30', '#6a5fc0', 15, 0) + carro('M840 160C560 90 300 210 -90 120', '#e07a35', 19, -7) + carro('M-90 700C200 640 480 760 850 690', '#2f8f8a', 23, -12)) + '</svg>';
}
/* câmera: z = aproximação; p = ponto do mapa; alt = em que altura da tela ele fica */
function cam(z, p, alt) {
  var m = $('#mundo'); if (!m) return; if (!p) { m.style.transform = ''; return; }
  var x = 50 - p[0] / LARG * 100 * z, y = (alt || 50) - (p[1] - Y0) / ALT * 100 * z, min = 100 - 100 * z;
  m.style.transform = 'translate(' + Math.max(min, Math.min(0, x)).toFixed(1) + '%,' + Math.max(min, Math.min(0, y)).toFixed(1) + '%) scale(' + z + ')';
}
function reanimar(e, cls) { if (!e) return; e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); }
function vibra(v) { try { if (navigator.vibrate) navigator.vibrate(v); } catch (e) {} }
/* dados: as faces giram e param no resultado */
async function rolar(d) {
  Som.dado(); vibra([20, 30, 20]); acoes('<div class="dados" id="dds"></div>'); var p = partida;
  for (var i = 0; i < (CALMO ? 0 : 7); i++) {
    $('#dds').innerHTML = [0, 1].map(function () { return '<span style="transform:translate(' + (Math.random() * 26 - 13).toFixed(0) + 'px,' + (Math.random() * -20).toFixed(0) + 'px) rotate(' + (Math.random() * 90 - 45).toFixed(0) + 'deg)">' + dado(1 + Math.floor(Math.random() * 6)) + '</span>'; }).join('');
    await new Promise(function (ok) { setTimeout(ok, 75); }); if (p !== partida) return new Promise(function () {});
  }
  $('#dds').innerHTML = '<span class="pousa">' + dado(d[0]) + '</span><span class="pousa">' + dado(d[1]) + '</span>';
}
/* carta voando de um rosto para outro, na barra de cima */
function voar(de, ate) {
  var a = document.querySelectorAll('.pess'); if (CALMO || !a[de] || !a[ate]) return;
  var x = a[de].getBoundingClientRect(), y = a[ate].getBoundingClientRect(), e = document.createElement('img'), dx = y.left - x.left;
  e.src = 'assets/carta_verso.jpg'; e.alt = ''; e.className = 'voa'; e.style.left = x.left + 8 + 'px'; e.style.top = x.top + 14 + 'px'; document.body.appendChild(e);
  e.animate([{ transform: 'scale(.5)' }, { transform: 'translate(' + dx / 2 + 'px,70px) scale(1.7) rotate(180deg)', offset: 0.5 }, { transform: 'translate(' + dx + 'px,0) scale(.5) rotate(360deg)' }], { duration: 1100, easing: 'ease-in-out' }).onfinish = function () { e.remove(); };
}
function reage(i, t) { var e = document.querySelectorAll('.pess')[i]; if (!e) return; var b = document.createElement('em'); b.textContent = t; b.className = t === '✕' ? 'n' : 's'; e.appendChild(b); reanimar(e, 'pula'); }
/* peões no mesmo ponto ficam lado a lado, embaixo da placa do lugar */
function lugarPeao(j) {
  var c = D.CASAS[j.pos], juntos = g.jogadores.filter(function (o) { return o.pos === j.pos; }), k = juntos.indexOf(j), n = juntos.length, dl = D.ehLugar(j.pos) ? 22 : 0;
  var x = c[0] + (k - (n - 1) / 2) * Math.min(44, 190 / n), meia = Math.min(44, 190 / n) * (n - 1) / 2;
  x += Math.max(0, 34 + meia - c[0]) - Math.max(0, c[0] + meia - (LARG - 34));
  return [x, c[1] + dl];
}
function pintar() {
  if (!g || !$('#mesa')) return;
  $('#mesa').innerHTML = g.jogadores.map(function (j) { return '<button type="button" class="pess' + (g.vez === j.id && !g.fim ? ' vez' : '') + (j.fora ? ' fora' : '') + '" data-a="bloco" aria-label="' + nomeDe(j.id) + ', ' + j.mao.length + ' cartas' + (j.fora ? ', fora do caso' : '') + '">' + av(j.av) + '<i>' + j.mao.length + '</i></button>'; }).join('');
  $('#bsom').innerHTML = comSom ? I.som : I.mudo;
  g.jogadores.forEach(function (j) { var e = $('#pe' + j.id), p = lugarPeao(j); var x0 = e.style.left; e.style.cssText = pct(p); if (x0 && x0 !== e.style.left) reanimar(e.firstElementChild, 'hop'); e.classList.toggle('vez', g.vez === j.id); });
  document.querySelectorAll('.lug').forEach(function (b) { var v = b.dataset.v, d = alvoLug ? D.distancia(J(EU).pos, v) : 0; b.classList.toggle('pode', !!alvoLug && d > 0 && d <= alvoLug); b.classList.toggle('meio', !!alvoLug && d > alvoLug); });
}
function dizer(i, h, hum) { $('#fala').innerHTML = (i == null ? '' : av(J(i).av, hum)) + '<div>' + h + '</div>'; reanimar($('#fala'), 'nova'); }
function acoes(h) { $('#acoes').innerHTML = h || ''; }
function botao(a, t, c, off) { return '<button type="button" class="btn ' + (c || '') + '" data-a="' + a + '"' + (off ? ' disabled' : '') + '>' + t + '</button>'; }
/* espera a pessoa tocar numa das ações; devolve [ação, valor] */
function pedir() { return new Promise(function (ok) { escolha = ok; }); }
function responder(a, v) { var f = escolha; if (f) { escolha = null; f([a, v]); } }

async function andar(j, casas) {
  var p = partida, fim = j.pos;
  for (var i = 0; i < casas.length; i++) { j.pos = casas[i]; pintar(); Som.passo(); cam(1.4, D.CASAS[j.pos]); await espera(190); if (p !== partida) return; }
  j.pos = fim; pintar(); if (casas.length) await espera(350);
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
  cam(1); Som.vez(); vibra(40); var jogou = false, palpitou = false;
  /* 1: andar, usar bueiro, ou palpitar se alguém te trouxe até aqui */
  while (!jogou) {
    var tun = D.TUNEL[j.pos], aqui = D.ehLugar(j.pos) && j.puxado;
    dizer(EU, aqui ? 'Sua vez. Um palpite te trouxe ' + C[j.pos].em + ': dá para palpitar daqui mesmo.' : 'Sua vez, detetive.');
    acoes('<div class="lin">' + botao('dados', 'Jogar os dados') + (aqui ? botao('palpite', 'Palpitar aqui', 'sec') : tun ? botao('bueiro', 'Bueiro: ' + C[tun].nome, 'sec') : '') + '</div>' + (aqui && tun ? botao('bueiro', 'Bueiro: ' + C[tun].nome, 'sec') : '') + botao('acusar', 'Fazer a acusação', 'mau'));
    var r = await pedir();
    if (r[0] === 'acusar') { if (await acusarEu()) return; continue; }
    if (r[0] === 'bueiro') { D.usarTunel(g, EU); pintar(); jogou = true; }
    if (r[0] === 'palpite') { jogou = true; if (await palpitarEu()) palpitou = true; else jogou = false; }
    if (r[0] === 'dados') {
      var d = D.dados(g), n = d[0] + d[1]; 
      await rolar(d); alvoLug = n; pintar();
      var perto = D.LUGARES.some(function (l) { var x = D.distancia(j.pos, l.id); return x > 0 && x <= n; });
      dizer(EU, 'Você tirou <b>' + n + '</b>. ' + (perto ? 'Toque no lugar aonde quer ir.' : 'Nenhum lugar ao alcance: toque em um para chegar mais perto.'));
      var q; do { q = await pedir(); } while (q[0] !== 'lugar' || q[1] === j.pos);
      alvoLug = null; acoes(''); await andar(j, D.mover(g, EU, q[1], n)); jogou = true;
    }
  }
  j.puxado = false;
  /* 2: palpite, se estiver num lugar; depois, acusar ou encerrar */
  while (true) {
    var pode = !palpitou && D.ehLugar(j.pos);
    dizer(EU, pode ? 'Você está ' + C[j.pos].em + '. Qual é o seu palpite?' : palpitou ? 'Anote o que descobriu. Já tem certeza?' : 'Você parou no meio da rua. Na próxima você chega.');
    acoes((pode ? botao('palpite', 'Dar um palpite') : '') + '<div class="lin">' + botao('acusar', 'Acusar', 'mau') + botao('passar', 'Encerrar a vez', pode ? 'sec' : '') + '</div>');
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
  var h = D.palpitar(g, de, s, a), tr = [h.s, h.a, h.l]; pintar(); cam(1.75, D.CASAS[h.l], 34); Som.arma(a);
  $('#cena').innerHTML = tr.map(function (c) { return carta(c); }).join('');
  dizer(de, de === EU ? 'Palpite: <b>' + C[s].nome + '</b>, com <b>' + C[a].com + '</b>, <b>' + C[h.l].em + '</b>.' : frase(de, s, a, h.l), de === EU ? '' : 'desconfiado');
  await espera(de === EU ? 1700 : 3000);
  for (var k = 0; k < h.passou.length; k++) {
    var p = h.passou[k]; dizer(p, p === EU ? 'Você não tem nenhuma dessas cartas.' : '<b>' + J(p).nome + '</b> não tem nenhuma dessas cartas.');
    tr.forEach(function (c) { if (!fatos[c][p]) fatos[c][p] = 'nao'; }); reage(p, '✕'); await espera(1150);
  }
  if (h.quem == null) { dizer(de, 'Ninguém mostrou nada. <b>Silêncio na mesa...</b>', 'medo'); await espera(2300); }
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
  dizer(i, (i === EU ? 'Você acusa' : '<b>' + J(i).nome + '</b> acusa') + ': <b>' + C[r.s].nome + '</b>, com <b>' + C[r.a].com + '</b>, <b>' + C[r.l].em + '</b>!'); await espera(2600);
  var ok = D.acusar(g, i, r.s, r.a, r.l); if (ok) return;
  reanimar($('#tab'), 'treme'); vibra([80, 50, 120]);
  Som.mau(); pintar();
  if (i !== EU) { dizer(i, '<b>' + J(i).nome + '</b> abriu o envelope... e errou! Está fora do caso.', 'pavor'); await espera(2600); return; }
  if (g.fim) return;
  abrir(av(J(EU).av, 'pavor', 'maior') + '<h2>Acusação errada</h2><p>Você viu o envelope e está fora do caso. Os outros continuam a investigação.</p>' + botao('assistir', 'Ver quem resolve') + botao('revelar', 'Mostrar a solução', 'sec'), true);
  var q = await pedir(); fechar(); if (q[0] === 'revelar') g.fim = { venceu: null, desistiu: true };
}

async function vezDaIA(j) {
  var m = mentes[j.id]; acoes('');
  var sol = m.solucao(); if (sol) return acusacao(j.id, sol);
  dizer(j.id, 'Vez de <b>' + J(j.id).nome + '</b>.'); await espera(900);
  if (!(j.puxado && D.ehLugar(j.pos) && g.rnd() < 0.7)) {
    if (m.querTunel(g)) { var saiu = C[j.pos].nome; D.usarTunel(g, j.id); pintar(); dizer(j.id, '<b>' + j.nome + '</b> entrou no bueiro: ' + saiu + ' → ' + C[j.pos].nome + '.'); await espera(1500); }
    else { var d = D.dados(g), dest = m.destino(g); await rolar(d); await espera(650); await andar(j, D.mover(g, j.id, dest, d[0] + d[1])); acoes(''); }
  }
  j.puxado = false;
  if (D.ehLugar(j.pos)) { var p = m.palpite(g); await palpite(j.id, p.s, p.a); }
  else { dizer(j.id, '<b>' + j.nome + '</b> ainda está a caminho.'); await espera(1000); }
  sol = m.solucao(); if (sol) await acusacao(j.id, sol);
}

function final() {
  var v = g.fim.venceu, e = g.env; pintar(); acoes(botao('comecar', 'Novo caso') + botao('sair', 'Voltar ao início', 'sec'));
  dizer(v == null ? null : v, v === EU ? 'Caso encerrado. Você resolveu!' : v == null ? 'O caso foi arquivado.' : '<b>' + J(v).nome + '</b> resolveu o caso.');
  if (v === EU) Som.bom(); else Som.mau();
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

/* ---------- folha (janela) ---------- */
function abrir(h, meio) { folha.className = meio ? 'meio' : ''; folha.firstElementChild.innerHTML = h; folha.hidden = false; folha.firstElementChild.scrollTop = 0; }
function fechar() { folha.hidden = true; folha.firstElementChild.innerHTML = ''; }
function largar(sim) { var f = folha.onfim; folha.onfim = null; fechar(); if (f) f(sim); }

document.addEventListener('click', function (e) {
  if (e.target === folha && folha.className !== 'meio') { largar(false); return; }
  var b = e.target.closest('[data-a]'); if (!b || b.disabled) return; var a = b.dataset.a, v = b.dataset.v;
  if (a === 'av' || a === 'n' || a === 'nivel') { pref[a] = +v; gravar(a, v); document.querySelectorAll('[data-a=' + a + ']').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === v); }); return; }
  if (a === 'comecar') { fechar(); window.scrollTo(0, 0); comecar(); return; }
  if (a === 'regras') return regras();
  if (a === 'voltar') { location.href = './'; return; }
  if (a === 'sair') {
    if (!g || g.fim) return inicio();
    if (folha.hidden) abrir('<h2>Sair do caso?</h2><p>A partida vai ser perdida.</p>' + botao('fechar', 'Continuar jogando') + botao('desistir', 'Sair', 'sec'), true); return;
  }
  if (a === 'desistir') return inicio();
  if (a === 'som') { comSom = !comSom; gravar('som', comSom ? '1' : '0'); pintar(); return; }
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
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !folha.hidden && folha.className !== 'meio') largar(false); });
inicio();
})();
