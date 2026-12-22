/* monta a cidade, calcula a luz e grava: node cidade.mjs [0 retrato | 1 paisagem] [rápido] */
import fs from 'fs'; import zlib from 'zlib'; import { createRequire } from 'module'; import { MeshBVH } from 'three-mesh-bvh';
import { carregar, forma, caixa, cil, bola, juntar, trocar, brilho, limites, picar, ilhas, casca, cor, THREE, sharp, K, T } from './pecas.mjs';
const Planta = createRequire(import.meta.url)('/home/claude/cidade-dorme-/fonte/planta.js');
const deitada = +process.argv[2] || 0, rapido = !!process.argv[3], pl = Planta.planta(deitada), OUT = '/home/claude/cidade-dorme-/assets/det/', nome = deitada ? 'cidade_p' : 'cidade_r';
fs.mkdirSync(OUT, { recursive: true });
let semente = 7; const rnd = () => { semente = (semente * 16807) % 2147483647; return semente / 2147483647; };
const LUG = Planta.LUG, ZONA = {}; LUG.forEach((l, i) => (ZONA[l] = i + 1)); ZONA.ap1 = 10; ZONA.ap2 = 11; ZONA.est = 12;
const cena = []; /* {q, zona, contorno, picar} */ const luzes = [], P = Planta.P, L2 = Planta.LOTE / 2, ALT = 0.07;
const por = (q, x, y, z, ry = 0, s = 1, o = {}) => cena.push({ q: juntar([[q, x, y, z, ry, s, o.rx || 0, o.rz || 0]]), zona: o.zona || 0, contorno: o.contorno !== false, L: o.L || 0.27 });
const luz = (x, y, z, c, f, r, zona = 0) => luzes.push({ p: new THREE.Vector3(x, y, z), c: cor(c), f, r, zona });
const k = (n) => carregar(K + n + '.gltf'), kn = (n) => carregar(T + n + '.glb');

/* ---------- pintura dos prédios ---------- */
const lum = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
const hsv = (c) => { const M = Math.max(...c), m = Math.min(...c), d = M - m; let h = 0; if (d) { if (M === c[0]) h = ((c[1] - c[2]) / d + 6) % 6; else if (M === c[1]) h = (c[2] - c[0]) / d + 2; else h = (c[0] - c[1]) / d + 4; } return [h * 60, M ? d / M : 0, M]; };
/* troca a tinta das paredes (cores vivas), sem mexer em molduras, telhado e portas */
const parede = (mapa) => (c, f) => { if (f) return c; const [h, s, v] = hsv(c); if (s < 0.28) return c; for (const [a, b, alvo] of mapa) if (a <= b ? h >= a && h <= b : h >= a || h <= b) { const t = cor(alvo), e = Math.min(1.5, Math.max(0.55, v / 0.3)); return t.map((x) => x * e); } return c; };
/* acende janelas: cada vidro é uma ilha */
function janelas(q, chance, cores) {
  const il = ilhas(q, (f) => f === 1), n = Math.max(-1, ...il) + 1, est = []; for (let i = 0; i < n; i++) est.push(rnd() < chance ? cores[Math.floor(rnd() * cores.length)] : null);
  const c = q.c.slice(), f = q.f.slice(); for (let i = 0; i < f.length; i++) if (il[i] >= 0) { const e = est[il[i]]; if (e) { const t = cor(e); c[i * 3] = t[0]; c[i * 3 + 1] = t[1]; c[i * 3 + 2] = t[2]; f[i] = 3; } else { const t = cor('#1d2946'); c[i * 3] = t[0]; c[i * 3 + 1] = t[1]; c[i * 3 + 2] = t[2]; f[i] = 0; } } return { ...q, c, f };
}
const QUENTE = ['#ffcf78', '#ffc161', '#ffd999', '#ffb64f'], MISTO = [...QUENTE, '#9fc6ff'];
async function predio(id, letra, s, mapa, chance, dz = 0, cores = MISTO) {
  const l = pl.lotes[id]; let q = await k('building_' + letra + '_withoutBase'); if (mapa) q = trocar(q, parede(mapa)); q = janelas(q, chance, cores);
  const b = limites(q), esc = Array.isArray(s) ? s : [s, s, s]; por(q, l.x, ALT - 0.1 * esc[1], l.z + dz, 0, esc, { zona: ZONA[id] }); return { topo: ALT + (b[1][1] - 0.1) * esc[1], frente: l.z + dz + b[1][2] * esc[2], x: l.x, z: l.z + dz, l };
}
const no = (id, q, dx, y, dz, ry, s, o = {}) => { const l = pl.lotes[id]; por(q, l.x + dx, y, l.z + dz, ry || 0, s || 1, { zona: ZONA[id], ...o }); };

