/* joga três dados numa mesa com física de verdade e grava os movimentos: node rolagens.mjs */
import * as C from 'cannon-es'; import fs from 'fs';
const N = 10, FPS = 30, out = []; let s = 11; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
function rola(lado) {
  const w = new C.World({ gravity: new C.Vec3(0, -26, 0) }), chao = new C.Material(), dm = new C.Material(); w.addContactMaterial(new C.ContactMaterial(chao, dm, { friction: 0.28, restitution: 0.42 })); w.addContactMaterial(new C.ContactMaterial(dm, dm, { friction: 0.1, restitution: 0.4 }));
  const pl = (n, p) => { const b = new C.Body({ mass: 0, shape: new C.Plane(), material: chao }); b.quaternion.setFromVectors(new C.Vec3(0, 0, 1), n); b.position.copy(p); w.addBody(b); }; pl(new C.Vec3(0, 1, 0), new C.Vec3()); pl(new C.Vec3(1, 0, 0), new C.Vec3(-2.5, 0, 0)); pl(new C.Vec3(-1, 0, 0), new C.Vec3(2.5, 0, 0)); pl(new C.Vec3(0, 0, 1), new C.Vec3(0, 0, -1.9)); pl(new C.Vec3(0, 0, -1), new C.Vec3(0, 0, 4.4));
  const d = [0, 1, 2].map((i) => { const b = new C.Body({ mass: 1, shape: new C.Box(new C.Vec3(0.5, 0.5, 0.5)), material: dm, position: new C.Vec3(lado * (0.4 + r()) + (i - 1) * 1.15, 1.6 + r() * 1.2, 3.9 - r() * 0.3) }); b.velocity.set(-lado * (1 + r() * 2.4) - (i - 1) * 0.6, 1.5 + r() * 2.5, -7.5 - r() * 3); b.angularVelocity.set(-9 - r() * 10, (r() - 0.5) * 16, (r() - 0.5) * 16); b.quaternion.setFromEuler(r() * 6, r() * 6, r() * 6); b.angularDamping = 0.12; w.addBody(b); return b; });
  const q = []; for (let f = 0; f < 200; f++) { for (let k = 0; k < 6; k++) w.step(1 / 180); q.push(d.map((b) => [b.position.x, b.position.y, b.position.z, b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w])); if (f > 25 && d.every((b) => b.velocity.length() < 0.05 && b.angularVelocity.length() < 0.08)) break; }
  /* precisa parar plano, sem um em cima do outro nem encostado */
  const ok = d.every((b) => { const u = [new C.Vec3(1, 0, 0), new C.Vec3(0, 1, 0), new C.Vec3(0, 0, 1)].map((v) => Math.abs(b.quaternion.vmult(v).y)); return Math.max(...u) > 0.995 && b.position.y < 0.56 && b.position.z < 1.9 && b.position.z > -1.5; }) && q.length > 38 && q.length < 66 && [[0, 1], [0, 2], [1, 2]].every(([a, b]) => d[a].position.distanceTo(d[b].position) > 1.25); return ok ? q : null;
}
let t = 0; while (out.length < N && t < 4000) { t++; const q = rola(out.length % 2 ? 1 : -1); if (q) out.push(q); }
fs.writeFileSync('/home/claude/cidade-dorme-/fonte/rolagens.json', JSON.stringify(out.map((q) => q.flatMap((f) => f.flatMap((d) => d.map((x, i) => Math.round(x * (i < 3 ? 200 : 1000))))))));
console.log('tentativas', t, 'rolagens', out.length, 'quadros', out.map((q) => q.length).join(), (fs.statSync('/home/claude/cidade-dorme-/fonte/rolagens.json').size / 1024).toFixed(0) + 'KB');
