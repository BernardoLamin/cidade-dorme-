/* leitura dos modelos livres e formas feitas à mão, tudo em triângulos soltos com cor por vértice */
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import sharp from 'sharp'; import * as THREE from 'three'; import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
export const M = '/home/claude/modelos/', K = 'cidade/addons/kaykit_city_builder_bits/Assets/gltf/', T = 'tge-assets/packs/';
export const lin = (s) => (s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4));
export const cor = (h) => { const n = parseInt(h.slice(1), 16); return [lin((n >> 16) / 255), lin(((n >> 8) & 255) / 255), lin((n & 255) / 255)]; };
export const hexDe = (c) => '#' + c.map((x) => Math.round(255 * (x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055)).toString(16).padStart(2, '0')).join('');
const cache = {};
/* devolve {p, n, c, f, j}: posições, normais, cores lineares, marca por vértice (1 = vidro) e junta (bonecos) */
export async function carregar(arq) {
  if (cache[arq]) return cache[arq];
  const d = await io.read(M + arq), r = d.getRoot(), out = { p: [], n: [], c: [], f: [], j: [], nos: {}, anims: [] }, tex = new Map();
  for (const t of r.listTextures()) { const im = await sharp(Buffer.from(t.getImage())).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); tex.set(t, im); }
  const kaykit = arq.startsWith('cidade');
  for (const no of r.listNodes()) {
    const me = no.getMesh(); if (!me) continue; const skin = no.getSkin(), W = new THREE.Matrix4().fromArray(no.getWorldMatrix()), N = new THREE.Matrix3().getNormalMatrix(W);
    for (const pr of me.listPrimitives()) {
      const P = pr.getAttribute('POSITION'), No = pr.getAttribute('NORMAL'), UV = pr.getAttribute('TEXCOORD_0'), CV = pr.getAttribute('COLOR_0'), J = pr.getAttribute('JOINTS_0'), WE = pr.getAttribute('WEIGHTS_0'), ix = pr.getIndices(), mat = pr.getMaterial(), bf = mat ? mat.getBaseColorFactor() : [1, 1, 1, 1], im = mat && mat.getBaseColorTexture() && tex.get(mat.getBaseColorTexture());
      const n = ix ? ix.getCount() : P.getCount(), v = new THREE.Vector3(), e = [];
      for (let i = 0; i < n; i++) {
        const k = ix ? ix.getScalar(i) : i; v.fromArray(P.getElement(k, e)); if (!skin) v.applyMatrix4(W); out.p.push(v.x, v.y, v.z);
        v.fromArray(No.getElement(k, e)); if (!skin) v.applyMatrix3(N); v.normalize(); out.n.push(v.x, v.y, v.z);
        let c = [bf[0], bf[1], bf[2]], f = 0;
        if (im && UV) { const u = UV.getElement(k, []), x = Math.min(im.info.width - 1, Math.max(0, Math.floor((u[0] - Math.floor(u[0])) * im.info.width))), y = Math.min(im.info.height - 1, Math.max(0, Math.floor((u[1] - Math.floor(u[1])) * im.info.height))), o = (y * im.info.width + x) * 4; c = [lin(im.data[o] / 255) * c[0], lin(im.data[o + 1] / 255) * c[1], lin(im.data[o + 2] / 255) * c[2]]; if (kaykit && u[1] > 0.75 && u[0] < 0.25) f = 1; else if (kaykit && u[1] > 0.75 && u[0] < 0.375) f = 2; }
        if (CV) { const q = CV.getElement(k, []); c = c.map((x, i2) => x * q[i2]); }
        out.c.push(c[0], c[1], c[2]); out.f.push(f);
        if (J) { const a = J.getElement(k, []), w = WE.getElement(k, []), m = w.indexOf(Math.max(...w)); out.j.push(skin.listJoints()[a[m]].getName()); } else out.j.push('');
      }
    }
  }
  for (const no of r.listNodes()) out.nos[no.getName()] = { t: no.getTranslation(), r: no.getRotation(), s: no.getScale(), pai: no.getParentNode()?.getName() || '' };
  out.raiz = r; cache[arq] = out; return out;
}
/* geometria do three com uma cor só (ou função de cor) vira peça */
export function forma(geo, c, f) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = Array.from(g.attributes.position.array), n = Array.from(g.attributes.normal.array), k = p.length / 3, cc = [], ff = [];
  for (let i = 0; i < k; i++) { const q = typeof c === 'function' ? c(p[i * 3], p[i * 3 + 1], p[i * 3 + 2], n[i * 3], n[i * 3 + 1], n[i * 3 + 2]) : typeof c === 'string' ? cor(c) : c; cc.push(...q); ff.push(f || 0); }
  return { p, n, c: cc, f: ff, j: ff.map(() => '') };
}
export const caixa = (w, h, d, c, f) => forma(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), c, f);
export const cil = (r1, r2, h, s, c, f) => forma(new THREE.CylinderGeometry(r1, r2, h, s).translate(0, h / 2, 0), c, f);
export const bola = (r, c, det, f) => forma(new THREE.IcosahedronGeometry(r, det || 0), c, f);
/* junta peças já posicionadas: [[peça, x, y, z, ry, escala(num ou [x,y,z]), rx, rz], ...] */
export function juntar(l) {
  const o = { p: [], n: [], c: [], f: [], j: [] };
  for (const [q, x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0] of l) { const e = Array.isArray(s) ? s : [s, s, s], m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(...e)), N = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3();
    for (let i = 0; i < q.p.length; i += 3) { v.set(q.p[i], q.p[i + 1], q.p[i + 2]).applyMatrix4(m); o.p.push(v.x, v.y, v.z); v.set(q.n[i], q.n[i + 1], q.n[i + 2]).applyMatrix3(N).normalize(); o.n.push(v.x, v.y, v.z); o.c.push(q.c[i], q.c[i + 1], q.c[i + 2]); o.f.push(q.f[i / 3]); o.j.push(q.j ? q.j[i / 3] : ''); } }
  return o;
}
export const trocar = (q, fn) => { const c = []; for (let i = 0; i < q.c.length; i += 3) c.push(...fn([q.c[i], q.c[i + 1], q.c[i + 2]], q.f[i / 3])); return { ...q, c }; };
export const brilho = (q, f) => ({ ...q, f: q.f.map(() => f) });
export function limites(q) { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < q.p.length; i++) { a[i % 3] = Math.min(a[i % 3], q.p[i]); b[i % 3] = Math.max(b[i % 3], q.p[i]); } return [a, b]; }
/* divide triângulos compridos, para a luz ter onde pousar */
export function picar(q, L) {
  const o = { p: [], n: [], c: [], f: [], j: [] }, L2 = L * L;
  const V = (i) => ({ p: q.p.slice(i * 3, i * 3 + 3), n: q.n.slice(i * 3, i * 3 + 3), c: q.c.slice(i * 3, i * 3 + 3), f: q.f[i], j: q.j ? q.j[i] : '' });
  const meio = (a, b) => ({ p: a.p.map((x, i) => (x + b.p[i]) / 2), n: a.n.map((x, i) => (x + b.n[i]) / 2), c: a.c.map((x, i) => (x + b.c[i]) / 2), f: a.f, j: a.j });
  const d2 = (a, b) => (a.p[0] - b.p[0]) ** 2 + (a.p[1] - b.p[1]) ** 2 + (a.p[2] - b.p[2]) ** 2;
  const vai = (a, b, c, k) => { const x = d2(a, b), y = d2(b, c), z = d2(c, a), m = Math.max(x, y, z); if (m <= L2 || k > 9) { for (const v of [a, b, c]) { o.p.push(...v.p); o.n.push(...v.n); o.c.push(...v.c); o.f.push(v.f); o.j.push(v.j); } return; }
    if (m === x) { const e = meio(a, b); vai(a, e, c, k + 1); vai(e, b, c, k + 1); } else if (m === y) { const e = meio(b, c); vai(a, b, e, k + 1); vai(a, e, c, k + 1); } else { const e = meio(c, a); vai(a, b, e, k + 1); vai(e, b, c, k + 1); } };
  for (let i = 0; i < q.f.length; i += 3) vai(V(i), V(i + 1), V(i + 2), 0); return o;
}
/* ilhas de triângulos ligados por posição: para acender janela por janela */
export function ilhas(q, filtro) {
  const pai = new Map(), k = (i) => q.p.slice(i * 3, i * 3 + 3).map((x) => x.toFixed(3)).join(); const acha = (a) => { while (pai.get(a) !== a) { pai.set(a, pai.get(pai.get(a))); a = pai.get(a); } return a; };
  for (let i = 0; i < q.f.length; i += 3) { if (!filtro(q.f[i])) continue; const v = [k(i), k(i + 1), k(i + 2)]; v.forEach((a) => { if (!pai.has(a)) pai.set(a, a); }); pai.set(acha(v[0]), acha(v[1])); pai.set(acha(v[1]), acha(v[2])); }
  const r = new Array(q.f.length).fill(-1), n = new Map(); for (let i = 0; i < q.f.length; i++) if (filtro(q.f[i])) { const a = acha(k(i)); if (!n.has(a)) n.set(a, n.size); r[i] = n.get(a); } return r;
}
/* contorno: vértices soldados por posição, com normal suave, para inflar e pintar de preto */
export function casca(q, grupo) {
  const m = new Map(), pos = [], nor = [], idx = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < q.p.length; i += 9) { a.fromArray(q.p, i); b.fromArray(q.p, i + 3); c.fromArray(q.p, i + 6); const fn = b.clone().sub(a).cross(c.clone().sub(a)); if (fn.lengthSq() < 1e-14) continue; fn.normalize(); const t = [];
    for (let j = 0; j < 3; j++) { const o = i + j * 3, k = q.p.slice(o, o + 3).map((x) => Math.round(x * 400)).join(); let id = m.get(k); if (id == null) { id = pos.length / 3; m.set(k, id); pos.push(q.p[o], q.p[o + 1], q.p[o + 2]); nor.push([]); } if (!nor[id].some((n) => n.dot(fn) > 0.98)) nor[id].push(fn); t.push(id); } if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) idx.push(t[0], t[2], t[1]); }
  return { pos, nor: nor.flatMap((l) => { const s = l.reduce((x, y) => x.add(y), new THREE.Vector3()); if (s.lengthSq() < 1e-6) s.copy(l[0] || new THREE.Vector3(0, 1, 0)); s.normalize(); /* compensa cantos vivos */ const k = Math.min(1.9, 1 / Math.max(0.35, Math.min(...l.map((n) => n.dot(s))))); return [s.x * k, s.y * k, s.z * k]; }), idx, grupo };
}
export { THREE, sharp, mergeGeometries };