/* ---------- formas próprias ---------- */
const ESCURO = '#262b3d', LATAO = '#d9a441', PEDRA = '#c9cddb', MADEIRA = '#7a4a2b';
const arvore = (h, c1, c2) => juntar([[cil(0.05, 0.075, h * 0.5, 6, '#5a3b28')], [bola(h * 0.3, c1, 1), 0, h * 0.68, 0], [bola(h * 0.22, c2, 1), h * 0.18, h * 0.55, h * 0.08], [bola(h * 0.2, c1, 1), -h * 0.17, h * 0.56, -h * 0.05], [bola(h * 0.17, c2, 1), 0.02, h * 0.92, 0.02]]);
const estrela = (r, e, c) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, -Math.sin(a) * q); } return forma(new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: false }).translate(0, 0, -e / 2), c); };

/* ================= os lugares ================= */
async function montar() {
  let b;
  /* padaria: toldo verde vira laranja, croissant gigante no telhado */
  b = await predio('d1', 'A', 1.42, [[150, 185, '#8a3d1d'], [195, 225, '#e8b27a']], 0.8, -0.12, QUENTE);
  no('d1', trocar(await kn('food-kit/croissant'), (c) => c.map((x, i) => x * [1.25, 1.1, 0.9][i])), 0, b.topo + 0.42, 0.05, 0.0, 2.55, { rx: 1.0 }); luz(b.x, 0.62, b.frente + 0.28, '#ffb45a', 1.5, 1.9, ZONA.d1); luz(b.x, b.topo + 0.9, b.z + 0.5, '#ffb84d', 1.4, 2, ZONA.d1);
  /* hotel: três andares, azul-petróleo com creme, letreiro e marquise */
  b = await predio('d2', 'D', [1.24, 1.12, 1.2], [[140, 170, '#1f6f80'], [20, 45, '#e9d3a8']], 0.7);
  no('d2', juntar([[caixa(0.62, 0.06, 0.34, '#b3282d')], [caixa(0.04, 0.42, 0.04, LATAO), -0.27, -0.42, 0.13], [caixa(0.04, 0.42, 0.04, LATAO), 0.27, -0.42, 0.13]]), -0.66, 0.56, 0.93, 0, 1); no('d2', caixa(0.4, 0.02, 0.5, '#b3282d'), -0.66, ALT, 0.98, 0, 1, { contorno: false }); luz(b.x - 0.6, 0.48, b.frente + 0.25, '#ffcf8a', 1.4, 1.7, ZONA.d2); luz(b.x, b.topo + 0.6, b.z + 0.5, '#5fe3ff', 1.6, 2.2, ZONA.d2);
  no('d2', await k('watertower'), 0.55, b.topo, -0.35, 0, 0.85);
  /* teatro: marquise com lâmpadas, duas máscaras no alto */
  b = await predio('d3', 'E', [0.98, 1.0, 1.2], [[5, 30, '#6d2036'], [30, 48, '#c99a45'], [345, 360, '#c22730'], [0, 5, '#c22730']], 0.55);
  { const l = [[caixa(1.7, 0.16, 0.44, '#7a1428')], [caixa(1.78, 0.05, 0.5, LATAO), 0, 0.16, 0]]; for (let i = 0; i < 15; i++) l.push([bola(0.028, '#ffe7a0', 0, 3), -0.82 + i * 0.117, 0.08, 0.235]); no('d3', juntar(l), 0, 0.72, 1.0, 0, 1);
    const masc = (c, tr) => { const s = new THREE.Shape(); s.moveTo(-0.24, 0.24); s.quadraticCurveTo(0, 0.32, 0.24, 0.24); s.quadraticCurveTo(0.28, -0.1, 0, -0.32); s.quadraticCurveTo(-0.28, -0.1, -0.24, 0.24); const ol = (x) => { const h = new THREE.Path(); h.absellipse(x, 0.08, 0.06, 0.035, 0, Math.PI * 2); return h; }; s.holes.push(ol(-0.1), ol(0.1)); const bo = new THREE.Path(); const y = tr ? -0.17 : -0.09, d = tr ? 0.07 : -0.09; bo.moveTo(-0.12, y); bo.quadraticCurveTo(0, y + d, 0.12, y); bo.quadraticCurveTo(0, y + d * 1.9, -0.12, y); s.holes.push(bo); return forma(new THREE.ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }), c); };
    no('d3', masc('#fff3d8', false), -0.3, b.topo + 0.42, 0.15, 0.15, 1.35, { rz: 0.16 }); no('d3', masc('#ff5f8f', true), 0.36, b.topo + 0.4, 0.05, -0.15, 1.35, { rz: -0.16 }); no('d3', caixa(1.3, 0.05, 0.12, ESCURO), 0, b.topo, 0.05); }
  luz(b.x, 0.6, b.frente + 0.3, '#ffd98a', 1.9, 2, ZONA.d3); luz(b.x, b.topo + 0.4, b.z + 0.7, '#ff5f8f', 1.6, 2.2, ZONA.d3);
  /* banco: templo com colunas, frontão e moeda */
  { const F = '#d8d3c4', S = '#b9b4a6', l = [[caixa(1.86, 0.1, 1.7, S)], [caixa(1.74, 0.1, 1.58, F), 0, 0.1, 0], [caixa(1.5, 1.0, 1.05, '#cfc7b2'), 0, 0.2, -0.16], [caixa(1.78, 0.18, 1.5, F), 0, 1.2, 0], [caixa(1.86, 0.05, 1.58, S), 0, 1.38, 0]]; for (let i = 0; i < 4; i++) { const x = -0.66 + i * 0.44; l.push([cil(0.085, 0.1, 0.92, 10, '#efe9d8'), x, 0.24, 0.58], [caixa(0.27, 0.06, 0.27, F), x, 0.2, 0.58], [caixa(0.27, 0.06, 0.27, F), x, 1.14, 0.58]); }
    const tri = new THREE.Shape(); tri.moveTo(-0.93, 0); tri.lineTo(0.93, 0); tri.lineTo(0, 0.46); tri.closePath(); l.push([forma(new THREE.ExtrudeGeometry(tri, { depth: 1.5, bevelEnabled: false }).translate(0, 0, -0.75), (x, y, z, nx, ny) => cor(ny > 0.5 ? '#8f9bb0' : F)), 0, 1.43, 0]);
    l.push([caixa(0.42, 0.72, 0.05, '#5b3a22'), 0, 0.2, 0.38], [caixa(0.03, 0.66, 0.07, LATAO), 0, 0.22, 0.385]); for (const x of [-0.5, 0.5]) l.push([caixa(0.22, 0.5, 0.04, '#ffd27a', 3), x, 0.42, 0.38]); no('d5', juntar(l), 0, ALT, -0.12, 0, 1.02);
    const g = '#ffcf3f'; no('d5', juntar([[cil(0.36, 0.36, 0.1, 22, g), 0, 0, 0, 0, 1, Math.PI / 2], [cil(0.29, 0.29, 0.12, 22, '#e6a92a'), 0, 0, -0.01, 0, 1, Math.PI / 2], [caixa(0.06, 0.36, 0.14, '#fff0b8'), 0, -0.18, 0.05], [caixa(0.2, 0.05, 0.14, '#fff0b8'), 0, 0.09, 0.05], [caixa(0.2, 0.05, 0.14, '#fff0b8'), 0, -0.02, 0.05], [caixa(0.2, 0.05, 0.14, '#fff0b8'), 0, -0.13, 0.05]]), 0, 2.25, 0.25, 0, 1.1); const q = pl.lotes.d5; luz(q.x, 0.9, q.z + 0.72, '#ffd98a', 1.9, 2, ZONA.d5); luz(q.x, 2.4, q.z + 0.9, '#ffe066', 1.3, 2, ZONA.d5); }
  /* biblioteca: prédio roxo, livro aberto gigante */
  b = await predio('d7', 'B', [1.18, 1.22, 1.3], [[10, 40, '#5a3f86'], [195, 225, '#8a7350']], 0.75, -0.08, QUENTE);
  { const pag = (lado) => { const g = new THREE.BoxGeometry(0.66, 0.05, 0.86, 6, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + 0.33) / 0.66; p.setY(i, p.getY(i) + Math.sin(u * Math.PI) * 0.09 + u * 0.05); } g.computeVertexNormals(); g.translate(0.33, 0, 0); if (lado < 0) g.scale(-1, 1, 1); const q = g.toNonIndexed(); if (lado < 0) { const a = q.attributes.position.array; for (let i = 0; i < a.length; i += 9) for (let j = 0; j < 3; j++) { const t = a[i + 3 + j]; a[i + 3 + j] = a[i + 6 + j]; a[i + 6 + j] = t; } } q.computeVertexNormals(); return q; };
    const l = [[forma(pag(1), '#fff5dc')], [forma(pag(-1), '#fbeccb')], [caixa(1.42, 0.05, 0.94, '#8f3fd1'), 0, -0.075, 0]]; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) l.push([caixa(0.4, 0.012, 0.03, '#7b6a8f'), s * 0.34, 0.115, -0.28 + i * 0.13]); l.push([caixa(0.07, 0.02, 0.5, '#e0353d'), 0.1, 0.1, 0.42]); no('d7', juntar(l), 0, b.topo + 0.42, 0.08, 0, 1.12, { rx: 0.62 }); no('d7', caixa(0.1, 0.42, 0.1, ESCURO), 0, b.topo, -0.1); }
  luz(b.x, 0.55, b.frente + 0.3, '#ffc987', 1.4, 1.8, ZONA.d7); luz(b.x, b.topo + 0.9, b.z + 0.8, '#c79bff', 1.7, 2.2, ZONA.d7);
  /* clínica: branca, com cruz luminosa */
  b = await predio('cli', 'B', [1.18, 1.16, 1.3], [[10, 40, '#dfe9ee'], [195, 225, '#5fb39a']], 0.85, -0.08, ['#cfe8ff', '#e8f6ff', '#bfe0ff']);
  no('cli', juntar([[caixa(0.26, 0.8, 0.16, '#4dff9a', 3), 0, 0, 0], [caixa(0.8, 0.26, 0.16, '#4dff9a', 3), 0, 0.27, 0], [caixa(0.1, 0.2, 0.1, ESCURO), 0, -0.18, 0]]), 0, b.topo + 0.18, 0.1, 0, 0.95); luz(b.x, b.topo + 0.6, b.z + 0.7, '#4dff9a', 2.4, 2.6, ZONA.cli); luz(b.x, 0.6, b.frente + 0.3, '#dff3ff', 1.4, 1.8, ZONA.cli);
  /* restaurante: toldo, mesinhas e pizza gigante */
  b = await predio('d8', 'G', [0.98, 0.8, 1.2], [[5, 30, '#c9502f'], [140, 185, '#e3b04b'], [195, 225, '#a3231f']], 0.7, -0.12, QUENTE);
  no('d8', await kn('food-kit/pizza'), 0, b.topo + 0.44, 0.05, 0, 2.55, { rx: 1.0 }); no('d8', juntar([[caixa(0.06, 0.6, 0.06, ESCURO), -0.3], [caixa(0.06, 0.6, 0.06, ESCURO), 0.3]]), 0, b.topo, -0.12);
  for (const [x, z] of [[-0.75, 0.92], [0.05, 0.98]]) no('d8', juntar([[cil(0.13, 0.13, 0.02, 10, '#fff'), 0, 0.17, 0], [cil(0.015, 0.015, 0.17, 5, ESCURO)], [cil(0.05, 0.05, 0.1, 8, '#e0353d'), 0.2, 0, 0], [cil(0.05, 0.05, 0.1, 8, '#e0353d'), -0.2, 0, 0]]), x, ALT, z); luz(b.x, 0.6, b.frente + 0.25, '#ffb060', 1.9, 2, ZONA.d8); luz(b.x, b.topo + 0.8, b.z + 0.7, '#ff8a4d', 1.7, 2.2, ZONA.d8);
  /* delegacia: azul, estrela e sirenes; viatura na porta */
  b = await predio('pol', 'D', [1.14, 0.84, 1.26], [[140, 170, '#2b4d8f'], [20, 45, '#8fa6cf']], 0.75, -0.08);
  no('pol', estrela(0.44, 0.12, '#ffd24a'), 0, b.topo + 0.52, 0.3, 0, 1); no('pol', caixa(0.08, 0.3, 0.08, ESCURO), 0, b.topo, 0.3); for (const s of [-1, 1]) no('pol', juntar([[cil(0.1, 0.12, 0.05, 10, ESCURO)], [cil(0.08, 0.09, 0.13, 10, s < 0 ? '#ff4040' : '#3f8cff', 3), 0, 0.05, 0]]), s * 0.62, b.topo, 0.3); luz(b.x, b.topo + 0.5, b.z + 0.9, '#6fb0ff', 1.9, 2.4, ZONA.pol); luz(b.x, 0.6, b.frente + 0.3, '#dfeaff', 1.4, 1.8, ZONA.pol);
  /* praça: fonte, árvores, bancos, coreto de jornal */
  { const A = '#3f8f5a', B = '#2f7350'; for (const [x, z, h] of [[-0.82, -0.8, 1.25], [0.84, -0.82, 1.4], [-0.86, 0.5, 1.05], [0.88, 0.42, 1.1], [0.05, -0.95, 1.1]]) no('p', arvore(h, A, B), x, ALT, z, x * 3);
    no('p', juntar([[cil(0.52, 0.56, 0.16, 16, PEDRA)], [cil(0.45, 0.45, 0.03, 16, '#46c8e8', 3), 0, 0.145, 0], [cil(0.07, 0.11, 0.42, 8, PEDRA), 0, 0.1, 0], [cil(0.26, 0.1, 0.1, 12, PEDRA), 0, 0.46, 0], [cil(0.22, 0.22, 0.02, 12, '#8ff0ff', 3), 0, 0.555, 0], [bola(0.07, PEDRA, 1), 0, 0.63, 0]]), 0, ALT, -0.12, 0, 1.12);
    for (const [x, z, r] of [[-0.55, 0.62, 0], [0.55, 0.62, 0], [-0.8, -0.15, Math.PI / 2], [0.8, -0.15, -Math.PI / 2]]) no('p', trocar(await k('bench'), (c) => c), x, ALT, z, r, 1.5); const q = pl.lotes.p; luz(q.x, 0.75, q.z, '#6fe6ff', 1.7, 2.1, ZONA.p); luz(q.x, 1.5, q.z + 0.6, '#7dffd0', 1.1, 2.2, ZONA.p); }
  /* cenário: dois prédios de moradia e um estacionamento com outdoor */
  b = await predio('ap1', 'F', [0.98, 1.1, 1.2], null, 0.5); no('ap1', await k('watertower'), -0.5, b.topo, -0.1, 0, 1); no('ap1', caixa(0.3, 0.22, 0.3, '#7c879b'), 0.4, b.topo, 0.1);
  b = await predio('ap2', 'G', [0.98, 0.94, 1.2], [[5, 30, '#4d6b8f'], [140, 185, '#a4583c'], [195, 225, '#d3a052']], 0.5); no('ap2', juntar([[caixa(0.26, 0.18, 0.26, '#7c879b')], [caixa(0.02, 0.6, 0.02, ESCURO), 0.5, 0, 0], [caixa(0.24, 0.02, 0.02, ESCURO), 0.5, 0.5, 0], [caixa(0.16, 0.02, 0.02, ESCURO), 0.5, 0.4, 0]]), -0.3, b.topo, 0);
  { const cs = ['car_sedan', 'car_hatchback', 'car_stationwagon', 'car_taxi'], vg = [[-0.72, -0.45], [-0.24, -0.45], [0.72, -0.45], [-0.48, 0.55], [0.48, 0.55]]; for (let i = 0; i < vg.length; i++) no('est', trocar(await k(cs[i % 4]), (c) => c), vg[i][0], ALT + 0.06, vg[i][1], i < 3 ? 0 : Math.PI, 1.02); no('est', juntar([[caixa(0.07, 1.05, 0.07, ESCURO), -0.5], [caixa(0.07, 1.05, 0.07, ESCURO), 0.5], [caixa(1.7, 0.72, 0.09, '#1a1240'), 0, 1.0, 0], [caixa(1.78, 0.05, 0.13, LATAO), 0, 0.96, 0], [caixa(1.78, 0.05, 0.13, LATAO), 0, 1.72, 0]]), 0, ALT, -0.96); const q = pl.lotes.est; luz(q.x, 1.4, q.z - 0.5, '#ffc22e', 1.3, 2, ZONA.est); luz(q.x, 0.9, q.z + 0.1, '#ffd9a0', 1.0, 2, ZONA.est); }
  /* mobiliário da rua */
  const poste = await k('streetlight'), hid = await k('firehydrant'), sem = await k('trafficlight_B'), mato = await k('bush'), cac = await k('dumpster'), lixo = await k('trash_A'), cx = await k('box_A');
  for (let c = 0; c < pl.col; c++) for (let l = 0; l < pl.lin; l++) { const X = (c + 0.5) * P, Z = (l + 0.5) * P; for (const [sx, sz] of [[-1, 1], [1, -1]]) { const x = X + sx * (L2 - 0.12), z = Z + sz * (L2 - 0.12), ry = sx < 0 ? Math.PI / 2 : -Math.PI / 2; por(brilhoPoste(poste), x, ALT, z, ry, 1.35); const dx = Math.sin(ry) * -0.3, dz = Math.cos(ry) * -0.3; luz(x + dx * 0 + (sx < 0 ? 0 : 0), 1.2, z + (sz > 0 ? 0.26 : -0.26), '#ffb35c', 2.3, 2.5); } }
  const id = Object.keys(pl.lotes); for (const l of id) { if (l === 'p' || l === 'est') continue; no(l, hid, 0.98, ALT, 0.92, 0, 1, { zona: 0 }); no(l, mato, -0.98, ALT, -0.2 + rnd() * 0.5, 0, 0.9); no(l, mato, 0.99, ALT, 0.1 - rnd() * 0.6, 1, 0.8); no(l, cac, 0.55, ALT, -0.98, 0, 0.8); no(l, lixo, -0.2, ALT, -1.0, 0, 1); no(l, cx, 0.1, ALT, -0.99, 0.4, 1); }
  for (const [c, l] of deitada ? [[1, 1], [2, 1], [3, 2], [2, 2]] : [[1, 1], [2, 2], [1, 3], [2, 1]]) por(sem, c * P + 0.68, ALT, l * P + 0.68, Math.PI * 0.75, 1.35);
}
const brilhoPoste = (q) => ({ ...q, f: q.f.map((f) => (f === 2 ? 3 : 0)), c: q.c.map((x, i) => (q.f[Math.floor(i / 3)] === 2 ? cor('#ffe2a8')[i % 3] * 1.0 : x * 0.75)) });

