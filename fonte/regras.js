/* O Caso da Cidade: regras e agentes. Sem tela nenhuma: roda no Node (simulação) e no aparelho que comanda a partida. */
import CID from './planta.js';
export { CID };
export const SUSPEITOS = [[1, 'Bia'], [2, 'Seu Tião'], [3, 'Juca'], [4, 'Dona Cida'], [5, 'Zé Grilo'], [6, 'Marta'], [7, 'Rafa'], [8, 'Léo']].map(([av, nome]) => ({ av, nome }));
export const C = {};
SUSPEITOS.forEach((s) => (C['s' + s.av] = { id: 's' + s.av, tipo: 's', nome: s.nome, av: s.av }));
[['faca', 'Faca', 'a faca'], ['corda', 'Corda', 'a corda'], ['veneno', 'Veneno', 'o veneno'], ['martelo', 'Martelo', 'o martelo'], ['tesoura', 'Tesoura', 'a tesoura'], ['taco', 'Taco', 'o taco']].forEach(([id, nome, com]) => (C[id] = { id, tipo: 'a', nome, com }));
[['d1', 'Padaria', 'na padaria', 'à padaria'], ['d2', 'Hotel', 'no hotel', 'ao hotel'], ['d3', 'Teatro', 'no teatro', 'ao teatro'], ['d5', 'Banco', 'no banco', 'ao banco'], ['d7', 'Biblioteca', 'na biblioteca', 'à biblioteca'], ['p', 'Praça', 'na praça', 'à praça'], ['cli', 'Clínica', 'na clínica', 'à clínica'], ['d8', 'Restaurante', 'no restaurante', 'ao restaurante'], ['pol', 'Delegacia', 'na delegacia', 'à delegacia']].forEach(([id, nome, em, ao]) => (C[id] = { id, tipo: 'l', nome, em, ao }));
export const IDS = Object.keys(C), doTipo = (t) => IDS.filter((c) => C[c].tipo === t), LUG = doTipo('l'), TUNEL = CID.TUNEL;
/* provas: cada lugar tem a sua. fase: andar (antes dos dados), resposta (quando pedem carta) ou sempre */
export const PROVAS = {
  d1: { nome: 'Café forte', faz: 'Ande 4 passos a mais nesta vez.', fase: 'andar' },
  d2: { nome: 'Chave-mestra', faz: 'Entre em qualquer lugar, sem jogar os dados.', fase: 'andar' },
  d3: { nome: 'Disfarce', faz: 'Quando te pedirem uma carta, recuse. A mesa fica sabendo que você tem alguma das três.', fase: 'resposta' },
  d5: { nome: 'Suborno', faz: 'Escolha um rival e um tipo: veja uma carta dele.', fase: 'sempre' },
  d7: { nome: 'Arquivo', faz: 'Descubra uma carta que não está no envelope.', fase: 'sempre' },
  p: { nome: 'Fofoca', faz: 'Diga uma carta. Quem tiver confessa para a mesa toda.', fase: 'sempre' },
  cli: { nome: 'Perícia', faz: 'Teste uma arma: está ou não está no envelope.', fase: 'sempre' },
  d8: { nome: 'Escuta', faz: 'A próxima carta mostrada entre dois rivais aparece para você também.', fase: 'sempre' },
  pol: { nome: 'Viatura', faz: 'Leve um rival para a delegacia. Na próxima vez ele não anda.', fase: 'sempre' }
};
export const FACES = ['lupa', 'cafe', 'taxi', 'sirene', 'lua', 'lupa'], rotuloHora = (h, horas) => ((30 - horas + h) % 24) + 'h', EVENTOS = ['apagao', 'telefonema', 'vulto', 'temporal', 'troca', 'ronda'], MAX_PROVAS = 3;
export function embaralhar(v, r) { v = v.slice(); for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v; }
export const sorte = (v, r) => v[Math.floor(r() * v.length)];
/* caminhos na planta */
export class Mapa {
  constructor(deitada) { this.p = CID.planta(deitada); this.viz = this.p.viz; this.casas = this.p.casas; this.g = {}; }
  de(a) { if (this.g[a]) return this.g[a]; const d = { [a]: 0 }, ant = {}, f = [a]; while (f.length) { const u = f.shift(); for (const w of this.viz[u]) if (!(w in d)) { d[w] = d[u] + 1; ant[w] = u; if (!C[w]) f.push(w); } } return (this.g[a] = { d, ant }); }
  dist(a, b) { return this.de(a).d[b]; }
  rota(a, b) { const { ant } = this.de(a), r = []; let x = b; while (x !== a) { r.unshift(x); x = ant[x]; } return r; }
  perto(a, n) { const { d } = this.de(a); return Object.keys(d).filter((k) => d[k] > 0 && d[k] <= n); }
}

