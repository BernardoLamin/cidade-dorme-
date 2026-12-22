/* O Caso da Cidade: som. Trilha noir e chuva feitas na hora (sem arquivos), efeitos, e o narrador gravado. */
(function () {
'use strict';
var URL_FALA = 'https://br-gentle-cell-bcimgw5n-narra.compute.c-16.us-east-1.aws.neon.tech/?a=';
var ctx = null, mestre, efx, mus, voz, eco, ruido, pref = {};
function ler(k) { try { return localStorage.getItem('cd_det_' + k) !== '0'; } catch (e) { return true; } }
['som', 'musica', 'narra'].forEach(function (k) { pref[k] = ler(k); });

function montar(c) {
  ctx = c; mestre = c.createDynamicsCompressor(); mestre.threshold.value = -14; mestre.ratio.value = 5; mestre.connect(c.destination);
  efx = c.createGain(); efx.connect(mestre); voz = c.createGain(); voz.gain.value = 1.15; voz.connect(mestre);
  mus = c.createGain(); mus.gain.value = 0; var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 4200; mus.connect(f); f.connect(mestre);
  eco = c.createDelay(1); eco.delayTime.value = 0.42; var r = c.createGain(); r.gain.value = 0.32; eco.connect(r); r.connect(eco); eco.connect(mus);
  var n = c.sampleRate * 3, d; ruido = c.createBuffer(1, n, c.sampleRate); d = ruido.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
}
function acordar() {
  try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) {}
  try {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return; montar(new C()); }
    if (ctx.state !== 'running') { var p = ctx.resume(); if (p && p.catch) p.catch(function () {}); }
  } catch (e) {}
}
document.addEventListener('click', acordar, true);
document.addEventListener('visibilitychange', function () { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });

/* ---------- tijolos ---------- */
function env(g, t, vol, dur, atq) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + (atq || 0.008)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
function tom(saida, f, t, dur, tipo, vol, atq, fim) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (fim) o.frequency.exponentialRampToValueAtTime(fim, t + dur); env(g, t, vol, dur, atq); o.connect(g); g.connect(saida); o.start(t); o.stop(t + dur + 0.02); return g; }
function chiado(saida, t, dur, tipo, freq, vol, q, atq) { var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruido; s.loop = true; f.type = tipo; f.frequency.setValueAtTime(freq, t); f.Q.value = q || 0.7; env(g, t, vol, dur, atq); s.connect(f); f.connect(g); g.connect(saida); s.start(t, Math.random() * 2); s.stop(t + dur + 0.02); return f; }
function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