/* ================= chão: pintura em SVG ================= */
const BORDA = 0.62, X0 = -RUAm() - BORDA, Z0 = -RUAm() - BORDA, LG = pl.larg + 2 * (RUAm() + BORDA), PF = pl.prof + 2 * (RUAm() + BORDA), PX = rapido ? 52 : 88;
function RUAm() { return Planta.RUA / 2; }
async function chao() {
  const W = Math.round(LG * PX), H = Math.round(PF * PX), px = (x) => ((x - X0) * PX).toFixed(1), pz = (z) => ((z - Z0) * PX).toFixed(1), u = (v) => (v * PX).toFixed(1); let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">`;
  const R = (x, z, w, h, f, o = '') => (s += `<rect x="${px(x)}" y="${pz(z)}" width="${u(w)}" height="${u(h)}" fill="${f}" ${o}/>`);
  s += `<defs><filter id="ru"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .16 0"/></filter><filter id="ma"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 .02  0 0 0 0 .03  0 0 0 0 .08  0 0 0 1.5 -.62"/></filter><pattern id="cal" width="${u(0.5)}" height="${u(0.34)}" patternUnits="userSpaceOnUse"><rect width="100%" height="100%" fill="#e9e6dc"/><path d="M0 ${u(0.085)}c${u(0.125)} ${u(-0.12)} ${u(0.125)} ${u(-0.12)} ${u(0.25)} 0s${u(0.125)} ${u(0.12)} ${u(0.25)} 0v${u(0.15)}c${u(-0.125)} ${u(0.12)} ${u(-0.125)} ${u(0.12)} ${u(-0.25)} 0s${u(-0.125)} ${u(-0.12)} ${u(-0.25)} 0z" fill="#33364a"/></pattern></defs>`;
  s += `<rect width="${W}" height="${H}" fill="#3c4152"/>`; R(X0, Z0, LG, PF, '#8a90a6'); R(X0 + BORDA, Z0 + BORDA, LG - 2 * BORDA, PF - 2 * BORDA, '#3a3f50', `rx="${u(0.2)}"`);
  const FA = '#e9b949', BR = '#dfe4ee';
  /* faixas centrais e de pedestre */
  for (let l = 0; l <= pl.lin; l++) for (let c = 0; c < pl.col; c++) for (let i = 0; i < 5; i++) R(c * P + 0.98 + i * 0.31, l * P - 0.018, 0.17, 0.036, FA);
  for (let c = 0; c <= pl.col; c++) for (let l = 0; l < pl.lin; l++) for (let i = 0; i < 5; i++) R(c * P - 0.018, l * P + 0.98 + i * 0.31, 0.036, 0.17, FA);
  for (let c = 0; c <= pl.col; c++) for (let l = 0; l <= pl.lin; l++) { const X = c * P, Z = l * P; for (let i = 0; i < 6; i++) { const o = -0.46 + i * 0.165; if (c < pl.col) R(X + 0.64, Z + o, 0.2, 0.09, BR); if (c > 0) R(X - 0.84, Z + o, 0.2, 0.09, BR); if (l < pl.lin) R(X + o, Z + 0.64, 0.09, 0.2, BR); if (l > 0) R(X + o, Z - 0.84, 0.09, 0.2, BR); } }
  /* bueiros comuns e remendos */
  for (let i = 0; i < 16; i++) { const v = rnd() < 0.5, x = v ? Math.floor(rnd() * (pl.col + 1)) * P + (rnd() - 0.5) * 0.6 : rnd() * pl.larg, z = v ? rnd() * pl.prof : Math.floor(rnd() * (pl.lin + 1)) * P + (rnd() - 0.5) * 0.6; s += `<circle cx="${px(x)}" cy="${pz(z)}" r="${u(0.075)}" fill="#2b2f3d" stroke="#525870" stroke-width="${u(0.014)}"/>`; }
  /* calçadas */
  for (const id of Object.keys(pl.lotes)) { const q = pl.lotes[id], x = q.x - L2, z = q.z - L2, w = 2 * L2; R(x - 0.05, z - 0.05, w + 0.1, w + 0.1, '#c3c8d6', `rx="${u(0.16)}"`); R(x, z, w, w, id === 'p' ? 'url(#cal)' : id === 'est' ? '#474c5e' : '#8f95aa', `rx="${u(0.13)}"`); if (id !== 'p' && id !== 'est') { for (let i = 1; i < 6; i++) { R(x + (w * i) / 6 - 0.006, z, 0.012, w, '#767c92'); R(x, z + (w * i) / 6 - 0.006, w, 0.012, '#767c92'); } } if (id === 'p') { s += `<circle cx="${px(q.x)}" cy="${pz(q.z - 0.12)}" r="${u(0.78)}" fill="#cfcabb" stroke="#33364a" stroke-width="${u(0.03)}"/>`; for (const [a, b, e, f] of [[-1, -1, 0.72, 0.62], [0.28, -1, 0.72, 0.62], [-1, 0.38, 0.32, 0.34], [0.7, 0.3, 0.32, 0.34]]) R(q.x + a * 1.0, q.z + b * 1.0, e, f, '#3f8f57', `rx="${u(0.12)}" opacity=".95"`); } if (id === 'est') for (let i = 0; i < 5; i++) { R(q.x - 0.97 + i * 0.48, q.z - 0.95, 0.025, 0.78, BR); if (i < 4) R(q.x - 0.73 + i * 0.48, q.z + 0.25, 0.025, 0.72, BR); } }
  s += `<rect width="${W}" height="${H}" filter="url(#ma)"/><rect width="${W}" height="${H}" filter="url(#ru)"/></svg>`;
  const { data } = await sharp(Buffer.from(s)).removeAlpha().raw().toBuffer({ resolveWithObject: true }); return { W, H, data };
}