/* ---------- a cabeça de um detetive: só sabe o que viu na mesa ---------- */
/* nível 1: só cartas que viu; 2: também quem passou; 3: também deduz as cartas mostradas aos outros */
export class Mente {
  constructor(me, n, tam, mao, nivel, rnd) { this.me = me; this.n = n; this.tam = tam; this.nivel = nivel; this.rnd = rnd; this.M = {}; this.cl = []; this.mostrei = {}; for (const c of IDS) { this.M[c] = new Array(n + 1).fill(0); this.M[c][me] = mao.includes(c) ? 1 : -1; } this.pensar(); }
  viu(p, c) { this.M[c][p] = 1; this.pensar(); }
  naoTem(p, cs) { for (const c of cs) if (this.M[c][p] === 0) this.M[c][p] = -1; this.pensar(); }
  temUma(p, cs) { if (this.nivel >= 3) this.cl.push({ p, cs }); this.pensar(); }
  envelope(c, sim) { this.M[c][this.n] = sim ? 1 : -1; this.pensar(); }
  pensar() {
    const { M, n } = this; let mudou = true; const por = (c, p, v) => { if (M[c][p] === 0) { M[c][p] = v; mudou = true; } };
    while (mudou) {
      mudou = false;
      for (const c of IDS) { const dono = M[c].indexOf(1); if (dono >= 0) { for (let i = 0; i <= n; i++) if (i !== dono) por(c, i, -1); } else { let q = -1, k = 0; for (let i = 0; i <= n; i++) if (M[c][i] === 0) { q = i; k++; } if (k === 1) por(c, q, 1); } }
      for (const t of ['s', 'a', 'l']) { const cs = doTipo(t), certo = cs.some((c) => M[c][n] === 1), pode = cs.filter((c) => M[c][n] === 0); if (certo) pode.forEach((c) => por(c, n, -1)); else if (pode.length === 1) por(pode[0], n, 1); }
      if (this.nivel >= 2) for (let p = 0; p < n; p++) { const sim = IDS.filter((c) => M[c][p] === 1).length, tal = IDS.filter((c) => M[c][p] === 0); if (tal.length && sim === this.tam[p]) tal.forEach((c) => por(c, p, -1)); else if (tal.length && sim + tal.length === this.tam[p]) tal.forEach((c) => por(c, p, 1)); }
      this.cl = this.cl.filter((k) => { if (k.cs.some((c) => M[c][k.p] === 1)) return false; const r = k.cs.filter((c) => M[c][k.p] === 0); if (r.length === 1) { por(r[0], k.p, 1); return false; } return true; });
    }
  }
  certa(t) { return doTipo(t).find((c) => this.M[c][this.n] === 1) || null; }
  possiveis(t) { return doTipo(t).filter((c) => this.M[c][this.n] >= 0); }
  solucao() { const s = this.certa('s'), a = this.certa('a'), l = this.certa('l'); return s && a && l ? { s, arma: a, l } : null; }
  chute() { const q = (t) => this.certa(t) || sorte(this.possiveis(t), this.rnd); return { s: q('s'), arma: q('a'), l: q('l') }; }
  destino(G, mapa) { const j = G.J[this.me], lugar = this.certa('l'), abre = (c) => c !== j.pos && !G.fechado(c); let ops = (lugar ? LUG.filter((c) => c === lugar || this.M[c][this.me] === 1) : this.possiveis('l')).filter(abre); if (!ops.length) ops = LUG.filter(abre); let m = null, md = 1e9; for (const c of ops) { const d = mapa.dist(j.pos, c) + this.rnd() * 2; if (d < md) { md = d; m = c; } } return { c: m, d: mapa.dist(j.pos, m) }; }
  palpite(l) { const q = (t) => { const certo = this.certa(t), minhas = doTipo(t).filter((c) => this.M[c][this.me] === 1); return certo ? (minhas.length && this.rnd() < 0.6 ? sorte(minhas, this.rnd) : certo) : sorte(this.possiveis(t), this.rnd); }; return { s: q('s'), arma: q('a') }; }
  /* repete a carta que já mostrou a essa pessoa, para não entregar outra */
  mostrar(para, ops) { const k = this.mostrei[para] || (this.mostrei[para] = {}); let ja = ops.filter((c) => k[c]); if (!ja.length) ja = ops.filter((c) => Object.values(this.mostrei).some((q) => q[c])); const c = sorte(ja.length ? ja : ops, this.rnd); k[c] = true; return c; }
  /* qual prova usar agora (ou null) */
  prova(G, mapa, fase) {
    const j = G.J[this.me], tem = (id) => j.provas.includes(id), r = this.rnd, viv = G.J.filter((o) => o.id !== this.me); if (!j.provas.length || r() > [0, 0.4, 0.75, 0.95][this.nivel]) return null;
    if (fase === 'andar') { const { d } = this.destino(G, mapa); if (tem('d2') && d > 8) return { id: 'd2' }; if (tem('d1') && d > 7 && d < 14) return { id: 'd1' }; return null; }
    const inc = (t) => (this.certa(t) ? 0 : this.possiveis(t).length), pior = ['s', 'a', 'l'].sort((a, b) => inc(b) - inc(a))[0];
    if (tem('d7') && !this.solucao()) return { id: 'd7' };
    if (tem('cli') && !this.certa('a')) return { id: 'cli', c: sorte(this.possiveis('a'), r) };
    if (tem('p') && inc(pior)) { const o = this.possiveis(pior).filter((c) => this.M[c][this.me] !== 1); if (o.length) return { id: 'p', c: sorte(o, r) }; }
    if (tem('d5') && inc(pior)) { const sab = (p) => IDS.filter((c) => this.M[c][p] === 0 && C[c].tipo === pior).length, a = viv.slice().sort((x, y) => sab(y.id) - sab(x.id))[0]; if (sab(a.id)) return { id: 'd5', alvo: a.id, tipo: pior }; }
    if (tem('d8') && !j.escuta && G.J.length > 3) return { id: 'd8' };
    if (tem('pol') && r() < 0.45) { const a = viv.filter((o) => !o.fora && !o.preso && o.pos !== 'pol'); if (a.length) return { id: 'pol', alvo: sorte(a, r).id }; }
    return null;
  }
}

