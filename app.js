/* Cidade Dorme: interface e modo de um celular só. online.js, ia.js e voz.js se ligam pelo objeto CD */
(function () {
'use strict';
var A = 'assets/';
var PAPEIS = {
  vilao: { nome: 'Assassino', cor: '#ff7a7a', chip: ['#b3141c', '#fff'], carta: 'carta_vilao.jpg' },
  medico: { nome: 'Médico', titulo: 'Você é o Médico', era: 'era o Médico', cor: '#5fe08a', chip: ['#5fe08a', '#15131f'], carta: 'carta_medico.jpg',
    desc: 'Toda noite, escolha alguém para proteger do ataque. Você pode se proteger, mas não duas noites seguidas.' },
  investigador: { nome: 'Investigador', titulo: 'Você é o Investigador', era: 'era o Investigador', cor: '#9db4ff', chip: ['#3d4a73', '#fff'], carta: 'carta_investigador.jpg',
    desc: 'Toda noite, investigue alguém e descubra se a pessoa saiu de casa. Quem sai, agiu: assassino, médico, investigador, policial ou anjo.' },
  inocente: { nome: 'Inocente', titulo: 'Você é Inocente', era: 'era Inocente', cor: '#ffc22e', chip: ['#ffc22e', '#15131f'], carta: 'carta_inocente.jpg',
    desc: 'Você não age à noite. De dia, observe, debata e vote para descobrir quem mata.' },
  vingador: { nome: 'Vingador', titulo: 'Você é o Vingador', era: 'era o Vingador', cor: '#ff9a3d', chip: ['#c2410c', '#fff'], carta: 'carta_vingador.jpg',
    desc: 'Você não age à noite. Mas, se for eliminado, escolhe alguém para cair junto com você.' },
  anjo: { nome: 'Anjo', titulo: 'Você é o Anjo', era: 'era o Anjo', cor: '#ffd76a', chip: ['#e0b23a', '#15131f'], carta: 'carta_anjo.jpg',
    desc: 'Uma vez na partida, à noite, você traz de volta alguém que morreu. Escolha bem a hora.' },
  policial: { nome: 'Policial', titulo: 'Você é o Policial', era: 'era o Policial', cor: '#7cc8ff', chip: ['#1f6fb3', '#fff'], carta: 'carta_policial.jpg',
    desc: 'Uma vez na partida, à noite, você prende alguém. O preso não age e não pode ser morto naquela noite. A cidade fica sabendo quem passou a noite preso.' },
  bobo: { nome: 'Bobo', titulo: 'Você é o Bobo', era: 'era o Bobo', cor: '#ff7ad9', chip: ['#a3237f', '#fff'], carta: 'carta_bobo.jpg',
    desc: 'Você joga sozinho: vence se a cidade te condenar no julgamento. Pareça suspeito, mas não demais.' }
};
var EVENTOS = {
  apagao: ['Apagão', 'A cidade está sem luz. O médico não consegue sair de casa esta noite.'],
  tempestade: ['Tempestade chegando', 'O céu fechou. O debate de hoje dura metade do tempo.'],
  furia: ['Dia de fúria', 'A cidade perdeu a paciência. Hoje, empate no julgamento condena.'],
  carta: ['Carta anônima', 'Alguém deixou um bilhete na praça: um destes três mata à noite.'],
  nave: ['A nave pousou', 'Uma nave levou alguém por hoje. Essa pessoa não vota e não pode ser acusada.'],
  lua: ['Lua de sangue', 'A proteção do médico não funciona esta noite. Mas o investigador enxerga a verdade inteira.'],
  festa: ['Festa na praça', 'A cidade inteira está na rua: ninguém consegue matar esta noite. Amanhã o debate dura mais.'],
  testemunha: ['Uma testemunha', 'Alguém da cidade viu uma coisa ontem à noite. Só essa pessoa sabe o quê... e pode ter se enganado.'],
  mortos: ['Noite dos mortos-vivos', 'Os mortos se levantam. Esta noite eles não falam, mas cada um assombra alguém. De manhã a cidade sabe quem eles apontaram, e essa pessoa não vota no dia.']
};
/* cena animada da festa: zoom lento, fogos piscando e confete caindo */
function festaCena(cls) {
  var c = '';
  for (var i = 0; i < 26; i++) c += '<i style="left:' + Math.round(Math.random() * 100) + '%;animation-delay:' + (Math.random() * 4).toFixed(2) + 's;animation-duration:' + (3 + Math.random() * 3).toFixed(2) + 's;background:' + ['#ffc22e', '#ff5ca8', '#5fe08a', '#7cc8ff', '#b28bff'][i % 5] + '"></i>';
  return '<div class="cena festa ' + (cls || '') + '" role="img" aria-label="Festa na praça com fogos de artifício"><span class="fogo"></span>' + c + '</div>';
}
var NARRA_NOITE = [
  'As luzes se apagam uma a uma. Alguém nesta roda não pretende dormir.',
  'A cidade está menor esta noite. E o perigo, mais perto.',
  'Ninguém confia em mais ninguém. Tranquem as portas.',
  'Poucas janelas ainda estão acesas. Talvez esta seja a última noite.'
];
var NARRA_ATAQUE = [
  ['Passos no escuro.', 'Uma porta range. Ninguém viu nada.'],
  ['Uma sombra atravessa a rua.', 'Um grito abafado. Depois, silêncio.'],
  ['Alguém bate a uma porta.', 'Era a porta errada. Ou a porta certa.'],
  ['O vento apaga a última vela.', 'A escolha já foi feita.']
];
var NARRA_PISTA = [
  'Testemunhas confirmam: a luz da casa ficou acesa a noite inteira.',
  'As pegadas na lama não batem com os sapatos.',
  'O vigia da praça jura que essa pessoa não saiu de casa.',
  'Um vizinho ouviu essa pessoa roncando na hora do crime.'
];
var app = document.getElementById('app');
function lerLS(k, pad) { try { var v = localStorage.getItem('cd_' + k); return v == null ? pad : v; } catch (e) { return pad; } }
function gravarLS(k, v) { try { localStorage.setItem('cd_' + k, v); } catch (e) {} }
/* link de configuração: abrir o jogo com #chave=... salva a chave do Gemini neste aparelho e limpa o endereço */
try { var hm = /[#&]chave=([^&]+)/.exec(location.hash); if (hm) { gravarLS('iachave', decodeURIComponent(hm[1]).trim()); history.replaceState(null, '', location.pathname + location.search); } } catch (e) {}
var tokenSalvo = lerLS('token', '');
if (!tokenSalvo) { tokenSalvo = Math.random().toString(36).slice(2) + Date.now().toString(36); gravarLS('token', tokenSalvo); }
var salaUrl = ''; try { salaUrl = (new URLSearchParams(location.search).get('sala') || '').toUpperCase().slice(0, 4); } catch (e) {}
var S = { tela: salaUrl ? 'menu' : 'escolha', modo: 'local', souHost: false, me: 0, lobby: [], esperando: [], chat: [], chatCanais: [], chatPode: {}, nomeOnline: lerLS('nome', ''), semLegenda: !!lerLS('semLegenda', ''), meuAv: Number(lerLS('avatar', '1')) || 1, avs: null, codigo: salaUrl, token: tokenSalvo, iaChave: lerLS('iachave', ''), nBots: 5, erro: '', n: 6, nA: 1, vingador: true, eventos: true, revelar: true, inv2: true, ultimasOn: true, alibiOn: true, fantOn: true, dueloOn: true, voz: false, nomes: ['', '', '', '', '', '', '', ''], minutos: 2, g: null, fase: null, fila: [], idx: 0, sel: undefined, virada: false };
var relogio = null, esperas = [], batimento = null;
var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function um() { return S.nA === 1; }
/* regras da partida: o que entra ou não (lembradas neste aparelho) */
var REGRAS_PARTIDA = [
  ['vingador', 'Papéis extras', 'Vingador, anjo, policial ou bobo, sorteados'],
  ['eventos', 'Eventos', 'Apagão, tempestade, nave... a partir da 2ª noite'],
  ['revelar', 'Revelar a carta', 'Mostra o papel de quem morre'],
  ['ultimasOn', 'Últimas palavras', 'Quem sai deixa um recado para a cidade'],
  ['alibiOn', 'Álibis', 'Às vezes a cidade inocenta alguém por uma noite'],
  ['fantOn', 'Fantasmas', 'Quem morreu volta uma noite para espiar'],
  ['dueloOn', 'Duelo final', 'Com 3 vivos, voto aberto e muita tensão'],
  ['inv2', 'Dupla de investigadores', 'Com 8 jogadores e 2 assassinos: 2 investigadores que cruzam pistas']
];
(function () { try { var r = JSON.parse(lerLS('regras', '') || '{}'); REGRAS_PARTIDA.forEach(function (x) { if (typeof r[x[0]] === 'boolean') S[x[0]] = r[x[0]]; }); } catch (e) {} })();
function salvarRegras(o) { var r = {}; REGRAS_PARTIDA.forEach(function (x) { r[x[0]] = o[x[0]] !== false; }); gravarLS('regras', JSON.stringify(r)); }
function regrasPartidaHtml(pode) {
  var on = REGRAS_PARTIDA.filter(function (x) { return S[x[0]] !== false; }).length, narra = lerLS('narra', '1') === '1';
  function item(act, v, ligado, nome, desc, travado) {
    return '<button type="button" class="rpitem" role="switch" aria-checked="' + ligado + '" data-act="' + act + '" data-v="' + v + '"' + (travado ? ' disabled' : '') + '><span class="rpcheck" aria-hidden="true">' + (ligado ? '✓' : '') + '</span><span class="rptxt"><b>' + nome + '</b><small>' + desc + '</small></span></button>';
  }
  var h = '<div class="rpmenu"><button type="button" class="rpbtn" data-act="rpAbrir" aria-expanded="' + !!S.rpAberto + '"><span>Regras da partida</span><small>' + on + ' de ' + REGRAS_PARTIDA.length + ' ligadas' + (pode ? '' : ' · quem criou a sala escolhe') + '</small><b aria-hidden="true">' + (S.rpAberto ? '▴' : '▾') + '</b></button>';
  if (S.rpAberto) h += '<div class="rplista">' + REGRAS_PARTIDA.map(function (x) { return item('tog', x[0], S[x[0]] !== false, x[1], x[2], !pode); }).join('') +
    item('togNarra', '', narra, 'Narração neste aparelho', 'Voz do narrador (só um aparelho por sala narra)', false) +
    '<button type="button" class="rpitem" data-act="testarVoz"><span class="rpcheck" aria-hidden="true">▶</span><span class="rptxt"><b>Testar a narração</b><small>Toque e aumente o volume</small></span></button></div>';
  return h + '</div>';
}
function online() { return S.modo !== 'local'; }

/* ---------- som (sintetizado, sem arquivos) ---------- */
var Som = {
  ctx: null, ligado: true,
  init: function () {
    /* iPhone: toca mesmo com a chave do silencioso ligada (senão a narração e a trilha ficam mudas) */
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) {}
    if (!this.ligado) return;
    try {
      if (!this.ctx) { var C = window.AudioContext || window.webkitAudioContext; if (C) this.ctx = new C(); }
      /* iPhone pausa o áudio ('suspended' ou 'interrupted') depois de vídeos, ligações ou ao trocar de app: retoma sempre */
      if (this.ctx && this.ctx.state !== 'running') { var p = this.ctx.resume(); if (p && p.catch) p.catch(function () {}); }
    } catch (e) {}
  },
  /* no primeiro toque: um som mudo destrava o áudio no iPhone, e um <audio> silencioso em loop
     tira a narração do modo "campainha" (que a chave do silencioso cala) quando o aparelho não tem audioSession */
  destravar: function () {
    if (this._destravado || !this.ctx) return;
    this._destravado = true;
    try { var b = this.ctx.createBuffer(1, 1, 22050), s = this.ctx.createBufferSource(); s.buffer = b; s.connect(this.ctx.destination); s.start(0); } catch (e) {}
    if (!navigator.audioSession && /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) && 'ontouchend' in document) {
      try {
        var sr = 8000, n = sr / 2, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), w = function (o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
        w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
        var a = document.createElement('audio'); a.src = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })); a.loop = true; a.setAttribute('playsinline', ''); a.setAttribute('x-webkit-airplay', 'deny');
        var q = a.play(); if (q && q.catch) q.catch(function () {}); this._mudo = a;
      } catch (e) {}
    }
  },
  tom: function (f, dur, tipo, vol, atraso, fFim) {
    if (!this.ligado || !this.ctx) return;
    try {
      var c = this.ctx, t = c.currentTime + (atraso || 0), o = c.createOscillator(), g = c.createGain();
      o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t);
      if (fFim) o.frequency.exponentialRampToValueAtTime(fFim, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
    } catch (e) {}
  },
  batida: function () { this.tom(150, 0.16, 'triangle', 0.5, 0, 70); this.tom(125, 0.2, 'triangle', 0.4, 0.26, 60); },
  susto: function () { this.tom(233, 0.9, 'sawtooth', 0.2, 0, 58); this.tom(220, 0.9, 'sawtooth', 0.2, 0, 55); this.tom(180, 1.1, 'triangle', 0.45, 0, 60); },
  sino: function () { this.tom(784, 1.2, 'sine', 0.25); this.tom(1175, 1.4, 'sine', 0.15, 0.12); },
  tique: function () { this.tom(900, 0.06, 'square', 0.1); },
  apagar: function () { this.tom(240, 1.4, 'sawtooth', 0.16, 0, 35); this.tom(120, 0.08, 'square', 0.2, 0.5); this.tom(120, 0.08, 'square', 0.2, 1.1); },
  apito: function () { this.tom(196, 0.5, 'square', 0.14); this.tom(147, 0.7, 'square', 0.14, 0.3); },
  martelo: function () { this.tom(300, 0.12, 'square', 0.3, 0, 120); this.tom(300, 0.12, 'square', 0.3, 0.3, 120); },
  vitoria: function () { var s = this; [523, 659, 784, 1047].forEach(function (f, i) { s.tom(f, 0.5, 'triangle', 0.25, i * 0.16); }); },
  derrota: function () { var s = this; [330, 277, 233, 165].forEach(function (f, i) { s.tom(f, 0.8, 'sawtooth', 0.16, i * 0.3); }); }
};
/* ruído (para passos, trovão, vento e tambor) */
Som.ruido = function (dur, vol, filtro, freq, atraso, fFim) {
  if (!this.ligado || !this.ctx) return;
  try {
    var c = this.ctx, t = c.currentTime + (atraso || 0);
    if (!this._buf) { var n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this._buf = b; }
    var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this._buf; s.loop = true; f.type = filtro || 'lowpass'; f.frequency.setValueAtTime(freq || 800, t);
    if (fFim) f.frequency.exponentialRampToValueAtTime(fFim, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); s.stop(t + dur + 0.05);
  } catch (e) {}
};
Som.passos = function () { for (var i = 0; i < 4; i++) { this.ruido(0.12, 0.35, 'lowpass', 260, i * 0.55); this.tom(70, 0.12, 'sine', 0.3, i * 0.55); } };
Som.porta = function () { this.tom(320, 1.1, 'sawtooth', 0.05, 0, 520); this.tom(330, 1.1, 'sawtooth', 0.04, 0.05, 470); this.ruido(0.25, 0.25, 'lowpass', 300, 1.15); };
Som.trovao = function () { this.ruido(2.6, 0.5, 'lowpass', 900, 0, 90); this.tom(45, 1.8, 'sine', 0.4, 0.05, 30); };
Som.rufar = function (seg) { var n = Math.round((seg || 2) / 0.07); for (var i = 0; i < n; i++) this.ruido(0.06, 0.08 + 0.22 * i / n, 'bandpass', 220, i * 0.07); this.tom(60, 0.5, 'sine', 0.5, n * 0.07); };
Som.surpresa = function () { this.tom(392, 0.25, 'triangle', 0.2); this.tom(523, 0.35, 'triangle', 0.2, 0.12); };

