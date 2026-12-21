/* O Caso da Cidade: regras do modo detetive (sem tela, dá para testar no Node). */
(function (raiz) {
  'use strict';
  var SUSPEITOS = [{ av: 1, nome: 'Bia' }, { av: 2, nome: 'Seu Tião' }, { av: 3, nome: 'Juca' }, { av: 4, nome: 'Dona Cida' }, { av: 5, nome: 'Zé Grilo' }, { av: 6, nome: 'Marta' }, { av: 7, nome: 'Rafa' }, { av: 8, nome: 'Léo' }];
  var ARMAS = [{ id: 'faca', nome: 'Faca', com: 'a faca' }, { id: 'corda', nome: 'Corda', com: 'a corda' }, { id: 'veneno', nome: 'Veneno', com: 'o veneno' }, { id: 'martelo', nome: 'Martelo', com: 'o martelo' }, { id: 'tesoura', nome: 'Tesoura', com: 'a tesoura' }, { id: 'taco', nome: 'Taco', com: 'o taco' }];
  var LUGARES = [{ id: 'd1', nome: 'Padaria', em: 'na padaria' }, { id: 'd2', nome: 'Hotel', em: 'no hotel' }, { id: 'd3', nome: 'Teatro', em: 'no teatro' }, { id: 'd5', nome: 'Banco', em: 'no banco' }, { id: 'd7', nome: 'Biblioteca', em: 'na biblioteca' },
    { id: 'p', nome: 'Praça', em: 'na praça' }, { id: 'cli', nome: 'Clínica', em: 'na clínica' }, { id: 'd8', nome: 'Restaurante', em: 'no restaurante' }, { id: 'pol', nome: 'Delegacia', em: 'na delegacia' }];
  /* bueiros: passagens entre lugares distantes */
  var TUNEL = { pol: 'd3', d3: 'pol', cli: 'd1', d1: 'cli' };

  var CARTAS = {};
  SUSPEITOS.forEach(function (s) { CARTAS['s' + s.av] = { id: 's' + s.av, tipo: 's', nome: s.nome, av: s.av }; });
  ARMAS.forEach(function (a) { CARTAS[a.id] = { id: a.id, tipo: 'a', nome: a.nome, com: a.com }; });
  LUGARES.forEach(function (l) { CARTAS[l.id] = { id: l.id, tipo: 'l', nome: l.nome, em: l.em }; });
  var IDS = Object.keys(CARTAS);
  function doTipo(t) { return IDS.filter(function (c) { return CARTAS[c].tipo === t; }); }

  /* ruas do mapa (756 × 1344), divididas em casas de mais ou menos 60 px */
  var N = { d1: [85, 725], d2: [215, 690], d3: [318, 622], d5: [472, 648], d7: [690, 745], d8: [520, 1105], pol: [262, 1112], cli: [645, 1005], a: [120, 775], b: [240, 725], c: [345, 665], d: [440, 690], e: [540, 720], f: [650, 790], g: [300, 770], h: [460, 775], p: [375, 830], s: [690, 870], q: [705, 1050], o: [560, 1150], n: [420, 1190], m: [330, 1150], l: [220, 1150], t: [50, 850], u: [45, 1060], v: [120, 1180] };
  var E = [['d1', 'a'], ['a', 'b'], ['d2', 'b'], ['b', 'c'], ['d3', 'c'], ['c', 'd'], ['d5', 'd'], ['d', 'e'], ['e', 'f'], ['d7', 'f'], ['a', 'g'], ['b', 'g'], ['g', 'p'], ['d', 'h'], ['e', 'h'], ['h', 'p'], ['f', 's'], ['s', 'q'], ['cli', 'q'], ['q', 'o'], ['o', 'n'], ['n', 'm'], ['m', 'pol'], ['m', 'l'], ['d8', 'o'], ['a', 't'], ['t', 'u'], ['u', 'v'], ['v', 'l']];
  var CASAS = {}, VIZ = {};
  Object.keys(N).forEach(function (k) { CASAS[k] = N[k]; VIZ[k] = []; });
  E.forEach(function (e) {
    var A = N[e[0]], B = N[e[1]], n = Math.max(1, Math.round(Math.hypot(A[0] - B[0], A[1] - B[1]) / 60)), ant = e[0];
    for (var i = 1; i <= n; i++) {
      var id = i === n ? e[1] : e[0] + '_' + e[1] + i;
      if (i < n) { CASAS[id] = [A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n]; VIZ[id] = []; }
      VIZ[ant].push(id); VIZ[id].push(ant); ant = id;
    }
  });
  function rota(de, ate) {
    var fila = [de], ant = {}; ant[de] = null;
    while (fila.length) { var u = fila.shift(); if (u === ate) break; VIZ[u].forEach(function (w) { if (!(w in ant)) { ant[w] = u; fila.push(w); } }); }
    var r = [], x = ate; while (x !== de) { r.unshift(x); x = ant[x]; } return r;
  }
  function distancia(de, ate) { return rota(de, ate).length; }
  function ehLugar(id) { return !!CARTAS[id] && CARTAS[id].tipo === 'l'; }

  function embaralhar(v, rnd) { v = v.slice(); for (var i = v.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = v[i]; v[i] = v[j]; v[j] = t; } return v; }
  var INICIO = ['g', 'h', 'c', 'e', 'n', 'l'];

  /* jogadores: [{av, humano}] */
  function novo(jog, rnd) {
    rnd = rnd || Math.random;
    var env = { s: embaralhar(doTipo('s'), rnd)[0], a: embaralhar(doTipo('a'), rnd)[0], l: embaralhar(doTipo('l'), rnd)[0] };
    var resto = embaralhar(IDS.filter(function (c) { return c !== env.s && c !== env.a && c !== env.l; }), rnd);
    var ini = embaralhar(INICIO, rnd);
    var J = jog.map(function (j, i) { return { id: i, av: j.av, nome: CARTAS['s' + j.av].nome, humano: !!j.humano, mao: [], pos: ini[i], fora: false, puxado: false }; });
    var p0 = Math.floor(rnd() * J.length);
    resto.forEach(function (c, i) { J[(p0 + i) % J.length].mao.push(c); });
    return { env: env, jogadores: J, vez: 0, hist: [], fim: null, rnd: rnd };
  }
  function dados(g) { return [1 + Math.floor(g.rnd() * 6), 1 + Math.floor(g.rnd() * 6)]; }
  /* anda até n casas na direção do destino; devolve as casas percorridas */
  function mover(g, id, destino, n) {
    var j = g.jogadores[id], r = rota(j.pos, destino).slice(0, n);
    if (r.length) { j.pos = r[r.length - 1]; j.puxado = false; }
    return r;
  }
  function usarTunel(g, id) { var j = g.jogadores[id]; if (!TUNEL[j.pos]) return null; j.pos = TUNEL[j.pos]; j.puxado = false; return j.pos; }
  /* quem responde: o primeiro, na ordem, que tem alguma das três cartas */
  function palpitar(g, de, s, a) {
    var l = g.jogadores[de].pos; if (!ehLugar(l)) return null;
    var alvo = g.jogadores.filter(function (j) { return 's' + j.av === s; })[0], trazido = null;
    if (alvo && alvo.id !== de && alvo.pos !== l) { alvo.pos = l; alvo.puxado = true; trazido = alvo.id; }
    var p = { de: de, s: s, a: a, l: l, passou: [], quem: null, opcoes: [], carta: null, trazido: trazido }, n = g.jogadores.length;
    for (var k = 1; k < n; k++) {
      var q = g.jogadores[(de + k) % n], tem = q.mao.filter(function (c) { return c === s || c === a || c === l; });
      if (tem.length) { p.quem = q.id; p.opcoes = tem; break; }
      p.passou.push(q.id);
    }
    g.hist.push(p); return p;
  }
  function acusar(g, de, s, a, l) {
    var ok = g.env.s === s && g.env.a === a && g.env.l === l;
    if (ok) g.fim = { venceu: de };
    else { g.jogadores[de].fora = true; if (g.jogadores.every(function (j) { return j.fora; })) g.fim = { venceu: null }; }
    return ok;
  }
  function proximo(g) { var n = g.jogadores.length; do { g.vez = (g.vez + 1) % n; } while (g.jogadores[g.vez].fora && !g.fim); return g.vez; }

  /* ---------- a cabeça de cada agente: só sabe o que viu na mesa ---------- */
  /* nivel 1: só cartas que viu; 2: também quem passou; 3: também deduz quem mostrou carta aos outros */
  function Mente(g, me, nivel) {
    this.me = me; this.n = g.jogadores.length; this.nivel = nivel; this.tam = g.jogadores.map(function (j) { return j.mao.length; });
    this.M = {}; this.cl = []; this.mostrei = {}; var eu = this;
    IDS.forEach(function (c) { eu.M[c] = []; for (var p = 0; p <= eu.n; p++) eu.M[c].push(0); });
    IDS.forEach(function (c) { eu.M[c][me] = g.jogadores[me].mao.indexOf(c) >= 0 ? 1 : -1; });
    this.pensar();
  }
  Mente.prototype.viu = function (p, c) { this.M[c][p] = 1; this.pensar(); };
  Mente.prototype.observar = function (h) {
    var eu = this, tr = [h.s, h.a, h.l];
    if (this.nivel >= 2) h.passou.forEach(function (p) { tr.forEach(function (c) { eu.M[c][p] = -1; }); });
    if (h.quem != null && h.quem !== this.me && h.de !== this.me && this.nivel >= 3) this.cl.push({ p: h.quem, cs: tr });
    this.pensar();
  };
  Mente.prototype.pensar = function () {
    var M = this.M, n = this.n, eu = this, mudou = true;
    function por(c, p, v) { if (M[c][p] === 0) { M[c][p] = v; mudou = true; } }
    while (mudou) {
      mudou = false;
      IDS.forEach(function (c) {
        var dono = M[c].indexOf(1), i;
        if (dono >= 0) { for (i = 0; i <= n; i++) if (i !== dono) por(c, i, -1); }
        else { var livres = []; for (i = 0; i <= n; i++) if (M[c][i] === 0) livres.push(i); if (livres.length === 1) por(c, livres[0], 1); }
      });
      ['s', 'a', 'l'].forEach(function (t) {
        var cs = doTipo(t), certo = cs.filter(function (c) { return M[c][n] === 1; }), pode = cs.filter(function (c) { return M[c][n] === 0; });
        if (certo.length) pode.forEach(function (c) { por(c, n, -1); }); else if (pode.length === 1) por(pode[0], n, 1);
      });
      if (eu.nivel >= 2) for (var p = 0; p < n; p++) {
        var sim = IDS.filter(function (c) { return M[c][p] === 1; }).length, tal = IDS.filter(function (c) { return M[c][p] === 0; });
        if (tal.length && sim === eu.tam[p]) tal.forEach(function (c) { por(c, p, -1); }); else if (tal.length && sim + tal.length === eu.tam[p]) tal.forEach(function (c) { por(c, p, 1); });
      }
      eu.cl = eu.cl.filter(function (k) {
        if (k.cs.some(function (c) { return M[c][k.p] === 1; })) return false;
        var r = k.cs.filter(function (c) { return M[c][k.p] === 0; }); if (r.length === 1) { por(r[0], k.p, 1); return false; } return true;
      });
    }
  };
  Mente.prototype.certa = function (t) { var n = this.n, M = this.M; return doTipo(t).filter(function (c) { return M[c][n] === 1; })[0] || null; };
  Mente.prototype.possiveis = function (t) { var n = this.n, M = this.M; return doTipo(t).filter(function (c) { return M[c][n] >= 0; }); };
  Mente.prototype.solucao = function () { var s = this.certa('s'), a = this.certa('a'), l = this.certa('l'); return s && a && l ? { s: s, a: a, l: l } : null; };
  /* para onde ir: lugares ainda possíveis e perto; se já sabe o lugar, um que não atrapalhe a dedução */
  Mente.prototype.destino = function (g) {
    var j = g.jogadores[this.me], eu = this, lugar = this.certa('l');
    var ops = (lugar ? doTipo('l').filter(function (c) { return c === lugar || eu.M[c][eu.me] === 1; }) : this.possiveis('l')).filter(function (c) { return c !== j.pos; });
    if (!ops.length) ops = doTipo('l').filter(function (c) { return c !== j.pos; });
    var m = null, md = 1e9; ops.forEach(function (c) { var d = distancia(j.pos, c) + g.rnd() * 2; if (d < md) { md = d; m = c; } });
    return m;
  };
  Mente.prototype.querTunel = function (g) { var t = TUNEL[g.jogadores[this.me].pos]; return !!t && !this.certa('l') && this.M[t][this.n] >= 0; };
  Mente.prototype.palpite = function (g) {
    var eu = this; function escolher(t) {
      var certo = eu.certa(t), minhas = g.jogadores[eu.me].mao.filter(function (c) { return CARTAS[c].tipo === t; });
      if (certo) return minhas.length && g.rnd() < 0.6 ? embaralhar(minhas, g.rnd)[0] : certo;
      return embaralhar(eu.possiveis(t), g.rnd)[0];
    }
    return { s: escolher('s'), a: escolher('a') };
  };
  /* repete a carta que já mostrou a essa pessoa, para não entregar outra */
  Mente.prototype.mostrar = function (g, h) {
    var k = this.mostrei[h.de] || (this.mostrei[h.de] = {}), ja = h.opcoes.filter(function (c) { return k[c]; }), eu = this;
    if (!ja.length) ja = h.opcoes.filter(function (c) { return Object.keys(eu.mostrei).some(function (q) { return eu.mostrei[q][c]; }); });
    var c = embaralhar(ja.length ? ja : h.opcoes, g.rnd)[0]; k[c] = true; return c;
  };

  var D = { SUSPEITOS: SUSPEITOS, ARMAS: ARMAS, LUGARES: LUGARES, CARTAS: CARTAS, IDS: IDS, TUNEL: TUNEL, CASAS: CASAS, VIZ: VIZ, doTipo: doTipo, rota: rota, distancia: distancia, ehLugar: ehLugar, novo: novo, dados: dados, mover: mover, usarTunel: usarTunel, palpitar: palpitar, acusar: acusar, proximo: proximo, Mente: Mente, embaralhar: embaralhar };
  if (typeof module !== 'undefined' && module.exports) module.exports = D; else raiz.Caso = D;
})(typeof window !== 'undefined' ? window : this);