/* ---------- a partida ---------- */
/* io.emitir(evento, privados) espera a mesa mostrar; io.pedir(id, pedido) devolve a resposta da pessoa, ou null se ela sumiu ou o tempo acabou */
export class Partida {
  constructor(o) {
    const r = (this.rnd = o.rnd || Math.random); this.io = o.io; this.mapa = new Mapa(o.deitada); this.nivel = o.nivel || 2; this.horas = o.horas || (o.jog.length < 4 ? 8 : 7);
    this.env = { s: sorte(doTipo('s'), r), a: sorte(doTipo('a'), r), l: sorte(doTipo('l'), r) };
    const ini = embaralhar(this.mapa.p.inicio, r); this.J = o.jog.map((j, i) => ({ id: i, av: j.av, nome: j.nome || C['s' + j.av].nome, humano: !!j.humano, mao: [], pos: ini[i], fora: false, puxado: false, provas: [], preso: false, escuta: false }));
    const p0 = Math.floor(r() * this.J.length); embaralhar(IDS.filter((c) => !Object.values(this.env).includes(c)), r).forEach((c, i) => this.J[(p0 + i) % this.J.length].mao.push(c));
    this.primeiro = this.vez = Math.floor(r() * this.J.length); this.hora = 0; this.turnos = 0; this.fechados = {}; this.revirados = {}; this.pistas = []; this.apagao = false; this.temporal = false; this.fim = null; this.hist = []; this.limpas = [];
    this.ordem = embaralhar(EVENTOS, r); this.F = this.J.map(() => ({})); this.novos = this.J.map(() => []); const tam = this.J.map((j) => j.mao.length);
    this.mentes = this.J.map((j) => new Mente(j.id, this.J.length, tam, j.mao, j.humano ? 2 : this.nivel, r));
    this.J.forEach((j) => j.mao.forEach((c) => this.dono(j.id, c, j.id)));
  }
  fechado(l) { return this.fechados[l] > this.turnos; }
  revirado(l) { return this.revirados[l] > this.turnos; }
  lista(o) { return Object.keys(o).filter((l) => o[l] > this.turnos); }
  volta() { return this.J.filter((j) => !j.fora).length; }
  /* fatos do bloco de cada um: [carta, pessoa ou 'x' (envelope), 1 tem ou 0 não tem] */
  fato(i, c, p, v) { const f = this.F[i], k = c + '|' + p; if (f[k] !== v) { f[k] = v; this.novos[i].push([c, p, v]); } }
  dono(i, c, p) { this.J.forEach((j) => this.fato(i, c, j.id, j.id === p ? 1 : 0)); this.fato(i, c, 'x', 0); }
  todos(c, p, v) { this.J.forEach((j) => this.fato(j.id, c, p, v)); }
  async emitir(ev, priv = {}) { this.novos.forEach((f, i) => { if (f.length) { priv[i] = { ...(priv[i] || {}), f }; this.novos[i] = []; } }); await this.io.emitir(ev, priv); }
  /* pergunta à pessoa; se ela não responder direito, a mente dela decide */
  async quer(j, ped, vale, ia) { if (j.humano) { const x = await this.io.pedir(j.id, ped); if (x && vale(x)) return x; } return ia(); }
  publico() { return { J: this.J.map((j) => ({ id: j.id, av: j.av, nome: j.nome, humano: j.humano, pos: j.pos, fora: j.fora, n: j.mao.length, np: j.provas.length, preso: j.preso })), vez: this.vez, hora: this.hora, horas: this.horas, fechados: this.lista(this.fechados), revirados: this.lista(this.revirados), pistas: this.pistas, apagao: this.apagao, temporal: this.temporal, deitada: this.mapa.p.deitada, limpas: this.limpas, hist: this.hist }; }
  foto(i) { const j = this.J[i]; return { eu: i, mao: j.mao, provas: j.provas, fatos: Object.entries(this.F[i]).map(([k, v]) => { const [c, p] = k.split('|'); return [c, p === 'x' ? 'x' : +p, v]; }) }; }