/* trilha que muda com o momento: noite (grave + grilos), dia (vento + pássaros), julgamento (tambor) */
var Trilha = {
  modo: null, nos: [], t: null,
  parar: function () {
    clearInterval(this.t); this.t = null;
    var c = Som.ctx;
    this.nos.forEach(function (n) { try { if (n.g) { n.g.gain.setTargetAtTime(0.0001, c.currentTime, 0.6); } setTimeout(function () { try { n.o.stop(); } catch (e) {} }, 2500); } catch (e) {} });
    this.nos = [];
  },
  base: function (freqs, tipo, vol, corte) {
    var c = Som.ctx, f = c.createBiquadFilter(), g = c.createGain(), self = this;
    f.type = 'lowpass'; f.frequency.value = corte || 220; g.gain.value = 0.0001; g.gain.setTargetAtTime(vol, c.currentTime, 1.5);
    f.connect(g); g.connect(c.destination);
    freqs.forEach(function (fr) { var o = c.createOscillator(); o.type = tipo; o.frequency.value = fr; o.connect(f); o.start(); self.nos.push({ o: o, g: g }); });
  },
  trocar: function (modo) {
    if (!Som.ligado || !Som.ctx || document.hidden) { if (this.modo) { this.parar(); this.modo = null; } return; }
    if (modo === this.modo) return;
    this.parar(); this.modo = modo;
    if (!modo) return;
    var self = this;
    if (modo === 'noite') {
      this.base([55, 55.6, 82.4], 'sawtooth', 0.022, 160);
      this.t = setInterval(function () { if (Math.random() < 0.8) { var a = Math.random() * 0.4; for (var i = 0; i < 3; i++) Som.tom(4300 + Math.random() * 300, 0.04, 'sine', 0.018, a + i * 0.07); } }, 900);
    } else if (modo === 'dia') {
      this.base([110, 164.8], 'triangle', 0.012, 400);
      this.t = setInterval(function () {
        Som.ruido(2.4, 0.012, 'bandpass', 500);
        if (Math.random() < 0.35) { var f = 2200 + Math.random() * 900; Som.tom(f, 0.12, 'sine', 0.025, 0, f * 1.4); Som.tom(f * 1.1, 0.1, 'sine', 0.02, 0.16, f * 1.5); }
      }, 2200);
    } else if (modo === 'julgamento') {
      this.base([73.4, 77.8], 'sawtooth', 0.02, 180);
      this.t = setInterval(function () { Som.tom(62, 0.35, 'sine', 0.22); Som.ruido(0.18, 0.05, 'lowpass', 180); }, 1600);
    }
  }
};
var MODO_TRILHA = { noiteIntro: 'noite', acao: 'noite', investigacao: 'noite', passar: null, ataque: 'noite', vinganca: 'noite', tvFase: null,
  amanhecer: 'dia', pista: 'dia', cena: 'dia', ultimas: 'julgamento', evento: 'dia', debate: 'dia', resultadoVoto: 'julgamento', defesa: 'julgamento', juri: 'julgamento', veredito: 'julgamento', revelacao: null };
function trilhaDaTela() {
  var m = MODO_TRILHA[S.tela];
  if (S.g && S.g.duelo && (S.tela === 'debate' || S.tela === 'voto')) m = 'julgamento';
  if (S.tela === 'tvFase') m = S.aguardeMsg === 'juri' ? 'julgamento' : S.aguardeMsg === 'voto' ? 'dia' : 'noite';
  if (S.tela === 'aguarde' || S.tela === 'espera') m = S.fase === 'noite' || S.aguardeMsg === 'noite' ? 'noite' : S.aguardeMsg === 'juri' || S.aguardeMsg === 'reu' ? 'julgamento' : Trilha.modo;
  if (S.tela === 'passar') m = S.fase === 'noite' ? 'noite' : S.fase === 'juri' ? 'julgamento' : 'dia';
  if (S.tela === 'voto') m = 'dia';
  Trilha.trocar(m === undefined ? null : m);
}
document.addEventListener('visibilitychange', function () { if (document.hidden) { Trilha.parar(); Trilha.modo = null; } else trilhaDaTela(); });
function vibrar(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

/* legenda animada do narrador: o que ele fala aparece na tela, com uma imagem que acompanha */
var FALAS_NARRA = {"noite": "A cidade dorme.", "noite1": "As luzes se apagam uma a uma. Alguém nesta roda não pretende dormir.", "noite2": "A cidade está menor esta noite. E o perigo, mais perto.", "noite3": "Ninguém confia em mais ninguém. Tranquem as portas.", "noite4": "Poucas janelas ainda estão acesas. Talvez esta seja a última noite.", "ataque1": "Passos no escuro. Uma porta range. Ninguém viu nada.", "ataque2": "Uma sombra atravessa a rua. Um grito abafado. Depois, silêncio.", "ataque3": "Alguém bate a uma porta. Era a porta errada. Ou a porta certa.", "ataque4": "O vento apaga a última vela. A escolha já foi feita.", "acorda": "A cidade acorda. Todos abrem os olhos... será que todos?", "vitima": "Esta noite, alguém não acordou.", "salvo": "Ninguém morreu esta noite. O médico chegou a tempo.", "revive": "Um milagre. Alguém que tinha partido voltou para a cidade.", "pista": "Acharam uma pista.", "pista1": "Testemunhas confirmam: a luz da casa ficou acesa a noite inteira.", "pista2": "As pegadas na lama não batem com os sapatos.", "pista3": "O vigia da praça jura que essa pessoa não saiu de casa.", "pista4": "Um vizinho ouviu essa pessoa roncando na hora do crime.", "ev_apagao": "Apagão. A cidade está sem luz. O médico não consegue sair de casa esta noite.", "ev_tempestade": "Tempestade chegando. O céu fechou. O debate de hoje dura metade do tempo.", "ev_furia": "Dia de fúria. A cidade perdeu a paciência. Hoje, empate no julgamento condena.", "ev_carta": "Carta anônima. Alguém deixou um bilhete na praça: um destes três mata à noite.", "ev_nave": "A nave pousou. Uma nave levou alguém por hoje. Essa pessoa não vota e não pode ser acusada.", "ev_lua": "Lua de sangue. A proteção do médico não funciona esta noite. Mas o investigador enxerga a verdade inteira.", "ev_festa": "Festa na praça! A cidade inteira está na rua: ninguém consegue matar esta noite. Amanhã o debate dura mais.", "ev_mortos": "Noite dos mortos-vivos. Os mortos se levantam. Eles não falam... mas apontam.", "ev_testemunha": "Uma testemunha. Alguém da cidade viu uma coisa ontem à noite. Só essa pessoa sabe o quê... e pode ter se enganado.", "decide": "A cidade decide...", "culpado": "Culpado!", "absolvido": "Absolvido.", "vinganca": "O vingador não vai sozinho. Escolha quem cai com você.", "v_cidade": "A cidade venceu!", "v_assassino": "O assassino venceu.", "v_assassinos": "Os assassinos venceram.", "v_bobo": "O bobo enganou todo mundo. E venceu sozinho!", "chama_assassinos": "Assassinos... abram os olhos. A cidade é de vocês esta noite. Escolham quem não vai ver o sol nascer.", "chama_medico": "Médico, acorde. Alguém vai precisar de você antes do amanhecer. Escolha quem proteger.", "chama_investigador": "Investigador, abra os olhos. Uma casa, uma pergunta, uma verdade. Escolha bem.", "chama_outros": "Os outros... espiem pela janela, se tiverem coragem. Mas não façam barulho.", "fecha": "Todos fechem os olhos. A noite ainda não acabou.", "vitima2": "O sol nasceu... mas nem todos acordaram.", "vitima3": "Um grito corta a manhã. A cidade perdeu mais alguém.", "salvo2": "Hoje, a morte bateu na porta errada. Alguém foi salvo por um fio.", "ultimas": "Últimas palavras. A cidade escuta em silêncio.", "duelo": "Restam três. Um deles mente. Esta é a última chance da cidade.", "decide2": "Os votos estão na mesa. Não há volta.", "preso": "Esta noite, a lei agiu. Alguém dormiu atrás das grades."};
var OLHO = function (cor, fecha) { return '<svg class="olho' + (fecha ? ' fecha' : '') + '" viewBox="0 0 64 40"><path d="M2 20C12 6 52 6 62 20 52 34 12 34 2 20z" fill="#fbeed6" stroke="#0b0a17" stroke-width="3"/><circle cx="32" cy="20" r="10" fill="' + cor + '" stroke="#0b0a17" stroke-width="2.5"/><circle cx="32" cy="20" r="4.5" fill="#0b0a17"/><circle cx="35" cy="17" r="2" fill="#fff"/><clipPath id="olhoC"><path d="M2 20C12 6 52 6 62 20 52 34 12 34 2 20z"/></clipPath><g clip-path="url(#olhoC)"><rect class="palpebra" x="0" y="0" width="64" height="40" fill="#c99a7a"/></g><path d="M2 20C12 6 52 6 62 20 52 34 12 34 2 20z" fill="none" stroke="#0b0a17" stroke-width="3"/></svg>'; };
var ICO_NARRA = {
  lua: '<svg viewBox="0 0 40 40"><path d="M26 4a16 16 0 1 0 10 22A13 13 0 0 1 26 4z" fill="#d9d4ff" stroke="#0b0a17" stroke-width="2.5"/></svg>',
  luaV: '<svg viewBox="0 0 40 40"><path d="M26 4a16 16 0 1 0 10 22A13 13 0 0 1 26 4z" fill="#ff5a4f" stroke="#0b0a17" stroke-width="2.5"/></svg>',
  sol: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="8" fill="#ffc22e" stroke="#0b0a17" stroke-width="2.5"/><path d="M20 3v6M20 31v6M3 20h6M31 20h6M8 8l4 4M28 28l4 4M32 8l-4 4M12 28l-4 4" stroke="#ffc22e" stroke-width="3" stroke-linecap="round"/></svg>',
  martelo: '<svg viewBox="0 0 40 40"><rect x="8" y="6" width="18" height="10" rx="2" transform="rotate(-35 17 11)" fill="#b8860b" stroke="#0b0a17" stroke-width="2.5"/><path d="M20 16l12 14" stroke="#0b0a17" stroke-width="5" stroke-linecap="round"/><path d="M20 16l12 14" stroke="#d9a441" stroke-width="2.5" stroke-linecap="round"/><rect x="4" y="32" width="20" height="5" rx="2" fill="#7a5a2a" stroke="#0b0a17" stroke-width="2"/></svg>',
  raio: '<svg viewBox="0 0 40 40"><path d="M23 3L9 22h10l-3 15 15-21H21z" fill="#ffd34d" stroke="#0b0a17" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  estrela: '<svg viewBox="0 0 40 40"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc22e" stroke="#0b0a17" stroke-width="2.5" stroke-linejoin="round"/></svg>'
};
function visualNarra(id) {
  var cartaDe = { chama_assassinos: ['vilao', '#ff2a2a'], chama_medico: ['medico', '#2fbf6a'], chama_investigador: ['investigador', '#3d7bff'], chama_outros: ['inocente', '#b8860b'] }[id];
  if (cartaDe) return '<span class="ncarta"><img src="' + A + PAPEIS[cartaDe[0]].carta + '" alt="">' + OLHO(cartaDe[1]) + '</span>';
  if (id === 'fecha') return '<span class="nico">' + OLHO('#7a55c7', true) + '</span>';
  var k = /^noite/.test(id) ? 'lua' : /^ataque/.test(id) ? 'luaV' : /^ev_/.test(id) ? 'raio' : /^v_/.test(id) ? 'estrela' : /decide|culpado|absolvido|ultimas|duelo|vinganca/.test(id) ? 'martelo' : 'sol';
  return '<span class="nico i-' + k + '">' + ICO_NARRA[k] + '</span>';
}
var Legenda = (function () {
  var el = null, tim = null;
  return {
    mostrar: function (id, dur) {
      var txt = FALAS_NARRA[id]; if (!txt || S.semLegenda) return;
      document.body.classList.add('narrando');
      if (!el) { el = document.createElement('div'); el.className = 'narrador'; el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
      clearInterval(tim);
      el.innerHTML = visualNarra(id) + '<p><span class="ndito"></span><span class="nresto">' + esc(txt) + '</span></p>';
      el.className = 'narrador on' + (/^chama_|^fecha/.test(id) ? ' grande' : '');
      var dito = el.querySelector('.ndito'), resto = el.querySelector('.nresto'), n = 0, passo = Math.max(18, (dur * 1000 * 0.92) / txt.length);
      tim = setInterval(function () { n++; dito.textContent = txt.slice(0, n); resto.textContent = txt.slice(n); if (n >= txt.length) clearInterval(tim); }, passo);
    },
    esconder: function () { clearInterval(tim); document.body.classList.remove('narrando'); if (el) el.className = 'narrador'; }
  };
})();
/* narrador: falas gravadas (Gemini TTS, voz Charon) servidas pela função narra.
   Só narra um aparelho por sala: o modo local, a TV, ou o anfitrião quando não há TV. */
/* instalar como app (sem loja): Android usa o pedido do navegador; iPhone, o passo a passo */
var pedidoInstalar = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pedidoInstalar = e; });
function instalado() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
function instalar() {
  if (pedidoInstalar) { pedidoInstalar.prompt(); pedidoInstalar.userChoice.then(function () { pedidoInstalar = null; render(false); }, function () {}); return; }
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && 'ontouchend' in document);
  abrirRegras('Instalar o jogo', ios ? [
    ['No iPhone ou iPad', '1. Abra este jogo no <b>Safari</b>.<br>2. Toque no botão <b>Compartilhar</b> (o quadrado com a seta para cima).<br>3. Role a lista e toque em <b>Adicionar à Tela de Início</b>.<br>4. Toque em <b>Adicionar</b>. O ícone do Cidade Dorme aparece junto dos seus apps e abre em tela cheia.']
  ] : [
    ['No Android', '1. Abra este jogo no <b>Chrome</b>.<br>2. Toque no menu <b>⋮</b> no canto de cima.<br>3. Toque em <b>Instalar app</b> (ou <b>Adicionar à tela inicial</b>).<br>4. Confirme. O ícone aparece junto dos seus apps e abre em tela cheia.'],
    ['No computador', 'No Chrome ou no Edge, clique no ícone de instalar na barra de endereço.']
  ]);
}
var NARRA_URL = 'https://br-gentle-cell-bcimgw5n-narra.compute.c-16.us-east-1.aws.neon.tech/?a=';
var Voz = (function () {
  /* toca pelo mesmo AudioContext da trilha: no iPhone o elemento <audio> falha com o servidor da narração */
  var fila = [], atual = null, seq = 0, cache = {};
  function pode() {
    if (!Som.ligado || lerLS('narra', '1') !== '1') return false;
    if (S.modo === 'local' || S.modo === 'tv') return true;
    return S.modo === 'host' && !(window.CD && CD.temTV && CD.temTV());
  }
  function carregar(id) {
    if (!cache[id]) cache[id] = fetch((CD.narraUrl || NARRA_URL) + id).then(function (r) { if (!r.ok) throw new Error('sem fala'); return r.arrayBuffer(); }).then(function (ab) {
      return new Promise(function (ok, erro) { Som.ctx.decodeAudioData(ab, ok, erro); }).then(encurtar);
    });
    cache[id].catch(function () { delete cache[id]; });
    return cache[id];
  }
  /* deixa a narração mais ágil: pausas longas viram pausas curtas (sem mudar a voz) */
  function encurtar(buf) {
    try {
      var d = buf.getChannelData(0), sr = buf.sampleRate, max = Math.floor(sr * 0.28), lim = 0.012, out = new Float32Array(d.length), n = 0, quieto = 0, i;
      for (i = 0; i < d.length; i++) {
        if (Math.abs(d[i]) < lim) { quieto++; if (quieto > max) continue; } else quieto = 0;
        out[n++] = d[i];
      }
      var b2 = Som.ctx.createBuffer(1, n, sr); b2.getChannelData(0).set(out.subarray(0, n)); return b2;
    } catch (e) { return buf; }
  }
  function proxima(minha) {
    if (minha !== seq || !fila.length || !Som.ctx) return;
    var id = fila.shift();
    carregar(id).then(function (buf) {
      if (minha !== seq || !Som.ligado) return;
      if (Som.ctx.state !== 'running') { var r = Som.ctx.resume(); if (r && r.then) return r.then(function () { tocar(buf); }, function () { tocar(buf); }); }
      tocar(buf);
    }, function () { proxima(minha); });
    function tocar(buf) {
      if (minha !== seq || !Som.ligado) return;
      var src = Som.ctx.createBufferSource(), g = Som.ctx.createGain();
      g.gain.value = 1; src.buffer = buf; src.playbackRate.value = 1.08; src.connect(g); g.connect(Som.ctx.destination);
      src.onended = function () { if (atual === src) { atual = null; if (!fila.length) Legenda.esconder(); } proxima(minha); };
      atual = src; src.start(); Legenda.mostrar(id, buf.duration / 1.08);
    }
  }
  return {
    ligar: function () { Som.init(); },
    falar: function (ids) {
      if (!pode()) return;
      Som.init(); if (!Som.ctx) return;
      this.calar(); fila = [].concat(ids); proxima(seq);
    },
    /* baixa antes as falas que vêm a seguir, para não ter espera */
    preparar: function (ids) { if (!pode()) return; Som.init(); if (!Som.ctx) return; [].concat(ids).forEach(function (id) { carregar(id).catch(function () {}); }); },
    /* teste no menu: toca uma fala e diz o que deu errado, se der */
    testar: function (cb) {
      if (!Som.ctx) { cb('Este navegador não tem áudio.'); return; }
      this.calar(); var minha = seq;
      carregar('acorda').then(function (buf) {
        var ir = function () {
          if (minha !== seq) return;
          var src = Som.ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = 1.08; src.connect(Som.ctx.destination);
          src.onended = function () { if (atual === src) atual = null; Legenda.esconder(); cb(Som.ctx.state === 'running' ? 'Tocou. Não ouviu? Confira o volume e a chave do silencioso.' : 'O áudio ficou pausado (' + Som.ctx.state + '). Toque de novo.'); };
          atual = src; src.start(); Legenda.mostrar('acorda', buf.duration / 1.08);
        };
        if (Som.ctx.state !== 'running') Som.ctx.resume().then(ir, ir); else ir();
      }, function (e) { cb('Não consegui baixar a fala (' + (e && e.message || 'rede') + ').'); });
    },
    calar: function () { Legenda.esconder(); seq++; fila = []; if (atual) { try { atual.stop(); } catch (e) {} atual = null; } }
  };
})();
function somRevelacao() { if (J(S.rev.id).papel === 'vilao') Som.vitoria(); else { Som.susto(); vibrar(300); } }
function eraTexto(j) { return j.papel === 'vilao' ? (um() ? 'era o Assassino!' : 'era um Assassino!') : PAPEIS[j.papel].era; }