/* ================= luz ================= */
const LUA = new THREE.Vector3(-0.55, 0.78, 0.5).normalize(), C_LUA = [0.34, 0.47, 0.98].map((x) => x * 0.95), C_CEU = [0.16, 0.22, 0.52], C_BAIXO = [0.045, 0.05, 0.11];
let bvh, dirs = []; for (let i = 0; i < 28; i++) { const u = (i + 0.5) / 28, r = Math.sqrt(u), a = i * 2.39996; dirs.push([r * Math.cos(a), Math.sqrt(1 - u), r * Math.sin(a)]); }
const raio = new THREE.Ray(); const tapa = (o, d, max) => { raio.origin.copy(o); raio.direction.copy(d); const h = bvh.raycastFirst(raio, THREE.DoubleSide); return h && h.distance < max; };
const t1 = new THREE.Vector3(), t2 = new THREE.Vector3(), o = new THREE.Vector3(), d = new THREE.Vector3(), nn = new THREE.Vector3();
function iluminar(x, y, z, nx, ny, nz, nAO) {
  nn.set(nx, ny, nz); o.set(x + nx * 0.012, y + ny * 0.012, z + nz * 0.012); t1.set(Math.abs(ny) > 0.9 ? 1 : 0, Math.abs(ny) > 0.9 ? 0 : 1, 0).cross(nn).normalize(); t2.crossVectors(nn, t1); let ab = 0; const N = nAO || 28, passo = Math.max(1, Math.floor(28 / N)); let c = 0, ceu = [0, 0, 0];
  for (let i = 0; i < 28; i += passo) { const q = dirs[i]; d.set(t1.x * q[0] + nx * q[1] + t2.x * q[2], t1.y * q[0] + ny * q[1] + t2.y * q[2], t1.z * q[0] + nz * q[1] + t2.z * q[2]); c++; if (tapa(o, d, 3.2)) { ab++; for (let j = 0; j < 3; j++) ceu[j] += C_BAIXO[j] * 0.35; } else { const h = Math.max(0, d.y * 0.5 + 0.5); for (let j = 0; j < 3; j++) ceu[j] += C_BAIXO[j] + (C_CEU[j] - C_BAIXO[j]) * h; } }
  const A = ceu.map((v) => v / c); const nl = nn.dot(LUA); if (nl > 0 && !tapa(o, LUA, 30)) for (let j = 0; j < 3; j++) A[j] += C_LUA[j] * nl;
  const Bz = [0.012, 0.01, 0.012]; for (const l of luzes) { d.copy(l.p).sub(o); const D = d.length(); if (D > l.r) continue; d.divideScalar(D); const q = nn.dot(d); if (q <= 0.0) continue; if (D > 0.16 && tapa(o, d, D - 0.13)) continue; const w = 1 - (D / l.r) ** 2, a = (l.f * q * w * w) / (0.35 + D * D * 1.1); for (let j = 0; j < 3; j++) Bz[j] += l.c[j] * a; }
  return [A, Bz, 1 - ab / c];
}
const cod = (v) => Math.max(0, Math.min(255, Math.round(255 * Math.sqrt(Math.max(0, v)))));

