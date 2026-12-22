/* bonecos, carros, armas e pistas: malhas da forja + animação por juntas */
import { BufferGeometry, BufferAttribute, Mesh, Object3D, Group, Quaternion } from 'three';
import { matSolto, matTraco, baixarGz } from './nucleo.js';
const T = { I2: Int16Array, I1: Int8Array, U1: Uint8Array, U2: Uint16Array };
export async function abrirPecas(url) {
  const ab = await baixarGz(url), n = new DataView(ab).getUint32(4, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 8, n))), b0 = 8 + n, G = {};
  const v = (d) => new T[d[2]](ab, b0 + d[0], d[1]), f = (d, k) => Float32Array.from(v(d), (x) => x / k);
  for (const k in cab.malhas) { const m = cab.malhas[k], g = new BufferGeometry(), h = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(f(m.p, 8000), 3)); g.setAttribute('normal', new BufferAttribute(v(m.n), 3, true)); g.setAttribute('cor', new BufferAttribute(v(m.c), 3, true)); g.setIndex(new BufferAttribute(v(m.i), 1)); h.setAttribute('position', new BufferAttribute(f(m.hp, 8000), 3)); h.setAttribute('suave', new BufferAttribute(f(m.hn, 64), 3)); h.setIndex(new BufferAttribute(v(m.hi), 1)); g.computeBoundingSphere(); h.boundingSphere = g.boundingSphere.clone(); h.boundingSphere.radius *= 1.2; G[k] = { g, h }; }
  return { G, clipes: cab.clipes, juntas: cab.juntas };
}
/* objeto simples com contorno */
export function objeto(P, nome, mat) { const o = new Group(), q = P.G[nome]; o.add(new Mesh(q.g, mat)); o.add(new Mesh(q.h, matTraco())); return o; }
const PAI = { root: '', 'leg-left': 'root', 'leg-right': 'root', torso: 'root', 'arm-left': 'torso', 'arm-right': 'torso', head: 'torso' }, JT = Object.keys(PAI), qa = new Quaternion(), qb = new Quaternion();
export class Boneco {
  constructor(P, id, cid, o = {}) {
    this.P = P; this.id = id; this.g = new Group(); this.corpo = new Group(); this.g.add(this.corpo); this.mat = o.mats ? o.mats.corpo : matSolto(cid); const tr = o.mats ? o.mats.traco : matTraco(); this.j = {}; this.base = null; this.r = {};
    for (const n of JT) { const w = P.juntas[n], p = PAI[n] ? P.juntas[PAI[n]] : [0, 0, 0], ob = new Object3D(); ob.position.set(w[0] - p[0], w[1] - p[1], w[2] - p[2]); this.r[n] = { t: ob.position.clone(), q: new Quaternion() }; (PAI[n] ? this.j[PAI[n]] : this.corpo).add(ob); this.j[n] = ob; const q = P.G[id + '.' + n]; if (!q) continue; const m = new Mesh(q.g, this.mat), t = new Mesh(q.h, tr); m.renderOrder = 2; t.renderOrder = 2; ob.add(m, t); if (o.sombra) { const s = new Mesh(q.g, o.sombra); s.renderOrder = 1; ob.add(s); } }
    this.pose = {}; this.de = null; this.mist = 1; this.t = 0; this.vel = 1; this.clipe = ''; this.loop = true; this.fim = null; this.dur = 1; this.tocar('idle');
    if (o.cor) { const q = P.G.base; this.matBase = matSolto(cid); this.matBase.uniforms.uTinta.value.set(o.cor); this.matBase.uniforms.uBrilho.value = 0.45; const b = new Group(); b.add(new Mesh(q.g, this.matBase), new Mesh(q.h, matTraco())); b.children.forEach((m) => (m.renderOrder = 2)); if (o.sombra) { const s = new Mesh(q.g, o.sombra); s.renderOrder = 1; b.add(s); } this.g.add(b); this.base = b; this.corpo.position.y = 0.075; }
  }
  tocar(c, o = {}) { if (this.clipe === c && this.loop && o.loop !== false) return; this.de = {}; for (const n of JT) this.de[n] = { t: this.j[n].position.clone(), q: this.j[n].quaternion.clone() }; this.mist = 0; this.fade = o.fade || 0.14; this.clipe = c; this.t = o.t || 0; this.vel = o.vel || 1; this.loop = o.loop !== false; this.segura = !!o.segura; this.volta = o.volta || 'idle'; this.dur = Math.max(0.01, ...this.P.clipes[c].map((x) => x[2][x[2].length - 1])); return new Promise((ok) => (this.fim = ok)); }
  passo(dt) {
    this.t += dt * this.vel; if (this.t >= this.dur) { if (this.loop) this.t %= this.dur; else { this.t = this.dur; const f = this.fim; this.fim = null; if (!this.segura) this.tocar(this.volta); if (f) f(); } }
    this.mist = Math.min(1, this.mist + dt / this.fade); const k = this.mist, vis = {};
    for (const [n, tp, ts, vs] of this.P.clipes[this.clipe]) { let i = 0; while (i < ts.length - 1 && ts[i + 1] < this.t) i++; const j = Math.min(ts.length - 1, i + 1), u = j === i ? 0 : Math.min(1, Math.max(0, (this.t - ts[i]) / (ts[j] - ts[i]))), ob = this.j[n], d = this.de && this.de[n]; vis[n + tp] = 1;
      if (tp === 'r') { qa.fromArray(vs, i * 4); qb.fromArray(vs, j * 4); qa.slerp(qb, u); if (k < 1 && d) { qb.copy(d.q); qb.slerp(qa, k); ob.quaternion.copy(qb); } else ob.quaternion.copy(qa); }
      else { const x = vs[i * 3] + (vs[j * 3] - vs[i * 3]) * u, y = vs[i * 3 + 1] + (vs[j * 3 + 1] - vs[i * 3 + 1]) * u, z = vs[i * 3 + 2] + (vs[j * 3 + 2] - vs[i * 3 + 2]) * u; if (k < 1 && d) ob.position.set(d.t.x + (x - d.t.x) * k, d.t.y + (y - d.t.y) * k, d.t.z + (z - d.t.z) * k); else ob.position.set(x, y, z); } }
    for (const n of JT) { const ob = this.j[n], d = this.de && this.de[n], r = this.r[n]; if (!vis[n + 'r']) { if (k < 1 && d) { ob.quaternion.copy(d.q).slerp(r.q, k); } else ob.quaternion.copy(r.q); } if (!vis[n + 't']) { if (k < 1 && d) ob.position.copy(d.t).lerp(r.t, k); else ob.position.copy(r.t); } }
  }
}