function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function av(id, cls) { var n = (S.avs && S.avs[id]) || (id % 8) + 1; return '<img class="av ' + (cls || '') + '" src="' + A + 'avatar_' + n + '.jpg" alt="">'; }
/* rostos com expressão: usa a versão que existir (pavor → medo → normal) */
var EXPR = { 1: { medo: 1, pavor: 1, desconfiado: 1 }, 2: { medo: 1, pavor: 1, desconfiado: 1 }, 3: { medo: 1, pavor: 1, desconfiado: 1 }, 4: { medo: 1, pavor: 1, desconfiado: 1 }, 5: { medo: 1, pavor: 1, desconfiado: 1 }, 6: { medo: 1, pavor: 1, desconfiado: 1 }, 7: { medo: 1, pavor: 1, desconfiado: 1 }, 8: { medo: 1, pavor: 1, desconfiado: 1 } };
function avE(id, cls, expr) {
  var n = (S.avs && S.avs[id]) || (id % 8) + 1, e = EXPR[n] || {};
  var usar = e[expr] ? expr : (expr === 'pavor' && e.medo ? 'medo' : expr === 'medo' && e.pavor ? 'pavor' : null);
  return usar ? '<img class="av ' + (cls || '') + '" src="' + A + 'avatar_' + n + '_' + usar + '.jpg" alt="">' : av(id, cls);
}
function J(id) { return S.g.jogadores[id]; }
/* texto do botão depois de uma morte: últimas palavras, revelar a carta ou só seguir */
function textoAposMorte(senao) { return S.ultimasOn !== false ? 'Ouvir as últimas palavras' : S.revelar !== false ? 'Descobrir quem era' : senao; }
/* dupla de investigadores */
function parceiroInv(id) { return S.g.jogadores.filter(function (x) { return x.papel === 'investigador' && x.id !== id; })[0] || null; }
var R_INV = { saiu: 'saiu de casa', ficou: 'ficou em casa', assassino: 'É ASSASSINO', naoassassino: 'não é assassino' };
/* o que você viu ao vigiar a casa atacada: só você sabe (anotações pessoais) */
var VISTO = { chapeu: 'usava chapéu, boné ou gorro', capuz: 'vestia moletom com capuz', grisalho: 'tinha cabelo grisalho', barba: 'tinha barba', pescoco: 'tinha algo no pescoço (cachecol, fones ou gola alta)', comprido: 'tinha cabelo comprido', jaqueta: 'usava jaqueta', colorido: 'vestia roupa colorida' };
function textoVisao(v) { return v.traco ? 'De longe, deu para ver que quem chegou na casa de ' + esc(J(v.alvo).nome) + ' ' + VISTO[v.traco] + '... ou foi o que pareceu.' : 'Você viu um vulto perto da casa de ' + esc(J(v.alvo).nome) + ', mas estava escuro demais.'; }
function anotacoesHtml(eu) {
  var vs = ((S.g && S.g.visoes) || []).filter(function (v) { return v.de === eu; }); if (!vs.length) return '';
  return '<span class="caderno anot"><b>Suas anotações</b>' + vs.map(function (v) { return '<span>Noite ' + v.n + ' · ' + textoVisao(v) + '</span>'; }).join('') + '<small>Só você sabe disso. Se contar, o assassino descobre que você viu.</small></span>';
}
function cadernoHtml() {
  var c = (S.g && S.g.caderno) || []; if (!c.length || !Motor.dupla(S.g)) return '';
  return '<span class="caderno"><b>Caderno da investigação</b>' + c.map(function (e) {
    return '<span>Noite ' + e.n + ' · ' + esc(J(e.de).nome) + ' → ' + esc(J(e.alvo).nome) + ': <i class="r-' + e.r + '">' + R_INV[e.r] + '</i></span>';
  }).join('') + '</span>';
}
function rostoDe(id) { return (S.avs && S.avs[id]) || (id % 8) + 1; }
/* duelo final: rótulo, título e aviso das telas do dia */
function rotDia(qual) { return S.g && S.g.duelo ? '<span class="duelorot">Duelo final</span> · ' + qual : 'Dia ' + S.g.dia + ' · ' + qual; }
function avisoDuelo() { return S.g && S.g.duelo ? '<p class="duelotxt">Restam 3. Um deles mata. Esta votação decide a partida: se a cidade errar, não haverá outro dia.</p>' : ''; }
function atual() { return J(S.fila[S.idx]); }
/* a etiqueta de álibi só aparece no dia em que ele foi dado (vale para aquela noite) */
function temAlibi(id) { return S.g.alibis.indexOf(id) >= 0 && (!S.g.alibiDia || S.g.alibiDia[id] === S.g.dia); }
/* cena viva: a imagem respira (zoom lento); à noite passa neblina, de dia a luz se move */
function cena(src, cls) {
  var tipo = /noite|lua/.test(src) ? 'noite' : /dia/.test(src) ? 'dia' : '';
  var extra = tipo === 'noite' ? '<i class="neblina"></i><i class="neblina n2"></i><i class="estrelas"></i>' : tipo === 'dia' ? '<i class="luz"></i>' : '';
  return '<div class="cena viva ' + tipo + ' ' + (cls || '') + '" aria-hidden="true"><i class="camada" style="background-image:url(' + A + src + ')"></i>' + extra + '</div>';
}
/* cenas animadas feitas em código (no lugar de vídeos): anjo, polícia, duelo, vitória dos assassinos, pistas cruzadas */
function cenaFx(tipo, cls) {
  var bg = tipo === 'duelo' ? 'dia.jpg' : 'noite.jpg', extra = '', i;
  if (tipo === 'anjo') { extra = '<i class="coluna"></i><i class="halo"></i>'; for (i = 0; i < 14; i++) extra += '<i class="pena" style="left:' + (38 + Math.random() * 24).toFixed(1) + '%;animation-delay:' + (Math.random() * 5).toFixed(2) + 's;animation-duration:' + (4 + Math.random() * 3).toFixed(2) + 's"></i>'; for (i = 0; i < 16; i++) extra += '<i class="faisca" style="left:' + (40 + Math.random() * 20).toFixed(1) + '%;animation-delay:' + (Math.random() * 3).toFixed(2) + 's"></i>'; }
  if (tipo === 'policia') extra = '<i class="sirene s1"></i><i class="sirene s2"></i><i class="holofote"></i><i class="grade"></i>';
  if (tipo === 'duelo') extra = '<i class="ceu"></i><i class="foco f1"></i><i class="foco f2"></i><i class="foco f3"></i>';
  if (tipo === 'viloes') extra = '<i class="ceu"></i><i class="lua"></i><i class="sombra s1"><svg viewBox="0 0 60 90"><path d="M30 4c-12 0-20 10-20 24v10c-6 6-10 18-10 52h60c0-34-4-46-10-52V28C50 14 42 4 30 4z" fill="#07060d"/><circle cx="23" cy="32" r="3" fill="#ff2a2a"/><circle cx="37" cy="32" r="3" fill="#ff2a2a"/></svg></i><i class="sombra s2"><svg viewBox="0 0 60 90"><path d="M30 4c-12 0-20 10-20 24v10c-6 6-10 18-10 52h60c0-34-4-46-10-52V28C50 14 42 4 30 4z" fill="#07060d"/><circle cx="23" cy="32" r="3" fill="#ff2a2a"/><circle cx="37" cy="32" r="3" fill="#ff2a2a"/></svg></i><i class="neblina"></i>';
  if (tipo === 'cruz') extra = '<i class="feixe e"></i><i class="feixe d"></i><i class="achado"></i>';
  return '<div class="cena viva fx fx-' + tipo + ' ' + (cls || '') + '" aria-hidden="true"><i class="camada" style="background-image:url(' + A + bg + ')"></i>' + extra + '</div>';
}
function video(src, poster, cls, attrs) { return '<video class="cena ' + (cls || '') + '" src="' + A + src + '" poster="' + A + poster + '" autoplay muted playsinline ' + (attrs || '') + '></video>'; }
/* toca o vídeo; os que têm data-som tentam tocar com áudio (só funciona após um toque na tela). semSom roda quando o áudio do vídeo não sai */
function tocarVideo(v, semSom) {
  var comSom = v.hasAttribute('data-som') && Som.ligado, p;
  v.muted = !comSom;
  try { p = v.play(); } catch (e) { p = null; }
  if (!comSom) { if (p && p.catch) p.catch(function () {}); if (semSom) semSom(); return; }
  if (p && p.catch) p.catch(function () {
    v.muted = true; var q = v.play(); if (q && q.catch) q.catch(function () {});
    if (semSom) semSom();
  });
}
function btn(act, txt, extra) { return '<button type="button" class="btn ' + (extra || '') + '" data-act="' + act + '">' + txt + '</button>'; }
function depois(ms, fn) { esperas.push(setTimeout(fn, calmo ? Math.min(ms, 300) : ms)); }
function limpar() {
  esperas.forEach(clearTimeout); esperas = [];
  if (relogio) { clearInterval(relogio); relogio = null; }
  if (batimento) { clearInterval(batimento); batimento = null; }
}
function coracao(ms) { Som.batida(); batimento = setInterval(function () { Som.batida(); }, ms || 900); }
function pararCoracao() { if (batimento) { clearInterval(batimento); batimento = null; } }
function sacudir() { app.classList.remove('sacode'); void app.offsetWidth; app.classList.add('sacode'); setTimeout(function () { app.classList.remove('sacode'); }, 700); }
/* tela pessoal por cima de tudo: morte, condenação ou sobrevivência (some sozinha) */
function momento(tipo) {
  var X = {
    morte: ['m-morte', 'Você foi pego nesta noite', 'Não deu tempo de gritar. Agora você é um fantasma: acompanhe tudo e, uma vez, volte numa noite para ver o que acontece.', 5200],
    condenado: ['m-morte', 'A cidade te condenou', 'Os votos foram contra você. Agora você é um fantasma: observe e espere sua noite.', 5200],
    vivo: ['m-vivo', 'Você sobreviveu à noite', '', 1800]
  }[tipo];
  var d = document.createElement('div'); d.className = 'momento ' + X[0]; d.setAttribute('role', 'alert');
  d.innerHTML = '<div><h2>' + X[1] + '</h2>' + (X[2] ? '<p>' + X[2] + '</p>' : '') + '</div>';
  if (tipo !== 'vivo') { Som.derrota(); vibrar([300, 120, 300, 120, 600]); } else { Som.tom(660, 0.3, 'sine', 0.12); }
  document.body.appendChild(d);
  var fechar = function () { d.classList.add('sai'); setTimeout(function () { d.remove(); }, 500); };
  d.addEventListener('click', fechar);
  setTimeout(fechar, X[3]);
}
/* pop-up quando os dois assassinos escolhem vítimas diferentes */
function avisoBriga(n) {
  var d = document.createElement('div'); d.className = 'momento m-briga'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-label', 'Escolhas diferentes');
  d.innerHTML = '<div><h2>Resolvam-se... ou se matem!</h2><p>Vocês escolheram vítimas diferentes. Combinem no chat dos assassinos e escolham de novo.' + (n >= 2 ? ' <b>Última chance:</b> se discordarem de novo, a sorte decide.' : '') + '</p><button type="button" class="btn">Entendi</button></div>';
  d.querySelector('button').addEventListener('click', function () { d.remove(); });
  Som.susto(); vibrar([120, 80, 120]); sacudir();
  document.body.appendChild(d);
}
function clarao() { var d = document.createElement('div'); d.className = 'clarao'; app.appendChild(d); setTimeout(function () { d.remove(); }, 800); }
function mostrar() { app.querySelectorAll('.revela').forEach(function (e) { e.classList.add('mostra'); }); }
function texto(id, t) { var e = document.getElementById(id); if (e) e.textContent = t; }
/* botão de legenda no jogo: liga e desliga o texto do narrador (a voz continua) */
function botaoLegenda() {
  return '<button type="button" class="som legbtn" data-act="legenda" aria-pressed="' + !S.semLegenda + '" aria-label="Legenda do narrador"><svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true"><rect x="2" y="3" width="22" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><text x="13" y="15.5" text-anchor="middle" font-size="9" font-weight="900" font-family="system-ui,sans-serif" fill="currentColor">CC</text>' + (S.semLegenda ? '<path d="M3 20L23 2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' : '') + '</svg></button>';
}
function botaoSom() {
  var corpo = '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>' + (Som.ligado
    ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>');
  return '<button type="button" class="som" data-act="som" aria-pressed="' + Som.ligado + '" aria-label="Som"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">' + corpo + '</svg></button>';
}
function opcoes(lista) {
  return lista.map(function (a) {
    return '<button type="button" class="op" data-act="sel" data-v="' + a.id + '" aria-pressed="' + (S.sel === a.id) + '">' + av(a.id) + '<span>' + esc(a.nome) + (S.fase === 'voto' && temAlibi(a.id) ? '<small class="tag">álibi</small>' : '') + '</span></button>';
  }).join('');
}

/* ---------- fluxo ---------- */
function comecar() {
  var nomes = S.nomes.slice(0, S.n).map(function (x, i) { return x.trim() || 'Jogador ' + (i + 1); });
  S.g = Motor.novoJogo(nomes, null, S.nA, S.vingador, S.inv2 !== false); S.g.rostos = S.g.jogadores.map(function (j) { return rostoDe(j.id); }); S.g.semFant = S.fantOn === false; S.vingou = false; S.sel = undefined;
  S.fase = 'revelar'; S.fila = S.g.jogadores.map(function (j) { return j.id; }); S.idx = 0; S.tela = 'passar';
}
function abrirNoite() {
  Motor.iniciarNoite(S.g, null, S.eventos, true);
  S.fase = 'noite'; S.fila = Motor.vivos(S.g).map(function (j) { return j.id; }).concat(S.g.jogadores.filter(function (j) { return Motor.mortoAge(S.g, j.id); }).map(function (j) { return j.id; })); S.idx = 0; S.tela = 'noiteIntro';
}
function abrirDebate() { S.g.duelo = S.dueloOn !== false && Motor.duelo(S.g); S.total = S.resta = Math.round(S.minutos * 60 * (S.g.evento === 'tempestade' ? 0.5 : S.g.evento === 'festa' ? 1.5 : 1)); S.tela = 'debate'; }
function vingancaPendente() { return J(S.rev.id).papel === 'vingador' && !S.vingou && Motor.vivos(S.g).length > 0; }
function montarManha() {
  var g = S.g; S.manha = [];
  /* álibi só em parte dos dias: senão a partida se resolve sozinha */
  S.pista = S.alibiOn !== false && Math.random() < 0.5 ? Motor.pista(g) : null; if (S.pista != null) S.manha.push('pista');
  S.pista2 = null;
  if (g.evento === 'carta') { S.carta = Motor.cartaAnonima(g); if (!S.carta) g.evento = null; }
  if (g.evento && SO_NOITE.indexOf(g.evento) < 0) S.manha.push('evento');
  avancarManha();
}
var SO_NOITE = ['apagao', 'lua', 'festa', 'testemunha', 'mortos'];
function avancarManha() { var t = S.manha.shift(); if (t) S.tela = t; else abrirDebate(); }
function proximo() {
  S.idx++; S.sel = undefined; S.virada = false;
  if (S.idx < S.fila.length) { S.tela = 'passar'; return; }
  if (S.fase === 'revelar') abrirNoite();
  else if (S.fase === 'noite') { S.rn = Motor.resolverNoite(S.g); S.tela = 'ataque'; }
  else if (S.fase === 'voto') { S.rv = Motor.apurarAcusacao(S.g); S.tela = 'resultadoVoto'; }
  else { S.rj = Motor.julgar(S.g, S.rv.acusado, S.juri, S.g.evento === 'furia'); S.tela = 'veredito'; }
}
/* últimas palavras: quem sai tem alguns segundos para falar (no celular único, em voz alta) */
function abrirUltimas(id, origem) { if (S.ultimasOn === false) { revelarLocal(id, origem); return; } S.ultimas = { id: id, origem: origem }; S.total = S.resta = 15; S.tela = 'ultimas'; }
/* com 'revelar carta' desligado, pula a revelação: a carta só aparece no fim */
function revelarLocal(id, origem, vinganca) {
  S.rev = { id: id, origem: origem, vinganca: !!vinganca }; S.virada = false; S.tela = 'revelacao';
  if (!S.revelar) ACOES.aposRev();
}
var ACOES = {
  n: function (v) { S.n = Number(v); if (S.n < 8) S.nA = 1; },
  nA: function (v) { S.nA = Number(v) === 2 && S.n >= 8 ? 2 : 1; },
  min: function (v) { S.minutos = Number(v); },
  comecar: comecar,
  souEu: function () {
    S.sel = undefined; S.virada = false;
    if (S.fase === 'revelar') S.tela = 'carta';
    else if (S.fase === 'noite') {
      S.tela = 'acao';
      if (atual().papel === 'vilao' && S.g.acoes.ataque != null) S.sel = S.g.acoes.ataque;
    } else S.tela = S.fase === 'voto' ? 'voto' : 'juri';
  },
  virar: function () { S.virada = true; S.animar = true; },
  proximo: proximo,
  iniciarNoite: function () { S.tela = 'passar'; },
  sel: function (v) { S.sel = v === 'nenhum' ? null : Number(v); },
  selJ: function (v) { S.sel = v === 'sim'; },
  agir: function () {
    var r = Motor.agir(S.g, atual().id, S.sel);
    if (r) { S.inv = { alvo: S.sel, r: r }; S.tela = 'investigacao'; } else proximo();
  },
  votar: function () { Motor.votar(S.g, atual().id, S.sel); proximo(); },
  jurar: function () { S.juri[atual().id] = S.sel; proximo(); },
  aposAtaque: function () { S.tela = 'amanhecer'; },
  aposAmanhecer: function () {
    if (S.rn.eliminado != null) abrirUltimas(S.rn.eliminado, 'noite');
    else { S.rn.eliminado = null; montarManha(); }
  },
  virarRev: function () { S.virada = true; S.animar = true; somRevelacao(); },
  aposRev: function () {
    S.virada = false;
    if (vingancaPendente()) { S.vingou = true; S.sel = undefined; S.tela = 'vinganca'; return; }
    if (S.g.vencedor) { S.tela = 'fim'; return; }
    if (S.rev.origem === 'voto') { abrirNoite(); return; }
    montarManha();
  },
  vingar: function () { var alvo = S.sel; Motor.vingar(S.g, alvo); S.sel = undefined; revelarLocal(alvo, S.rev.origem, true); },
  aposPista: avancarManha,
  aposEvento: avancarManha,
  tog: function (v) { S[v] = S[v] === false; salvarRegras(S); },
  irVotar: function () { S.fase = 'voto'; S.fila = Motor.vivos(S.g).filter(function (j) { return Motor.podeVotar(S.g, j.id); }).map(function (j) { return j.id; }); S.idx = 0; S.tela = 'passar'; },
  defesa: function () { S.total = S.resta = 30; S.tela = 'defesa'; },
  irJulgar: function () {
    S.fase = 'juri'; S.juri = {};
    S.fila = Motor.vivos(S.g).filter(function (j) { return j.id !== S.rv.acusado && Motor.podeVotar(S.g, j.id); }).map(function (j) { return j.id; });
    S.idx = 0; S.sel = undefined; S.tela = 'passar';
  },
  aposVeredito: function () {
    if (S.rj.culpado) abrirUltimas(S.rv.acusado, 'voto');
    else abrirNoite();
  },
  aposUltimas: function () { revelarLocal(S.ultimas.id, S.ultimas.origem); },
  aposCena: avancarManha,
  anoitecer: abrirNoite,
  denovo: comecar,
  trocar: function () { S.tela = 'inicio'; S.g = null; S.placar = null; },
  jogarLocal: function () { S.erro = ''; S.avs = null; S.tela = 'inicio'; },
  escAv: function (v) { S.meuAv = Number(v) || 1; gravarLS('avatar', String(S.meuAv)); },
  menu: function () { S.erro = ''; S.tela = 'menu'; },
  escolher: function () { S.erro = ''; S.tela = 'escolha'; }
};
/* qualquer toque na tela retoma o áudio (o iPhone só deixa retomar dentro de um toque) */
['touchend', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { if (!Som.ctx || Som.ctx.state !== 'running' || !Som._destravado) { Som.init(); Som.destravar(); } }, true); });
app.addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  if (b.dataset.act === 'legenda') { S.semLegenda = !S.semLegenda; gravarLS('semLegenda', S.semLegenda ? '1' : ''); if (S.semLegenda) Legenda.esconder(); b.outerHTML = botaoLegenda(); return; }
  if (b.dataset.act === 'som') { Som.ligado = !Som.ligado; Som.init(); if (!Som.ligado) Voz.calar(); trilhaDaTela(); b.outerHTML = botaoSom(); var vv = app.querySelector('video'); if (vv) vv.muted = !Som.ligado || !vv.hasAttribute('data-som'); return; }
  Som.init(); Voz.ligar();
  if (b.dataset.act === 'regras') { abrirRegras(); return; }
  if (b.dataset.act === 'rpAbrir') { S.rpAberto = !S.rpAberto; render(false); return; }
  if (b.dataset.act === 'instalar') { instalar(); return; }
  if (b.dataset.act === 'abrirJogo') { abrirJogo(b); return; }
  if (b.dataset.act === 'naTela') { abrirJogo(b, true); return; }
  if (b.dataset.act === 'ajudaTV') { ajudaTV(); return; }
  if (b.dataset.act === 'testarVoz') {
    var sm = b.querySelector('small'), tit = b.querySelector('b'), ic = b.querySelector('.rpcheck');
    var parado = function (m) { b.removeAttribute('data-tocando'); tit.textContent = 'Testar a narração'; ic.textContent = '▶'; if (m) sm.textContent = m; };
    if (b.hasAttribute('data-tocando')) { Voz.calar(); parado('Parado.'); return; }
    Som.ligado = true; Som.init(); Som.destravar();
    b.setAttribute('data-tocando', ''); tit.textContent = 'Parar a narração'; ic.textContent = '■'; sm.textContent = 'Tocando...';
    Voz.testar(function (m) { if (b.hasAttribute('data-tocando')) parado(m); });
    return;
  }
  if (b.dataset.act === 'togNarra') { gravarLS('narra', lerLS('narra', '1') === '1' ? '0' : '1'); if (lerLS('narra', '1') !== '1') Voz.calar(); render(false); return; }
  if (b.dataset.act === 'pedirSair') { pedirSair(); return; }
  if (CD.interceptar && CD.interceptar(b.dataset.act, b)) return;
  var antes = S.tela;
  if (!ACOES[b.dataset.act]) return;
  ACOES[b.dataset.act](b.dataset.v);
  render(antes !== S.tela);
});
app.addEventListener('input', function (e) {
  if (e.target.dataset.nome != null) S.nomes[Number(e.target.dataset.nome)] = e.target.value;
  var campo = e.target.dataset.campo;
  if (campo) { S[campo] = e.target.value; if (campo === 'nomeOnline') gravarLS('nome', e.target.value); if (campo === 'iaChave') gravarLS('iachave', e.target.value.trim()); }
});