/* ---------- trilha: baixo andando, vassourinha, acordes e vibrafone ---------- */
var B = 60 / 88, comp = 0, prox = 0, relogio = null, modo = '', chuva = null;
var ACORDES = [[38, [53, 57, 60, 64]], [38, [53, 57, 60, 64]], [43, [53, 58, 62, 65]], [43, [53, 58, 62, 65]], [40, [55, 58, 62, 64]], [45, [55, 58, 61, 65]], [38, [53, 57, 60, 64]], [45, [55, 58, 61, 67]]];
var ANDA = [[0, 3, 7, 10], [12, 10, 7, 5], [0, 3, 7, 10], [12, 10, 7, 6], [0, 3, 6, 10], [0, 4, 7, 11], [0, 7, 3, 5], [0, 4, 7, 6]], SOLO = [62, 65, 67, 68, 69, 72, 74, 77];
var ult = 3, pedido = '';
function compasso(n, t) {
  var a = ACORDES[n % 8], w = ANDA[n % 8], i;
  for (i = 0; i < 4; i++) { var f = hz(a[0] + w[i]), tt = t + i * B; tom(mus, f, tt, 0.62, 'triangle', 0.26, 0.012); tom(mus, f * 2, tt, 0.16, 'sine', 0.05); chiado(mus, tt, 0.03, 'bandpass', 900, 0.03, 1);
    chiado(mus, tt, 0.22, 'highpass', 6500, i % 2 ? 0.022 : 0.012, 0.5, 0.02); if (i % 2) { chiado(mus, tt + B * 0.66, 0.09, 'highpass', 7500, 0.012); chiado(mus, tt, 0.16, 'bandpass', 2100, 0.03, 0.6, 0.03); } }
  if (n % 2 === 0 || Math.random() < 0.4) { var q = t + (Math.random() < 0.5 ? 0 : B * 1.66); a[1].forEach(function (m) { tom(mus, hz(m), q, 1.9, 'sine', 0.032, 0.03); tom(mus, hz(m) * 2, q, 0.7, 'sine', 0.007, 0.02); }); }
  if (n % 4 !== 3) for (i = 0; i < 4; i++) if (Math.random() < 0.34) { ult = Math.max(0, Math.min(7, ult + Math.floor(Math.random() * 5) - 2)); var s = t + (i + (Math.random() < 0.5 ? 0 : 0.66)) * B, h = hz(SOLO[ult]); var g = tom(mus, h, s, 1.3, 'sine', 0.05, 0.006); g.connect(eco); tom(mus, h * 4, s, 0.25, 'sine', 0.010); }
}
function pulso(t) { [0, 0.26].forEach(function (d, i) { tom(mus, 62, t + d, 0.24, 'sine', i ? 0.45 : 0.7, 0.01, 38); }); }
function bater() {
  if (!ctx || ctx.state !== 'running') return;
  if (prox < ctx.currentTime) prox = ctx.currentTime + 0.08;
  while (prox < ctx.currentTime + 0.6) { if (modo === 'tensao') { pulso(prox); prox += 0.92; } else { compasso(comp++, prox); prox += 4 * B; } }
}
function volume() { if (mus) mus.gain.setTargetAtTime(!pref.musica || !modo ? 0 : tocando ? 0.35 : 1, ctx.currentTime, 0.25); }
function garoa() { if (chuva || !ctx) return; chuva = ctx.createGain(); chuva.gain.value = 0; chuva.connect(mestre); [['lowpass', 700, 0.075], ['bandpass', 3200, 0.02]].forEach(function (x) { var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruido; s.loop = true; f.type = x[0]; f.frequency.value = x[1]; g.gain.value = x[2]; s.connect(f); f.connect(g); g.connect(chuva); s.start(); }); }
function trilha(m) {
  pedido = m || ''; modo = quieto ? '' : pedido; acordar(); if (!ctx) return;
  garoa(); if (chuva) chuva.gain.setTargetAtTime(modo && pref.musica ? 1 : 0, ctx.currentTime, 0.4);
  if (modo && pref.musica) { prox = 0; if (!relogio) relogio = setInterval(bater, 150); bater(); } else { clearInterval(relogio); relogio = null; }
  volume();
}