  async rodar() {
    this.novos = this.J.map(() => []); const priv = {}; this.J.forEach((j) => (priv[j.id] = { foto: this.foto(j.id) })); await this.emitir({ t: 'inicio', ...this.publico() }, priv);
    while (!this.fim) { await this.turno(this.J[this.vez]); if (!this.fim) await this.proximo(); }
    await this.emitir({ t: 'fim', venceu: this.fim.venceu, como: this.fim.como, env: this.env, J: this.J.map((j) => ({ id: j.id, mao: j.mao })) });
    return this.fim;
  }
  async proximo() { const n = this.J.length; do { this.vez = (this.vez + 1) % n; if (this.vez === this.primeiro) { await this.novaHora(); if (this.fim) return; } } while (this.J[this.vez].fora); }

  async turno(j) {
    const m = this.mentes[j.id]; let bonus = 0, usou = 0, andou = false; this.turnos++; await this.emitir({ t: 'vez', j: j.id, fechados: this.lista(this.fechados), revirados: this.lista(this.revirados) });
    if (j.preso) { j.preso = false; andou = true; j.puxado = false; await this.emitir({ t: 'preso', j: j.id }); }
    /* 1: dados, bueiro, chave ou palpite de quem foi trazido */
    while (!andou && !this.fim) {
      const aqui = !!C[j.pos] && j.puxado, tun = TUNEL[j.pos] && !this.temporal && !this.fechado(TUNEL[j.pos]) ? TUNEL[j.pos] : null;
      const a = await this.quer(j, { tipo: 'acao', aqui, tunel: tun, bonus }, (x) => x.a === 'dados' || (x.a === 'bueiro' && tun) || (x.a === 'palpite' && aqui && this.valePalpite(x)) || (x.a === 'acusar' && this.valeAcusa(x)) || (x.a === 'prova' && this.valeProva(j, x, 'andar')), () => {
        const sol = this.hora > (m.nivel > 2 ? 0 : 1) && m.solucao(); if (sol) return { a: 'acusar', ...sol }; const p = !usou && m.prova(this, this.mapa, 'andar'); if (p) return { a: 'prova', ...p }; if (aqui && m.M[j.pos][m.n] >= 0 && this.rnd() < 0.75) return { a: 'palpite', ...m.palpite(j.pos) }; if (tun && !m.certa('l') && m.M[tun][m.n] >= 0) return { a: 'bueiro' }; return { a: 'dados' };
      });
      if (a.a === 'acusar') { await this.acusar(j, a); return; }
      if (a.a === 'prova') { usou++; const e = await this.usar(j, a); if (e === 'bonus') bonus += 4; if (e === 'chave') { await this.irPara(j, 'chave'); andou = true; } continue; }
      if (a.a === 'bueiro') { const de = j.pos; j.pos = tun; j.puxado = false; await this.emitir({ t: 'bueiro', j: j.id, de, para: tun }); andou = true; continue; }
      if (a.a === 'palpite') { j.puxado = false; await this.palpitar(j, a); return this.lugar(j, true, usou); }
      const d = [1 + Math.floor(this.rnd() * 6), 1 + Math.floor(this.rnd() * 6), Math.floor(this.rnd() * 6)], face = FACES[d[2]]; let n = d[0] + d[1] + bonus + (face === 'cafe' ? 3 : 0); if (this.apagao) n = Math.ceil(n / 2); if (this.temporal) n = Math.max(1, n - 1);
      await this.emitir({ t: 'dados', j: j.id, d, face, n, bonus }); if (face === 'lupa') await this.ganhar(j, sorte(LUG, this.rnd), 'dado'); if (face === 'sirene') await this.sirene(j);
      await this.irPara(j, face === 'taxi' ? 'taxi' : 'pe', n); andou = true;
    }
    if (!this.fim) await this.lugar(j, false, usou);
  }
  /* escolhe o destino e anda: a pé (n passos), de táxi ou com a chave-mestra (qualquer lugar aberto) */
  async irPara(j, como, n) {
    const m = this.mentes[j.id], pode = (x) => !!this.mapa.casas[x] && x !== j.pos && !(C[x] && this.fechado(x)) && (como === 'pe' || !!C[x]);
    const { c } = await this.quer(j, { tipo: 'destino', como, n: n || 0 }, (x) => pode(x.c), () => { const q = m.destino(this, this.mapa); if (como === 'pe' && q.d > n && j.provas.length < MAX_PROVAS) { const p = this.pistas.filter((k) => this.mapa.dist(j.pos, k) <= n && k !== j.pos); if (p.length) return { c: p[0] }; } return q; });
    const de = j.pos; j.puxado = false; if (como !== 'pe') { j.pos = c; await this.emitir({ t: 'direto', j: j.id, como, de, para: c }); return; }
    const casas = this.mapa.rota(de, c).slice(0, n); j.pos = casas[casas.length - 1]; const pega = casas.filter((k) => this.pistas.includes(k)); this.pistas = this.pistas.filter((k) => !pega.includes(k)); await this.emitir({ t: 'anda', j: j.id, de, casas, pega }); for (const k of pega) await this.ganhar(j, sorte(LUG, this.rnd), 'pista');
  }
  async ganhar(j, id, como) { if (j.provas.length >= MAX_PROVAS) { await this.emitir({ t: 'cheio', j: j.id, como }); return; } j.provas.push(id); await this.emitir({ t: 'ganha', j: j.id, como, np: j.provas.length }, { [j.id]: { prova: id } }); }
  async sirene(j) { const m = this.mentes[j.id], pode = (l) => LUG.includes(l) && !this.fechado(l), { c } = await this.quer(j, { tipo: 'sirene' }, (x) => pode(x.c), () => { const q = LUG.filter((l) => pode(l) && l !== j.pos), bom = q.filter((l) => m.M[l][m.n] < 0); return { c: sorte(bom.length ? bom : q, this.rnd) }; }); await this.fechar(c, 'sirene', j.id); }
  /* fica fechado por uma volta da mesa */
  async fechar(l, como, j) { this.fechados[l] = this.turnos + this.volta(); await this.emitir({ t: 'fecha', l, como, j }); }