/* ---------- telas ---------- */
/* tela inicial: um cartaz para cada jogo */
/* TV ou computador: dá para criar a sala na própria tela, sem precisar de um celular antes */
function telona() { return /\bTV\b|SmartTV|SMART-TV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z]|GoogleTV|Android TV|CrKey|HbbTV|NetCast|VIDAA|Roku|PlayStation|Xbox/i.test(navigator.userAgent) || /[?&]tv\b/.test(location.search) || (innerWidth >= 900 && innerWidth > innerHeight * 1.2); }
function cartaz(id, fundo, arte, tit, txt, info) {
  var tv = telona();
  return '<div class="cartaz c-' + id + '"><img class="cfundo" src="' + A + fundo + '" alt=""><span class="carte" aria-hidden="true">' + arte + '</span><button type="button" class="ctoque" tabindex="-1" data-act="abrirJogo" data-v="' + id + '" aria-label="Jogar"></button>' +
    '<div class="ctxt"><b>' + tit + '</b><span>' + txt + '</span><small>' + info + '</small>' + (tv ? '<button type="button" class="cbt" data-act="naTela" data-v="' + id + '">Criar sala nesta tela</button><button type="button" class="cbt fino" data-act="abrirJogo" data-v="' + id + '">Outros jeitos de jogar</button>' : '<button type="button" class="cbt" data-act="abrirJogo" data-v="' + id + '">Jogar</button>') + '</div></div>';
}
function abrirJogo(b, direto) {
  var v = b.dataset.v, calmo = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, c = b.closest('.cartaz'), p = c.parentNode; if (p.classList.contains('foi')) return;
  Som.tom(520, 0.12, 'triangle', 0.12); Som.tom(780, 0.2, 'triangle', 0.1, 0.09); vibrar(20); p.classList.add('foi'); c.classList.add('este');
  setTimeout(function () { if (v === 'detetive') location.href = 'detetive.html' + (direto ? '?criar=1' : ''); else if (direto && CD.interceptar) CD.interceptar('criarTV', b); else { S.tela = 'menu'; render(true); } }, calmo ? 0 : 430);
}
function ajudaTV() { var e = document.getElementById('ajudaTV'); if (e) e.hidden = !e.hidden; }
/* controle remoto: as setas andam para o botão mais perto naquela direção */
document.addEventListener('keydown', function (e) {
  var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || !(telona() || S.modo === 'tv') || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName) && d[0])) return;
  var bs = Array.prototype.filter.call(document.querySelectorAll('button:not(:disabled):not([tabindex="-1"]),input,a[href]'), function (b) { var r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0; }); if (!bs.length) return; e.preventDefault();
  var at = bs.indexOf(document.activeElement) >= 0 ? document.activeElement : null; if (!at) { (document.querySelector('.cbt,.btn:not(:disabled)') || bs[0]).focus(); return; }
  var c = function (b) { var r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, p = c(at), m = null, md = 1e9;
  bs.forEach(function (b) { if (b === at) return; var q = c(b), dx = q[0] - p[0], dy = q[1] - p[1], f = dx * d[0] + dy * d[1], l = Math.abs(dx * d[1]) + Math.abs(dy * d[0]); if (f < 6) return; var n = f + l * 2.2; if (n < md) { md = n; m = b; } }); if (m) { m.focus(); m.scrollIntoView({ block: 'nearest' }); }
});
/* voltar do detetive pelo botão do navegador: a tela guardada volta no meio da animação */
window.addEventListener('pageshow', function (e) { if (e.persisted && S.tela === 'escolha') render(true); });
var TELAS = {
  escolha: function () {
    return ['noite' + (telona() ? ' larga' : ''), '<div class="escolha"><h1 class="sr" tabindex="-1">Escolha o jogo</h1>' +
      cartaz('dorme', 'noite.jpg', ['investigador', 'medico', 'vilao'].map(function (c) { return '<img src="' + A + 'carta_' + c + '.jpg" alt="">'; }).join(''), 'Cidade<br>Dorme', 'À noite alguém mata. De dia, vocês votam.', '5 a 8 jogadores, amigos ou IA') +
      cartaz('detetive', 'det/capa.webp', '<img class="cenv" src="' + A + 'envelope.webp" alt="">', 'O Caso<br>da Cidade', 'Quem foi, com que arma e onde?', '3 a 6 detetives, amigos ou IA') +
      (telona() ? '' : '<button type="button" class="ctvbt" data-act="ajudaTV"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v12H3zM8 21h8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Jogar na TV</button><div class="ctv" id="ajudaTV" role="dialog" aria-label="Jogar na TV" hidden><div><h2>Jogar na TV</h2><p>No navegador da TV, abra</p><p class="cend">' + esc(location.host + location.pathname) + '</p><p>e toque em <b>Criar sala nesta tela</b>. A cidade aparece na TV e cada celular entra pelo QR code para jogar.</p><button type="button" class="btn" data-act="ajudaTV">Entendi</button></div></div>') + '</div>'];
  },
  menu: function () {
    return ['noite', cena('noite.jpg') + '<div class="corpo">' +
      '<div><h1 class="titulo" tabindex="-1">CIDADE DORME</h1><p style="margin-top:8px">Alguém entre vocês mata à noite. Descubra quem antes que seja tarde.</p>' +
      (historicoTexto() ? '<p class="aviso" style="margin-top:6px">Seu histórico: ' + historicoTexto() + '</p>' : '') + '</div>' +
      (salaUrl && S.codigo === salaUrl ? '<div class="convite" role="status"><p>Você foi convidado para a sala <b>' + esc(salaUrl) + '</b>. Escolha seu personagem, digite seu nome e toque em <b>Entrar</b>. Se esta tela for a TV (iPad), toque em <b>Ligar esta tela numa sala já criada</b>.</p></div>' : '') +
      btn('regras', 'Como jogar', 'sec') +
      (S.erro ? '<p class="erro" role="alert">' + esc(S.erro) + '</p>' : '') +
      '<div><p class="rotulo" style="margin-bottom:8px">Seu personagem</p><div class="escav">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) {
        return '<button type="button" data-act="escAv" data-v="' + n + '" aria-pressed="' + (S.meuAv === n) + '" aria-label="Personagem ' + n + '"><img src="' + A + 'avatar_' + n + '.jpg" alt=""></button>';
      }).join('') + '</div></div>' +
      '<label class="campo"><span class="rotulo">Seu nome</span><input type="text" maxlength="12" autocomplete="off" data-campo="nomeOnline" value="' + esc(S.nomeOnline) + '" placeholder="Como te chamam?"></label>' +
      btn('criarSala', 'Criar sala com amigos') +
      '<div class="ou"><span>ou entre numa sala</span></div>' +
      '<div class="linha" style="align-items:flex-end"><label class="campo" style="flex:1"><span class="rotulo">Código da sala</span><input type="text" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" data-campo="codigo" value="' + esc(S.codigo) + '" placeholder="Ex.: LUA7" class="codigo"></label>' +
      '<button type="button" class="btn sec" data-act="entrarSala" style="width:auto;min-height:56px;padding:0 22px">Entrar</button></div>' +
      '<div class="ou"><span>sem internet ou sem amigos</span></div>' +
      btn('solo', 'Jogar sozinho contra a IA', 'sec') + btn('jogarLocal', 'Um celular só, passando de mão em mão', 'sec') + '<div class="ou"><span>esta tela é a TV?</span></div>' + btn('criarTV', 'Criar sala nesta tela', telona() ? '' : 'sec') + btn('entrarTV', 'Ligar esta tela numa sala já criada', 'sec') +
      (instalado() ? '' : btn('instalar', 'Instalar o jogo no celular', 'sec')) +
      '<p style="text-align:center"><a href="privacidade.html" style="color:#c9c3ea;font-size:13px">Política de privacidade</a></p></div>'];
  },
  inicio: function () {
    var campos = '';
    for (var i = 0; i < S.n; i++) campos += '<label class="nome">' + av(i) + '<input type="text" maxlength="12" autocomplete="off" data-nome="' + i + '" value="' + esc(S.nomes[i]) + '" placeholder="Jogador ' + (i + 1) + '" aria-label="Nome do jogador ' + (i + 1) + '"></label>';
    function seg(act, v, atualV, txt) { return '<button type="button" class="seg" data-act="' + act + '" data-v="' + v + '" aria-pressed="' + (v === atualV) + '">' + txt + '</button>'; }
    function tog(v, txt) { return '<button type="button" class="seg" data-act="tog" data-v="' + v + '" aria-pressed="' + S[v] + '">' + txt + '</button>'; }
    var nx = S.vingador ? Math.min(S.n >= 7 ? 2 : 1, S.n - 2 - S.nA - 1) : 0;
    function grupo(rot, bts) { return '<div><p class="rotulo" style="margin-bottom:8px">' + rot + '</p><div class="linha">' + bts + '</div></div>'; }
    return ['noite', cena('noite.jpg') + '<div class="corpo">' +
      '<div><h1 class="titulo" tabindex="-1">CIDADE DORME</h1><p style="margin-top:8px">Alguém entre vocês mata à noite. Um celular só: passem o aparelho de mão em mão.</p></div>' +
      grupo('Jogadores', seg('n', 6, S.n, '6') + seg('n', 7, S.n, '7') + seg('n', 8, S.n, '8')) +
      '<div class="nomes">' + campos + '</div>' +
      grupo('Assassinos', seg('nA', 1, S.nA, '1') + seg('nA', 2, S.nA, '2 (só com 8)').replace('<button', S.n < 8 ? '<button disabled' : '<button')) +
      grupo('Tempo de debate', seg('min', 1, S.minutos, '1 min') + seg('min', 2, S.minutos, '2 min') + seg('min', 3, S.minutos, '3 min')) +
      regrasPartidaHtml(true) +
      '<p class="aviso">Nesta partida: ' + (um() ? '1 assassino' : '2 assassinos') + ', 1 médico, 1 investigador' + (nx ? ', ' + nx + (nx > 1 ? ' papéis surpresa' : ' papel surpresa') + ' (vingador, anjo, policial ou bobo)' : '') + ' e ' + (S.n - 2 - S.nA - nx) + ' inocentes.' + (S.eventos ? ' A partir da segunda noite, eventos podem mudar as regras.' : '') + '</p>' +
      '<div class="cresce"></div>' + btn('comecar', 'Sortear os papéis') + btn('menu', 'Voltar', 'sec') + '</div>'];
  },
  passar: function () {
    var j = atual(), dia = S.fase === 'voto' || S.fase === 'juri', pos = ' · ' + (S.idx + 1) + ' de ' + S.fila.length;
    var rot = { revelar: 'Cartas', noite: 'Noite ' + S.g.noite, voto: 'Acusação', juri: 'Julgamento' }[S.fase] + pos;
    var txt = S.fase === 'revelar' ? 'Só esta pessoa pode ver a próxima tela.' : S.fase === 'noite' ? 'Todo mundo faz uma escolha à noite, para ninguém descobrir quem é quem.' : 'O voto é secreto.';
    return [dia ? 'dia' : 'noite', cena(dia ? 'dia.jpg' : 'noite.jpg', 'baixa') + '<div class="corpo centro">' +
      '<p class="rotulo">' + rot + '</p><h1 tabindex="-1">Passe o celular para</h1>' + av(j.id, 'g') +
      '<h2 style="font-size:40px">' + esc(j.nome) + '</h2><p>' + txt + '</p><div class="cresce"></div>' +
      btn('souEu', 'Sou eu') + '</div>'];
  },
  carta: function () {
    var j = atual(), p = PAPEIS[j.papel], par = j.papel === 'vilao' ? Motor.parceiro(S.g, j.id) : j.papel === 'investigador' ? parceiroInv(j.id) : null;
    var titulo = j.papel === 'vilao' ? (um() ? 'Você é o Assassino' : 'Você é um Assassino') : p.titulo;
    var desc = j.papel === 'vilao' ? (um() ? 'Toda noite, você escolhe a próxima vítima. De dia, finja inocência e não seja pego.' : 'Toda noite, você e seu parceiro escolhem a próxima vítima. De dia, finjam inocência.') : p.desc;
    var info = S.virada
      ? '<h2 style="color:' + p.cor + '">' + titulo + '</h2><p>' + desc + '</p>' + (par ? '<p style="color:var(--fg)">' + (j.papel === 'investigador' ? 'Vocês são dois investigadores. Seu parceiro de investigação é ' : 'Seu parceiro é ') + esc(par.nome) + '.</p>' : '') + '<div class="cresce"></div>' + btn('proximo', online() ? 'Pronto, escondi' : 'Esconder e passar')
      : '<h2>Toque na carta para virar</h2><p>Confira se ninguém está olhando.</p>';
    return ['noite', '<div class="corpo centro" style="padding-top:34px"><p class="rotulo">Só ' + esc(j.nome) + ' vê esta tela</p><h1 tabindex="-1">Sua carta</h1>' +
      '<button type="button" class="carta-btn" data-act="virar" aria-label="Virar a carta"' + (S.virada ? ' disabled' : '') + '><div class="carta' + (S.virada ? ' virada' : '') + '">' +
      '<img src="' + A + 'carta_verso.jpg" alt="" decoding="sync"><img class="frente" src="' + A + p.carta + '" alt="" decoding="sync"></div></button>' + info + '</div>'];
  },
  noiteIntro: function () {
    var fala = NARRA_NOITE[Math.min(S.g.noite, NARRA_NOITE.length) - 1];
    var ev = S.g.evento, cenaN = ev === 'apagao' ? video('apagao.mp4', 'noite.jpg', 'apagao', 'data-som') : ev === 'lua' ? video('lua_sangue.mp4', 'lua_sangue_poster.jpg', '', 'loop data-som') : ev === 'festa' ? festaCena() : ev === 'mortos' ? video('mortos.mp4', 'mortos_poster.jpg') : S.g.noite === 1 ? video('abertura.mp4', 'abertura_poster.jpg') : video('anoitecer.mp4', 'noite.jpg');
    var cor = { apagao: '#b3141c', lua: '#b3141c', festa: '#7a55c7', mortos: '#2f8f5b' }[ev];
    return ['noite', cenaN + '<div class="corpo centro"><p class="rotulo">Noite ' + S.g.noite + '</p><h1 tabindex="-1">' + (ev === 'festa' ? 'A cidade não dorme hoje' : 'A cidade dorme') + '</h1>' +
      '<p style="color:var(--fg);font-size:18px">' + fala + '</p>' +
      (cor ? '<div class="cartao" style="padding:14px 16px;gap:4px"><h2 style="font-size:24px;color:' + cor + '">' + EVENTOS[ev][0] + '</h2><p>' + EVENTOS[ev][1] + '</p></div>' : '') +
      '<p>' + (online() ? 'Cada um faz sua escolha no próprio celular. Não deixe ninguém ver a sua tela.' : 'Cada jogador recebe o celular e faz sua escolha em segredo. Os outros olham para o lado.') + '</p><div class="cresce"></div>' + btn('iniciarNoite', 'Começar a noite') + '</div>'];
  },
  acao: function () {
    var j = atual(), g = S.g, par, titulo, dica, rotulo;
    if (!j.vivo && g.evento === 'mortos') {
      titulo = 'Os mortos se levantam'; rotulo = 'Assombrar';
      dica = 'Esta noite você não fala, mas age: escolha quem assombrar. Quem os mortos mais apontarem fica <b>sem voto</b> amanhã, e a cidade inteira fica sabendo. Aponte quem você acha que é o assassino.';
    } else if (!j.vivo) {
      titulo = 'Você volta como fantasma'; rotulo = 'Acompanhar';
      dica = 'Uma única vez na partida, você pode acompanhar alguém esta noite e ver se a pessoa sai de casa. De manhã, a cidade recebe o que você viu, sem saber quem você é. Se preferir, guarde para outra noite.';
    } else if (j.papel === 'vilao') {
      par = Motor.parceiro(g, j.id); titulo = 'Quem será a vítima desta noite?';
      if (online() && par && par.vivo) {
        dica = 'Vocês dois precisam escolher a <b>mesma pessoa</b>. Combinem no chat dos assassinos.';
        var D = S.duplo && S.duplo.antes;
        if (D) dica += '<span class="dupla"><span>Na última tentativa:</span>' + Object.keys(D).map(function (k) { return '<span class="dpick">' + av(D[k]) + '<b>' + (Number(k) === S.me ? 'Você' : esc(J(k).nome)) + '</b> → ' + esc(J(D[k]).nome) + '</span>'; }).join('') + '</span>';
        if (g.acoes.ataque != null) dica += '<span class="dupla agora">' + av(g.acoes.ataque) + esc(par.nome) + ' agora escolheu <b>' + esc(J(g.acoes.ataque).nome) + '</b></span>';
      } else dica = g.acoes.ataque != null ? esc(par.nome) + ' já escolheu ' + esc(J(g.acoes.ataque).nome) + '. Confirme ou troque: vale a última escolha.' : (par && par.vivo ? 'Seu parceiro ' + esc(par.nome) + ' joga depois e pode confirmar ou trocar.' : 'Você age sozinho. Escolha bem.');
      rotulo = 'Atacar';
    } else if (j.papel === 'medico') {
      titulo = 'Quem você protege?'; rotulo = 'Proteger';
      dica = g.ultimaProtecao === j.id ? 'Você se protegeu na noite passada, então hoje precisa escolher outra pessoa.' : 'Se essa pessoa for atacada esta noite, ela sobrevive.';
      if (g.evento === 'apagao') { titulo = 'Apagão: você não pode agir'; rotulo = 'Confirmar'; dica = 'Sem luz, você não consegue sair de casa. Escolha alguém só para disfarçar.'; }
    } else if (j.papel === 'investigador') {
      titulo = 'Quem você investiga?'; rotulo = 'Investigar'; dica = g.evento === 'lua' ? 'Lua de sangue: hoje você descobre se a pessoa é ou não assassina.' : 'Você descobre se a pessoa saiu de casa esta noite.';
      var pinv = parceiroInv(j.id);
      if (pinv && pinv.vivo) {
        var pe = g.acoes && g.acoes.invs ? g.acoes.invs[pinv.id] : null;
        dica += g.cruzarUsado ? ' Vocês já cruzaram pistas nesta partida.' : ' <b>Cruzar pistas:</b> se você e ' + esc(pinv.nome) + ' investigarem a mesma pessoa na mesma noite, descobrem a verdade inteira (1 vez na partida).';
        if (pe != null) dica += '<span class="dupla agora">' + av(pe) + esc(pinv.nome) + ' investigou <b>' + esc(J(pe).nome) + '</b> esta noite</span>';
      }
      dica += cadernoHtml();
    } else if (j.papel === 'policial') {
      titulo = g.policialUsou ? 'Você já usou sua prisão' : 'Prender alguém esta noite?'; rotulo = 'Prender';
      dica = g.policialUsou ? 'Sua única prisão já foi feita. Confirme para seguir.' : 'Só uma vez na partida. O preso não age e não pode ser morto esta noite. De manhã, todos saberão quem foi preso.';
      if (g.denuncia && g.denuncia.alvo != null && !g.policialUsou) dica += '<span class="dupla agora">' + av(g.denuncia.alvo) + 'Denúncia da investigação: <b>' + esc(J(g.denuncia.alvo).nome) + '</b></span>';
    } else if (j.papel === 'anjo') {
      var mortos = Motor.alvos(g, j.id).length;
      titulo = g.anjoUsou ? 'Seu milagre já foi usado' : mortos ? 'Trazer alguém de volta?' : 'Ninguém para salvar ainda'; rotulo = 'Ressuscitar';
      dica = g.anjoUsou ? 'Você já trouxe alguém de volta. Confirme para seguir.' : mortos ? 'Só uma vez na partida. A pessoa escolhida acorda viva amanhã.' : 'Ninguém morreu até agora. Guarde seu milagre.';
    } else if (j.papel === 'bobo') {
      titulo = 'Espiar pela janela de quem?'; rotulo = 'Espiar'; dica = 'Você fica em casa, mas pode espiar alguém (a pista é fraca e pode enganar). Lembre: seu objetivo é ser condenado no julgamento.';
    } else {
      titulo = 'Espiar pela janela de quem?'; rotulo = 'Espiar';
      dica = 'Você fica em casa, mas pode espiar a casa de alguém. Às vezes dá para ver um vulto saindo... às vezes está escuro demais. E o escuro engana.' +
        (j.papel === 'vingador' ? ' Sua hora chega se tentarem te eliminar.' : '');
    }
    var alvo = S.sel != null ? ' ' + esc(J(S.sel).nome) : '';
    return ['noite', (j.papel === 'vilao' && j.vivo ? '<div class="vinheta" aria-hidden="true"></div>' : '') + '<div class="corpo" style="padding-top:30px"><p class="rotulo">Noite ' + g.noite + ' · só ' + esc(j.nome) + ' vê</p><h1 tabindex="-1">' + titulo + '</h1><p>' + dica + '</p>' + (j.papel !== 'vilao' ? anotacoesHtml(j.id) : '') +
      '<div class="grade">' + opcoes(Motor.alvos(g, j.id)) + (Motor.opcional(g, j.id) ? '<button type="button" class="op larga" data-act="sel" data-v="nenhum" aria-pressed="' + (S.sel === null) + '">' + (j.vivo ? 'Não usar esta noite' : 'Ficar em paz esta noite') + '</button>' : '') + '</div><div class="cresce"></div>' +
      '<button type="button" class="btn" data-act="agir"' + ((Motor.opcional(g, j.id) ? S.sel === undefined : S.sel == null) ? ' disabled' : '') + '>' + (rotulo === 'Confirmar' || S.sel === null ? 'Confirmar' : rotulo + alvo) + '</button></div>'];
  },
  investigacao: function () {
    var a = J(S.inv.alvo), saiu = S.inv.r === 'saiu' || S.inv.r === 'assassino', lua = S.inv.r === 'assassino' || S.inv.r === 'naoassassino';
    var ESPIA = {
      vulto: ['Você viu um vulto', 'Um vulto saiu pela porta da casa de ' + esc(a.nome) + ' no meio da noite. Ou foi só uma sombra?', '#b3141c', 'eliminado.svg'],
      quieto: ['A casa ficou quieta', 'Nenhum movimento na casa de ' + esc(a.nome) + '. Parece que ficou em casa... parece.', '#146b34', 'protegido.svg'],
      escuro: ['Escuro demais', 'Você tentou espiar a casa de ' + esc(a.nome) + ', mas não deu para ver nada.', '#5b5577', 'noite.svg']
    }[S.inv.r];
    if (ESPIA) return ['noite', '<div class="corpo centro" style="padding-top:30px"><p class="rotulo">Noite ' + S.g.noite + ' · segredo seu</p><h1 tabindex="-1">Pela janela</h1>' +
      '<div class="cartao">' + av(a.id, 'g') + '<h2 style="color:' + ESPIA[2] + '">' + ESPIA[0] + '</h2><p>' + ESPIA[1] + '</p></div>' +
      '<p>É uma pista fraca: use no debate, mas desconfie dela.</p><div class="cresce"></div>' + btn('proximo', online() ? 'Guardar segredo' : 'Guardar segredo e passar') + '</div>'];
    var cruz = S.g.cruzou && S.g.cruzou.n === S.g.noite && S.g.cruzou.alvo === S.inv.alvo;
    if (lua) return ['noite', (cruz ? cenaFx('cruz', 'baixa') : '') + '<div class="corpo centro" style="padding-top:' + (cruz ? 14 : 30) + 'px"><p class="rotulo">Noite ' + S.g.noite + (cruz ? ' · pistas cruzadas' : ' · lua de sangue') + ' · só ' + (cruz ? 'os investigadores veem' : 'o investigador vê') + '</p><h1 tabindex="-1">Sua investigação</h1>' +
      '<div class="cartao"><img class="ico" src="' + A + (saiu ? 'eliminado.svg' : 'protegido.svg') + '" alt="">' +
      '<h2 style="color:' + (saiu ? '#b3141c' : '#146b34') + '">' + esc(a.nome) + (saiu ? ' É assassino' : ' não é assassino') + '</h2><p>' + (cruz ? 'Vocês dois investigaram a mesma pessoa e cruzaram as pistas: esta é a verdade inteira.' : 'Sob a lua de sangue, você viu a verdade inteira.') + '</p></div>' +
      '<div class="cresce"></div>' + btn('proximo', online() ? 'Guardar segredo' : 'Guardar segredo e passar') + '</div>'];
    return ['noite', '<div class="corpo centro" style="padding-top:30px"><p class="rotulo">Noite ' + S.g.noite + ' · só o investigador vê</p><h1 tabindex="-1">Sua investigação</h1>' +
      '<div class="cartao"><img class="ico" src="' + A + (saiu ? 'saiu_de_casa.svg' : 'ficou_em_casa.svg') + '" alt="">' +
      '<h2>' + esc(a.nome) + (saiu ? ' saiu de casa' : ' ficou em casa') + '</h2>' +
      '<p>' + (saiu ? 'Quem sai de casa agiu durante a noite: é assassino, médico, investigador, policial ou anjo.' : 'Quem fica em casa não agiu durante a noite: não é assassino.') + '</p></div>' +
      '<div class="cresce"></div>' + btn('proximo', online() ? 'Guardar segredo' : 'Guardar segredo e passar') + '</div>'];
  },
  ataque: function () {
    var fala = NARRA_ATAQUE[(S.g.noite - 1) % NARRA_ATAQUE.length];
    return ['noite', video('ataque.mp4', 'ataque_poster.jpg', 'alta', 'loop data-som') + '<div class="corpo centro"><p class="rotulo">Noite ' + S.g.noite + '</p><h1 tabindex="-1" style="color:#ff7a7a">' + (um() ? 'O assassino saiu às ruas' : 'Os assassinos saíram às ruas') + '</h1>' +
      '<p class="pulsa" id="fala" style="color:var(--fg);font-size:19px;min-height:48px">' + fala[0] + '</p><div class="cresce"></div>' + btn('aposAtaque', 'Amanhecer', 'sec') + '</div>'];
  },
  amanhecer: function () {
    var r = S.rn, n = Motor.vivos(S.g).length, card;
    if (r.eliminado != null) card = '<div class="cartao revela" id="laudo">' + avE(r.eliminado, 'g', 'pavor') + '<h2 style="color:#b3141c">' + esc(J(r.eliminado).nome) + ' foi a vítima desta noite</h2><p>' + ((online() ? S.revelar !== false : S.revelar) ? 'Mas quem era essa pessoa, afinal?' : 'O papel de quem morre só será revelado no fim da partida.') + '</p></div>';
    else card = '<div class="cartao revela" id="laudo"><img class="ico" src="' + A + 'protegido.svg" alt=""><h2 style="color:#146b34">Ninguém morreu esta noite</h2><p>' + (S.g.evento === 'festa' ? 'Com a cidade inteira na rua, ninguém teve coragem de atacar.' : 'Alguém chegou a tempo... ou algo deu errado para quem mata.') + '</p></div>';
    if (r.revivido != null) card += '<div class="cartao revela milagre">' + av(r.revivido, 'g') + '<h2 style="color:#b8860b">' + esc(J(r.revivido).nome) + ' voltou dos mortos!</h2><p>Uma luz dourada cruzou a cidade. O anjo apareceu esta noite. ' + (J(r.revivido).atacado ? 'Quem foi atacado à noite não é assassino. ' : '') + 'Hoje, ' + esc(J(r.revivido).nome) + ' não pode ser acusado.</p></div>';
    if (online()) ((S.g.visoes) || []).filter(function (v) { return v.de === S.me && v.n === S.g.noite; }).forEach(function (v) {
      card += '<div class="cartao revela visao"><div><h2>Um detalhe na escuridão</h2><p>' + textoVisao(v) + '</p><p class="aviso">Só você vê isto. Anote e decida se vale contar.</p></div></div>';
    });
    (r.fantasmas || []).forEach(function (f) {
      card += '<div class="cartao revela fantmsg"><img src="' + A + 'carta_fantasma.jpg" alt=""><div><h2>Um recado do além</h2><p>Um fantasma voltou esta noite e acompanhou <b>' + esc(J(f.alvo).nome) + '</b>: ' + (f.saiu ? 'viu a pessoa <b>SAIR de casa</b> no escuro.' : 'a pessoa <b>não saiu de casa</b>.') + '</p></div></div>';
    });
    if (r.mortosVivos) card += '<div class="cartao revela assombro">' + (r.assombrado != null ? av(r.assombrado) + '<h2 style="color:#2f8f5b;font-size:24px">Os mortos apontaram para ' + esc(J(r.assombrado).nome) + '</h2><p>Os mortos-vivos passaram a noite rondando a casa de ' + esc(J(r.assombrado).nome) + '. Hoje essa pessoa <b>não vota</b>. Os mortos podem ter errado... ou não.</p>' : '<h2 style="color:#2f8f5b;font-size:24px">Os mortos não se entenderam</h2><p>Os mortos-vivos rondaram a cidade, mas ' + (r.assombros ? 'cada um apontou para um lado' : 'ninguém foi assombrado') + '. Hoje todos votam.</p>') + '</div>';
    if (r.preso != null) card += '<div class="cartao revela preso">' + av(r.preso) + '<h2 style="color:#1f6fb3;font-size:24px">' + esc(J(r.preso).nome) + ' passou a noite preso</h2><p>O policial fez sua prisão. O preso não agiu e ninguém pôde tocá-lo.</p></div>';
    return ['dia', (r.mortosVivos && r.assombrado != null && r.eliminado == null ? '<img class="cena" src="' + A + 'mortos_poster.jpg" alt="">' : r.revivido != null ? video('ressurreicao.mp4', 'ressurreicao_poster.jpg') : r.preso != null ? video('preso.mp4', 'preso_poster.jpg') : r.salvo && r.eliminado == null ? video('salvo.mp4', 'salvo_poster.jpg') : video('amanhecer.mp4', 'dia.jpg')) + '<div class="corpo centro"><p class="rotulo">Dia ' + S.g.dia + '</p><h1 tabindex="-1">A cidade acorda</h1>' +
      '<p class="pulsa" id="sus" style="color:var(--fg);font-size:19px">Todos abrem os olhos...</p>' + card +
      '<p class="revela">Restam ' + n + ' jogadores.</p><div class="cresce"></div>' +
      '<button type="button" class="btn revela" data-act="aposAmanhecer">' + (r.eliminado != null ? textoAposMorte('Continuar') : 'Continuar') + '</button></div>'];
  },
  revelacao: function () {
    var j = J(S.rev.id), p = PAPEIS[j.papel], voto = S.rev.origem === 'voto', era, linha;
    era = eraTexto(j);
    if (j.papel === 'vilao') linha = voto ? 'A cidade acertou.' : '';
    else {
      linha = j.papel === 'medico' ? 'A cidade perdeu quem a protegia.' : j.papel === 'investigador' ? 'A cidade perdeu quem buscava a verdade.' : (voto ? 'A cidade condenou um inocente. Quem mata continua à solta.' : 'Mais um inocente se foi.');
    }
    if (S.rev.vinganca) linha = j.papel === 'vilao' ? 'O Vingador acertou em cheio.' : 'O Vingador levou alguém do lado errado.';
    if (j.papel === 'vingador') linha = 'E o Vingador nunca cai sozinho.';
    if (j.papel === 'anjo') linha = 'A cidade perdeu seu milagre.';
    if (j.papel === 'policial') linha = 'A cidade perdeu sua lei.';
    if (j.papel === 'bobo') linha = voto ? 'Era tudo que ele queria. O Bobo venceu!' : 'O Bobo caiu sem o julgamento que tanto queria.';
    var pend = S.virada && vingancaPendente();
    var info = S.virada
      ? '<h2 style="color:' + p.cor + ';font-size:34px">' + esc(j.nome) + ' ' + era + '</h2><p style="color:var(--fg);font-size:18px">' + linha + '</p><div class="cresce"></div>' + btn('aposRev', pend ? (online() ? 'A vez de ' + esc(j.nome) : 'Entregar o celular a ' + esc(j.nome)) : (S.g.vencedor ? 'Ver o resultado' : (voto ? 'Anoitecer' : 'Continuar')))
      : '<h2 class="pulsa">' + ((S.modo === 'cliente' && !S.lider) || (S.modo === 'tv' && !S.souHost) ? esc(S.hostNome) + ' vai revelar a carta' : 'Toque na carta para revelar') + '</h2>';
    return ['noite', '<div class="corpo centro" style="padding-top:34px"><p class="rotulo">' + 'Dia ' + S.g.dia + (S.rev.vinganca ? ' · a vingança' : (voto ? ' · sentença cumprida' : ' · a vítima')) + '</p><h1 tabindex="-1">Quem era ' + esc(j.nome) + '?</h1>' +
      '<button type="button" class="carta-btn" data-act="virarRev" aria-label="Revelar a carta"' + (S.virada ? ' disabled' : '') + '><div class="carta' + (S.virada ? ' virada' : '') + '">' +
      '<img src="' + A + 'carta_verso.jpg" alt="" decoding="sync"><img class="frente" src="' + A + p.carta + '" alt="" decoding="sync"></div></button>' + info + '</div>'];
  },
  vinganca: function () {
    var j = J(S.rev.id), alvo = S.sel != null ? ' ' + esc(J(S.sel).nome) : '';
    return ['noite', video('vinganca.mp4', 'vinganca_poster.jpg', 'baixa', 'loop data-som') + '<div class="corpo"><p class="rotulo">Dia ' + S.g.dia + ' · a vingança</p><h1 tabindex="-1" style="color:#ff9a3d">' + esc(j.nome) + ' não vai sozinho</h1>' +
      '<p>' + (online() ? 'Escolha quem cai junto com você. Todos vão ver.' : esc(j.nome) + ', o celular é seu. Escolha, na frente de todos, quem cai com você.') + '</p>' +
      '<div class="grade">' + opcoes(Motor.vivos(S.g)) + '</div><div class="cresce"></div>' +
      '<button type="button" class="btn" data-act="vingar"' + (S.sel == null ? ' disabled' : '') + '>Levar' + alvo + '</button></div>'];
  },
  evento: function () {
    var e = EVENTOS[S.g.evento], extra = '';
    if (S.g.evento === 'testemunha' && S.testemunho) extra = '<div class="cartao" style="background:#15132b;color:#fbeed6;margin-top:8px;padding:12px"><p style="color:#ffc22e;font-weight:800">Só você vê isto: você é a testemunha.</p><p style="color:#fbeed6">Ontem à noite você viu <b>' + esc(J(S.testemunho.alvo).nome) + '</b> ' + (S.testemunho.emCasa ? 'em casa, com a luz acesa.' : 'saindo de casa no escuro.') + ' Mas estava escuro... pode ter se enganado.</p></div>';
    if (S.g.evento === 'nave' && S.g.abduzido != null) extra = '<div class="fichas" style="margin-top:6px"><div class="ficha" style="width:110px;font-size:16px;color:#15131f">' + av(S.g.abduzido, 'g') + esc(J(S.g.abduzido).nome) + '</div></div>';
    if (S.g.evento === 'carta') extra = '<div class="fichas" style="margin-top:6px">' + S.carta.map(function (id) { return '<div class="ficha" style="width:84px;font-size:14px;color:#15131f">' + av(id) + esc(J(id).nome) + '</div>'; }).join('') + '</div>';
    return ['dia', (S.g.evento === 'tempestade' ? video('tempestade.mp4', 'tempestade_poster.jpg', '', 'data-som') : S.g.evento === 'nave' ? video('nave.mp4', 'nave_poster.jpg', '', 'loop data-som') : cena('dia.jpg', 'baixa')) + '<div class="corpo centro"><p class="rotulo">Dia ' + S.g.dia + ' · evento</p><h1 tabindex="-1">Algo mudou na cidade</h1>' +
      '<p class="pulsa" id="sus" style="color:var(--fg);font-size:19px">Os sinos da praça tocam fora de hora...</p>' +
      '<div class="cartao revela" id="laudo" style="background:#fff"><h2 style="color:#7a55c7;font-size:32px">' + e[0] + '</h2><p>' + e[1] + '</p>' + extra + '</div>' +
      '<div class="cresce"></div>' + btn('aposEvento', 'Ir para o debate', 'revela') + '</div>'];
  },
  ultimas: function () {
    var U = S.ultimas, j = J(U.id), voto = U.origem === 'voto', eu = online() && S.me === U.id, corpo;
    if (!online()) corpo = '<p style="color:var(--fg);font-size:19px">' + esc(j.nome) + ', fale agora. Aponte um suspeito, conte o que viu... ou minta. Ninguém interrompe.</p>' +
      '<span class="relogio" id="relogio" role="timer" style="color:var(--fg)"></span><div class="barra"><i id="barra"></i></div><div class="cresce"></div>' + btn('aposUltimas', 'Continuar');
    else if (U.texto != null) corpo = '<div class="recado"><p>“' + esc(U.texto) + '”</p>' + (U.suspeito != null ? '<div class="aponta">' + av(U.suspeito) + '<span>e apontou para <b>' + esc(J(U.suspeito).nome) + '</b></span></div>' : '') + '</div><div class="cresce"></div>' + btn('aposUltimas', 'Continuar');
    else if (eu) corpo = '<p style="color:var(--fg)">Deixe um recado para a cidade. Pode ser verdade... ou não.</p>' +
      '<label class="campo" style="width:100%"><input type="text" autocomplete="off" data-campo="recadoTxt" maxlength="90" placeholder="Suas últimas palavras" aria-label="Suas últimas palavras" value="' + esc(S.recadoTxt || '') + '"></label>' +
      '<p class="rotulo" style="margin-top:6px">Apontar alguém (opcional)</p><div class="grade">' + opcoes(Motor.vivos(S.g).filter(function (x) { return x.id !== U.id; })) + '</div>' +
      '<span class="relogio" id="relogio" role="timer" style="color:var(--fg)"></span><div class="barra"><i id="barra"></i></div><div class="cresce"></div>' + btn('recado', 'Deixar o recado');
    else corpo = '<p class="pulsa" style="color:var(--fg);font-size:19px">' + esc(j.nome) + ' está deixando as últimas palavras...</p><span class="relogio" id="relogio" role="timer" style="color:var(--fg)"></span><div class="barra"><i id="barra"></i></div><div class="cresce"></div>' + btn('aposUltimas', 'Continuar sem esperar', 'sec');
    return ['noite', '<div class="corpo centro" style="padding-top:30px"><p class="rotulo">Dia ' + S.g.dia + (voto ? ' · o condenado' : ' · a vítima') + '</p><h1 tabindex="-1">Últimas palavras de ' + esc(j.nome) + '</h1>' + avE(j.id, 'g', voto ? 'medo' : 'pavor') + corpo + '</div>'];
  },
  cena: function () {
    var c = S.cena, quem = c.quem.map(function (id) { return '<div class="ficha">' + av(id) + esc(J(id).nome) + '</div>'; }).join('');
    return ['dia', cena('dia.jpg', 'baixa') + '<div class="corpo centro"><p class="rotulo">Dia ' + S.g.dia + ' · cena do crime</p><h1 tabindex="-1">A cena do crime</h1>' +
      '<p class="pulsa" id="sus" style="color:var(--fg);font-size:19px">Alguém se abaixa e encontra algo no chão...</p>' +
      '<div class="cartao revela" id="laudo" style="background:#fff"><p style="font-size:18px;color:#15131f">' + c.txt + '</p><p class="aviso" style="margin-top:8px">Bate com:</p><div class="fichas">' + quem + '</div><p class="aviso">Pistas podem enganar: às vezes o culpado plantou a prova.</p></div>' +
      '<div class="cresce"></div>' + btn('aposCena', 'Continuar', 'revela') + '</div>'];
  },
  pista: function () {
    var j = J(S.pista), fala = NARRA_PISTA[(S.g.dia - 1) % NARRA_PISTA.length];
    return ['dia', cena('dia.jpg', 'baixa') + '<div class="corpo centro"><p class="rotulo">Dia ' + S.g.dia + ' · pista do crime</p><h1 tabindex="-1">Acharam uma pista</h1>' +
      '<p class="pulsa" id="sus" style="color:var(--fg);font-size:19px">Os moradores vasculham a cena do crime...</p>' +
      '<div class="cartao revela" id="laudo" style="background:#fff">' + av(j.id, 'g') + '<h2 style="color:#146b34">' + esc(j.nome) + ' tem um álibi</h2><p>' + fala + ' ' + esc(j.nome) + ' não é o assassino: ficou em casa ontem à noite.</p>' +
      (S.pista2 != null ? '<p style="margin-top:6px"><b>' + esc(J(S.pista2).nome) + '</b> também tem álibi.</p>' : '') + '</div>' +
      '<div class="cresce"></div>' + btn('aposPista', 'Ir para o debate', 'revela') + '</div>'];
  },
  debate: function () {
    var fichas = S.g.jogadores.map(function (j) { return '<div class="ficha' + (j.vivo ? '' : ' fora') + '">' + av(j.id, j.vivo ? '' : 'fora') + esc(j.nome) + (j.vivo && temAlibi(j.id) ? '<small class="tag">álibi</small>' : '') + (S.g.imune === j.id ? '<small class="tag voltou">voltou · imune hoje</small>' : '') + '</div>'; }).join('');
    return ['dia', (S.g.duelo ? cenaFx('duelo', 'baixa') : cena('dia.jpg', 'baixa')) + '<div class="corpo centro"><p class="rotulo">' + rotDia('debate') + '</p><h1 tabindex="-1" id="chamada">' + (S.g.duelo ? 'Quem está mentindo?' : 'Quem parece suspeito?') + '</h1>' + avisoDuelo() +
      '<div class="cartao" style="background:#fff"><div style="display:flex;align-items:center;gap:12px"><img src="' + A + 'tempo.svg" alt="" width="60" height="60"><span class="relogio" id="relogio" role="timer"></span></div>' +
      '<div class="barra"><i id="barra"></i></div></div>' +
      '<p>Acusem, defendam-se, mintam se for preciso. Depois, cada um acusa alguém em segredo.</p><div class="fichas">' + fichas + '</div><div class="cresce"></div>' + btn('irVotar', 'Ir para a acusação') + '</div>'];
  },
  voto: function () {
    var j = atual();
    var ops = opcoes(Motor.vivos(S.g).filter(function (a) { return a.id !== j.id && Motor.acusavel(S.g, a.id); })) + '<button type="button" class="op larga" data-act="sel" data-v="nenhum" aria-pressed="' + (S.sel === null) + '">Não acusar ninguém</button>';
    return ['dia', '<div class="corpo" style="padding-top:30px"><p class="rotulo">' + rotDia(S.g.duelo ? 'voto aberto de ' + esc(j.nome) : 'acusação secreta de ' + esc(j.nome)) + '</p><h1 tabindex="-1">Quem você acusa?</h1>' + (S.g.duelo ? '<p class="duelotxt">Voto aberto: todos vão ver em quem você votou.</p>' : '') +
      '<div class="grade">' + ops + '</div><div class="cresce"></div><p class="aviso" style="text-align:center">O mais acusado vai a julgamento. Se der empate, ninguém é julgado.</p>' +
      '<button type="button" class="btn" data-act="votar"' + (S.sel === undefined ? ' disabled' : '') + '>Confirmar acusação</button></div>'];
  },
  resultadoVoto: function () {
    var r = S.rv, total = S.fila.length, linhas = '', brancos = 0;
    S.fila.forEach(function (id) { if (S.g.votos[id] == null) brancos++; });
    S.fila.forEach(function (id) {
      var c = r.contagem[id] || 0;
      var quem = S.g.duelo && r.por && r.por[id] ? '<div class="porquem">' + r.por[id].map(function (x) { return av(x); }).join('') + '</div>' : '';
      linhas += '<div class="voto" data-c="' + c + '" data-w="' + Math.round(c / total * 100) + '">' + av(id) + '<b>' + esc(J(id).nome) + '</b><div class="t"><i></i></div><span class="c"></span>' + quem + '</div>';
    });
    return ['dia', cena('dia.jpg', 'baixa') + '<div class="corpo centro"><p class="rotulo">' + rotDia('acusações') + '</p><h1 tabindex="-1" id="veredito" class="pulsa">Contando as acusações...</h1>' +
      '<div class="votos">' + linhas + '</div><p class="aviso revela">Não acusaram ninguém: ' + brancos + '</p><div class="cresce"></div>' +
      (r.acusado != null ? btn('defesa', 'Ouvir a defesa', 'revela') : btn('anoitecer', 'Anoitecer', 'revela')) + '</div>'];
  },
  defesa: function () {
    var j = J(S.rv.acusado);
    return ['dia', cena('dia.jpg', 'baixa') + '<div class="corpo centro"><p class="rotulo">Dia ' + S.g.dia + ' · julgamento</p><h1 tabindex="-1" id="chamada">A defesa de ' + esc(j.nome) + '</h1>' + avE(j.id, 'g', 'medo') +
      '<span class="relogio" id="relogio" role="timer" style="color:var(--fg)"></span><div class="barra"><i id="barra"></i></div>' +
      '<p>' + esc(j.nome) + ' tem ' + (S.total || 30) + ' segundos para convencer a cidade' + (online() ? ' (pela voz ou pelo chat)' : '') + '. Ninguém interrompe.</p><div class="cresce"></div>' + btn('irJulgar', 'Votar a sentença') + '</div>'];
  },
  juri: function () {
    var j = atual(), reu = J(S.rv.acusado);
    function op(v, txt, cor) { return '<button type="button" class="op jop" data-act="selJ" data-v="' + v + '" aria-pressed="' + (S.sel === (v === 'sim')) + '" style="--cor:' + cor + '">' + txt + '</button>'; }
    return ['dia', '<div class="corpo centro" style="padding-top:30px"><p class="rotulo">Dia ' + S.g.dia + ' · voto secreto de ' + esc(j.nome) + '</p><h1 tabindex="-1">' + esc(reu.nome) + ' deve sair da cidade?</h1>' + av(reu.id, 'g') +
      '<div class="grade" style="width:100%">' + op('sim', 'Culpado', '#b3141c') + op('nao', 'Inocente', '#146b34') + '</div><div class="cresce"></div>' +
      '<p class="aviso">' + (S.g.evento === 'furia' ? 'Dia de fúria: hoje, empate condena.' : 'Só sai se a maioria votar culpado. Empate absolve.') + '</p>' +
      '<button type="button" class="btn" data-act="jurar"' + (S.sel === undefined ? ' disabled' : '') + '>Confirmar voto</button></div>'];
  },
  veredito: function () {
    var reu = J(S.rv.acusado), r = S.rj;
    return ['dia', video('julgamento.mp4', 'julgamento_poster.jpg', 'baixa', 'data-som') + '<div class="corpo centro"><p class="rotulo">Dia ' + S.g.dia + ' · sentença</p><h1 tabindex="-1" id="veredito" class="pulsa">A cidade decide...</h1>' +
      '<div id="reu">' + avE(reu.id, 'g', 'medo') + '</div>' +
      '<div class="placar"><div style="--cor:#b3141c"><b id="pSim">0</b>Culpado</div><div style="--cor:#146b34"><b id="pNao">0</b>Inocente</div></div>' +
      '<p class="revela" style="color:var(--fg);font-size:18px">' + (r.culpado ? esc(reu.nome) + ' vai sair da cidade.' : esc(reu.nome) + ' fica. Mas a dúvida também.') + '</p><div class="cresce"></div>' +
      btn('aposVeredito', r.culpado ? textoAposMorte('Anoitecer') : 'Anoitecer', 'revela') + '</div>'];
  },
  fim: function () {
    var c = S.g.vencedor === 'cidadaos', bobo = S.g.vencedor === 'bobo';
    var ORDEM = { vilao: 0, bobo: 1, medico: 2, investigador: 3, policial: 4, anjo: 5, vingador: 6, inocente: 7 };
    var lista = S.g.jogadores.slice().sort(function (x, y) { return ORDEM[x.papel] - ORDEM[y.papel] || x.id - y.id; }).map(function (j) {
      var p = PAPEIS[j.papel], ganhou = venceu(j, S.g.vencedor);
      return '<div class="papel' + (ganhou ? ' ganhou' : '') + '">' + (j.papel === 'vilao' ? avE(j.id, '', 'desconfiado') : av(j.id, j.vivo ? '' : 'fora')) + '<b>' + esc(j.nome) + '</b>' +
        '<span class="papelchip" style="background:' + p.chip[0] + ';color:' + p.chip[1] + '">' + p.nome + '</span>' +
        '<small>' + (j.vivo ? 'sobreviveu' : 'morreu') + '</small></div>';
    }).join('');
    var frase = bobo ? 'Ele fez de tudo para ser condenado. E a cidade caiu direitinho.' : c ? (um() ? 'O assassino foi descoberto.' : 'Todos os assassinos foram descobertos.') : (um() ? 'Não sobrou gente bastante para detê-lo.' : 'Não sobrou gente bastante para detê-los.');
    return [c ? 'dia' : 'noite', (bobo ? festaCena() : c ? video('confete.mp4', 'vitoria_cidadaos.jpg', '', 'loop') : cenaFx('viloes')) + '<div class="corpo"><div><p class="rotulo">Fim de jogo · ' + S.g.noite + (S.g.noite === 1 ? ' noite' : ' noites') + '</p>' +
      '<h1 tabindex="-1" style="font-size:40px;color:' + (bobo ? '#ff7ad9' : c ? '#146b34' : '#ff7a7a') + '">' + (bobo ? 'O Bobo venceu!' : c ? 'A cidade venceu!' : (um() ? 'O assassino venceu!' : 'Os assassinos venceram!')) + '</h1>' +
      '<p style="margin-top:6px">' + frase + ' Veja quem era quem:</p></div>' +
      '<div class="quemera">' + lista + '</div>' + destaquesHtml() + placarHtml() + resumoHtml() + '<div class="cresce"></div>' + btn('denovo', 'Jogar de novo') + btn('trocar', online() ? 'Voltar para a sala' : 'Trocar jogadores', 'sec') + '</div>'];
  }
};

