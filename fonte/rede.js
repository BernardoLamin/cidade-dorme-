/* salas: caixa de mensagens no servidor, o mesmo do Cidade Dorme. Funciona em qualquer rede e sobrevive a quedas curtas. */
let SERVIDOR = 'https://br-gentle-cell-bcimgw5n-sala.compute.c-16.us-east-1.aws.neon.tech/';
try { const q = new URLSearchParams(location.search).get('srv'); if (q) SERVIDOR = q; } catch (e) {}
export function post(obj, ms) {
  const ctl = window.AbortController ? new AbortController() : null, t = setTimeout(() => ctl && ctl.abort(), ms || 15000);
  return fetch(SERVIDOR, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(obj), signal: ctl ? ctl.signal : undefined }).then((r) => { clearTimeout(t); if (!r.ok) throw new Error('http ' + r.status); return r.json(); }, (e) => { clearTimeout(t); throw e; });
}
export const novoId = () => 'c' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const codigo = () => { const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; for (let i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)]; return c; };
export const limparNome = (n) => String(n || '').replace(/[<>&"]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12);

export class Canal {
  constructor(sala, eu, ultimo, aoReceber, aoEstado) { Object.assign(this, { sala, eu, ultimo: ultimo || 0, aoReceber, aoEstado, vivo: true, fila: [], enviando: false, falhas: 0 }); this.laco(); }
  async laco() {
    while (this.vivo) {
      try {
        const r = await post({ acao: 'rec', sala: this.sala, para: this.eu, depois: this.ultimo, espera: 8000 }, 20000); if (!this.vivo) return; this.falhas = 0; if (this.aoEstado) this.aoEstado(true, r.hostIdade);
        for (const m of r.msgs || []) { if (m.id <= this.ultimo) continue; this.ultimo = m.id; let d; try { d = JSON.parse(m.corpo); } catch (e) { continue; } try { this.aoReceber(m.de, d); } catch (e) { console.error(e); } } if (r.ultimo > this.ultimo) this.ultimo = r.ultimo;
        await new Promise((ok) => setTimeout(ok, 0));
      } catch (e) { if (!this.vivo) return; this.falhas++; if (this.aoEstado) this.aoEstado(false, null); await new Promise((ok) => setTimeout(ok, Math.min(5000, 800 * this.falhas))); }
    }
  }
  enviar(para, d) { if (!this.vivo) return; this.fila.push({ para, corpo: JSON.stringify(d) }); if (!this.enviando) setTimeout(() => this.descarregar(), 0); }
  descarregar() {
    if (this.enviando || !this.fila.length || !this.vivo) return; this.enviando = true; const lote = []; let tam = 0; while (this.fila.length && lote.length < 20 && tam < 90000) { const it = this.fila.shift(); tam += it.corpo.length; lote.push(it); }
    post({ acao: 'env', sala: this.sala, de: this.eu, itens: lote }).then(() => { this.enviando = false; if (this.fila.length) this.descarregar(); }, () => { this.enviando = false; this.fila = lote.concat(this.fila); if (this.vivo) setTimeout(() => this.descarregar(), 1500); });
  }
  fechar() { this.vivo = false; this.fila = []; }
}

/* ---------- quem comanda a sala (TV ou celular) ---------- */
/* vagas: [{id: 'c…' ou 'eu', nome, av, ficha, on, visto}] */
export class Anfitriao {
  static async criar(o) { for (let k = 0; k < 5; k++) { const c = codigo(), r = await post({ acao: 'criar', sala: c }); if (r.ok) return new Anfitriao(c, o, 0); } throw new Error('sala'); }
  /* reabre a sala de uma partida interrompida */
  static async reabrir(c, ultimo, vagas, o) { await post({ acao: 'criar', sala: c, retomar: true }); const a = new Anfitriao(c, o, ultimo); a.vagas = vagas.map((v) => ({ ...v, on: v.id === 'eu', visto: 0 })); a.ord = 1 + Math.max(0, ...vagas.map((v) => v.ord || 0)); return a; }
  constructor(cod, o, ultimo) { this.cod = cod; this.o = o; this.vagas = []; this.perg = {}; this.np = 0; this.ord = 0; this.max = 6; this.fechada = false; this.canal = new Canal(cod, 'host', ultimo, (de, d) => this.recebe(de, d), (ok) => o.aoRede && o.aoRede(ok)); this.bat = setInterval(() => { const t = Date.now(); let m = false; for (const v of this.vagas) if (v.id !== 'eu' && v.on && t - v.visto > 30000) { v.on = false; m = true; this.soltar(v); if (!this.fechada && t - v.visto > 60000) this.vagas.splice(this.vagas.indexOf(v), 1); } if (m) o.aoMudar(); }, 4000); }
  livre(av, sem) { const us = this.vagas.filter((v) => v !== sem).map((v) => v.av); if (av && !us.includes(av)) return av; return [1, 2, 3, 4, 5, 6, 7, 8].filter((a) => !us.includes(a))[Math.floor(Math.random() * (8 - us.length))]; }
  nomeLivre(n, sem) { const b = n; let k = 2; while (this.vagas.some((v) => v !== sem && v.nome.toLowerCase() === n.toLowerCase())) n = b.slice(0, 10) + ' ' + k++; return n; }
  euEntro(nome, av) { this.vagas.unshift({ id: 'eu', nome, av, on: true, visto: 0, ord: this.ord++ }); }
  recebe(de, d) {
    if (!/^c[a-z0-9]+$/.test(de) || !d) return; const v = this.vagas.find((x) => x.id === de); if (v) { v.visto = Date.now(); if (!v.on) { v.on = true; this.o.aoVoltar(v); this.o.aoMudar(); } }
    if (d.t === 'entrar' || d.t === 'entra') {
      if (d.t === 'entrar' || d.jogo !== 'detetive') { this.canal.enviar(de, { t: 'erro', msg: 'Essa sala é do jogo de detetive. Volte e escolha O Caso da Cidade.' }); return; }
      const velho = d.ficha && this.vagas.find((x) => x.ficha === d.ficha); if (velho) { velho.id = de; velho.on = true; velho.visto = Date.now(); this.canal.enviar(de, { t: 'dentro', ficha: velho.ficha }); this.o.aoVoltar(velho); this.o.aoMudar(); return; }
      if (this.fechada) { this.canal.enviar(de, { t: 'erro', msg: 'O caso dessa sala já começou.' }); return; } if (this.vagas.length >= this.max) { this.canal.enviar(de, { t: 'erro', msg: 'A sala está cheia.' }); return; }
      const n = { id: de, nome: this.nomeLivre(limparNome(d.nome) || 'Detetive'), av: this.livre(+d.av), ficha: novoId(), on: true, visto: Date.now(), ord: this.ord++ }; this.vagas.push(n); this.canal.enviar(de, { t: 'dentro', ficha: n.ficha }); this.o.aoMudar(n); return;
    }
    if (!v) { if (d.t !== 'tchau') this.canal.enviar(de, { t: 'erro', msg: 'Você saiu dessa sala.' }); return; }
    if (d.t === 'tchau') { v.on = false; this.soltar(v); if (!this.fechada) this.vagas.splice(this.vagas.indexOf(v), 1); this.o.aoMudar(); return; }
    if (d.t === 'resp') { const p = this.perg[d.n]; if (p && p.id === de) p.ok(d.r); return; }
    if (d.t === 'av' && !this.fechada) { const a = +d.av; if (a >= 1 && a <= 8 && this.livre(a, v) === a) { v.av = a; this.o.aoMudar(); } return; }
    if (this.o.aoPedido) this.o.aoPedido(v, d);
  }
  capitao() { return this.vagas.filter((v) => v.on).sort((a, b) => a.ord - b.ord)[0] || null; }
  para(v, d) { if (v.id !== 'eu') this.canal.enviar(v.id, d); }
  /* pergunta a quem está longe, com prazo em segundos */
  perguntar(v, ped, prazo) { const n = ++this.np; return new Promise((ok) => { const fim = (r) => { if (!this.perg[n]) return; clearTimeout(this.perg[n].tm); delete this.perg[n]; if (r === null) this.para(v, { t: 'chega', n }); ok(r); }; this.perg[n] = { id: v.id, v, ped, ok: fim, tm: setTimeout(() => fim(null), prazo * 1000 + 2500), ate: Date.now() + prazo * 1000 }; this.para(v, { t: 'pede', n, ped: { ...ped, prazo } }); }); }
  soltar(v) { setTimeout(() => { if (!v.on) for (const n in this.perg) if (this.perg[n].v === v) this.perg[n].ok(null); }, this.fechada ? 9000 : 0); }
  /* quem voltou recebe de novo a pergunta que estava aberta */
  repetir(v) { for (const n in this.perg) { const p = this.perg[n]; if (p.v === v) { p.id = v.id; this.para(v, { t: 'pede', n: +n, ped: { ...p.ped, prazo: Math.max(5, Math.round((p.ate - Date.now()) / 1000)) } }); } } }
  fechar() { for (const v of this.vagas) this.para(v, { t: 'fechou' }); clearInterval(this.bat); setTimeout(() => this.canal.fechar(), 1200); }
}

/* ---------- quem entra na sala ---------- */
export class Visita {
  static async entrar(cod, nome, av, ficha, o) { const r = await post({ acao: 'sala', sala: cod }); if (!r.existe) throw new Error('nao'); return new Visita(cod, nome, av, ficha, o); }
  constructor(cod, nome, av, ficha, o) { this.cod = cod; this.eu = novoId(); this.ficha = ficha; this.canal = new Canal(cod, this.eu, 0, (de, d) => { if (de !== 'host') return; if (d.t === 'dentro') { this.ficha = d.ficha; clearTimeout(this.esp); } o.aoReceber(d); }, (ok, idade) => o.aoRede && o.aoRede(ok, idade)); this.canal.enviar('host', { t: 'entra', jogo: 'detetive', nome, av, ficha }); this.bat = setInterval(() => this.canal.enviar('host', { t: 'oi' }), 8000); this.esp = setTimeout(() => o.aoReceber({ t: 'erro', msg: 'Quem criou a sala não respondeu. Confira se o jogo está aberto lá.' }), 16000); }
  enviar(d) { this.canal.enviar('host', d); }
  fechar(avisa) { clearTimeout(this.esp); clearInterval(this.bat); if (avisa) this.enviar({ t: 'tchau' }); setTimeout(() => this.canal.fechar(), avisa ? 900 : 0); }
}