  /* 2: palpite, vasculhar, provas, acusar, passar */
  async lugar(j, palpitou, usou) {
    const m = this.mentes[j.id]; let procurou = false;
    while (!this.fim) {
      const l = C[j.pos] ? j.pos : null, pode = { palpite: !!l && !palpitou, busca: !!l && !procurou && !this.revirado(l) && j.provas.length < MAX_PROVAS, revirado: !!l && this.revirado(l), cheio: j.provas.length >= MAX_PROVAS };
      const a = await this.quer(j, { tipo: 'lugar', l, pode }, (x) => x.a === 'passar' || (x.a === 'palpite' && pode.palpite && this.valePalpite(x)) || (x.a === 'busca' && pode.busca) || (x.a === 'acusar' && this.valeAcusa(x)) || (x.a === 'prova' && this.valeProva(j, x, 'sempre')), () => {
        const sol = this.hora > (m.nivel > 2 ? 0 : 1) && m.solucao(); if (sol) return { a: 'acusar', ...sol }; if (pode.palpite) return { a: 'palpite', ...m.palpite(l) }; if (pode.busca && this.rnd() < [0, 0.45, 0.6, 0.75][m.nivel]) return { a: 'busca' }; const p = usou < 1 && m.prova(this, this.mapa, 'sempre'); if (p) return { a: 'prova', ...p }; return { a: 'passar' };
      });
      if (a.a === 'passar') return; if (a.a === 'acusar') { await this.acusar(j, a); return; }
      if (a.a === 'palpite') { palpitou = true; await this.palpitar(j, a); }
      if (a.a === 'prova') { usou++; await this.usar(j, a); }
      if (a.a === 'busca') { procurou = true; await this.buscar(j, l); }
    }
  }
  async buscar(j, l) {
    const m = this.mentes[j.id], semente = Math.floor(this.rnd() * 1e6), dobro = this.apagao; await this.emitir({ t: 'busca', j: j.id, l, semente });
    const { achou } = await this.quer(j, { tipo: 'busca', l, semente, dobro }, (x) => typeof x.achou === 'boolean', () => ({ achou: !j.humano && this.rnd() < [0, 0.6, 0.75, 0.9][m.nivel] }));
    if (!achou) { await this.emitir({ t: 'nada', j: j.id, l }); return; } this.revirados[l] = this.turnos + 2 * this.volta(); await this.ganhar(j, l, 'busca'); if (dobro && j.provas.length < MAX_PROVAS) await this.ganhar(j, sorte(LUG, this.rnd), 'dobro');
  }
  valePalpite(x) { return C[x.s] && C[x.s].tipo === 's' && C[x.arma] && C[x.arma].tipo === 'a'; }
  valeAcusa(x) { return C[x.s] && C[x.s].tipo === 's' && C[x.arma] && C[x.arma].tipo === 'a' && C[x.l] && C[x.l].tipo === 'l'; }
  valeProva(j, x, fase) { const p = PROVAS[x.id]; if (!p || !j.provas.includes(x.id) || (p.fase !== 'sempre' && p.fase !== fase)) return false; const al = this.J[x.alvo]; if (x.id === 'd5') return !!al && al !== j && ['s', 'a', 'l'].includes(x.tipo); if (x.id === 'pol') return !!al && al !== j && !al.fora && !al.preso; if (x.id === 'cli') return !!C[x.c] && C[x.c].tipo === 'a'; if (x.id === 'p') return !!C[x.c]; if (x.id === 'd8') return !j.escuta; return true; }