/* ---------- como jogar (painel por cima de qualquer tela) ---------- */
var REGRAS = [
  ['O objetivo', 'Um assassino (ou dois, com 8 jogadores) se esconde entre os moradores. A cidade vence se eliminar todos os assassinos. Os assassinos vencem quando ficam em número igual ao dos outros.'],
  ['Os papéis', '<b>Assassino:</b> toda noite escolhe uma vítima. De dia, finge ser inocente.<br><b>Médico:</b> toda noite protege alguém do ataque (pode se proteger, mas não duas noites seguidas).<br><b>Investigador:</b> toda noite sai para investigar alguém e descobre se a pessoa saiu de casa. Quem sai agiu: assassino, médico, investigador, policial ou anjo (os três últimos só nas noites em que usam o poder).<br><b>Álibi:</b> a pessoa ficou em casa naquela noite, então NÃO é assassino (vale para a partida toda). Ela ainda pode sair em outras noites se for médico, investigador, policial ou anjo.<br><b>Inocente:</b> não age à noite; debate e vota.<br><br><b>Papéis extras</b> (sorteados a cada partida: 1 com até 6 jogadores, 2 com 7 ou 8):<br><b>Vingador:</b> se for eliminado, leva alguém junto.<br><b>Anjo:</b> uma vez na partida, traz de volta alguém que morreu.<br><b>Policial:</b> uma vez na partida, prende alguém à noite: o preso não age e não pode morrer.<br><b>Bobo:</b> joga sozinho e vence se for condenado no julgamento.<br><br>O investigador vê quem saiu de casa: assassino, médico, policial e anjo saem.'],
  ['A noite', 'Todo mundo escolhe alguém em segredo, até quem não tem poder, para ninguém se entregar pelo tempo de tela. Depois vem o ataque.'],
  ['O dia', '1. A cidade descobre quem morreu. Se a opção estiver ligada, a carta da vítima é revelada; senão, só no fim.<br>2. Uma pista dá álibi a alguém que com certeza não é assassino.<br>3. Debate com tempo marcado: acuse, defenda, minta.<br>4. Cada um acusa alguém em segredo. O mais acusado vai a julgamento (empate: ninguém).<br>5. O acusado tem tempo para se defender (30 segundos num celular só, 1 minuto online).<br>6. A cidade vota culpado ou inocente. Empate absolve. Condenado sai e sua carta é revelada.'],
  ['Modo TV', 'Quer jogar na sala? Crie a sala no celular. Na TV (ou num notebook ligado nela), abra o jogo, digite o código e toque em <b>Ligar esta tela numa sala já criada</b>. A TV mostra a noite, as mortes, as cartas reveladas, o debate e os votos; cada celular fica só com o que é secreto: sua carta, sua ação e seu voto.'],
  ['Eventos', 'A partir da segunda noite, às vezes algo muda: <b>Apagão</b> (o médico não age), <b>Tempestade</b> (debate pela metade), <b>Dia de fúria</b> (empate condena), <b>Carta anônima</b> (um de três nomes é assassino), <b>Nave</b> (leva alguém por um dia: não vota nem é acusado), <b>Lua de sangue</b> (o médico falha, mas o investigador vê se a pessoa é assassina), <b>Festa na praça</b> (ninguém morre e o debate dura mais) e <b>Testemunha</b> (online: alguém recebe em segredo o que viu, e pode ter se enganado).'],
  ['Fantasmas', 'Quem morre vira fantasma. <b>Uma vez na partida</b>, numa noite, o fantasma pode voltar e <b>acompanhar alguém</b>: vê com certeza se a pessoa saiu de casa. De manhã, a cidade recebe um <b>recado do além</b> com o que ele viu, sem saber qual fantasma foi. Ele não fala nada além disso.'],
  ['Online', 'Um cria a sala e passa o código. Cada um joga no próprio celular. O chat da cidade fecha à noite; os assassinos têm um chat secreto; quem morre conversa no chat dos mortos. Se alguém cair, toque em "Voltar para a sala" no menu.']
];
/* sair da partida a qualquer momento, com confirmação */
function pedirSair() {
  var velho = document.getElementById('sairDlg'); if (velho) velho.remove();
  var on = online(), host = S.souHost, rede = S.rede, emJogo = S.tela !== 'lobby';
  var tit, txt, ok;
  if (on && host && rede) { tit = 'Encerrar a sala?'; txt = emJogo ? 'A partida acaba para todos os jogadores e todos voltam ao menu.' : 'Os jogadores que entraram voltam ao menu.'; ok = 'Encerrar a sala'; }
  else if (on && host) { tit = 'Sair da partida?'; txt = 'A partida contra os agentes será encerrada.'; ok = 'Sair para o menu'; }
  else if (on) { tit = 'Sair da sala?'; txt = emJogo ? 'A partida continua para os outros sem você.' : 'Você pode entrar de novo com o código.'; ok = 'Sair da sala'; }
  else { tit = 'Voltar ao menu?'; txt = 'A partida atual será perdida.'; ok = 'Voltar ao menu'; }
  var d = document.createElement('div'); d.id = 'sairDlg'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'sairTit'); d.setAttribute('aria-describedby', 'sairTxt');
  d.innerHTML = '<div class="saircaixa"><h2 id="sairTit">' + tit + '</h2><p id="sairTxt">' + txt + '</p>' +
    '<button type="button" class="btn perigo" id="sairOk">' + ok + '</button><button type="button" class="btn sec" id="sairNao">Continuar jogando</button></div>';
  document.body.appendChild(d);
  var volta = document.activeElement, fechar = function () { d.remove(); document.removeEventListener('keydown', esc1); if (volta && volta.isConnected && volta.focus) volta.focus(); };
  var esc1 = function (e) { if (e.key === 'Escape') { e.preventDefault(); fechar(); } };
  document.addEventListener('keydown', esc1);
  d.addEventListener('click', function (e) { if (e.target === d) fechar(); });
  d.querySelector('#sairNao').addEventListener('click', fechar);
  d.querySelector('#sairOk').addEventListener('click', function () {
    fechar();
    if (online() || S.tela === 'lobby' && S.modo !== 'local') { if (CD.interceptar) CD.interceptar('sair', { dataset: {}, classList: { contains: function () { return false; } } }); return; }
    limpar(); S.g = null; S.tela = 'menu'; S.erro = ''; render(true);
  });
  d.querySelector('#sairNao').focus();
}
function abrirRegras(tit, lista) {
  var velho = document.getElementById('regras'); if (velho) velho.remove();
  var d = document.createElement('div'); d.id = 'regras'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'regrasTit');
  d.innerHTML = '<div class="regcaixa"><div class="regcab"><h2 id="regrasTit">' + (tit || 'Como jogar') + '</h2><button type="button" class="chatfechar" id="regrasFechar" aria-label="Fechar">' +
    '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>' +
    '<div class="regcorpo">' + (lista || REGRAS).map(function (r) { return '<section><h3>' + r[0] + '</h3><p>' + r[1] + '</p></section>'; }).join('') + '</div></div>';
  document.body.appendChild(d);
  var volta = document.activeElement, fechar = function () { d.remove(); document.removeEventListener('keydown', esc1); if (volta && volta.focus) volta.focus(); };
  var esc1 = function (e) { if (e.key === 'Escape') { e.preventDefault(); fechar(); } };
  document.addEventListener('keydown', esc1);
  d.addEventListener('click', function (e) { if (e.target === d) fechar(); });
  d.querySelector('#regrasFechar').addEventListener('click', fechar);
  d.querySelector('#regrasFechar').focus();
}

