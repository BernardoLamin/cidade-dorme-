/* O Caso da Cidade: a cidade em tela cheia. Tudo em unidades da arte (756 × 1344). Os prédios são os botões. */
(function () {
'use strict';
/* p: contorno do prédio; n: letreiro [centro, base]; cor: neon; v: centro do recorte que vai na carta */
var PRED = {
  d1: { p: '0,435 64,404 154,453 154,468 151,697 101,730 59,752 0,716', n: [80, 446], cor: '#ffb84d', v: [82, 640] },
  d2: { p: '84,392 176,345 259,392 259,640 168,692 154,690 154,453 87,417', n: [170, 384], cor: '#5fe3ff', v: [196, 606] },
  d3: { p: '191,323 279,280 364,326 361,592 276,634 259,628 259,392 195,356', n: [282, 318], cor: '#ff6d9d', v: [308, 552] },
  d5: { p: '430,357 510,314 594,358 594,398 525,434 531,450 531,650 516,660 431,616', n: [512, 354], cor: '#ffe066', v: [482, 575] },
  d7: { p: '625,499 714,449 756,471 756,735 721,752 715,773 630,727', n: [652, 490], cor: '#c9a0ff', v: [672, 690] },
  p: { p: '262,800 252,776 355,700 378,690 402,700 562,815 568,832 548,848 484,827 384,884 384,943 368,945 262,882', n: [378, 706], cor: '#7dffd0', v: [378, 800] },
  cli: { p: '568,927 606,907 688,950 689,975 681,1022 593,1075 568,1054', n: [640, 922], cor: '#5dffa0', v: [630, 990] },
  d8: { p: '384,884 484,827 570,874 569,1097 470,1146 390,1097', n: [478, 866], cor: '#ff9a5c', v: [500, 1050] },
  pol: { p: '190,995 279,949 368,995 366,1042 388,1062 388,1110 313,1163 279,1152 192,1098', n: [279, 978], cor: '#7fb8ff', v: [250, 1050] }
};
var ICO = {
  d1: '<path d="M4 11c0-3 3-5 8-5s8 2 8 5c0 1-1 2-2 2v5H6v-5c-1 0-2-1-2-2zM10 9v3M14 9v3"/>',
  d2: '<path d="M3 18v-9M3 14h18v4M21 14c0-3-2-4-5-4h-5v4"/><circle cx="7" cy="11" r="1.6"/>',
  d3: '<path d="M5 5h14v7c0 4-3 7-7 7s-7-3-7-7zM9 10h.5M14.5 10h.5M8.5 14c2 2 5 2 7 0"/>',
  d5: '<path d="M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 19h18"/>',
  d7: '<path d="M12 6c-2-1.5-5-2-8-1.5V18c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.500V4.500C17 4 14 4.5 12 6zM12 6v13"/>',
  p: '<path d="M5 15h14c0 3-3 4-7 4s-7-1-7-4zM12 15V8M12 8c0-3-4-3-5 0M12 8c0-3 4-3 5 0"/>',
  cli: '<path d="M9.5 4h5v5.500H20v5h-5.500V20h-5v-5.500H4v-5h5.500z"/>',
  d8: '<path d="M7 4v16M4.5 4v4c0 2 5 2 5 0V4M17 20V4c-3 1-4 5-3 9h3"/>',
  pol: '<path d="M12 3l7 2.500V11c0 5-3 8-7 10-4-2-7-5-7-10V5.500zM12 8l1.2 2.5 2.8.3-2 1.9.5 2.7-2.5-1.4-2.5 1.4.5-2.7-2-1.9 2.8-.3z"/>'
};
var VB = ' viewBox="0 0 756 1344" ';
var LUZ = [[282, 730], [472, 730], [358, 870], [175, 640], [502, 615], [640, 800], [440, 1105], [185, 1172]];
var JAN = ['179.5,454.5 193,447 193,478 179.5,486', '285.5,388 297.7,382 297.7,410 285.5,417', '442.7,379.5 454,386 454,412 442.7,406', '566,527 579,534 579,559 566,553', '640,629 652,635.5 652,660.5 640,654', '70.5,514.5 85,508 85,544 70.5,551'];
/* letreiro de neon: placa escura, tubo colorido, ícone e nome */
function letreiro(id, nome) {
  var q = PRED[id], w = 50 + nome.length * 15.5, x = Math.max(14, Math.min(742 - w, q.n[0] - w / 2)), y = q.n[1] - 52, c = q.cor;
  q.topo = [x + w / 2, y];
  function px(v) { return v.toFixed(1); }
  return '<svg class="placa neon" data-a="lugar" data-v="' + id + '" aria-hidden="true" width="' + px(w + 16) + '" height="64" viewBox="-8 -8 ' + px(w + 16) + ' 64" style="left:' + px(x - 8) + 'px;top:' + px(y - 8) + 'px;color:' + c + '"><path d="M24 40v14M' + px(w - 24) + ' 40v14" stroke="#0b0a17" stroke-width="5"/>' +
    '<rect width="' + w + '" height="42" rx="11" fill="#0e0c1f" stroke="#0b0a17" stroke-width="8"/>' +
    '<rect x="2" y="2" width="' + (w - 4) + '" height="38" rx="9" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".3" stroke-width="9"/><rect x="2" y="2" width="' + (w - 4) + '" height="38" rx="9" fill="none" stroke="currentColor" stroke-width="3"/>' +
    '<g transform="translate(9 8) scale(1.08)" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + ICO[id] + '</g>' +
    '<text x="40" y="31" textLength="' + (w - 52) + '" lengthAdjust="spacingAndGlyphs">' + nome + '</text></svg>';
}
function html(D, calmo) {
  function luz(cls, x, y, r, cor, at) { return '<i class="' + cls + '" style="left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;background:radial-gradient(closest-side,' + cor + ',transparent);animation-delay:-' + (at || 0).toFixed(1) + 's"></i>'; }
  var casas = Object.keys(D.CASAS).filter(function (k) { return !D.ehLugar(k); }).map(function (k) { var c = D.CASAS[k]; return '<path data-c="' + k + '" d="M' + (c[0] - 19) + ' ' + c[1] + 'l19-11 19 11-19 11z"/>'; }).join('');
  return '<img class="fundo" src="assets/mapa_caso.webp" width="756" height="1344" alt="">' +
    (calmo ? '' : '<img class="carro c1" src="assets/carro_1.webp" alt=""><img class="carro c2" src="assets/carro_2.webp" alt=""><img class="carro c3" src="assets/carro_3.webp" alt="">') +
    LUZ.map(function (p, i) { return luz('luz', p[0], p[1], 48, '#ffd27a80', i * 0.7); }).join('') + luz('sirene', 278, 1005, 95, '#4d9bffb0') + luz('sirene b', 278, 1005, 80, '#ff4d5e90') + luz('luz', 634, 958, 78, '#52ff9c70', 2) +
    JAN.map(function (p, i) { var v = p.split(' ').map(function (q) { return q.split(',').map(Number); }), x = v[3][0], y = v[1][1], w = v[1][0] - x, a = v[2][1] - y; if (v[0][1] < v[1][1]) y = v[0][1], a = v[3][1] - y; a = Math.max(v[2][1], v[3][1]) - y; return '<i class="jan" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + a + 'px;clip-path:polygon(' + v.map(function (q) { return (q[0] - x) + 'px ' + (q[1] - y) + 'px'; }).join(',') + ');animation-delay:-' + i * 5 + 's"></i>'; }).join('') +
    '<i class="gota" style="left:375px"></i><i class="gota" style="left:363px;top:777px"></i><i class="gota" style="left:388px;top:777px"></i>' +
    '<svg class="camada"' + VB + 'aria-hidden="true"><g class="piso">' + casas + '</g><path id="foco" fill="#070614" fill-rule="evenodd"/></svg>' +
    '<svg class="camada predios"' + VB + '>' + D.LUGARES.map(function (l) {
      return '<g class="lug" role="button" tabindex="0" aria-label="' + l.nome + '" data-a="lugar" data-v="' + l.id + '" style="--cor:' + PRED[l.id].cor + '"><polygon points="' + PRED[l.id].p + '"/></g>'; }).join('') + '</svg>' + D.LUGARES.map(function (l) { return letreiro(l.id, l.nome); }).join('');
}
/* escurece a cidade e deixa só alguns prédios acesos */
function foco(ids) { var f = document.getElementById('foco'); if (!f) return; f.setAttribute('d', ids ? 'M-400 -400H1156V1744H-400Z' + ids.map(function (i) { return 'M' + PRED[i].p.replace(/ /g, 'L') + 'Z'; }).join('') : ''); f.classList.toggle('on', !!ids); }
/* recorte do prédio para a carta */
function vista(id) { var v = PRED[id].v, w = 172, h = 144, x = Math.max(0, Math.min(756 - w, v[0] - w / 2)), y = v[1] - h / 2; return 'background-image:url(assets/mapa_caso.webp);background-size:' + (75600 / w).toFixed(0) + '% auto;background-position:' + (x / (756 - w) * 100).toFixed(1) + '% ' + (y / (1344 - h) * 100).toFixed(1) + '%'; }
window.CasoMapa = { PRED: PRED, ICO: ICO, html: html, foco: foco, vista: vista };
})();