  async palpitar(j, q) {
    const s = q.s, a = q.arma, l = j.pos, tr = [s, a, l], alvo = this.J.find((o) => 's' + o.av === s); let trazido = null; if (alvo && alvo !== j && alvo.pos !== l) { trazido = alvo.id; alvo.pos = l; alvo.puxado = true; }
    const h = { de: j.id, s, a, l, passou: [], quem: null, hora: this.hora }; this.hist.push(h); await this.emitir({ t: 'palpite', j: j.id, s, a, l, trazido });
    for (let k = 1; k < this.J.length; k++) {
      const p = this.J[(j.id + k) % this.J.length], tem = p.mao.filter((c) => tr.includes(c));
      if (!tem.length) { h.passou.push(p.id); tr.forEach((c) => this.todos(c, p.id, 0)); if (this.mentes.length) this.mentes.forEach((m) => { if (m.nivel >= 2 || m.me === j.id) m.naoTem(p.id, tr); }); await this.emitir({ t: 'passa', j: p.id, para: j.id }); continue; }
      const m = this.mentes[p.id], disf = p.provas.includes('d3'), r = tem.length === 1 && !disf ? { c: m.mostrar(j.id, tem) } : await this.quer(p, { tipo: 'mostrar', para: j.id, ops: tem, disfarce: disf, tr }, (x) => (disf && x.disfarce) || tem.includes(x.c), () => (disf && !p.humano && this.rnd() < 0.4 ? { disfarce: true } : { c: m.mostrar(j.id, tem) }));
      h.quem = p.id; this.mentes.forEach((o) => { if (o.me !== p.id) o.temUma(p.id, tr); });
      if (r.disfarce) { p.provas.splice(p.provas.indexOf('d3'), 1); h.disfarce = true; await this.emitir({ t: 'disfarce', j: p.id, para: j.id }); return; }
      const priv = { [j.id]: { c: r.c }, [p.id]: { c: r.c } }; (m.mostrei[j.id] = m.mostrei[j.id] || {})[r.c] = true; this.dono(j.id, r.c, p.id); this.mentes[j.id].viu(p.id, r.c);
      this.J.forEach((o) => { if (o.escuta && o !== j && o !== p) { o.escuta = false; priv[o.id] = { c: r.c, escuta: 1 }; this.dono(o.id, r.c, p.id); this.mentes[o.id].viu(p.id, r.c); } }); await this.emitir({ t: 'mostra', de: p.id, para: j.id }, priv); return;
    }
    await this.emitir({ t: 'silencio', j: j.id });
  }
  async usar(j, x) {
    const id = x.id, m = this.mentes[j.id], eu = j.id; j.provas.splice(j.provas.indexOf(id), 1); const ev = { t: 'prova', j: eu, id, np: j.provas.length };
    if (id === 'd1') { await this.emitir(ev); return 'bonus'; } if (id === 'd2') { await this.emitir(ev); return 'chave'; }
    if (id === 'd8') { j.escuta = true; await this.emitir(ev); return; }
    if (id === 'd7') { const o = IDS.filter((c) => !Object.values(this.env).includes(c) && this.F[eu][c + '|x'] == null), c = o.length ? sorte(o, this.rnd) : null; if (c) { this.fato(eu, c, 'x', 0); m.envelope(c, false); } await this.emitir(ev, { [eu]: { c } }); return; }
    if (id === 'cli') { const sim = this.env.a === x.c; this.fato(eu, x.c, 'x', sim ? 1 : 0); m.envelope(x.c, sim); await this.emitir(ev, { [eu]: { c: x.c, sim } }); return; }
    if (id === 'p') { const q = this.J.find((o) => o !== j && o.mao.includes(x.c)), c = x.c; if (q) { this.J.forEach((o) => this.dono(o.id, c, q.id)); this.mentes.forEach((o) => o.viu(q.id, c)); } else { this.J.forEach((o) => { if (o !== j) this.todos(c, o.id, 0); }); if (!j.mao.includes(c)) this.fato(eu, c, 'x', 1); this.mentes.forEach((o) => this.J.forEach((k) => { if (k !== j) o.naoTem(k.id, [c]); })); } await this.emitir({ ...ev, c, quem: q ? q.id : null }); return; }
    if (id === 'd5') { const al = this.J[x.alvo], ops = al.mao.filter((c) => C[c].tipo === x.tipo), nova = ops.filter((c) => this.F[eu][c + '|' + al.id] !== 1), c = ops.length ? sorte(nova.length ? nova : ops, this.rnd) : null; if (c) { this.dono(eu, c, al.id); m.viu(al.id, c); } else { doTipo(x.tipo).forEach((k) => this.fato(eu, k, al.id, 0)); m.naoTem(al.id, doTipo(x.tipo)); } await this.emitir({ ...ev, alvo: al.id, tipo: x.tipo }, { [eu]: { c }, [al.id]: { c } }); return; }
    if (id === 'pol') { const al = this.J[x.alvo], de = al.pos; al.pos = 'pol'; al.preso = true; al.puxado = true; await this.emitir({ ...ev, alvo: al.id, de }); }
  }
  async acusar(j, x) {
    const q = { s: x.s, a: x.arma, l: x.l }, ok = q.s === this.env.s && q.a === this.env.a && q.l === this.env.l; await this.emitir({ t: 'acusa', j: j.id, ...q });
    if (ok) { this.fim = { venceu: [j.id], como: 'acusou' }; return true; } j.fora = true; await this.emitir({ t: 'erro', j: j.id }, { [j.id]: { env: this.env } }); if (this.J.every((o) => o.fora)) this.fim = { venceu: [], como: 'todos' }; else if (this.J.every((o) => o.fora || !o.humano) && this.J.some((o) => o.humano) && this.io.sozinhos && (await this.io.sozinhos())) this.fim = { venceu: [], como: 'desistiu' }; return false;
  }