/* ================= gravação ================= */
await montar();
const tudo = juntar(cena.map((e) => [e.q])), geo = new THREE.BufferGeometry();
{ /* o chão entra no cálculo como sombra e rebate */ const g = []; const bx = (x, z, w, h, y) => { const a = [x, y, z], b = [x + w, y, z], c = [x + w, y, z + h], e = [x, y, z + h]; g.push(...a, ...e, ...b, ...b, ...e, ...c); }; bx(X0, Z0, LG, PF, 0); for (const id in pl.lotes) { const q = pl.lotes[id]; bx(q.x - L2, q.z - L2, 2 * L2, 2 * L2, ALT); } geo.setAttribute('position', new THREE.Float32BufferAttribute([...tudo.p, ...g], 3)); }
bvh = new MeshBVH(geo); console.time('luz');
const pos = [], cA = [], cB = [], zon = [], idx = [], mapa = new Map(), luzC = new Map(); let tri0 = 0;
for (const e of cena) { const q = picar(e.q, rapido ? 0.6 : e.L); tri0 += q.f.length / 3; for (let i = 0; i < q.f.length; i++) { const p = q.p.slice(i * 3, i * 3 + 3), n = q.n.slice(i * 3, i * 3 + 3), a = q.c.slice(i * 3, i * 3 + 3), kl = p.map((x) => Math.round(x * 200)).join() + '|' + n.map((x) => Math.round(x * 12)).join(); let L = luzC.get(kl); if (!L) { L = iluminar(p[0], p[1], p[2], n[0], n[1], n[2], rapido ? 7 : 28); luzC.set(kl, L); }
  const em = q.f[i] === 3, A = a.map((x, j) => cod(em ? x * 0.06 : x * L[0][j] * 1.55)), B = a.map((x, j) => cod(em ? x * 1.0 : x * L[1][j])), kk = p.map((x) => Math.round(x * 1000)).join() + A.join() + B.join() + e.zona; let id = mapa.get(kk); if (id == null) { id = pos.length / 3; mapa.set(kk, id); pos.push(...p); cA.push(...A); cB.push(...B); zon.push(e.zona); } idx.push(id); } }
