/* O Caso da Cidade 3D: núcleo. Desenho da cidade pronta (luz já calculada pela forja), chão molhado, contorno de HQ, neon, chuva e câmera. */
import { WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, Color, Vector2, Vector3, Vector4, Matrix4, TextureLoader, Texture, CanvasTexture, LinearFilter, LinearMipmapLinearFilter, Sprite, SpriteMaterial, PlaneGeometry, InstancedMesh, InstancedBufferGeometry, InstancedBufferAttribute, LineSegments, AdditiveBlending, NormalBlending, BackSide, DoubleSide, FrontSide, GreaterDepth, Group, Raycaster, Object3D, NoColorSpace, ClampToEdgeWrapping } from 'three';
import { gunzipSync } from 'fflate';
/* arquivos da forja vêm compactados */
export async function baixarGz(url) { const r = await fetch(url); if (!r.ok) throw new Error(url); let b = new Uint8Array(await r.arrayBuffer()); if (b[0] === 31 && b[1] === 139) b = gunzipSync(b); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); }

export const U = { tempo: { value: 0 }, ceu: { value: new Color(1, 1, 1) }, lamp: { value: 1 }, zona: { value: new Array(14).fill(1) }, fundo: { value: new Color('#0c0f22') }, nevoa: { value: new Vector4(0, 0, 30, 60) }, raio: { value: 0 }, esp: { value: 0.014 }, olho: { value: new Vector3() } };
/* ---------- arquivos da forja ---------- */
const TIPOS = { Int16Array, Uint8Array, Uint32Array, Int8Array, Float32Array };
export async function abrirBin(url) {
  const ab = await baixarGz(url), n = new DataView(ab).getUint32(4, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 8, n))), base = 8 + n, b = {};
  for (const k in cab.blocos) { const [o, q, t] = cab.blocos[k]; b[k] = new TIPOS[t](ab, base + o, q); } cab.b = b; return cab;
}
export const textura = (url) => new Promise((ok, no) => new TextureLoader().load(url, (t) => { t.colorSpace = NoColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.anisotropy = 4; ok(t); }, undefined, no));

