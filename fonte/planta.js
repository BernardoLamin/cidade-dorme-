/* O Caso da Cidade: a planta da cidade. Usada pelas regras (Node e navegador), pelo tabuleiro 3D e pela forja.
   Retrato: 3 colunas × 4 linhas de quarteirões. Paisagem (TV): a mesma cidade girada, com as fachadas viradas para a câmera. */
(function (raiz) {
  'use strict';
  var P = 3.4, RUA = 1.2, LOTE = 2.2;
  /* o que tem em cada quarteirão: [coluna, linha] no retrato */
  var LOTES = { d2: [0, 0], ap1: [1, 0], d3: [2, 0], d7: [0, 1], d5: [1, 1], d1: [2, 1], cli: [0, 2], p: [1, 2], ap2: [2, 2], d8: [0, 3], est: [1, 3], pol: [2, 3] };
  var LUG = ['d1', 'd2', 'd3', 'd5', 'd7', 'p', 'cli', 'd8', 'pol'];
  var COR = { d1: '#ffb84d', d2: '#5fe3ff', d3: '#ff5f8f', d5: '#ffe066', d7: '#c79bff', p: '#7dffd0', cli: '#5dffa0', d8: '#ff8a4d', pol: '#6fb0ff' };
  function planta(deitada) {
    var C = deitada ? 4 : 3, L = deitada ? 3 : 4, casas = {}, viz = {}, lotes = {}, porta = {};
    function no(id, x, z) { casas[id] = [x, z]; viz[id] = []; }
    function liga(a, b) { viz[a].push(b); viz[b].push(a); }
    var c, l, k;
    for (c = 0; c <= C; c++) for (l = 0; l <= L; l++) no('i' + c + l, c * P, l * P);
    for (l = 0; l <= L; l++) for (c = 0; c < C; c++) { for (k = 1; k < 3; k++) no('h' + c + l + k, (c + k / 3) * P, l * P); liga('i' + c + l, 'h' + c + l + 1); liga('h' + c + l + 1, 'h' + c + l + 2); liga('h' + c + l + 2, 'i' + (c + 1) + l); }
    for (c = 0; c <= C; c++) for (l = 0; l < L; l++) { for (k = 1; k < 3; k++) no('v' + c + l + k, c * P, (l + k / 3) * P); liga('i' + c + l, 'v' + c + l + 1); liga('v' + c + l + 1, 'v' + c + l + 2); liga('v' + c + l + 2, 'i' + c + (l + 1)); }
    Object.keys(LOTES).forEach(function (id) {
      var q = LOTES[id], cc = deitada ? q[1] : q[0], ll = deitada ? 2 - q[0] : q[1];
      lotes[id] = { c: cc, l: ll, x: (cc + 0.5) * P, z: (ll + 0.5) * P };
      if (LUG.indexOf(id) < 0) return;
      no(id, lotes[id].x, lotes[id].z + LOTE / 2 - 0.16); liga(id, 'h' + cc + (ll + 1) + 1); liga(id, 'h' + cc + (ll + 1) + 2); porta[id] = 1;
    });
    return { deitada: !!deitada, larg: C * P, prof: L * P, col: C, lin: L, casas: casas, viz: viz, lotes: lotes,
      /* onde cada um começa: esquinas do meio */
      inicio: deitada ? ['i11', 'i21', 'i31', 'i12', 'i22', 'i32'] : ['i11', 'i21', 'i12', 'i22', 'i13', 'i23'] };
  }
  var D = { P: P, RUA: RUA, LOTE: LOTE, LOTES: LOTES, LUG: LUG, COR: COR, planta: planta, TUNEL: { d2: 'pol', pol: 'd2', d3: 'd8', d8: 'd3' } };
  if (typeof module !== 'undefined' && module.exports) module.exports = D; else raiz.CasoCidade = D;
})(typeof window !== 'undefined' ? window : this);