/* contorno */
const cp = [], cn = [], ci = [], cz = []; for (const e of cena) { if (!e.contorno) continue; const h = casca(e.q), b = cp.length / 3; cp.push(...h.pos); cn.push(...h.nor); h.idx.forEach((x) => ci.push(b + x)); for (let i = 0; i < h.pos.length / 3; i++) cz.push(e.zona); }
console.timeEnd('luz'); console.log('triângulos', tri0, 'vértices', pos.length / 3, 'contorno', cp.length / 3, ci.length / 3, 'luzes', luzes.length);
/* chão iluminado */
const C = await chao(), esc = rapido ? 4 : 2, lw = Math.ceil(C.W / esc), lh = Math.ceil(C.H / esc), lA = Buffer.alloc(lw * lh * 3), lB = Buffer.alloc(lw * lh * 3); console.time('chão');
for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) { const x = X0 + ((i + 0.5) * esc) / PX, z = Z0 + ((j + 0.5) * esc) / PX; let y = 0; for (const id in pl.lotes) { const q = pl.lotes[id]; if (Math.abs(x - q.x) < L2 + 0.03 && Math.abs(z - q.z) < L2 + 0.03) { y = ALT; break; } } const L = iluminar(x, y, z, 0, 1, 0, rapido ? 5 : 14), q = (j * lw + i) * 3; for (let h = 0; h < 3; h++) { lA[q + h] = cod(L[0][h] * 0.62); lB[q + h] = cod(L[1][h] * 0.36); } }
console.timeEnd('chão');
const sobe = (b) => sharp(b, { raw: { width: lw, height: lh, channels: 3 } }).blur(rapido ? 1 : 1.1).resize(C.W, C.H, { kernel: 'cubic', fit: 'fill' }).raw().toBuffer(), gA = await sobe(lA), gB = await sobe(lB), fA = Buffer.alloc(C.W * C.H * 3), fB = Buffer.alloc(C.W * C.H * 3), LI = Array.from({ length: 256 }, (_, i) => Math.pow(i / 255, 2.2));
for (let i = 0; i < fA.length; i++) { const al = LI[C.data[i]]; const a = gA[i] / 255, b = gB[i] / 255; fA[i] = cod(((al * a * a) / 0.62) * 1.55); fB[i] = cod((al * b * b) / 0.36); }
await sharp(fA, { raw: { width: C.W, height: C.H, channels: 3 } }).webp({ quality: 80 }).toFile(OUT + nome + '_a.webp'); await sharp(fB, { raw: { width: C.W, height: C.H, channels: 3 } }).webp({ quality: 80 }).toFile(OUT + nome + '_b.webp');
/* arquivo: cabeçalho JSON + blocos alinhados em 4 bytes */
const partes = [], cab = { x0: X0, z0: Z0, lg: LG, pf: PF, alt: ALT, blocos: {} }; let off = 0; const bloco = (n2, arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), pad = (4 - (b.length % 4)) % 4; cab.blocos[n2] = [off, arr.length, arr.constructor.name]; partes.push(b, Buffer.alloc(pad)); off += b.length + pad; };
const I16 = (a) => Int16Array.from(a, (x) => Math.round(x * 1000)), I8 = (a) => Int8Array.from(a, (x) => Math.max(-127, Math.min(127, Math.round(x * 64))));
bloco('pos', I16(pos)); bloco('ca', Uint8Array.from(cA)); bloco('cb', Uint8Array.from(cB)); bloco('zona', Uint8Array.from(zon)); bloco('idx', Uint32Array.from(idx)); bloco('cpos', I16(cp)); bloco('cnor', I8(cn)); bloco('czona', Uint8Array.from(cz)); bloco('cidx', Uint32Array.from(ci));
cab.luzes = luzes.map((l) => [l.p.x, l.p.y, l.p.z, ...l.c.map((v) => +v.toFixed(3)), l.f, l.zona].map((v) => +v.toFixed(3))); const js = Buffer.from(JSON.stringify(cab)), hd = Buffer.alloc(8); hd.write('CIDA'); const jp = (4 - (js.length % 4)) % 4; hd.writeUInt32LE(js.length + jp, 4); fs.writeFileSync(OUT + nome + '.bin.gz', zlib.gzipSync(Buffer.concat([hd, js, Buffer.alloc(jp, 32), ...partes]), { level: 9 }));
for (const f of fs.readdirSync(OUT)) if (f.startsWith(nome)) console.log(f, (fs.statSync(OUT + f).size / 1024).toFixed(0) + 'KB');
