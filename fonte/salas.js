/* interiores: luz do abajur, foco do interrogatório e lanterna, com traço de HQ */
import { BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, Color, Vector3, Vector4, Group, FrontSide } from 'three';
import { U, baixarGz } from './nucleo.js';
const T = { Int16Array, Int8Array, Uint8Array, Uint16Array, Uint32Array };
/* luzes da sala: valores de 0 a 1 que a cena anima */
export const LS = { amb: { value: new Color(0.1, 0.12, 0.24) }, ap: { value: new Vector3() }, ac: { value: new Color() }, fp: { value: new Vector3(0.2, 2.2, 0.5) }, fc: { value: new Color(0, 0, 0) }, lp: { value: new Vector3(0, 3, 6) }, ld: { value: new Vector3(0, -0.4, -1) }, lf: { value: 0 }, la: { value: 0.12 }, clarao: { value: 0 } };
const COM = `uniform vec3 uAmb,uAp,uAc,uFp,uFc,uLp,uLd,uOlho; uniform float uLf,uLa,uCla;
float deg(float d){ return smoothstep(-.08,.1,d)*.55+smoothstep(.38,.52,d)*.45; }
vec3 luzes(vec3 b,vec3 p,vec3 n,float ao,float emi){
 vec3 l=b*uAmb*(.35+.65*ao)*(.72+.28*n.y); vec3 d=uAp-p; float r=length(d); l+=b*uAc*(.22+.78*deg(dot(n,d/r)))*(1./(1.+r*r*1.15))*ao*2.6;
 d=uFp-p; r=length(d); d/=r; float co=smoothstep(.80,.93,d.y); l+=b*uFc*co*(.2+.8*deg(dot(n,d)))*ao;
 if(uLf>0.){ d=p-uLp; r=length(d); d/=r; float c=1.-dot(d,uLd); float k=smoothstep(uLa,uLa*.72,c); float an=1.+.25*smoothstep(uLa*.62,uLa*.7,c)*smoothstep(uLa*.8,uLa*.72,c)-.18*smoothstep(uLa*.3,0.,c); l+=b*vec3(1.,.93,.74)*uLf*k*an*(.32+.68*deg(dot(n,-d)))*(.35+.65*ao); l+=b*vec3(.5,.55,.8)*uLf*.035*smoothstep(uLa*4.,uLa,c)*ao; }
 l+=b*uCla*vec3(.8,.9,1.3)*(.3+.7*max(0.,n.y)); l+=b*emi*(1.4+uAc*.8); return l; }
vec3 fecha(vec3 l){ l=l*(1.+l*.12)/(1.+l*.62); return sqrt(max(l,0.)); }`;
const UN = () => ({ uAmb: LS.amb, uAp: LS.ap, uAc: LS.ac, uFp: LS.fp, uFc: LS.fc, uLp: LS.lp, uLd: LS.ld, uLf: LS.lf, uLa: LS.la, uCla: LS.clarao, uOlho: U.olho });
const V = `attribute vec3 cor; attribute vec2 ae; varying vec3 vC,vN,vP; varying vec2 vA; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vC=cor; vN=normalize(mat3(modelMatrix)*normal); vA=ae; gl_Position=projectionMatrix*viewMatrix*w; }`;
const F = `precision highp float; varying vec3 vC,vN,vP; varying vec2 vA; uniform vec3 uTinta; uniform float uBri; ${COM} void main(){ vec3 n=normalize(vN);
#ifdef SALA
 float ao=vA.x*vA.x,e=vA.y;
#else
 float ao=1.,e=uBri;
#endif
 vec3 b=vC*uTinta; b*=b; vec3 l=luzes(b,vP,n,ao,e);
#ifndef SALA
 l+=pow(1.-max(0.,dot(n,normalize(uOlho-vP))),3.)*(uAmb*.5+uFc*.05);
#endif
 gl_FragColor=vec4(fecha(l),1.); }`;
export const matSala = () => new ShaderMaterial({ defines: { SALA: 1 }, vertexShader: V, fragmentShader: F, uniforms: { ...UN(), uTinta: { value: new Color(1, 1, 1) }, uBri: { value: 0 } }, side: FrontSide });
export const matNaSala = (o = {}) => new ShaderMaterial({ vertexShader: V, fragmentShader: F, uniforms: { ...UN(), uTinta: { value: new Color(o.tinta || '#ffffff') }, uBri: { value: o.brilho || 0 } }, side: FrontSide });
let mt = null; export const matTracoSala = () => mt || (mt = new ShaderMaterial({ uniforms: { uEsp: U.esp }, vertexShader: 'attribute vec3 suave; uniform float uEsp; void main(){ float s=length(modelMatrix[0].xyz); gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position+suave*uEsp/s,1.); }', fragmentShader: 'precision mediump float; void main(){ gl_FragColor=vec4(.028,.026,.06,1.); }' }));
const cache = {};
export function sala(base, id) {
  return cache[id] || (cache[id] = baixarGz(base + 'sala_' + id + '.bin.gz').then((ab) => {
    const n = new DataView(ab).getUint32(4, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 8, n))), v = (k) => { const [o, q, t] = cab.blocos[k]; return new T[t](ab, 8 + n + o, q); }, f = (k, d) => Float32Array.from(v(k), (x) => x / d), at = (a, i, z) => new BufferAttribute(a, i, z);
    const g = new BufferGeometry(); g.setAttribute('position', at(f('p', 8000), 3)); g.setAttribute('normal', at(v('n'), 3, true)); g.setAttribute('cor', at(v('c'), 3, true)); g.setAttribute('ae', at(v('a'), 2, true)); g.setIndex(at(v('i'), 1));
    const h = new BufferGeometry(); h.setAttribute('position', at(f('hp', 8000), 3)); h.setAttribute('suave', at(f('hn', 64), 3)); h.setIndex(at(v('hi'), 1)); const o = new Group(), a = new Mesh(g, matSala()), b = new Mesh(h, matTracoSala()); a.frustumCulled = b.frustumCulled = false; o.add(a, b); return { id, g: o, esc: cab.esc, luz: cab.luz, aberta: cab.aberta };
  }).catch((e) => { delete cache[id]; throw e; }));
}