  /* ---------- o relógio da noite ---------- */
  async novaHora() {
    this.hora++; const era = { apagao: this.apagao, temporal: this.temporal }; this.apagao = this.temporal = false; if (this.hora >= this.horas) return this.amanhecer(era);
    const ev = this.ordem[(this.hora - 1) % this.ordem.length], P = { t: 'hora', h: this.hora, ev, era }, r = this.rnd;
    if (ev === 'apagao') { this.apagao = true; return this.emitir(P); } if (ev === 'temporal') { this.temporal = true; return this.emitir(P); }
    if (ev === 'telefonema') { const o = IDS.filter((c) => !Object.values(this.env).includes(c) && !this.limpas.includes(c)), dif = o.filter((c) => this.J.filter((j) => this.F[j.id][c + '|x'] === 0).length <= 1), c = sorte(dif.length ? dif : o, r); this.limpas.push(c); this.J.forEach((j) => this.fato(j.id, c, 'x', 0)); this.mentes.forEach((m) => m.envelope(c, false)); return this.emitir({ ...P, c }); }
    if (ev === 'vulto') { const o = Object.keys(this.mapa.casas).filter((k) => !C[k] && !this.pistas.includes(k) && this.J.every((j) => this.mapa.dist(j.pos, k) > 2)), a = sorte(o, r), b = sorte(o.filter((k) => this.mapa.dist(a, k) > 4), r); this.pistas = this.pistas.concat([a, b].filter(Boolean)); return this.emitir({ ...P, pistas: this.pistas }); }
    if (ev === 'ronda') { const l = sorte(LUG.filter((c) => !this.fechado(c)), r); this.fechados[l] = this.turnos + this.volta() + 1; return this.emitir({ ...P, l }); }
    /* troca de favores: cada um mostra uma carta ao próximo que ainda está no caso */
    await this.emitir(P); const n = this.J.length, viz = (i) => { let k = i; do k = (k + 1) % n; while (this.J[k].fora && k !== i); return k; };
    const cs = await Promise.all(this.J.map((j) => { const v = viz(j.id); return v === j.id ? null : this.quer(j, { tipo: 'troca', para: v, ops: j.mao }, (x) => j.mao.includes(x.c), () => ({ c: this.mentes[j.id].mostrar(v, j.mao) })); })), priv = {}, pares = [];
    this.J.forEach((j, i) => { if (!cs[i]) return; const v = viz(i), c = cs[i].c; pares.push([i, v]); (priv[i] = priv[i] || {}).dei = c; (priv[v] = priv[v] || {}).vi = (priv[v].vi || []).concat([[i, c]]); (this.mentes[i].mostrei[v] = this.mentes[i].mostrei[v] || {})[c] = true; this.dono(v, c, i); this.mentes[v].viu(i, c); }); await this.emitir({ t: 'trocou', pares }, priv);
  }
  /* 6h: todo mundo que ainda está no caso entrega a acusação final */
  async amanhecer(era) {
    await this.emitir({ t: 'hora', h: this.hora, ev: 'amanhece', era }); const viv = this.J.filter((j) => !j.fora);
    const r = await Promise.all(viv.map((j) => this.quer(j, { tipo: 'final' }, (x) => this.valeAcusa(x), () => this.mentes[j.id].chute()))), lista = viv.map((j, i) => ({ j: j.id, s: r[i].s, a: r[i].arma, l: r[i].l }));
    this.fim = { venceu: lista.filter((q) => q.s === this.env.s && q.a === this.env.a && q.l === this.env.l).map((q) => q.j), como: 'amanheceu' }; await this.emitir({ t: 'finais', lista });
  }
}