/* ---------- efeitos ---------- */
function ef(fn) { return function (x) { if (pref.som && ctx) fn(ctx.currentTime + 0.01, x); }; }
function n(t, f, d, dur, tipo, vol) { tom(efx, f, t + d, dur, tipo || 'triangle', vol || 0.12); }
var ARMA = {
  faca: function (t) { chiado(efx, t, 0.28, 'bandpass', 3800, 0.22, 3, 0.05).frequency.exponentialRampToValueAtTime(8500, t + 0.26); n(t, 3100, 0.1, 0.5, 'sine', 0.04); },
  corda: function (t) { chiado(efx, t, 0.3, 'bandpass', 700, 0.3, 2, 0.08); n(t, 130, 0.2, 0.16, 'triangle', 0.2); },
  veneno: function (t) { [420, 610, 540, 820].forEach(function (f, i) { tom(efx, f, t + i * 0.1, 0.09, 'sine', 0.14, 0.01, f * 1.7); }); },
  martelo: function (t) { tom(efx, 150, t + 0.14, 0.25, 'sine', 0.5, 0.004, 50); chiado(efx, t + 0.14, 0.07, 'bandpass', 1600, 0.35, 1); n(t, 1900, 0.14, 0.3, 'sine', 0.05); },
  tesoura: function (t) { [0, 0.2].forEach(function (d) { chiado(efx, t + d, 0.05, 'highpass', 4500, 0.2); chiado(efx, t + d + 0.07, 0.04, 'highpass', 6500, 0.16); }); },
  taco: function (t) { chiado(efx, t, 0.16, 'bandpass', 900, 0.14, 1, 0.1); tom(efx, 260, t + 0.16, 0.14, 'triangle', 0.4, 0.003, 120); }
};
var Som = {
  dado: ef(function (t) { for (var i = 0; i < 7; i++) { var d = i * 0.075 + i * i * 0.006; chiado(efx, t + d, 0.04, 'bandpass', 1500 + Math.random() * 900, 0.3 - i * 0.03, 2); tom(efx, 210 + Math.random() * 90, t + d, 0.05, 'triangle', 0.16); } }),
  vez: ef(function (t) { n(t, 587, 0, 0.5, 'sine', 0.13); n(t, 880, 0.13, 0.8, 'sine', 0.11); }),
  carta: ef(function (t) { chiado(efx, t, 0.14, 'bandpass', 2600, 0.2, 0.8, 0.04); n(t, 440, 0.08, 0.16, 'sine', 0.05); }),
  passo: ef(function (t) { chiado(efx, t, 0.05, 'bandpass', 500 + Math.random() * 250, 0.24, 1.4); tom(efx, 95, t, 0.06, 'sine', 0.2); }),
  bueiro: ef(function (t) { chiado(efx, t, 0.5, 'bandpass', 420, 0.3, 4, 0.1); tom(efx, 240, t + 0.4, 0.5, 'sine', 0.22, 0.01, 60); }),
  trovao: ef(function (t) { chiado(efx, t, 2.6, 'lowpass', 160, 0.55, 0.5, 0.12); chiado(efx, t + 0.35, 1.8, 'lowpass', 90, 0.5, 0.5, 0.2); }),
  toque: ef(function (t) { n(t, 660, 0, 0.08, 'sine', 0.08); }),
  lacre: ef(function (t) { chiado(efx, t, 0.09, 'highpass', 2400, 0.35); chiado(efx, t + 0.05, 0.12, 'bandpass', 900, 0.3, 1); }),
  carimbo: ef(function (t) { tom(efx, 120, t, 0.22, 'sine', 0.55, 0.004, 45); chiado(efx, t, 0.06, 'lowpass', 900, 0.4); }),
  bom: ef(function (t) { [392, 494, 587, 784, 988].forEach(function (f, i) { n(t, f, i * 0.12, 0.9, 'triangle', 0.12); n(t, f / 2, i * 0.12, 0.6, 'sine', 0.08); }); }),
  mau: ef(function (t) { [294, 277, 262, 196].forEach(function (f, i) { n(t, f, i * 0.2, 0.55, 'triangle', 0.14); n(t, f * 1.19, i * 0.2, 0.5, 'sine', 0.06); }); }),
  batida: ef(function (t, x) { x = x || 0.5; chiado(efx, t, 0.04, 'bandpass', 1300 + Math.random() * 900, 0.12 + x * 0.3, 2); tom(efx, 170 + Math.random() * 110, t, 0.06, 'triangle', 0.06 + x * 0.2); }),
  sirene: ef(function (t) { for (var i = 0; i < 4; i++) { tom(efx, 640, t + i * 0.34, 0.18, 'triangle', 0.09, 0.03, 900); tom(efx, 900, t + i * 0.34 + 0.17, 0.18, 'triangle', 0.09, 0.03, 640); } }),
  carro: ef(function (t) { tom(efx, 62, t, 1.5, 'sawtooth', 0.09, 0.2, 105); chiado(efx, t, 1.5, 'lowpass', 420, 0.16, 0.7, 0.3); }),
  porta: ef(function (t) { chiado(efx, t, 0.05, 'bandpass', 700, 0.4, 1); tom(efx, 110, t, 0.12, 'sine', 0.35, 0.004, 60); }),
  cone: ef(function (t) { chiado(efx, t, 0.05, 'bandpass', 1100, 0.2, 1.5); tom(efx, 240, t, 0.08, 'triangle', 0.14, 0.004, 140); }),
  queda: ef(function (t) { tom(efx, 220, t, 1.1, 'sawtooth', 0.1, 0.01, 32); chiado(efx, t + 0.1, 0.08, 'highpass', 5000, 0.2); chiado(efx, t + 0.34, 0.06, 'highpass', 5000, 0.16); }),
  liga: ef(function (t) { chiado(efx, t, 0.05, 'highpass', 4500, 0.16); tom(efx, 60, t + 0.1, 0.8, 'sawtooth', 0.06, 0.1, 120); n(t, 660, 0.35, 0.5, 'sine', 0.08); }),
  vulto: ef(function (t) { tom(efx, 82, t, 1.8, 'sawtooth', 0.07, 0.5); tom(efx, 87, t, 1.8, 'sawtooth', 0.07, 0.5); n(t, 1245, 0.1, 1.2, 'sine', 0.05); n(t, 1175, 0.45, 1.4, 'sine', 0.05); }),
  luz: ef(function (t) { chiado(efx, t, 0.03, 'highpass', 3000, 0.25); tom(efx, 1800, t, 0.03, 'square', 0.05); }),
  lanterna: ef(function (t) { chiado(efx, t, 0.025, 'highpass', 2500, 0.3); chiado(efx, t + 0.07, 0.02, 'highpass', 4000, 0.2); }),
  bip: ef(function (t, x) { tom(efx, 420 + (x || 0) * 700, t, 0.05, 'sine', 0.04 + (x || 0) * 0.07); }),
  achou: ef(function (t) { [784, 988, 1175, 1568].forEach(function (f, i) { n(t, f, i * 0.07, 0.6, 'triangle', 0.12); }); chiado(efx, t, 0.3, 'highpass', 7000, 0.05, 0.6, 0.1); }),
  apaga: ef(function (t) { tom(efx, 330, t, 0.35, 'triangle', 0.12, 0.01, 150); }),
  fone: ef(function (t) { for (var i = 0; i < 2; i++) for (var k = 0; k < 14; k++) { n(t, k % 2 ? 1320 : 1050, i * 1.1 + k * 0.05, 0.06, 'sine', 0.08); } }),
  sino: ef(function (t) { [[196, 0.22], [392, 0.12], [523, 0.07], [784, 0.05]].forEach(function (x) { tom(efx, x[0], t, 3.2, 'sine', x[1], 0.004); }); }),
  arma: function (a) { if (pref.som && ctx) ARMA[a](ctx.currentTime + 0.01); }
};

