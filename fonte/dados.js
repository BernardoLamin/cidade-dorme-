/* três dados que rolam por cima da cidade: dois de passos e o dado da noite */
import { Scene, PerspectiveCamera, Mesh, Group, Quaternion, Vector3, Matrix4, CanvasTexture, NoColorSpace, ShaderMaterial, PlaneGeometry, BufferGeometry, BufferAttribute, BoxGeometry, Color } from 'three';
import ROL from './rolagens.json';
export const FACES = ['lupa', 'cafe', 'taxi', 'sirene', 'lua', 'lupa'];
const ICO = {
  lupa: 'M27 27m-15 0a15 15 0 1 0 30 0a15 15 0 1 0 -30 0M38 38l14 14', cafe: 'M12 24h30v14c0 8-6 12-12 12h-6c-6 0-12-4-12-12zM42 28h5c7 0 7 12 0 12h-5M20 8c-4 5 4 6 0 11M31 8c-4 5 4 6 0 11',
  taxi: 'M8 40v-9l6-2 5-11h26l5 11 6 2v9zM18 29h28M24 18v-6h16v6M18 40m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M46 40m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0', sirene: 'M16 46V32c0-10 7-16 16-16s16 6 16 16v14M10 46h44v8H10zM32 8V4M12 14l-3-3M52 14l3-3M5 30H2M62 30h-3M32 26v12', lua: 'M44 38C32 44 18 36 18 23c0-5 2-9 5-13C12 13 6 23 9 35c3 13 17 20 29 15 6-2 10-7 12-13-2 1-4 1-6 1z'
};
const COR = { lupa: '#ffc22e', cafe: '#ff9f6e', taxi: '#ffe066', sirene: '#6fb0ff', lua: '#c79bff' };
/* ordem das faces do cubo: +x -x +y -y +z -z */
const NUM = [3, 4, 1, 6, 2, 5];
function rosto(tipo) {
  const c = document.createElement('canvas'); c.width = 128 * 6; c.height = 128; const x = c.getContext('2d');
  for (let i = 0; i < 6; i++) { x.save(); x.translate(i * 128, 0); const noite = tipo === 'noite'; const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, noite ? '#3a2f78' : '#fffaf0'); g.addColorStop(1, noite ? '#241c52' : '#eadfc8'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    if (noite) { const f = FACES[i]; x.translate(24, 24); x.scale(1.25, 1.25); x.strokeStyle = COR[f]; x.lineWidth = 5; x.lineCap = x.lineJoin = 'round'; x.shadowColor = COR[f]; x.shadowBlur = 10; const p = new Path2D(ICO[f]); x.stroke(p); x.shadowBlur = 0; x.lineWidth = 1.6; x.strokeStyle = '#fff'; x.stroke(p); }
    else { const n = NUM[i], P = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }[n]; x.fillStyle = n === 1 ? '#c22730' : '#15131f'; for (const [a, b] of P) { x.beginPath(); x.arc(34 + a * 30, 34 + b * 30, n === 1 ? 19 : 12, 0, 7); x.fill(); } } x.restore(); }
  const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.anisotropy = 4; return t;
}
/* cubo de cantos redondos, com a face marcada para a textura */
function cubo() {
  const g = new BoxGeometry(1, 1, 1, 6, 6, 6), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, v = new Vector3(), k = new Vector3(), R = 0.13, h = 0.5 - R, su = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const f = Math.floor(i / 49); v.fromBufferAttribute(p, i); k.set(Math.max(-h, Math.min(h, v.x)), Math.max(-h, Math.min(h, v.y)), Math.max(-h, Math.min(h, v.z))); v.sub(k); if (v.lengthSq() < 1e-9) v.fromBufferAttribute(n, i); v.normalize(); su.set([v.x, v.y, v.z], i * 3); n.setXYZ(i, v.x, v.y, v.z); k.addScaledVector(v, R); p.setXYZ(i, k.x, k.y, k.z); uv.setX(i, (f + 0.02 + uv.getX(i) * 0.96) / 6); }
  g.setAttribute('suave', new BufferAttribute(su, 3)); return g;
}
const EIXO = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((a) => new Vector3(...a));
export class Dados {
  constructor() {
    this.cena = new Scene(); this.cam = new PerspectiveCamera(32, 1, 0.1, 60); this.vis = false; const g = cubo(), sombra = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'precision mediump float; varying vec2 u; uniform float a; void main(){ gl_FragColor=vec4(0.,0.,.03,smoothstep(1.,.25,length(u))*.62*a); }' });
    this.mats = []; const TX = { passos: rosto('passos'), noite: rosto('noite') };
    this.d = [0, 1, 2].map((i) => { const m = new ShaderMaterial({ uniforms: { t: { value: i === 2 ? TX.noite : TX.passos }, bri: { value: 0 }, br: { value: i === 2 ? 1 : 0 } }, vertexShader: 'varying vec2 u; varying vec3 n; varying vec3 v; void main(){ u=uv; n=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); v=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: 'precision highp float; varying vec2 u; varying vec3 n,v; uniform sampler2D t; uniform float bri,br; void main(){ vec3 c=texture2D(t,u).rgb; vec3 N=normalize(n); float l=dot(N,normalize(vec3(-.4,.85,.4))); float k=smoothstep(-.1,.05,l)*.4+smoothstep(.45,.6,l)*.32+.36; float e=pow(max(0.,dot(reflect(-normalize(v),N),normalize(vec3(-.4,.85,.4)))),30.); c=c*mix(k,.55+k*.5,br)*vec3(1.02,1.,1.04)+e*.35+bri*vec3(.3,.24,.1); gl_FragColor=vec4(c,1.); }' });
      const tr = new ShaderMaterial({ vertexShader: 'attribute vec3 suave; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position+suave*.045,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(.03,.03,.07,1.); }', side: 1 }); const o = new Group(), dentro = new Group(); dentro.add(new Mesh(g, m), new Mesh(g, tr)); o.add(dentro); const s = new Mesh(new PlaneGeometry(1.9, 1.9).rotateX(-Math.PI / 2), sombra); this.cena.add(s, o); this.mats.push(m); return { o, dentro, s }; });
    this.sombra = sombra; this.t = 0; this.fila = null;
  }
  tamanho(w, h, a) { const lw = w - a.l - a.r, lh = h - a.t - a.b, cx = (a.l + w - a.r) / 2, cy = (a.t + h - a.b) / 2; this.cam.aspect = w / h; const alvo = Math.min(lw, lh * 1.15, 620); /* 7 unidades de mesa ocupam a área livre */ const d = (7.4 * h) / (alvo * 2 * Math.tan((this.cam.fov * Math.PI) / 360)); this.cam.position.set(0, Math.sin(1.0) * d, Math.cos(1.0) * d + 0.2); this.cam.lookAt(0, 0, 0.2); this.cam.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h); this.cam.updateProjectionMatrix(); }
  /* valores: [1-6, 1-6, índice da face da noite] */
  rolar(v, aoBater) {
    const k = Math.floor(Math.random() * ROL.length), q = ROL[k], n = q.length / 21; this.q = q; this.n = n; this.t = 0; this.vis = true; this.fim = null; this.bate = aoBater; this.ySt = [0, 0, 0]; this.sombra.uniforms.a.value = 1; this.sai = 0; this.mats.forEach((m) => (m.uniforms.bri.value = 0));
    const e = new Quaternion(), u = new Vector3(); this.d.forEach((d, i) => { const o = ((n - 1) * 3 + i) * 7; e.set(q[o + 3], q[o + 4], q[o + 5], q[o + 6]).normalize(); let m = -2, up = 0; EIXO.forEach((a, j) => { u.copy(a).applyQuaternion(e); if (u.y > m) { m = u.y; up = j; } }); const alvo = i < 2 ? NUM.indexOf(v[i]) : v[2]; d.dentro.quaternion.copy(giro(alvo, up)); d.o.scale.setScalar(1); }); this.passo(0); return new Promise((ok) => (this.fim = ok));
  }
  passo(dt) {
    if (!this.vis) return; this.t += dt; const f = Math.min(this.n - 1, this.t * 30), i0 = Math.floor(f), i1 = Math.min(this.n - 1, i0 + 1), u = f - i0, a = new Quaternion(), b = new Quaternion();
    this.d.forEach((d, i) => { const p = (i0 * 3 + i) * 7, r = (i1 * 3 + i) * 7, q = this.q; d.o.position.set((q[p] + (q[r] - q[p]) * u) / 200, (q[p + 1] + (q[r + 1] - q[p + 1]) * u) / 200, (q[p + 2] + (q[r + 2] - q[p + 2]) * u) / 200); a.set(q[p + 3], q[p + 4], q[p + 5], q[p + 6]).normalize(); b.set(q[r + 3], q[r + 4], q[r + 5], q[r + 6]).normalize(); d.o.quaternion.copy(a.slerp(b, u)); const y = d.o.position.y, vy = y - this.ySt[i]; if (this.vy && this.vy[i] < -0.05 && vy >= -0.01 && this.bate && y < 0.9) this.bate(Math.min(1, -this.vy[i] * 3)); (this.vy = this.vy || [0, 0, 0])[i] = vy; this.ySt[i] = y; d.s.position.set(d.o.position.x, 0.01, d.o.position.z); d.s.scale.setScalar(0.8 + y * 0.35); });
    if (f >= this.n - 1) { const g = this.t - (this.n - 1) / 30; this.mats.forEach((m) => (m.uniforms.bri.value = Math.max(0, 0.9 - g * 2.2))); this.d.forEach((d) => { d.o.position.y += Math.max(0, Math.sin(Math.min(1, g * 3.2) * Math.PI)) * 0.35; }); if (this.fim && g > 0.32) { const q = this.fim; this.fim = null; q(); } }
    if (this.sai) { this.sai += dt * 4.5; const k = Math.max(0, 1 - (this.sai - 1)); this.d.forEach((d) => d.o.scale.setScalar(Math.max(0.001, k))); this.sombra.uniforms.a.value = k; if (k <= 0) this.vis = false; }
  }
  sumir() { if (this.vis && !this.sai) this.sai = 1; }
}
/* giro do cubo que leva o eixo da face de para o eixo ate */
function giro(de, ate) { const q = new Quaternion(), a = EIXO[de], b = EIXO[ate]; if (de === ate) return q; if (a.dot(b) < -0.5) { const p = Math.abs(a.y) > 0.5 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0); return q.setFromAxisAngle(p, Math.PI); } return q.setFromUnitVectors(a, b); }