/* ---------- resumo da partida e histórico ---------- */
function resumoHtml() {
  var g = S.g; if (!g || !g.hist || !g.hist.length) return '';
  function n(id) { return id == null ? 'ninguém' : esc(J(id).nome); }
  var assassinos = g.jogadores.filter(function (j) { return j.papel === 'vilao'; }).map(function (j) { return j.nome; });
  var med = g.jogadores.filter(function (j) { return j.papel === 'medico'; })[0], inv = g.jogadores.filter(function (j) { return j.papel === 'investigador'; })[0];
  var linhas = g.hist.map(function (h) {
    if (h.t === 'noite') {
      var partes = [(assassinos.length > 1 ? 'Os assassinos atacaram ' : esc(assassinos[0] || 'O assassino') + ' atacou ') + n(h.ataque) + (h.salvo ? ', mas ' + esc(med ? med.nome : 'o médico') + ' salvou' : '') + '.'];
      if (h.evento === 'apagao') partes.push('Apagão: o médico não saiu.');
      else if (h.protegido != null && !h.salvo) partes.push(esc(med ? med.nome : 'O médico') + ' protegeu ' + n(h.protegido) + '.');
      if (h.investigado != null) partes.push(esc(inv ? inv.nome : 'O investigador') + ' investigou ' + n(h.investigado) + '.');
      if (h.preso != null) partes.push('O policial prendeu ' + n(h.preso) + (h.bloqueado ? ' e travou o ataque' : '') + '.');
      if (h.revivido != null) partes.push('O anjo trouxe ' + n(h.revivido) + ' de volta.');
      if (h.evento === 'festa') partes.push('Festa na praça: ninguém atacou.');
      if (h.evento === 'lua') partes.push('Lua de sangue.');
      if (h.abduzido != null) partes.push('A nave levou ' + n(h.abduzido) + ' por um dia.');
      (h.fantasmas || []).forEach(function (f) { partes.push('Um fantasma acompanhou ' + n(f.alvo) + ' (' + (f.saiu ? 'saiu' : 'ficou') + ').'); });
      return '<li><b>Noite ' + h.n + '</b> ' + partes.join(' ') + '</li>';
    }
    if (h.t === 'juri') return '<li><b>Dia ' + h.n + '</b> ' + n(h.reu) + ' foi a julgamento e ' + (h.culpado ? 'condenado' : 'absolvido') + ' (' + h.sim + ' × ' + h.nao + ').</li>';
    if (h.t === 'vinganca') return '<li><b>Dia ' + h.n + '</b> O Vingador levou ' + n(h.alvo) + ' junto.</li>';
    if (h.t === 'cena') return '<li><b>Dia ' + h.n + '</b> Pista da cena do crime (' + (h.verdade ? 'verdadeira' : 'enganosa') + ').</li>';
    return '';
  }).join('');
  return '<details class="resumo"><summary>O que aconteceu em cada noite</summary><ul>' + linhas + '</ul></details>';
}
/* ícones dos destaques: desenho próprio, traço grosso como o resto do jogo */
var ICO_DEST = {
  detetive: '<svg viewBox="0 0 32 32"><circle cx="13" cy="13" r="8" fill="#bfe6ff" stroke="#0b0a17" stroke-width="3"/><path d="M8.5 11a5 5 0 0 1 5-4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M19 19l8 8" stroke="#0b0a17" stroke-width="5" stroke-linecap="round"/><path d="M19.5 19.5l6.5 6.5" stroke="#b8860b" stroke-width="2.5" stroke-linecap="round"/></svg>',
  cara: '<svg viewBox="0 0 32 32"><path d="M5 7c7-3 15-3 22 0v8c0 8-5 13-11 14C10 28 5 23 5 15z" fill="#ff7ad9" stroke="#0b0a17" stroke-width="3" stroke-linejoin="round"/><path d="M9 13c1.5-1.5 3.5-1.5 5 0M18 13c1.5-1.5 3.5-1.5 5 0" fill="none" stroke="#0b0a17" stroke-width="2.6" stroke-linecap="round"/><path d="M11 20c3 3 7 3 10 0" fill="none" stroke="#0b0a17" stroke-width="2.6" stroke-linecap="round"/></svg>',
  alvo: '<svg viewBox="0 0 32 32"><circle cx="15" cy="17" r="11" fill="#fff" stroke="#0b0a17" stroke-width="3"/><circle cx="15" cy="17" r="7" fill="#b3141c" stroke="#0b0a17" stroke-width="2"/><circle cx="15" cy="17" r="3" fill="#fff" stroke="#0b0a17" stroke-width="2"/><path d="M15 17L27 5" stroke="#0b0a17" stroke-width="3" stroke-linecap="round"/><path d="M24 3l4 1 1 4-3-1z" fill="#ffc22e" stroke="#0b0a17" stroke-width="2" stroke-linejoin="round"/></svg>',
  guarda: '<svg viewBox="0 0 32 32"><path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z" fill="#5fe08a" stroke="#0b0a17" stroke-width="3" stroke-linejoin="round"/><path d="M16 10v11M10.5 15.5h11" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M16 10v11M10.5 15.5h11" stroke="#0b0a17" stroke-width="1" stroke-linecap="round" opacity=".25"/></svg>',
  triz: '<svg viewBox="0 0 32 32"><path d="M16 28S4 20 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 16-12 16z" fill="#ff5a4f" stroke="#0b0a17" stroke-width="3" stroke-linejoin="round"/><path d="M9 21l14-9" stroke="#fbeed6" stroke-width="5" stroke-linecap="round"/><path d="M9 21l14-9" stroke="#0b0a17" stroke-width="1.5" stroke-dasharray="2 2"/></svg>'
};
/* destaques do fim: pequenos prêmios tirados do que aconteceu na partida */
function destaques(g) {
  var H = g.hist || [], vil = function (id) { return g.jogadores[id] && g.jogadores[id].papel === 'vilao'; };
  var acerto = {}, cara = {}, recebeu = {}, out = [];
  function mais(o, k, n) { o[k] = (o[k] || 0) + (n || 1); }
  H.forEach(function (h) {
    if (h.t === 'acusa') Object.keys(h.votos || {}).forEach(function (k) {
      var a = h.votos[k]; if (a == null) return; k = Number(k);
      mais(recebeu, a);
      if (!vil(k) && vil(a)) mais(acerto, k);
      if (vil(k) && !vil(a)) mais(cara, k);
    });
    if (h.t === 'juri') Object.keys(h.votos || {}).forEach(function (k) {
      k = Number(k); var culp = !!h.votos[k];
      if (!vil(k) && vil(h.reu) && culp) mais(acerto, k);
      if (vil(k) && !vil(h.reu) && culp) mais(cara, k);
    });
  });
  function topo(o) { var m = null; Object.keys(o).forEach(function (k) { if (m == null || o[k] > o[m]) m = k; }); return m == null ? null : { id: Number(m), n: o[m] }; }
  var d = topo(acerto); if (d) out.push({ id: d.id, ico: 'detetive', t: 'Detetive', txt: 'Apontou para assassinos ' + d.n + (d.n === 1 ? ' vez' : ' vezes') });
  var c = topo(cara); if (c) out.push({ id: c.id, ico: 'cara', t: 'Cara de pau', txt: 'Acusou inocentes ' + c.n + (c.n === 1 ? ' vez' : ' vezes') + ' sem piscar' });
  var a = topo(recebeu); if (a && a.n >= 2) out.push({ id: a.id, ico: 'alvo', t: 'Alvo preferido', txt: 'Recebeu ' + a.n + ' acusações' });
  var salvos = H.filter(function (h) { return h.t === 'noite' && h.salvo && h.ataque != null; });
  if (salvos.length) {
    var med = g.jogadores.filter(function (j) { return j.papel === 'medico'; })[0], s0 = salvos[0];
    if (med && s0.protegido === s0.ataque) out.push({ id: med.id, ico: 'guarda', t: 'Anjo da guarda', txt: 'Salvou ' + esc(g.jogadores[s0.ataque].nome) + ' na noite ' + s0.n });
    else out.push({ id: s0.ataque, ico: 'triz', t: 'Por um triz', txt: 'Escapou do ataque na noite ' + s0.n });
  } else {
    var abs = H.filter(function (h) { return h.t === 'juri' && !h.culpado; })[0];
    if (abs) out.push({ id: abs.reu, ico: 'triz', t: 'Por um triz', txt: 'Foi a julgamento e escapou' });
  }
  return out.slice(0, 4);
}
function destaquesHtml() {
  var g = S.g; if (!g || !g.hist || !g.hist.length) return '';
  var d = destaques(g); if (!d.length) return '';
  return '<div class="destaques"><p class="rotulo">Destaques da partida</p><div class="dgrade">' + d.map(function (x) {
    return '<div class="dcard dc-' + x.ico + '"><div class="dav">' + av(x.id) + '<i class="dico" aria-hidden="true">' + ICO_DEST[x.ico] + '</i></div><div><b>' + x.t + '</b><span>' + esc(g.jogadores[x.id].nome) + '</span><small>' + x.txt + '</small></div></div>';
  }).join('') + '</div></div>';
}
function placarHtml() {
  var p = S.placar; if (!p) return '';
  var nomes = Object.keys(p).filter(function (k) { return p[k].j > 1 || p[k].v > 0; });
  if (!nomes.length) return '';
  nomes.sort(function (a, b) { return p[b].v - p[a].v || p[b].j - p[a].j; });
  return '<div class="placarsala"><p class="rotulo">Placar desta sala</p><ol>' + nomes.map(function (k) {
    return '<li><span>' + esc(k) + '</span><b>' + p[k].v + ' vitória' + (p[k].v === 1 ? '' : 's') + '</b></li>';
  }).join('') + '</ol></div>';
}
/* histórico deste aparelho: só conta quando se sabe quem é você (online ou solo) */
function venceu(j, v) { if (v === 'bobo') return j.papel === 'bobo'; if (j.papel === 'bobo') return false; return (j.papel === 'vilao') === (v === 'viloes'); }
function contarHistorico() {
  if (!online() || !S.g || !S.g.vencedor || S.contado === S.chave) return;
  S.contado = S.chave;
  var eu = S.g.jogadores[S.me]; if (!eu) return;
  var h; try { h = JSON.parse(lerLS('historico', '') || '{}'); } catch (e) { h = {}; }
  h.j = (h.j || 0) + 1;
  var ganhei = venceu(eu, S.g.vencedor);
  if (ganhei) h.v = (h.v || 0) + 1;
  if (eu.papel === 'vilao') { h.aj = (h.aj || 0) + 1; if (ganhei) h.av = (h.av || 0) + 1; }
  gravarLS('historico', JSON.stringify(h));
}
function historicoTexto() {
  var h; try { h = JSON.parse(lerLS('historico', '') || '{}'); } catch (e) { h = {}; }
  if (!h.j) return '';
  return h.j + ' partida' + (h.j === 1 ? '' : 's') + ', ' + (h.v || 0) + ' vitória' + (h.v === 1 ? '' : 's') + (h.aj ? ' · como assassino: ' + (h.av || 0) + ' de ' + h.aj : '');
}