/* ---------- narrador ---------- */
var guarda = {}, fila = [], tocando = null, vezN = 0, ocupado = false;
function encurtar(b) { try { var d = b.getChannelData(0), sr = b.sampleRate, max = sr * 0.22, o = new Float32Array(d.length), k = 0, q = sr, i, fim = 0; for (i = 0; i < d.length; i++) { if (Math.abs(d[i]) < 0.012) { if (++q > max) continue; } else { q = 0; fim = k; } o[k++] = d[i]; } k = Math.min(k, fim + Math.floor(sr * 0.12)); var c = ctx.createBuffer(1, Math.max(1, k), sr); c.getChannelData(0).set(o.subarray(0, k)); return c; } catch (e) { return b; } }
/* áudio leve do servidor: IMA ADPCM, 4 bits por amostra */
var DEG = [], IND = [-1, -1, -1, -1, 2, 4, 6, 8]; (function () { var v = 7; for (var i = 0; i < 89; i++) { DEG.push(Math.min(32767, Math.round(v))); v = Math.max(v + 1, v * 1.1); } })();
function abrirAudio(ab) {
  var d = new DataView(ab); if (ab.byteLength < 12 || d.getUint32(0) !== 0x41445031) return new Promise(function (ok, no) { ctx.decodeAudioData(ab, ok, no); });
  var taxa = d.getUint32(4, true), n = d.getUint32(8, true), b = new Uint8Array(ab, 12), a = ctx.createBuffer(1, Math.max(1, n), taxa), s = a.getChannelData(0), p = 0, i = 0;
  for (var k = 0; k < n; k++) { var c = (k & 1 ? b[k >> 1] >> 4 : b[k >> 1]) & 15, st = DEG[i], e = st >> 3; if (c & 4) e += st; if (c & 2) e += st >> 1; if (c & 1) e += st >> 2; p = Math.max(-32768, Math.min(32767, c & 8 ? p - e : p + e)); i = Math.max(0, Math.min(88, i + IND[c & 7])); s[k] = p / 32768; }
  return Promise.resolve(a);
}
function baixar(id) {
  if (!guarda[id]) { guarda[id] = fetch(URL_FALA + 'det_' + id + '&f=leve').then(function (r) { if (!r.ok) throw new Error('fala'); return r.arrayBuffer(); }).then(abrirAudio).then(encurtar); guarda[id].catch(function () { setTimeout(function () { delete guarda[id]; }, 20000); }); }
  return guarda[id];
}
function seguir(m) {
  if (m !== vezN) return; if (!fila.length) { ocupado = false; tocando = null; volume(); avisar(null); return; }
  var id = fila.shift(), passou = false, limite = setTimeout(function () { passou = true; seguir(m); }, 2200);
  baixar(id).then(function (b) { clearTimeout(limite); if (passou || m !== vezN) return; var s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = 1.06; s.connect(voz); s.onended = function () { if (tocando === s) seguir(m); }; tocando = s; volume(); s.start(); avisar(id); }, function () { clearTimeout(limite); if (!passou) seguir(m); });
}
function calar() { if (ocupado) avisar(null); vezN++; fila = []; ocupado = false; var t = tocando; tocando = null; if (t) try { t.stop(); } catch (e) {} if (ctx) volume(); }
/* leve: só fala se ninguém estiver falando */
var quieto = false;
function avisar(id) { var f = window.CasoSom && window.CasoSom.aoFalar; if (f) f(id); }
/* força: a pessoa pediu para ouvir (regras), vale mesmo com o narrador desligado */
function narrar(ids, leve, forca) { if (((quieto || !pref.narra) && !forca) || !ctx || (leve && ocupado)) return; calar(); fila = [].concat(ids); ocupado = true; seguir(vezN); }
/* baixa uma por vez, para não faltar na hora (a primeira vez de cada fala é gravada no servidor) */
function preparar(ids) { var erros = 0; (function um() { if (!ids.length || erros > 2 || quieto || !pref.narra || !ctx) return; baixar(ids.shift()).then(um, function () { erros++; um(); }); })(); }

/* quietos: só os efeitos. Se a pessoa ligar trilha ou narrador na mão, vale o que ela quis */
function calmo(v) { if (quieto === v) return; quieto = v; if (v) calar(); trilha(pedido); }
function ligar(k, v) { if (quieto && v && k !== 'som') { quieto = false; pref.musica = pref.narra = false; } pref[k] = v; try { localStorage.setItem('cd_det_' + k, v ? '1' : '0'); } catch (e) {} if (k === 'narra' && !v) calar(); if (k !== 'som') trilha(pedido); }
window.CasoSom = { Som: Som, trilha: trilha, narrar: narrar, calar: calar, preparar: preparar, falando: function () { return ocupado; }, calmo: calmo, quieto: function () { return quieto; }, pref: pref, ligar: ligar, _montar: montar, _compasso: compasso, _mus: function () { return mus; } };
})();