/* ---------- pedaços de shader ---------- */
const COMUM = `uniform vec3 uCeu,uFundo; uniform float uLamp,uRaio; uniform vec4 uNevoa;
vec3 saida(vec3 l,vec3 p){ float d=length((p.xz-uNevoa.xy)*vec2(1.)); l=mix(l,uFundo*uFundo*1.6,smoothstep(uNevoa.z,uNevoa.w,d)); l=l*(1.+l*.12)/(1.+l*.62); return sqrt(max(l,0.)); }`;
const V_CIDADE = `attribute vec3 ca,cb; attribute float zona; uniform float uZona[14]; varying vec3 vA,vB,vP; varying float vZ;
void main(){ vec3 p=position*.001; vA=ca; vB=cb; vP=p; vZ=uZona[int(zona+.5)]; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const F_CIDADE = `precision highp float; varying vec3 vA,vB,vP; varying float vZ; ${COMUM}
void main(){ if(vZ<0.) discard; vec3 l=vA*vA*(uCeu+uRaio)+vB*vB*uLamp*2.1; float k=vZ; l*=k<1.?k:1.; l+=max(0.,k-1.)*(vA*vA*2.2+vB*vB*1.1+.012); gl_FragColor=vec4(saida(l,vP),1.); }`;
const V_CONT = `attribute vec3 nor; attribute float zona; uniform float uEsp; uniform float uZona[14]; varying vec3 vP; varying float vZ;
void main(){ vec3 p=position*.001; vP=p; vZ=uZona[int(zona+.5)]; vec4 v=viewMatrix*vec4(p+nor/64.*uEsp,1.); gl_Position=projectionMatrix*v; }`;
const F_CONT = `precision highp float; varying vec3 vP; varying float vZ; ${COMUM} void main(){ if(vZ<0.) discard; gl_FragColor=vec4(saida(vec3(.0016,.0018,.005),vP),1.); }`;
const V_CHAO = `attribute float zona; uniform float uZona[14]; uniform vec4 uCaixa; varying vec3 vP; varying vec2 vU; varying float vZ,vL;
void main(){ vP=position; vZ=uZona[int(zona+.5)]; vL=zona>0.5?1.:0.; vU=vec2((position.x-uCaixa.x)/uCaixa.z,1.-(position.z-uCaixa.y)/uCaixa.w); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
/* asfalto molhado: borra a luz das poças de luz na direção de quem olha e espelha os neons */
const F_CHAO = `precision highp float; varying vec3 vP; varying vec2 vU; varying float vZ,vL; uniform sampler2D tA,tB; uniform vec3 uOlho; uniform float uTempo,uMolho; uniform vec4 uCaixa; uniform vec3 uNeonP[9]; uniform vec3 uNeonC[9]; uniform float uNeonZ[9]; ${COMUM}
float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){ vec3 a=texture2D(tA,vU).rgb,b=texture2D(tB,vU).rgb; vec3 l=a*a*(uCeu+uRaio)+b*b*uLamp*3.1; vec3 V=normalize(vP-uOlho);
 float poca=smoothstep(.36,.66,ru(vP.xz*1.7+3.)*.62+ru(vP.xz*5.1)*.38)*(1.-vL*.72)*uMolho; vec2 on=vec2(ru(vP.xz*7.+uTempo*1.1)-.5,ru(vP.xz*7.-uTempo*.9+7.)-.5)*.085+vec2(ru(vP.xz*26.-uTempo*2.)-.5,ru(vP.xz*26.+uTempo*2.+9.)-.5)*.05; vec3 N=normalize(vec3(on.x,1.,on.y)),R=reflect(V,N); vec3 e=vec3(0.);
 if(uMolho>.01){ vec2 dv=normalize(V.xz)*vec2(1./uCaixa.z,-1./uCaixa.w); for(int i=1;i<5;i++){ vec3 q=texture2D(tB,vU+dv*(float(i)*.23+on.x)).rgb; e+=q*q*.34*uLamp; }
 for(int i=0;i<9;i++){ vec3 D=uNeonP[i]-vP; float d=length(D); D/=d; vec2 r=normalize(R.xz+1e-4),s=normalize(D.xz+1e-4); float lado=max(0.,dot(r,s)); float alt=abs(R.y-D.y); e+=uNeonC[i]*uNeonZ[i]*pow(lado,70.)*exp(-alt*alt*6.)*4.6/(1.+d*.5); } }
 float fr=.18+.82*pow(1.-max(0.,-V.y),2.5); l+=e*poca*fr*(uLamp*.8+.2); l+=poca*fr*uCeu*vec3(.010,.014,.032);
 l*=vZ<1.?vZ:1.; l+=max(0.,vZ-1.)*(a*a*1.8+b*b*.9); gl_FragColor=vec4(saida(l,vP),1.); }`;
/* tudo que se mexe: boneco, carro, dado. Recebe a luz do poste mais perto pela textura do chão */
const V_SOLTO = `attribute vec3 cor; uniform vec4 uCaixa; varying vec3 vC,vN,vP; varying vec2 vU;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vC=cor; vN=normalize(mat3(modelMatrix)*normal); vec3 o=(modelMatrix*vec4(0.,0.,0.,1.)).xyz; vU=vec2((o.x-uCaixa.x)/uCaixa.z,1.-(o.z-uCaixa.y)/uCaixa.w); gl_Position=projectionMatrix*viewMatrix*w; }`;
const F_SOLTO = `precision highp float; varying vec3 vC,vN,vP; varying vec2 vU; uniform sampler2D tB; uniform vec3 uOlho,uTinta; uniform float uBrilho,uLuzP; ${COMUM}
void main(){ vec3 N=normalize(vN); vec3 b=texture2D(tB,vU).rgb; vec3 q=(b*b*uLamp*7.+vec3(.10,.085,.06)*uLuzP); float m=dot(N,normalize(vec3(-.55,.78,.5))),k=dot(N,normalize(vec3(.35,.55,.75))); float t=smoothstep(-.05,.12,m)*.55+smoothstep(.42,.55,m)*.45,u=smoothstep(-.12,.05,k)*.6+smoothstep(.4,.55,k)*.4; vec3 cl=vC*uTinta; cl*=cl;
 vec3 l=cl*((uCeu+uRaio)*(vec3(.30,.36,.62)+vec3(.55,.66,1.05)*t*.9)+q*(.35+.9*u)); float rim=pow(1.-max(0.,dot(N,normalize(uOlho-vP))),3.); l+=rim*vec3(.10,.14,.30)*(uCeu.b*.8+.2); l+=cl*uBrilho; gl_FragColor=vec4(saida(l*1.35,vP),1.); }`;

const COMUNS = () => ({ uCeu: U.ceu, uFundo: U.fundo, uLamp: U.lamp, uRaio: U.raio, uNevoa: U.nevoa });
export const M = {};
export function matSolto(cidade, o = {}) { return new ShaderMaterial({ vertexShader: V_SOLTO, fragmentShader: F_SOLTO, uniforms: { ...COMUNS(), tB: { value: cidade.tB }, uCaixa: { value: cidade.caixa }, uOlho: U.olho, uTinta: { value: new Color(1, 1, 1) }, uBrilho: { value: o.brilho || 0 }, uLuzP: { value: 1 } }, side: o.dupla ? DoubleSide : FrontSide }); }
/* contorno para malhas soltas: infla pela normal suave, com espessura constante na tela */
export const matTraco = () => M.traco || (M.traco = new ShaderMaterial({ uniforms: { ...COMUNS(), uEsp: U.esp }, vertexShader: `attribute vec3 suave; uniform float uEsp; varying vec3 vP; varying float vZ; void main(){ vZ=1.; float s=length(modelMatrix[0].xyz); vec4 w=modelMatrix*vec4(position+suave*uEsp/s,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: F_CONT }));
/* silhueta de quem está atrás de um prédio */
export const matSombra = (cor) => new ShaderMaterial({ depthWrite: false, depthFunc: GreaterDepth, uniforms: { c: { value: new Color(cor) } }, vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'precision highp float; uniform vec3 c; void main(){ vec2 q=mod(gl_FragCoord.xy+vec2(mod(floor(gl_FragCoord.y/5.),2.)*2.5,0.),5.)-2.5; if(dot(q,q)>3.4) discard; gl_FragColor=vec4(c,1.); }' });

/* ---------- cidade ---------- */
export async function carregarCidade(base, planta) {
  const nome = base + (planta.deitada ? 'cidade_p' : 'cidade_r'), [cab, tA, tB] = await Promise.all([abrirBin(nome + '.bin.gz'), textura(nome + '_a.webp'), textura(nome + '_b.webp')]), b = cab.b, g = new Group();
  const caixa = new Vector4(cab.x0, cab.z0, cab.lg, cab.pf), at = (a, n, norm) => new BufferAttribute(a, n, norm);
  const cid = { grupo: g, cab, tA, tB, caixa, neon: { p: [], c: [], z: new Array(9).fill(1) } };
  U.nevoa.value.set(planta.larg / 2, planta.prof / 2, Math.max(planta.larg, planta.prof) * 0.78, Math.max(planta.larg, planta.prof) * 1.5);
  let q = new BufferGeometry(); q.setAttribute('position', at(b.pos, 3)); q.setAttribute('ca', at(b.ca, 3, true)); q.setAttribute('cb', at(b.cb, 3, true)); q.setAttribute('zona', at(b.zona, 1)); q.setIndex(at(b.idx, 1));
  const ma = new ShaderMaterial({ vertexShader: V_CIDADE, fragmentShader: F_CIDADE, uniforms: { ...COMUNS(), uZona: U.zona } }), a = new Mesh(q, ma); a.frustumCulled = false; g.add(a);
  q = new BufferGeometry(); q.setAttribute('position', at(b.cpos, 3)); q.setAttribute('nor', at(b.cnor, 3)); q.setAttribute('zona', at(b.czona, 1)); q.setIndex(at(b.cidx, 1));
  const mc = new ShaderMaterial({ vertexShader: V_CONT, fragmentShader: F_CONT, uniforms: { ...COMUNS(), uEsp: U.esp, uZona: U.zona } }), c = new Mesh(q, mc); c.frustumCulled = false; g.add(c); cid.contorno = c;
  /* chão: rua embaixo, calçadas um degrau acima, com as laterais */
  const pos = [], zon = [], idx = [], ALT = cab.alt, placa = (x, z, w, h, y, zn) => { const i = pos.length / 3; pos.push(x, y, z, x + w, y, z, x + w, y, z + h, x, y, z + h); zon.push(zn, zn, zn, zn); idx.push(i, i + 3, i + 1, i + 1, i + 3, i + 2); }, lado = (x, z, w, h, y, y0, zn) => { const i = pos.length / 3, v = [[x, z], [x + w, z], [x + w, z + h], [x, z + h]]; for (const p of v) { pos.push(p[0], y, p[1], p[0], y0, p[1]); zon.push(zn, zn); } for (let k = 0; k < 4; k++) { const m = i + k * 2, n = i + ((k + 1) % 4) * 2; idx.push(m, n, m + 1, n, n + 1, m + 1); } };
  placa(cab.x0, cab.z0, cab.lg, cab.pf, 0, 0); const L2 = 1.1, ordem = ['', 'd1', 'd2', 'd3', 'd5', 'd7', 'p', 'cli', 'd8', 'pol', 'ap1', 'ap2', 'est']; for (const id in planta.lotes) { const o = planta.lotes[id], zn = ordem.indexOf(id); placa(o.x - L2, o.z - L2, L2 * 2, L2 * 2, ALT, zn); lado(o.x - L2, o.z - L2, L2 * 2, L2 * 2, ALT, 0, zn); }
  q = new BufferGeometry(); q.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); q.setAttribute('zona', new BufferAttribute(new Float32Array(zon), 1)); q.setIndex(idx);
  const vazio = Array.from({ length: 9 }, () => new Vector3(0, -99, 0)), pretas = Array.from({ length: 9 }, () => new Vector3()); cid.uNeon = { p: { value: vazio }, c: { value: pretas }, z: { value: new Array(9).fill(1) } };
  cid.matChao = new ShaderMaterial({ vertexShader: V_CHAO, fragmentShader: F_CHAO, side: DoubleSide, uniforms: { ...COMUNS(), uZona: U.zona, uCaixa: { value: caixa }, tA: { value: tA }, tB: { value: tB }, uOlho: U.olho, uTempo: U.tempo, uMolho: { value: 1 }, uNeonP: cid.uNeon.p, uNeonC: cid.uNeon.c, uNeonZ: cid.uNeon.z } }); const ch = new Mesh(q, cid.matChao); ch.frustumCulled = false; g.add(ch); cid.chao = ch;
  /* base do brinquedo: moldura escura com filete dourado */
  const bz = (y0, y1, e, cor) => { const x = cab.x0 - e, z = cab.z0 - e, w = cab.lg + 2 * e, h = cab.pf + 2 * e, p = [[x, z], [x + w, z], [x + w, z + h], [x, z + h]], v = [], ix = []; p.forEach((k) => v.push(k[0], y1, k[1], k[0], y0, k[1])); for (let k = 0; k < 4; k++) { const m = k * 2, n = ((k + 1) % 4) * 2; ix.push(m, n, m + 1, n, n + 1, m + 1); } ix.push(0, 4, 2, 0, 6, 4); const gg = new BufferGeometry(); gg.setAttribute('position', new BufferAttribute(new Float32Array(v), 3)); gg.setIndex(ix); const mm = new Mesh(gg, new ShaderMaterial({ side: DoubleSide, uniforms: { c: { value: new Color(cor) } }, vertexShader: 'varying float y; void main(){ y=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'precision highp float; uniform vec3 c; varying float y; void main(){ gl_FragColor=vec4(c*(1.+y*.6),1.); }' })); mm.frustumCulled = false; g.add(mm); };
  bz(-0.62, -0.09, 0.0, '#1b1838'); bz(-0.09, -0.02, 0.05, '#c99a3f'); bz(-0.8, -0.62, 0.12, '#120f26');
  return cid;
}

/* ---------- letreiros de neon ---------- */
export const ICO = { d1: 'M5 17h22l-3 9H8zM9 17c-3-7 3-11 7-9 4-2 10 2 7 9M16 8v9', d2: 'M4 24V9M4 19h24v5M28 19v-3c0-3-2-4-4-4H13v7', d3: 'M5 7c5 2 9 2 13 0 1 9-2 15-6.500 17C7 22 4 16 5 7zM9 12h1M14 12h1M8.500 17c2 2 4 2 6 0M20 11c3 1 5 1 8 0 0 8-2 12-6 14', d5: 'M4 12L16 5l12 7zM7 13v10M13 13v10M19 13v10M25 13v10M4 26h24', d7: 'M16 9c-4-3-8-3-12-2v17c4-1 8-1 12 2 4-3 8-3 12-2V7c-4-1-8-1-12 2zM16 9v17', p: 'M16 28v-8M9 28h14M8 20h16c0-3-2-5-4-6 1-4-1-8-4-10-3 2-5 6-4 10-2 1-4 3-4 6z', cli: 'M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8z', d8: 'M9 4v9c0 2 1 3 2.500 3S14 15 14 13V4M11.500 4v24M22 4c-3 3-4 8-3 13h3zM22 4v24', pol: 'M16 4l10 4v8c0 6-4 10-10 12C10 26 6 22 6 16V8zM16 10l1.800 3.700 4 .6-2.900 2.800.7 4L16 19.200 12.400 21l.7-4-2.900-2.800 4-.6z' };
export function letreiro(nome, ic, cor) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), H = 128; x.font = '62px "Lilita One",sans-serif'; const w = x.measureText(nome).width, W = Math.ceil(w + 150); c.width = W; c.height = H; x.font = '62px "Lilita One",sans-serif'; x.textBaseline = 'middle'; x.lineJoin = x.lineCap = 'round';
  const rr = (a, b, l, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + l, b, a + l, b + h, r); x.arcTo(a + l, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + l, b, r); x.closePath(); };
  rr(12, 14, W - 24, H - 28, 26); x.fillStyle = 'rgba(11,10,23,.9)'; x.fill(); x.shadowColor = cor; x.shadowBlur = 14; x.strokeStyle = cor; x.lineWidth = 5; x.stroke(); x.stroke();
  x.save(); x.translate(30, 34); x.scale(1.85, 1.85); x.lineWidth = 2.6; const p = new Path2D(ic); x.shadowBlur = 12; x.stroke(p); x.stroke(p); x.shadowBlur = 0; x.strokeStyle = '#fff'; x.globalAlpha = 0.75; x.lineWidth = 0.9; x.stroke(p); x.restore();
  x.shadowBlur = 16; x.fillStyle = cor; x.fillText(nome, 104, H / 2 + 4); x.fillText(nome, 104, H / 2 + 4); x.shadowBlur = 0; x.globalAlpha = 0.82; x.fillStyle = '#fff'; x.fillText(nome, 104, H / 2 + 4); x.globalAlpha = 1;
  const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4; return { t, prop: W / H };
}

/* ---------- chuva ---------- */
export function chuva(planta, n) {
  const p = [], a = [], W = planta.larg + 5, D = planta.prof + 5; for (let i = 0; i < n; i++) { const x = Math.random() * W - 2.5, z = Math.random() * D - 2.5, y = Math.random() * 9, v = 7 + Math.random() * 4; p.push(x, y, z, x, y, z); a.push(0, v, 1, v); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('a', new BufferAttribute(new Float32Array(a), 2));
  const m = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTempo: U.tempo, uForca: { value: 1 } }, vertexShader: 'attribute vec2 a; uniform float uTempo; varying float v; void main(){ vec3 p=position; float y=mod(p.y-uTempo*a.y,9.); p.y=y+a.x*.34; p.x+=(y*.06+a.x*.02); v=a.x*.8+.2; v*=smoothstep(0.,.5,y)*smoothstep(9.,7.,y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }', fragmentShader: 'precision mediump float; varying float v; uniform float uForca; void main(){ gl_FragColor=vec4(vec3(.42,.52,.85)*v*.34*uForca,1.); }' });
  const l = new LineSegments(g, m); l.frustumCulled = false; l.renderOrder = 5; return l;
}
/* ---------- câmera ---------- */
export class Camera {
  constructor() { this.c = new PerspectiveCamera(24, 1, 0.5, 120); this.at = { x: 0, y: 0, z: 0, d: 30, az: 0, el: 0.9 }; this.al = { ...this.at }; this.v = { x: 0, y: 0, z: 0, d: 0, az: 0, el: 0 }; this.rig = 5; this.tremor = 0; this.area = { t: 0, r: 0, b: 0, l: 0 }; this.w = this.h = 1; }
  tamanho(w, h, area) { this.w = w; this.h = h; if (area) this.area = area; const a = this.area, cx = (a.l + w - a.r) / 2, cy = (a.t + h - a.b) / 2; this.c.aspect = w / h; this.c.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h); this.c.updateProjectionMatrix(); }
  por(s) { const q = Math.cos(s.el) * s.d; this.c.position.set(s.x + Math.sin(s.az) * q, s.y + Math.sin(s.el) * s.d, s.z + Math.cos(s.az) * q); this.c.lookAt(s.x, s.y, s.z); }
  /* distância para caber uma caixa de pontos na área livre */
  caber(pts, el, az, folga = 0.97) { const a = this.area, W = (this.w - a.l - a.r) * folga, H = (this.h - a.t - a.b) * folga, cen = pts.reduce((s, p) => s.map((v, i) => v + p[i] / pts.length), [0, 0, 0]), s = { x: cen[0], y: cen[1], z: cen[2], d: 30, az, el }, v = new Vector3(), cx = (a.l + this.w - a.r) / 2, cy = (a.t + this.h - a.b) / 2; for (let k = 0; k < 14; k++) { this.por(s); this.c.updateMatrixWorld(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of pts) { v.set(p[0], p[1], p[2]).project(this.c); const X = (v.x * 0.5 + 0.5) * this.w, Y = (0.5 - v.y * 0.5) * this.h; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } const r = Math.max((x1 - x0) / W, (y1 - y0) / H), up = (2 * s.d * Math.tan((this.c.fov * Math.PI) / 360)) / this.h, dx = ((x0 + x1) / 2 - cx) * up, dz = (((y0 + y1) / 2 - cy) * up) / Math.sin(el); s.x += Math.cos(az) * dx + Math.sin(az) * dz; s.z += -Math.sin(az) * dx + Math.cos(az) * dz; s.d *= 1 + (r - 1) * 0.9; } this.por(this.at); return s; }
  ir(s, rig) { Object.assign(this.al, s); this.rig = rig || 4.2; }
  cortar(s) { Object.assign(this.al, s || {}); Object.assign(this.at, this.al); for (const k in this.v) this.v[k] = 0; }
  passo(dt) { const w = this.rig, e = Math.exp(-w * dt); for (const k in this.v) { const d = this.at[k] - this.al[k], t = (this.v[k] + w * d) * dt; this.v[k] = (this.v[k] - w * t) * e; this.at[k] = this.al[k] + (d + t) * e; } const s = { ...this.at }; if (this.tremor > 0.001) { s.x += (Math.random() - 0.5) * this.tremor; s.y += (Math.random() - 0.5) * this.tremor; this.tremor *= Math.exp(-6 * dt); } this.por(s); U.olho.value.copy(this.c.position); U.esp.value = Math.min(0.03, Math.max(0.006, (s.d * Math.tan((this.c.fov * Math.PI) / 360) * 2 * 1.15) / this.h)); }
}
export { WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, Color, Vector2, Vector3, Vector4, Matrix4, Texture, CanvasTexture, Sprite, SpriteMaterial, PlaneGeometry, InstancedMesh, InstancedBufferGeometry, InstancedBufferAttribute, LineSegments, AdditiveBlending, NormalBlending, BackSide, DoubleSide, Group, Raycaster, Object3D, LinearFilter, NoColorSpace };