/* ---------- efeitos ao entrar em cada tela ---------- */
function tique(soa) {
  var el = document.getElementById('relogio'), barra = document.getElementById('barra'); if (!el) return;
  var s = Math.max(0, S.resta);
  el.textContent = Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  barra.style.width = Math.round(s / S.total * 100) + '%';
  if (s <= 10 && S.total > 20) el.classList.add('tenso');
  if (s <= 5) el.classList.add('tenso');
  if (!soa) return;
  if (s > 0 && s <= (S.total > 20 ? 10 : 5)) { Som.tique(); Som.tom(700, 0.05, 'square', 0.08, 0.5); }
  else if (s > 0 && s <= 30 && S.total > 45) Som.tom(800, 0.04, 'square', 0.05);
  if (s === 0) { Som.apito(); vibrar(400); el.classList.remove('tenso'); texto('chamada', 'Tempo esgotado!'); }
}
function ligarRelogio() {
  tique(false);
  relogio = setInterval(function () { if (S.resta > 0) { S.resta--; tique(true); } }, 1000);
}
function suspense(ms, fim) {
  coracao();
  depois(ms, function () { pararCoracao(); var s = document.getElementById('sus'); if (s) s.remove(); mostrar(); fim(); });
}
/* o que tocar quando o vídeo não sai com áudio */
var SEM_SOM = {
  ataque: function () { coracao(900); },
  fim: function () { if (S.g.vencedor !== 'cidadaos') Som.derrota(); }
};
var AO_ENTRAR = {
  ataque: function () {
    depois(900, function () { Som.passos(); });
    var fala = NARRA_ATAQUE[(S.g.noite - 1) % NARRA_ATAQUE.length];
    Voz.falar('ataque' + ((S.g.noite - 1) % NARRA_ATAQUE.length + 1));
    depois(4200, function () { texto('fala', fala[1]); if (batimento) { pararCoracao(); coracao(600); } });
    depois(9500, function () {
      if (!online()) { S.tela = 'amanhecer'; render(true); }
      else if (S.souHost && CD.hostAcao) CD.hostAcao(0, 'aposAtaque');
    });
  },
  amanhecer: function () {
    Voz.falar('acorda');
    depois(2400, function () { texto('sus', '...será que todos?'); });
    suspense(5000, function () {
      if (S.rn.eliminado != null) { Som.susto(); vibrar(300); clarao(); sacudir(); document.getElementById('laudo').classList.add('tremor'); Voz.falar(['vitima', 'vitima2', 'vitima3'][Math.floor(Math.random() * 3)].split(',').concat(S.rn.preso != null ? ['preso'] : [])); }
      else { Som.sino(); Voz.falar([S.rn.revivido != null ? 'revive' : (Math.random() < 0.5 ? 'salvo' : 'salvo2')].concat(S.rn.preso != null ? ['preso'] : [])); }
      if (S.rn.revivido != null) depois(900, function () { Som.vitoria(); });
      /* momento pessoal (online): quem morreu vê a própria morte; quem está vivo, que sobreviveu */
      if (online() && S.me != null && S.me >= 0 && S.g.jogadores[S.me]) {
        if (S.rn.eliminado === S.me) depois(1400, function () { momento('morte'); });
      }
    });
  },
  revelacao: function () { coracao(700); },
  investigacao: function () { var r = S.inv && S.inv.r; if (r === 'vulto' || r === 'saiu' || r === 'assassino') { Som.porta(); vibrar(120); } else if (r === 'quieto' || r === 'ficou' || r === 'naoassassino') Som.sino(); },
  acao: function () { var j = online() ? S.g.jogadores[S.me] : atual(); if (online() && S.duplo && S.duplo.conflito && S.duplo.conflito !== S.conflitoVisto) { S.conflitoVisto = S.duplo.conflito; avisoBriga(S.duplo.conflito); } if (j && j.papel === 'vilao' && j.vivo) { coracao(1100); vibrar([40, 60, 40]); } },
  pista: function () { suspense(3000, function () { Som.sino(); Voz.falar(['pista', 'pista' + ((S.g.dia - 1) % NARRA_PISTA.length + 1)]); }); },
  evento: function () { if (S.g.evento === 'tempestade') depois(400, function () { Som.trovao(); vibrar([60, 80, 200]); }); if (S.g.evento === 'nave') depois(600, function () { Som.tom(180, 2.5, 'sine', 0.15, 0, 900); });
    suspense(2600, function () { Som.martelo(); Voz.falar('ev_' + S.g.evento); }); },
  vinganca: function () { coracao(600); Voz.falar('vinganca'); },
  noiteIntro: function () { depois(2500, function () { Voz.preparar((S.g.evento === 'mortos' ? ['ev_mortos'] : []).concat(['chama_assassinos', 'chama_medico', 'chama_investigador', 'chama_outros', 'fecha', 'ataque' + ((S.g.noite - 1) % 4 + 1), 'acorda', 'vitima', 'vitima2', 'vitima3', 'salvo'])); }); if (S.g.evento === 'apagao') { Som.apagar(); vibrar([80, 120, 80]); } Voz.falar(['noite', 'noite' + Math.min(S.g.noite, NARRA_NOITE.length)].concat(S.g.evento === 'apagao' ? ['ev_apagao'] : S.g.evento === 'mortos' ? ['ev_mortos'] : [])); },
  debate: function () { Voz.preparar(['decide', 'decide2', 'culpado', 'absolvido', 'ultimas']); ligarRelogio(); if (S.g && S.g.duelo) { Voz.falar('duelo'); Som.rufar(1.4); vibrar([80, 60, 200]); sacudir(); } },
  ultimas: function () { Voz.falar('ultimas'); coracao(800); if (!online() || (S.ultimas && S.ultimas.texto == null)) ligarRelogio(); },
  cena: function () { suspense(2600, function () { Som.sino(); vibrar(120); }); },
  defesa: ligarRelogio,
  resultadoVoto: function () {
    var linhas = app.querySelectorAll('.voto'), r = S.rv;
    linhas.forEach(function (l, i) {
      depois(900 + i * 700, function () { l.querySelector('i').style.width = l.dataset.w + '%'; l.querySelector('.c').textContent = l.dataset.c; Som.tique(); });
    });
    depois(900 + linhas.length * 700, function () { Som.rufar(1.6); });
    depois(900 + linhas.length * 700 + 1900, function () {
      var h = document.getElementById('veredito'); h.classList.remove('pulsa');
      h.textContent = r.acusado != null ? J(r.acusado).nome + ' vai a julgamento' : (r.empate ? 'Empate: ninguém é julgado' : 'Ninguém foi acusado');
      mostrar();
      if (r.acusado != null) Som.martelo(); else Som.apito();
    });
  },
  veredito: function () {
    var r = S.rj, ordem = [], i, t = 1200;
    Voz.falar(Math.random() < 0.5 ? 'decide' : 'decide2');
    for (i = 0; i < Math.max(r.sim, r.nao); i++) { if (i < r.sim) ordem.push('pSim'); if (i < r.nao) ordem.push('pNao'); }
    coracao(700);
    ordem.forEach(function (id) {
      depois(t, function () { var e = document.getElementById(id); e.textContent = Number(e.textContent) + 1; Som.tique(); });
      t += 900;
    });
    depois(t + 200, function () { pararCoracao(); Som.rufar(2); });
    depois(t + 2400, function () {
      pararCoracao();
      var h = document.getElementById('veredito'); h.classList.remove('pulsa');
      h.textContent = r.culpado ? 'Culpado!' : 'Absolvido!';
      if (r.culpado) sacudir();
      if (r.culpado && online() && S.rv && S.rv.acusado === S.me) depois(1500, function () { momento('condenado'); }); h.style.color = r.culpado ? '#b3141c' : '#146b34'; h.style.fontSize = '44px';
      mostrar();
      if (r.culpado) { Som.martelo(); vibrar(300); clarao(); document.getElementById('reu').classList.add('tremor'); } else Som.sino();
      Voz.falar(r.culpado ? 'culpado' : 'absolvido');
    });
  },
  fim: function () {
    contarHistorico();
    if (!online()) {
      S.placar = S.placar || {};
      S.g.jogadores.forEach(function (j) { var p = S.placar[j.nome] || (S.placar[j.nome] = { j: 0, v: 0 }); p.j++; if (venceu(j, S.g.vencedor)) p.v++; });
      render(false);
    } if (S.g.vencedor === 'cidadaos') Som.vitoria(); Voz.falar(S.g.vencedor === 'cidadaos' ? 'v_cidade' : S.g.vencedor === 'bobo' ? 'v_bobo' : (um() ? 'v_assassino' : 'v_assassinos')); }
};
function render(mudou) {
  limpar();
  var r = TELAS[S.tela]();
  document.body.className = r[0];
  var fora = S.tela === 'menu' || S.tela === 'conectando' || S.tela === 'escolha';
  app.innerHTML = r[1] + botaoSom() + (S.tela === 'escolha' ? '' : '<button type="button" class="som ajuda" data-act="regras" aria-label="Como jogar">?</button>') +
    (S.tela === 'menu' ? '<button type="button" class="som voltarbtn" data-act="escolher" aria-label="Escolher outro jogo"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '') +
    (!fora ? botaoLegenda() : '') +
    (!fora ? '<button type="button" class="som sairbtn" data-act="pedirSair" aria-label="Sair para o menu"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '');
  if (CD.posRender) CD.posRender(mudou);
  if (S.animar) { S.animar = false; var c = app.querySelector('.carta'); if (c) { c.classList.remove('virada'); void c.offsetWidth; c.classList.add('virada'); } }
  if (mudou) {
    window.scrollTo(0, 0);
    var h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
    var v = app.querySelector('video'); if (v) tocarVideo(v, SEM_SOM[S.tela]);
    if (AO_ENTRAR[S.tela]) AO_ENTRAR[S.tela]();
    /* começo das ações da noite: o narrador chama cada papel (sem dizer quem é) */
    if (S.g && S.fase === 'noite' && S.tela !== 'noiteIntro' && S.chamou !== S.g.noite + ':' + S.g.dia) { S.chamou = S.g.noite + ':' + S.g.dia; Voz.falar(['chama_assassinos', 'chama_medico', 'chama_investigador', 'chama_outros', 'fecha']); }
    trilhaDaTela();
  }
}
var CD = window.CD = {
  S: S, Voz: Voz, render: render, TELAS: TELAS, ACOES: ACOES, AO_ENTRAR: AO_ENTRAR, SEM_SOM: SEM_SOM, Som: Som,
  PAPEIS: PAPEIS, EVENTOS: EVENTOS, NARRA_NOITE: NARRA_NOITE, NARRA_PISTA: NARRA_PISTA,
  u: { esc: esc, av: av, cena: cena, video: video, btn: btn, J: J, depois: depois, coracao: coracao, pararCoracao: pararCoracao,
    mostrar: mostrar, texto: texto, avE: avE, temAlibi: temAlibi, anotacoesHtml: anotacoesHtml, textoVisao: textoVisao, cenaFx: cenaFx, cadernoHtml: cadernoHtml, parceiroInv: parceiroInv, regrasPartidaHtml: regrasPartidaHtml, salvarRegras: salvarRegras, REGRAS_PARTIDA: REGRAS_PARTIDA, rotDia: rotDia, avisoDuelo: avisoDuelo, venceu: venceu, festaCena: festaCena, vibrar: vibrar, somRevelacao: somRevelacao, eraTexto: eraTexto, lerLS: lerLS, gravarLS: gravarLS, online: online, um: um, limpar: limpar }
};
window.__S = S;
/* guarda as imagens já carregadas na memória: a carta não pisca em branco ao virar nem ao trocar de tela */
var CACHE_IMG = [];
function preCarregar() {
  var nomes = ['carta_verso', 'carta_inocente', 'carta_investigador', 'carta_medico', 'carta_vilao', 'carta_vingador', 'noite', 'dia', 'vitoria_cidadaos', 'vitoria_viloes', 'ataque_poster', 'tempestade_poster', 'carta_anjo', 'carta_policial', 'carta_bobo', 'carta_fantasma', 'festa', 'nave_poster', 'lua_sangue_poster'];
  for (var i = 1; i <= 8; i++) nomes.push('avatar_' + i);
  nomes.forEach(function (n, k) {
    var im = new Image(); im.decoding = 'async'; im.src = A + n + '.jpg';
    if (k < 6 && im.decode) im.decode().catch(function () {});
    CACHE_IMG.push(im);
  });
}
/* guarda o jogo no celular para abrir rápido (não liga em testes locais, a menos que peçam ?sw=1) */
function registrarSW() {
  if (!('serviceWorker' in navigator)) return;
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (local && !/[?&]sw=1/.test(location.search)) return;
  try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
}
CD.iniciar = function () { preCarregar(); render(false); registrarSW(); };
})();
