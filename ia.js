/* Cidade Dorme: agentes (moradores controlados pelo jogo).
   Cada agente só enxerga o que um jogador naquele lugar enxergaria (a mesma visão que o anfitrião manda aos humanos).
   Com chave do Gemini, as falas e as suspeitas vêm do modelo; sem chave, de regras e falas prontas. */
(function () {
'use strict';
var CD = window.CD, S = CD.S, u = CD.u, esc = u.esc;

var PERSONAGENS = [
  { nome: 'Dona Cida', av: 4, jeito: 'senhora fofoqueira e desconfiada, chama todo mundo de "meu filho" ou "minha filha"' },
  { nome: 'Seu Tião', av: 2, jeito: 'aposentado calmo e analítico, pensa em voz alta e gosta de lógica' },
  { nome: 'Bia', av: 1, jeito: 'jovem nervosa e exagerada, se assusta fácil e usa exclamações' },
  { nome: 'Rafa', av: 7, jeito: 'piadista debochado, faz graça até sob pressão' },
  { nome: 'Zé Grilo', av: 5, jeito: 'teimoso e desconfiado, cobra explicações e custa a mudar de ideia, mas escuta' },
  { nome: 'Marta', av: 6, jeito: 'professora educada e observadora, aponta contradições' },
  { nome: 'Juca', av: 3, jeito: 'ansioso que fala demais e às vezes se enrola' },
  { nome: 'Léo', av: 8, jeito: 'frio e direto, frases curtas, faz perguntas secas e certeiras' }
];
var NOME_PAPEL = { vilao: 'Assassino', medico: 'Médico', investigador: 'Investigador', inocente: 'Inocente', vingador: 'Vingador', anjo: 'Anjo', policial: 'Policial', bobo: 'Bobo' };

/* ---------------- falas prontas ---------------- */
var F = {
  secretoOk: ['Fechado, vamos de {X} então.', 'Boa ideia, {X} é perigoso pra gente.', 'Pode ser {X}. Eu sigo você.'],
  secreto: ['Bora jogar a culpa em {X}, tá fácil.', 'Fechado. Hoje à noite vai ser {X}.', 'Fica quieto no debate, deixa que eu puxo pra {X}.', 'Cuidado, tão desconfiando de nós. Vamos de {X}.'],
  mortos: ['Morri sem entender nada, sério.', 'Daqui de cima eu aposto em {X}.', 'Pelo menos aqui ninguém me acusa mais.', 'Vocês viram o jeito do {X}? Eu tinha certeza.', 'Que vergonha morrer assim, gente.', 'Agora é torcer pela cidade. Eu voto em {X}, de longe.'],
  ultimas: ['Eu era inocente... achem quem fez isso.', 'Não confiem em ninguém. Ninguém mesmo.', 'Eu não vi nada. Estava escuro demais.', 'Cuidem de vocês. Eu não consegui.'],
  ultimasSusp: ['Foi {X}. Eu sei que foi.', 'Fiquem de olho em {X}...', '{X} estava estranho a noite toda.', 'Se eu fosse vocês, eu votava em {X}.', 'Pensem bem antes de confiar em {X}.'],
  acusar: ['Tô de olho em {X}. Quieto demais hoje.', 'Sei não... {X} tá estranho.', 'Meu voto vai pra {X}. Alguém discorda?', '{X}, explica onde você tava ontem à noite.',
    'Não confio em {X} nem um pouco.', 'Reparem como {X} muda de assunto toda vez.', 'Se não for {X}, eu como meu chapéu.'],
  defender: ['Eu? Tava dormindo, gente!', 'Para tudo, eu sou inocente!', 'Vocês tão perdendo tempo comigo enquanto o assassino ri.', 'Pode votar em mim, mas depois não chora quando descobrir.',
    'Acusar sem prova é fácil, né?', 'Olha quem fala... desconfia de quem me acusou.'],
  bobo: ['Ontem tava tão escuro que nem dava pra ver o rosto de quem... quer dizer, imagino que tava escuro.', 'Eu fiquei em casa. Mais ou menos. Fiquei, sim.', 'Calma, gente, ninguém precisa sair acusando ninguém agora, né?', 'Por que todo mundo tá olhando pra mim? Eu só passei pela praça... de dia.', 'A vítima nem gritou, coitada. Pelo menos foi o que eu ouvi dizer.'],
  geral: ['Alguém viu alguma coisa ontem?', 'Quem ficou quieto até agora? Isso é suspeito.', 'Precisamos votar em alguém, não dá pra perder mais um.', 'Acho que o assassino tá falando demais.',
    'Pensem em quem morreu e quem ganhou com isso.', 'Ninguém aqui é santo, hein.'],
  reacao: ['Não acredito...', 'Era {P}! Agora complicou.', 'Isso não tá certo, gente.', 'Eu sabia que ia dar ruim.'],
  claimSaiu: ['Sou o investigador. Investiguei {X} e saiu de casa ontem à noite!', 'Vou abrir o jogo: sou investigador, e {X} saiu de casa. Votem!'],
  claimFicou: ['Investiguei {X}: ficou em casa. Pode tirar da lista.'],
  respPapel: ['{X}, quem for médico não vai se expor agora, né? Senão morre hoje.', 'Boa tentativa, {X}. Ninguém vai entregar isso de graça.', 'Se o médico falar, vira alvo, {X}. Melhor ficar quieto.'],
  respVoto: ['{X}, eu voto em {P}. Tá estranho desde ontem.', 'Em {P}, {X}. Não me convenceu até agora.', 'Eu tô entre dois, mas hoje vou em {P}.'],
  respGeral: ['Sei lá, {X}... eu ainda tô de olho em {P}.', 'Pergunta boa, {X}. Eu desconfio de {P}, mas sem certeza.'],
  espiaVulto: ['Ontem espiei pela janela e vi um vulto saindo da casa de {X}... não tenho certeza, mas vi.', 'Não dormi direito. Vi alguém saindo da casa de {X} de madrugada.', '{X}, explica uma coisa: o que era aquele vulto na sua porta ontem?'],
  fakeClaim: ['Vou falar: sou o investigador. {X} saiu de casa ontem!', 'Investiguei {X} e saiu de casa. Tô falando sério.'],
  noiteParceiro: ['Vamos no {X} hoje?', 'Acho que {X} desconfia da gente. Vamos nele?', 'Fechado, vou no {X}.'],
  defesaOutro: ['Não me convenceu.', 'Até que faz sentido o que falou...', 'Discurso bonito, mas eu voto culpado.', 'Fiquei na dúvida agora.'],
  fim: ['Boa partida, gente.', 'Eu sabia!', 'Quero revanche.']
};
function sortear(a) { return a[Math.floor(Math.random() * a.length)]; }
function preencher(t, X, P) { return t.replace(/\{X\}/g, X || 'alguém').replace(/\{P\}/g, P || ''); }
function entre(a, b) { return a + Math.random() * (b - a); }

/* ---------------- cliente do Gemini ---------------- */
var SERVIDOR = 'https://br-gentle-cell-bcimgw5n-gemini.compute.c-16.us-east-1.aws.neon.tech/';
function chaveLocal() { return (S.iaChave || '').trim(); }
var MODELOS = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.1-flash-lite', 'gemini-flash-latest', 'gemini-2.5-flash'];
var Gem = { fila: [], ocupado: false, ultimo: 0, pausaAte: 0, modelo: 0, ok: 0, falhas: 0 };
/* com o Gemini funcionando, os agentes só falam pela IA (sem falas prontas); depois de 3 falhas seguidas, as falas prontas voltam */
function iaViva() { return IA.status !== 'chave' && Gem.falhas < 3; }
function limparJson(t) { t = String(t || '').trim(); var a = t.indexOf('{'), b = t.lastIndexOf('}'); return a >= 0 && b > a ? t.slice(a, b + 1) : t; }
function chamar(sistema, texto) {
  if (!chaveLocal()) return chamarServidor(sistema, texto);
  var chave = (S.iaChave || '').trim(), modelo = MODELOS[Gem.modelo] || MODELOS[0];
  var corpo = { systemInstruction: { parts: [{ text: sistema }] }, contents: [{ role: 'user', parts: [{ text: texto }] }],
    generationConfig: { temperature: 1.0, maxOutputTokens: 300, responseMimeType: 'application/json' } };
  corpo.generationConfig.thinkingConfig = /2\.5/.test(modelo) ? { thinkingBudget: 0 } : { thinkingLevel: 'minimal' };
  var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
  return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modelo + ':generateContent?key=' + encodeURIComponent(chave), {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo), signal: ctl ? ctl.signal : undefined
  }).then(function (r) {
    clearTimeout(t);
    if (!r.ok) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        var msg = (j && j.error && (j.error.message + ' ' + j.error.status)) || '';
        var e = new Error('http ' + r.status); e.status = r.status;
        if (r.status === 400 && !/api key|api_key|permission|unauthenticated/i.test(msg)) e.status = 404;
        throw e;
      });
    }
    return r.json();
  }).then(function (j) {
    var p = j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
    var txt = (p || []).map(function (x) { return x.text || ''; }).join('');
    return JSON.parse(limparJson(txt));
  });
}
function chamarServidor(sistema, texto) {
  var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
  return fetch(SERVIDOR, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sistema: sistema, texto: texto }), signal: ctl ? ctl.signal : undefined })
    .then(function (r) {
      clearTimeout(t);
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error('http ' + r.status); e.status = r.status === 404 ? 502 : r.status; throw e; }
        return j;
      });
    });
}
/* fila com intervalo (o plano gratuito aceita poucas chamadas por minuto); quem espera demais desiste e usa a fala pronta */
function pedirIA(sistema, texto, prazo, urgente) {
  return new Promise(function (ok) {
    if (Date.now() < Gem.pausaAte || (IA.status === 'chave' && chaveLocal())) { ok(null); return; }
    var item = { s: sistema, t: texto, ok: ok, limite: Date.now() + (prazo || 30000) };
    if (urgente) Gem.fila.unshift(item); else Gem.fila.push(item);
    if (Gem.fila.length > 6) Gem.fila.shift().ok(null);
    proximaIA();
  });
}
function proximaIA() {
  if (Gem.ocupado || !Gem.fila.length) return;
  var espera = Math.max(0, Gem.ultimo + 4300 - Date.now());
  if (espera) { setTimeout(proximaIA, espera); return; }
  var item = Gem.fila.shift();
  if (Date.now() > item.limite) { item.ok(null); proximaIA(); return; }
  Gem.ocupado = true; Gem.ultimo = Date.now();
  chamar(item.s, item.t).then(function (r) {
    Gem.ocupado = false; Gem.ok++; Gem.falhas = 0; definirStatus('ok'); item.ok(r); proximaIA();
  }, function (e) {
    Gem.ocupado = false;
    var st = e && e.status;
    if (!(st === 404 && chaveLocal() && Gem.modelo < MODELOS.length - 1)) Gem.falhas++;
    if (st === 404 && chaveLocal() && Gem.modelo < MODELOS.length - 1) { Gem.modelo++; Gem.fila.unshift(item); proximaIA(); return; }
    if (st === 429) { Gem.pausaAte = Date.now() + 30000; definirStatus('limite'); }
    else if (st === 400 || st === 401 || st === 403) definirStatus('chave');
    else definirStatus('falha');
    item.ok(null); proximaIA();
  });
}
function definirStatus(s) {
  if (IA.status === s) return;
  IA.status = s;
  if (S.tela === 'lobby' && S.souHost) {
    var el = document.getElementById('iaStatus'); if (el) el.innerHTML = textoStatus();
  }
}
function textoStatus() {
  var st = IA.status;
  if (st === 'ok') return '<b style="color:#5fe08a">Gemini ligado.</b> Os agentes pensam e conversam de verdade.';
  if (st === 'chave') return chaveLocal() ? '<b style="color:#ff7a7a">A chave não funcionou.</b> Confira se copiou inteira.' : '<b style="color:#ff7a7a">A chave guardada no servidor foi recusada pelo Gemini.</b> Os agentes usam falas prontas.';
  if (st === 'limite') return 'O Gemini pediu uma pausa (limite do plano gratuito). Os agentes usam falas prontas por alguns segundos.';
  if (st === 'falha') return 'O Gemini não respondeu. Tente de novo; enquanto isso, falas prontas.';
  if (st === 'testando') return 'Testando a chave...';
  return chaveLocal() ? 'Usando a chave salva neste celular. Toque em Testar para conferir.' : 'IA ligada pela chave guardada no servidor do jogo. Toque em Testar para conferir.';
}

/* ---------------- memória e leitura da situação ---------------- */
var timers = [];
function agendar(ms, fn) { timers.push(setTimeout(fn, CD.u && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.min(ms, 400) : ms)); }
function nomeDe(api, i) { var s = api.G().slots[i]; return s ? s.nome : ''; }
function memoria(slot) {
  if (!slot.mem || !slot.mem.susp) slot.mem = { susp: {}, inv: {}, agendado: {}, falas: 0, fezClaim: {}, fakeClaim: false, ameaca: {}, alvoParceiro: null, investigados: {} };
  return slot.mem;
}
function vivosDe(v) { return v.g.jogadores.filter(function (j) { return j.vivo; }); }
var ESPIA_R = { vulto: 'viu um VULTO saindo da casa (pista fraca, pode ser engano)', quieto: 'viu a casa QUIETA (pista fraca)', escuro: 'não conseguiu ver nada (estava escuro)' };
function aprender(v, mem) {
  var g = v.g;
  g.alibis.forEach(function (id) { mem.susp[id] = -10; });
  /* quem foi atacado à noite (e voltou com o anjo) com certeza não é assassino */
  g.jogadores.forEach(function (j) { if (j.atacado && j.vivo) mem.susp[j.id] = -10; });
  if (v.inv && ESPIA_R[v.inv.r]) {
    mem.espiou = mem.espiou || {}; mem.espiou[v.inv.alvo] = v.inv.r;
    if (v.inv.r === 'vulto') mem.susp[v.inv.alvo] = (mem.susp[v.inv.alvo] || 0) + 3;
    else if (v.inv.r === 'quieto') mem.susp[v.inv.alvo] = (mem.susp[v.inv.alvo] || 0) - 1.5;
  } else if (v.inv) {
    mem.inv[v.inv.alvo] = v.inv.r; mem.investigados[v.inv.alvo] = true;
    var medicoMorto = g.jogadores.some(function (j) { return j.papel === 'medico' && !j.vivo; });
    if (v.inv.r === 'assassino') mem.susp[v.inv.alvo] = 20;
    else if (v.inv.r === 'naoassassino') mem.susp[v.inv.alvo] = -10;
    else if (v.inv.r === 'ficou') mem.susp[v.inv.alvo] = -8;
    else mem.susp[v.inv.alvo] = Math.max(mem.susp[v.inv.alvo] || 0, medicoMorto ? 12 : 4);
  }
  /* caderno da dupla de investigadores: o que o parceiro descobriu vale como se fosse seu */
  (g.caderno || []).forEach(function (c) {
    if (mem.inv[c.alvo] === c.r) return;
    mem.inv[c.alvo] = c.r; mem.investigados[c.alvo] = true; (mem.invDe = mem.invDe || {})[c.alvo] = c.de;
    if (c.r === 'assassino') mem.susp[c.alvo] = 20; else if (c.r === 'naoassassino' || c.r === 'ficou') mem.susp[c.alvo] = -8; else mem.susp[c.alvo] = Math.max(mem.susp[c.alvo] || 0, 4);
  });
  /* o que o agente viu vigiando a casa atacada */
  (g.visoes || []).forEach(function (vi) {
    var k = 'vis' + vi.n + '_' + vi.alvo; if (vi.de !== v.me || mem[k]) return; mem[k] = true;
    vi.quem.forEach(function (id) { if (id !== v.me && g.jogadores[id].vivo && (mem.susp[id] || 0) > -5) mem.susp[id] = (mem.susp[id] || 0) + 2.5; });
  });
  if (v.carta) v.carta.forEach(function (id) { if (id !== v.me && (mem.susp[id] || 0) > -5) mem.susp[id] = (mem.susp[id] || 0) + 0.15; });
  /* pista da cena e últimas palavras pesam um pouco, uma vez por dia */
  if (v.cena && !mem['cena' + g.dia]) { mem['cena' + g.dia] = true; v.cena.quem.forEach(function (id) { if (id !== v.me && (mem.susp[id] || 0) > -5) mem.susp[id] = (mem.susp[id] || 0) + 1; }); }
  if (v.ultimas && v.ultimas.suspeito != null && !mem['ult' + g.dia + v.ultimas.id]) { mem['ult' + g.dia + v.ultimas.id] = true; var sp = v.ultimas.suspeito; if (sp !== v.me && (mem.susp[sp] || 0) > -5) mem.susp[sp] = (mem.susp[sp] || 0) + 1.2; }
  g.jogadores.forEach(function (j) { if (!j.vivo) delete mem.susp[j.id]; });
}
/* quem fala a verdade precisa ser ouvido: se o que a pessoa diz bate com os fatos públicos, o agente acredita */
function crer(v, mem, m, txt, i, me) {
  if (m.de === i || me.papel === 'vilao') return;
  var g = v.g, motivo = null, jd = g.jogadores[m.de]; if (!jd) return;
  var papel = (txt.match(/\bsou (?:o |a )?(anjo|m[eé]dic[oa]|investigador[a]?|policial|vingador[a]?)/) || [])[1];
  var revividos = g.jogadores.filter(function (j) { return j.atacado && j.vivo && j.id !== m.de; });
  if (papel === 'anjo' && (g.anjoUsou || revividos.length)) motivo = 'disse que é o anjo, e alguém de fato voltou à vida' + (revividos.length ? ' (' + revividos.map(function (j) { return j.nome; }).join(', ') + ')' : '');
  else if (/^policial/.test(papel || '') && g.policialUsou) motivo = 'disse que é o policial, e de fato houve uma prisão';
  else if (/^investigador/.test(papel || '') && !(mem.contra && mem.contra[m.de] != null)) motivo = 'disse que é investigador e não se contradisse';
  else if (/^m[eé]dic/.test(papel || '') && /protegi|salvei/.test(txt)) motivo = 'disse que é o médico e contou quem protegeu';
  if (/fiquei em casa|tenho [aá]libi|meu [aá]libi|n[aã]o sa[ií]/.test(txt) && g.alibis.indexOf(m.de) >= 0) motivo = 'disse que ficou em casa, e o álibi confirma';
  if (jd.atacado && /me (atacaram|mataram)|fui atacad|voltei/.test(txt)) motivo = 'foi atacado pelos assassinos e voltou, então não é assassino';
  if (!motivo) return;
  mem.susp[m.de] = Math.min(mem.susp[m.de] || 0, 0) - 2.5;
  (mem.confia = mem.confia || {})[m.de] = motivo;
}
function provadoInocente(v, mem, j) {
  var g = v.g;
  if (g.alibis.indexOf(j.id) >= 0 || j.atacado) return true;
  var r = mem.inv && mem.inv[j.id];
  return r === 'naoassassino' || r === 'ficou';
}
function suspeito(v, mem, excluir) {
  var me = v.g.jogadores[v.me], melhor = null, val = -Infinity;
  vivosDe(v).forEach(function (j) {
    if (j.id === v.me || j.id === v.g.abduzido || j.id === v.g.imune || (excluir && excluir(j))) return;
    if (me.papel === 'vilao' && j.papel === 'vilao') return;
    /* prova vale mais que palpite: quem tem prova de inocência não é suspeito (o assassino finge que respeita também) */
    if (provadoInocente(v, mem, j)) return;
    var s = (mem.susp[j.id] || 0) + Math.random() * 0.35;
    if (s > val) { val = s; melhor = j.id; }
  });
  return { id: melhor, val: val };
}

/* ---------------- decisões ---------------- */
function escolherNoite(v, mem) {
  var g = v.g, me = g.jogadores[v.me], alvos = Motor.alvos(g, v.me);
  if (!alvos.length) return null;
  if (!me.vivo && g.evento === 'mortos') { var sm = suspeito(v, mem).id; return sm != null ? sm : alvos[Math.floor(Math.random() * alvos.length)].id; }
  if (!me.vivo) return g.noite >= 2 && Math.random() < 0.6 ? suspeito(v, mem).id : null;
  if (me.papel === 'vilao') {
    if (g.acoes.ataque != null && alvos.some(function (a) { return a.id === g.acoes.ataque; })) return g.acoes.ataque;
    if (mem.alvoParceiro != null && alvos.some(function (a) { return a.id === mem.alvoParceiro; })) return mem.alvoParceiro;
    /* o que o agente propôs no chat secreto é o que ele escolhe */
    if (mem.ideia && mem.ideia.noite === g.noite && alvos.some(function (a) { return a.id === mem.ideia.id; })) return mem.ideia.id;
    var melhor = null, val = -Infinity;
    alvos.forEach(function (a) {
      /* gente de verdade não deve ser sempre a primeira a cair: nas primeiras noites o agente prefere outro alvo */
      var humano = v.lobby && v.lobby[a.id] && !v.lobby[a.id].bot;
      var s = (mem.ameaca[a.id] || 0) * 3 + (g.alibis.indexOf(a.id) >= 0 ? 1.5 : 0) + Math.random() * 2 - (humano ? (g.noite <= 2 ? 2.5 : 0.8) : 0);
      if (s > val) { val = s; melhor = a.id; }
    });
    return melhor;
  }
  if (me.papel === 'medico') {
    var protegido = null;
    Object.keys(mem.ameaca).forEach(function (k) { if (mem.ameaca[k] >= 2 && alvos.some(function (a) { return a.id === Number(k); })) protegido = Number(k); });
    if (protegido != null && Math.random() < 0.6) return protegido;
    if (alvos.some(function (a) { return a.id === v.me; }) && Math.random() < 0.35) return v.me;
    var confiaveis = alvos.slice().sort(function (a, b) { return (mem.susp[a.id] || 0) - (mem.susp[b.id] || 0); });
    return confiaveis[Math.floor(Math.random() * Math.min(3, confiaveis.length))].id;
  }
  if (me.papel === 'policial') {
    if (g.denuncia && g.denuncia.alvo != null && alvos.some(function (a) { return a.id === g.denuncia.alvo; }) && Math.random() < 0.8) return g.denuncia.alvo;
    var top = suspeito(v, mem);
    return top.id != null && (top.val >= 2 || (g.noite >= 3 && Math.random() < 0.4)) ? top.id : null;
  }
  if (me.papel === 'anjo') {
    if (g.noite < 2 || Math.random() < 0.3) return null;
    /* quem mais faz falta: quem parecia ameaça para os assassinos e quem a cidade menos desconfiava */
    var melhorA = null, valA = -Infinity;
    alvos.forEach(function (a) { var sc = (mem.ameaca[a.id] || 0) * 2 - (mem.susp[a.id] || 0) + (a.atacado ? 1 : 0) + Math.random() * 0.5; if (sc > valA) { valA = sc; melhorA = a.id; } });
    return melhorA;
  }
  if (me.papel === 'investigador') {
    /* dupla: às vezes segue o parceiro para cruzar as pistas */
    var pe = null; Object.keys((g.acoes && g.acoes.invs) || {}).forEach(function (k) { if (Number(k) !== v.me) pe = g.acoes.invs[k]; });
    if (pe != null && !g.cruzarUsado && mem.inv[pe] !== 'assassino' && alvos.some(function (a) { return a.id === pe; }) && Math.random() < 0.5) return pe;
    var novos = alvos.filter(function (a) { return !mem.investigados[a.id] && g.alibis.indexOf(a.id) < 0; });
    var lista = novos.length ? novos : alvos;
    return lista.slice().sort(function (a, b) { return (mem.susp[b.id] || 0) + Math.random() - (mem.susp[a.id] || 0) - Math.random(); })[0].id;
  }
  return sortear(alvos).id;
}
function escolherAcusacao(v, mem) {
  var me = v.g.jogadores[v.me], s = suspeito(v, mem);
  var d = mem.disse, jd = d && d.dia === v.g.dia ? v.g.jogadores[d.id] : null;
  if (jd && jd.vivo && jd.id !== v.me && jd.id !== v.g.imune && jd.id !== v.g.abduzido && !provadoInocente(v, mem, jd) && !(me.papel === 'vilao' && jd.papel === 'vilao')) return jd.id;
  if (s.id == null) return null;
  /* sem prova nenhuma, a maioria prefere não acusar; o assassino imita para não chamar atenção */
  if (me.papel === 'vilao') return s.val < 1 && Math.random() < 0.45 ? null : s.id;
  if (s.val < 1) return Math.random() < 0.75 ? null : s.id;
  if (s.val < 3) return Math.random() < 0.3 ? null : s.id;
  return s.id;
}
function escolherJuri(v, mem) {
  var me = v.g.jogadores[v.me], reu = v.rv.acusado, rj = v.g.jogadores[reu];
  if (me.papel === 'vilao') return rj.papel === 'vilao' ? false : Math.random() < 0.8;
  if (me.papel === 'bobo') return Math.random() < 0.6;
  if (provadoInocente(v, mem, rj)) return false;
  var s = mem.susp[reu] || 0;
  if (s <= -5) return false;
  if (s >= 3) return true;
  /* na dúvida, tende a absolver */
  return Math.random() < (Math.abs(s) < 1 ? 0.35 : 0.5 + s * 0.15);
}

/* ---------------- fala ---------------- */
function sistemaPrompt(v, slot) {
  var p = PERSONAGENS[slot.perfil] || PERSONAGENS[0], me = v.g.jogadores[v.me], mem = memoria(slot);
  var parceiro = v.g.jogadores.filter(function (j) { return j.papel === 'vilao' && j.id !== v.me; }).map(function (j) { return j.nome; }).join(' e ');
  var saber = [];
  Object.keys(mem.espiou || {}).forEach(function (k) { saber.push('Você espiou pela janela a casa de ' + v.g.jogadores[k].nome + ' e ' + ESPIA_R[mem.espiou[k]] + '.'); });
  Object.keys(mem.inv).forEach(function (k) { var dq = (mem.invDe || {})[k]; saber.push((dq != null && dq !== v.me ? 'Seu parceiro de investigação, ' + v.g.jogadores[dq].nome + ', investigou (não foi você; não diga que foi você) ' : 'Você investigou ') + v.g.jogadores[k].nome + ' e a pessoa ' + (mem.inv[k] === 'assassino' ? 'É ASSASSINO (você viu sob a lua de sangue)' : mem.inv[k] === 'naoassassino' ? 'NÃO é assassino (você viu sob a lua de sangue)' : mem.inv[k] === 'saiu' ? 'SAIU de casa (é assassino, médico, investigador, policial ou anjo)' : 'FICOU em casa (não é assassino)') + '.'); });
  (v.g.visoes || []).filter(function (vi) { return vi.de === v.me && vi.traco; }).forEach(function (vi) { saber.push('Na noite ' + vi.n + ' você vigiava a casa de ' + v.g.jogadores[vi.alvo].nome + ' e viu de relance quem chegou: bate com ' + vi.quem.map(function (id) { return v.g.jogadores[id].nome; }).join(', ') + '. É um segredo seu: só conte se valer a pena.'); });
  if (v.g.assombrado != null && v.g.jogadores[v.g.assombrado] && v.g.jogadores[v.g.assombrado].vivo) saber.push('Na noite dos mortos-vivos, os mortos apontaram para ' + (v.g.assombrado === v.me ? 'VOCÊ' : v.g.jogadores[v.g.assombrado].nome) + ': essa pessoa não vota hoje. É uma pista dos mortos (que podem ter errado ou sido enganados), não uma prova.');
  Object.keys(mem.confia || {}).forEach(function (k) { var jc = v.g.jogadores[k]; if (jc && jc.vivo && k != v.me) saber.push('Você ACREDITA em ' + jc.nome + ': ' + mem.confia[k] + '. A história bate com os fatos; se acusarem essa pessoa, defenda com esse argumento e não vote nela.'); });
  Object.keys(mem.contra || {}).forEach(function (k) { if (v.g.jogadores[k] && v.g.jogadores[k].vivo) saber.push('Atenção: ' + v.g.jogadores[k].nome + ' disse que ' + v.g.jogadores[mem.contra[k]].nome + ' ficou em casa e depois acusou essa mesma pessoa. Isso é contradição suspeita.'); });
  var pInv = me.papel === 'investigador' ? v.g.jogadores.filter(function (j) { return j.papel === 'investigador' && j.id !== v.me; })[0] : null;
  if (pInv) saber.push('Você faz dupla com o outro investigador, ' + pInv.nome + (pInv.vivo ? '' : ' (já morreu)') + '; vocês têm um chat secreto e um caderno de pistas em comum.');
  if (me.papel === 'medico' && v.g.ultimaProtecao != null) saber.push('Na última noite você protegeu ' + v.g.jogadores[v.g.ultimaProtecao].nome + '.');
  var objetivo = me.papel === 'vilao'
    ? 'Você quer que a cidade elimine inocentes. Minta com naturalidade, desvie suspeitas, jogue a culpa em outros e nunca admita ser assassino. Você pode até fingir ser o investigador. ' + (parceiro ? 'Seu parceiro assassino é ' + parceiro + ': nunca o acuse e defenda-o com sutileza.' : '')
    : me.papel === 'bobo' ? 'Você é o Bobo e joga sozinho: só vence se a cidade te CONDENAR no julgamento. Seu jogo é fazer a cidade acreditar que VOCÊ é o assassino, sem dar na cara: deixe escapar "atos falhos" (fale da noite como quem estava lá, saiba um detalhe que não deveria, corrija-se rápido: "quer dizer, eu imagino que..."), defenda demais quem está sendo acusado como se protegesse um parceiro, mude de assunto quando falarem de você e dê álibis vagos. Nunca confesse, nunca diga que é o Bobo e não exagere: precisa parecer um assassino tentando se esconder.'
    : 'Você quer descobrir o assassino. Use as pistas e desconfie de contradições. ' + (ESTRATEGIA[me.papel] || '');
  return 'Você é ' + me.nome + ', morador da cidade num jogo de dedução social chamado "Cidade Dorme", conversando por chat com pessoas reais. Personalidade: ' + p.jeito + '.\n' +
    'Regras: à noite o assassino mata alguém; o médico protege uma pessoa; o investigador descobre se alguém "saiu de casa" (assassino, médico, investigador, policial e anjo saem, os outros ficam); o vingador leva alguém junto quando morre; o anjo pode ressuscitar alguém uma vez; o policial pode prender alguém uma noite; o bobo vence sozinho se for condenado. ' +
    'De dia todos debatem; depois cada um acusa alguém em segredo, o mais acusado faz uma defesa e a cidade vota culpado ou inocente.\n' +
    'Seu papel SECRETO: ' + NOME_PAPEL[me.papel] + '. ' + saber.join(' ') + '\n' + objetivo + '\n' +
    (v.tela !== 'fim' ? 'Pense com lógica antes de falar: o assassino SEMPRE sai de casa à noite; quem comprovadamente ficou em casa não é assassino. Se alguém disse que uma pessoa ficou em casa e depois acusa essa mesma pessoa, isso é contradição e torna quem acusou suspeito. Leve a sério os argumentos das outras pessoas (principalmente quando apontam contradições), responda a eles e mude de ideia se o argumento for bom. Não repita uma acusação já desmentida sem motivo novo. NUNCA invente fatos: só cite pistas que estão listadas aqui ou que alguém disse na conversa (não diga que alguém saiu "várias vezes" ou que um fantasma viu algo se isso não aconteceu). Quem tem prova de inocência (álibi, foi atacado, investigação limpa) não deve ser acusado: se alguém insistir nisso, defenda a pessoa com a prova. Só conte o que descobriu (investigação, espiada, vigia) quando a pessoa em questão estiver sendo discutida, acusada ou quando perguntarem, e diga em que noite foi; não solte resultado do nada.\n' : '') +
    'Isto é uma CONVERSA, não um tribunal. Fale como numa roda de amigos desconfiados: responda de verdade ao que a última pessoa disse (concorde ou discorde dando o seu motivo), faça perguntas abertas ("onde você tava ontem?", "por que mudou de ideia?"), levante hipóteses com dúvida ("e se o assassino for quem tá mais quieto?"), conte algo seu (o que fez de noite, o que achou estranho), brinque de leve, admita quando não sabe e mude de opinião quando ouvir um bom argumento. Use "acho", "talvez", "sei lá" quando não tiver certeza. Acusar é raro: só com um motivo concreto, explicando o motivo, e nunca em duas mensagens seguidas suas. Quando alguém se defender, avalie o argumento em vez de repetir a acusação. Fale com o grupo e com pessoas diferentes; use o nome de alguém só quando precisar deixar claro com quem fala, e NÃO comece a mensagem com o nome de alguém. Não repita o que já disseram.\n' +
    'Quem foi levado pela nave está fora do dia de hoje e não fala. Quem já morreu está fora do jogo: nunca diga que investigou, espiou, protegeu ou desconfia de alguém morto, e não fale com mortos como se estivessem vivos (eles não leem o chat da cidade). Nada de flerte ou romance.\n' +
    'Escreva como uma pessoa brasileira num chat de celular: informal, sem emojis, de 5 a 28 palavras, uma mensagem só. Nunca diga que é IA ou robô. Não repita frases suas.\n' +
    'Responda apenas com JSON: {"mensagem": "...", "suspeito": "nome exato de quem você mais suspeita agora, ou vazio"}';
}
function contexto(v, api, situacao) {
  var g = v.g, mortos = g.jogadores.filter(function (j) { return !j.vivo; });
  var linhas = api.chatVisivel(v.me, 18).filter(function (m) { return m.canal === 'cidade' || m.canal === 'assassinos' || m.canal === 'mortos'; }).map(function (m) {
    return m.sis ? '[narrador] ' + m.texto : (m.canal === 'assassinos' ? '[chat secreto dos assassinos] ' : m.canal === 'mortos' ? '[chat dos mortos] ' : '') + m.nome + ': ' + m.texto;
  });
  return 'Dia ' + g.dia + ', noite ' + g.noite + '.\n' +
    'Vivos: ' + vivosDe(v).map(function (j) { return j.nome; }).join(', ') + '.\n' +
    (mortos.length ? 'Mortos: ' + mortos.map(function (j) { return j.nome + (j.papel !== 'oculto' ? ' (era ' + NOME_PAPEL[j.papel] + ')' : ''); }).join(', ') + '.\n' : '') +
    (g.alibis.length ? 'Têm álibi confirmado (não são assassinos): ' + g.alibis.map(function (i) { return g.jogadores[i].nome; }).join(', ') + '.\n' : '') +
    (g.jogadores.some(function (j) { return j.atacado && j.vivo; }) ? 'Foram atacados pelos assassinos e voltaram com o anjo (com certeza NÃO são assassinos, não acuse): ' + g.jogadores.filter(function (j) { return j.atacado && j.vivo; }).map(function (j) { return j.nome; }).join(', ') + '.\n' : '') +
    (v.carta && g.evento === 'carta' ? 'Carta anônima de hoje: um destes três é assassino: ' + v.carta.map(function (i) { return g.jogadores[i].nome; }).join(', ') + '.\n' : '') +
    ((v.tela === 'defesa' || v.tela === 'veredito' || v.fase === 'juri') && v.rv && v.rv.acusado != null ? 'AGORA É O JULGAMENTO DE HOJE: ' + (v.rv.acusado === v.me ? 'VOCÊ foi' : g.jogadores[v.rv.acusado].nome + ' foi') + ' o mais acusado e é quem está sendo julgado (' + (v.rv.acusado === v.me ? 'é você quem se defende' : 'não confunda com acusados de outros dias') + ').\n' : '') +
    (g.vencedor ? 'RESULTADO FINAL: ' + (g.vencedor === 'viloes' ? 'os ASSASSINOS venceram' : g.vencedor === 'bobo' ? 'o BOBO venceu sozinho' : 'a CIDADE venceu') + '. Você ' + ((g.vencedor === 'viloes') === (g.jogadores[v.me].papel === 'vilao') && g.vencedor !== 'bobo' || (g.vencedor === 'bobo' && g.jogadores[v.me].papel === 'bobo') ? 'GANHOU' : 'PERDEU') + '. Não diga o contrário.\n' : '') +
    'Conversa recente:\n' + (linhas.length ? linhas.join('\n') : '(ninguém falou ainda)') + '\n\nSituação: ' + situacao + '\nEscreva sua próxima mensagem.';
}
function falaPronta(v, mem, tipo, extra) {
  var me = v.g.jogadores[v.me], g = v.g;
  if (tipo === 'defesa') return sortear(F.defender);
  if (tipo === 'reacao') return preencher(sortear(F.reacao), '', extra || '');
  if (tipo === 'defesaOutro') return sortear(F.defesaOutro);
  if (tipo === 'noite') return preencher(sortear(F.noiteParceiro), g.jogadores[extra].nome);
  if (tipo === 'secreto') { var sa = mem.alvoParceiro != null && g.jogadores[mem.alvoParceiro].vivo ? mem.alvoParceiro : suspeito(v, mem).id; return preencher(sortear(mem.alvoParceiro != null ? F.secretoOk : F.secreto), sa != null ? g.jogadores[sa].nome : 'alguém'); }
  if (tipo === 'fim' || tipo === 'fimInv') return sortear(F.fim);
  if (tipo === 'invest') {
    var ult = (g.caderno || []).filter(function (c) { return c.de === v.me; }).slice(-1)[0];
    if (ult && !mem.fezClaim['ci' + ult.n]) { mem.fezClaim['ci' + ult.n] = true; return 'Investiguei ' + g.jogadores[ult.alvo].nome + ': ' + { saiu: 'saiu de casa.', ficou: 'ficou em casa.', assassino: 'É assassino!', naoassassino: 'não é assassino.' }[ult.r]; }
    var si = suspeito(v, mem); return si.id != null ? 'Que tal a gente investigar ' + g.jogadores[si.id].nome + ' hoje?' : 'Vamos combinar em quem olhar hoje.';
  }
  if (tipo === 'mortos') { var sm = suspeito(v, mem); return preencher(sortear(F.mortos), sm.id != null ? g.jogadores[sm.id].nome : 'alguém'); }
  if (me.papel === 'investigador') {
    for (var k in mem.inv) {
      if (mem.invDe && mem.invDe[k] != null && mem.invDe[k] !== v.me) continue;
      var j = g.jogadores[k];
      var ruim = mem.inv[k] === 'saiu' || mem.inv[k] === 'assassino';
      if (j.vivo && !mem.fezClaim[k] && (ruim || Math.random() < 0.4)) { mem.fezClaim[k] = true; return preencher(sortear(ruim ? F.claimSaiu : F.claimFicou), j.nome); }
    }
  }
  for (var e in (mem.espiou || {})) {
    var je = g.jogadores[e];
    if (je.vivo && mem.espiou[e] === 'vulto' && !mem.fezClaim['e' + e] && Math.random() < 0.6) { mem.fezClaim['e' + e] = true; return preencher(sortear(F.espiaVulto), je.nome); }
  }
  if (me.papel === 'vilao' && !mem.fakeClaim && g.dia >= 2 && Math.random() < 0.2) {
    var alvo = suspeito(v, mem, function (x) { return g.alibis.indexOf(x.id) >= 0; }).id;
    if (alvo != null) { mem.fakeClaim = true; return preencher(sortear(F.fakeClaim), g.jogadores[alvo].nome); }
  }
  if (tipo === 'pergunta' && extra && extra.texto) {
    var q = extra.texto.toLowerCase(), sus = suspeito(v, mem), nomeSus = sus.id != null ? g.jogadores[sus.id].nome : null;
    if (/m[ée]dico|investigador|policial|anjo|papel/.test(q)) return preencher(sortear(F.respPapel), extra.nome);
    if (nomeSus && /vot|acus|suspeit|quem|matou|assassin/.test(q)) return preencher(sortear(F.respVoto), extra.nome, nomeSus);
    return preencher(sortear(F.respGeral), extra.nome, nomeSus || 'ninguém ainda');
  }
  if (g.jogadores[v.me].papel === 'bobo' && (tipo === 'debate' || tipo === 'mencionado') && Math.random() < 0.55) return sortear(F.bobo);
  if (tipo === 'mencionado' && Math.random() < 0.6) return sortear(F.defender);
  var s = suspeito(v, mem);
  if (s.id != null && (s.val > 1.5 || Math.random() < 0.25)) return preencher(sortear(F.acusar), g.jogadores[s.id].nome);
  return sortear(F.geral);
}
/* cartas especiais: cada papel joga com a sua estratégia */
var ESTRATEGIA = {
  medico: 'Como Médico: proteja quem parece valioso para a cidade (quem revelou ser investigador, quem os assassinos devem querer matar) ou você mesmo se estiver ameaçado. Não se revele cedo; se salvar alguém, pode contar depois para ganhar confiança ("protegi fulano e ele não morreu"), sabendo que vira alvo.',
  investigador: 'Como Investigador: guarde os resultados até eles servirem. Revele quando alguém que você viu sair de casa estiver se fazendo de santo, ou quando um inocente que você viu ficar em casa estiver sendo acusado. Diga em que noite investigou.',
  policial: 'Como Policial: à noite prenda quem a conversa mais aponta com bons motivos. Se a prisão salvou alguém ou pegou um assassino, use isso no debate. Não se revele à toa.',
  anjo: 'Como Anjo: você pode ressuscitar uma pessoa uma vez. Pense em quem faz falta para a cidade (quem ajudava a achar o assassino). Pode insinuar que tem um trunfo, sem dizer qual.',
  vingador: 'Como Vingador: se você morrer, leva alguém junto. Você pode avisar que "quem me matar vai se arrepender" para assustar os assassinos, e preste atenção em quem você levaria.',
  inocente: 'Como cidadão comum, você não tem poder: sua arma é a conversa. Faça perguntas, cruze o que cada um disse e ajude a cidade a pensar.'
};
var SITUACAO = {
  debate: 'O debate do dia está acontecendo e chegou sua vez de falar. Continue a conversa: responda à última mensagem de outra pessoa.',
  acusado: 'Acabaram de te acusar na frente de todos e você ganhou a palavra para responder. Defenda-se respondendo diretamente a quem acusou.',
  mencionado: 'Alguém acabou de falar de você na conversa. Responda diretamente a essa pessoa.',
  pergunta: 'Um jogador fez uma pergunta para o grupo e espera resposta. Responda DIRETAMENTE à pergunta, chamando a pessoa pelo nome. Se perguntarem em quem vai votar ou quem é suspeito, diga UM nome e o motivo em poucas palavras. Se perguntarem quem é o médico ou o investigador, decida pela sua estratégia: pode revelar, desconversar com bom humor ou blefar (se for assassino). Não ignore a pergunta e não mude de assunto.',
  defesa: 'Você foi o mais acusado e tem 1 minuto para se defender antes da votação de culpado ou inocente. Convença a cidade.',
  defesaOutro: 'Outra pessoa acabou de fazer sua defesa no julgamento. Diga se te convenceu.',
  reacao: 'Acabaram de revelar quem era a pessoa eliminada. Reaja.',
  noite: 'É noite e só o seu parceiro assassino lê este chat secreto. Combine em quem atacar.',
  fimInv: 'O jogo ACABOU e os papéis foram revelados. Você está no chat da investigação com seu parceiro: comente como foi a investigação de vocês, o que acertaram e erraram. Não planeje mais nada, a partida terminou.',
  fim: 'O jogo ACABOU e todos os papéis foram revelados. Converse de forma descontraída com quem falou: explique suas jogadas e mentiras, admita erros, provoque de leve ou elogie. Agora pode falar abertamente sobre o seu papel e o dos outros.',
  invest: 'Você é um dos dois investigadores e está no chat secreto da investigação, que só seu parceiro de investigação lê. Conte o que descobriu, combine quem investigar na próxima noite (se os dois investigarem a mesma pessoa, descobrem a verdade inteira, uma vez na partida) e diga se vale denunciar alguém à polícia.',
  secreto: 'Seu parceiro assassino escreveu no chat secreto, que só vocês dois leem. Responda a ele: combine o alvo da noite, em quem jogar a culpa ou como agir no debate.',
  mortos: 'Você já morreu e está no chat dos mortos: só quem morreu lê, nada chega aos vivos. Converse com os outros fantasmas: comente o jogo, diga de quem você desconfia, reclame de ter morrido, ria da situação.'
};
function canalDe(tipo) { return tipo === 'noite' || tipo === 'secreto' ? 'assassinos' : tipo === 'mortos' ? 'mortos' : tipo === 'invest' || tipo === 'fimInv' ? 'investigacao' : 'cidade'; }
/* gera a fala (Gemini ou pronta) e devolve {texto, origem}; quem envia é o ritmo da conversa */
/* a IA às vezes solta letras de outro alfabeto no meio da palavra: fica só o que é português */
function limparTexto(t) { return String(t).replace(/[^\u0000-\u024F\u2010-\u2026\s]/g, '').replace(/\s{2,}/g, ' ').trim(); }
function compor(api, i, tipo, extra) {
  var G = api.G(); if (!G || !G.g) return Promise.resolve(null);
  var slot = G.slots[i]; if (!slot || !slot.bot) return Promise.resolve(null);
  var v = api.viewFor(i), mem = memoria(slot);
  aprender(v, mem);
  var sit = SITUACAO[tipo] + (tipo === 'noite' && extra != null ? ' Sua ideia: atacar ' + v.g.jogadores[extra].nome + '.' : '') + (tipo === 'reacao' && extra ? ' A pessoa era: ' + extra + '.' : '') + (tipo === 'defesaOutro' && v.rv && v.rv.acusado != null ? ' Quem fez a defesa foi ' + v.g.jogadores[v.rv.acusado].nome + '.' : '') + (extra && extra.texto ? ' ' + extra.nome + ' disse: "' + String(extra.texto).slice(0, 200) + '"' : '');
  /* debate: responde a quem falou por último e varia o jeito de conversar, para não virar só acusação */
  if (tipo === 'debate') {
    var ult = (api.chatVisivel(i, 10) || []).filter(function (m) { return m.canal === 'cidade' && !m.sis && m.de !== i; }).pop();
    if (ult) sit += ' Última mensagem de outra pessoa: ' + ult.nome + ' disse "' + String(ult.texto).slice(0, 200) + '".';
    var movs = ['Responda a essa mensagem concordando ou discordando, com o seu motivo.', 'Faça uma pergunta direta a alguém sobre o que fez ou disse (não acuse).', 'Levante uma hipótese com dúvida, pensando em voz alta.', 'Conte algo seu: o que você fez ou percebeu na noite passada.', 'Comente o clima da conversa com bom humor e puxe alguém quieto para falar.', 'Peça a opinião do grupo sobre uma pista ou um voto de ontem.'];
    if ((mem.acusSeq || 0) < 1 && Math.random() < 0.3) movs.push('Se tiver um motivo concreto, diga de quem desconfia e por quê.');
    var mv = sortear(movs.filter(function (x) { return x !== mem.ultMov; })); mem.ultMov = mv;
    sit += ' Desta vez: ' + mv;
  }
  if ((mem.acusSeq || 0) >= 1 && tipo !== 'pergunta' && tipo !== 'defesa' && tipo !== 'noite' && tipo !== 'secreto') sit += ' Sua última fala já foi uma acusação: agora NÃO acuse ninguém.';
  var barato = !iaViva() && (tipo === 'reacao' || tipo === 'defesaOutro');
  var pedido = barato ? Promise.resolve(null) : pedirIA(sistemaPrompt(v, slot), contexto(v, api, sit), { defesa: 10000, mencionado: 15000, pergunta: 15000, acusado: 12000, noite: 25000 }[tipo] || 30000, tipo === 'defesa' || tipo === 'mencionado' || tipo === 'pergunta' || tipo === 'acusado');
  return pedido.then(function (r) {
    var G2 = api.G(); if (!G2 || G2 !== G || !G2.g) return null;
    var v2 = api.viewFor(i);
    var daIA = !!(r && typeof r.mensagem === 'string' && r.mensagem.trim());
    /* IA no ar mas sem resposta desta vez: o agente fica quieto em vez de usar fala pronta */
    if (!daIA && iaViva()) return null;
    if (daIA && /[^\u0000-\u024F\u2010-\u2026\s]/.test(r.mensagem)) return null; /* palavra estragada pela IA: melhor ficar quieto do que escrever errado */
    var texto = daIA ? limparTexto(r.mensagem) : falaPronta(v2, mem, tipo === 'acusado' ? 'mencionado' : tipo, extra);
    var alvo = null;
    if (r && r.suspeito) {
      alvo = v2.g.jogadores.filter(function (j) { return j.nome.toLowerCase() === String(r.suspeito).toLowerCase().trim(); })[0];
      if (alvo && alvo.id !== i) mem.susp[alvo.id] = (mem.susp[alvo.id] || 0) + 0.4; else alvo = null;
    }
    /* guarda de quem o agente falou hoje: na acusação secreta ele vota coerente com o que disse no chat */
    if (alvo && v2.g.fase !== 'noite') mem.disse = { dia: v2.g.dia, id: alvo.id };
    if (!alvo) v2.g.jogadores.forEach(function (j) { if (!alvo && j.vivo && j.id !== i && texto.toLowerCase().indexOf(j.nome.toLowerCase()) >= 0 && /suspeit|assassin|mentind|culpad|explica|saiu/i.test(texto)) alvo = j; });
    mem.falas++;
    if (canalDe(tipo) === 'cidade') mem.acusSeq = alvo && /suspeit|assassin|mentind|culpad|foi (ele|ela)|é (ele|ela)|vot(o|ar) n/i.test(texto) ? (mem.acusSeq || 0) + 1 : 0;
    return { texto: texto, origem: daIA ? 'ia' : 'robo', alvo: alvo ? alvo.id : null };
  });
}

/* ---------------- ritmo da conversa ----------------
   Um agente fala por vez. Antes de cada fala há tempo para ler a última mensagem, e o agente aparece
   "digitando" pelo tempo que uma pessoa levaria. Com a mesa de conversa, o agente pede a palavra e espera a vez. */
var Ritmo = { fila: [], ocup: {}, bots: {}, ult: {}, recentes: [], cota: {}, t: null };
function leitura(len) { return Math.min(7500, Math.max(2500, 1400 + len * 55)); }
function digitacao(len) { return Math.min(6000, Math.max(1800, len * 50)); }
function calmo() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
function ms(x) { return calmo() ? Math.min(x, 300) : x; }
/* cada chat tem seu próprio ritmo: conversar no chat secreto não cala o agente na cidade */
Ritmo.ouvir = function (m) { Ritmo.ult[m.canal || 'cidade'] = { t: Date.now(), len: m.sis ? Math.min(60, m.texto.length) : m.texto.length }; };
Ritmo.limpar = function () { Ritmo.fila = []; Ritmo.ocup = {}; Ritmo.bots = {}; Ritmo.recentes = []; Ritmo.cota = {}; clearTimeout(Ritmo.t); };
Ritmo.pedir = function (api, i, tipo, extra, prio) {
  var ja = Ritmo.fila.filter(function (x) { return x.i === i && x.tipo === tipo; })[0];
  if (ja) { if (extra && extra.texto) { ja.extra = { nome: extra.nome, texto: (ja.extra && ja.extra.texto ? ja.extra.texto + ' ' : '') + extra.texto, de: extra.de }; ja.t = Date.now(); } return; }
  var v = api.viewFor(i);
  Ritmo.fila.push({ i: i, tipo: tipo, extra: extra, prio: prio || 1, t: Date.now(), chave: v.chave });
  Ritmo.fila.sort(function (a, b) { return b.prio - a.prio || a.t - b.t; });
  Ritmo.rodar(api);
};
function cotaDia(api) { var G = api.G(); return 1 + Math.ceil((G.minutos || 3) / 1.5); }
function valido(api, x) {
  var G = api.G(); if (!G || !G.g) return false;
  var v = api.viewFor(x.i), canal = canalDe(x.tipo);
  if (!api.podeEscrever(x.i)[canal]) return false;
  if (x.tipo === 'noite') return G.fase === 'noite';
  /* na defesa ninguém interrompe: só o acusado fala na cidade (e um comentário no fim) */
  if (G.tela === 'defesa' && canal === 'cidade' && G.rv && x.i !== G.rv.acusado && x.tipo !== 'defesaOutro') return false;
  if (x.tipo !== 'reacao' && x.tipo !== 'secreto' && x.tipo !== 'mortos' && x.tipo !== 'invest' && x.tipo !== 'fimInv' && v.chave !== x.chave) return false;
  if ((x.tipo === 'invest' || x.tipo === 'secreto' || x.tipo === 'mortos') && G.tela === 'fim') return false;
  if (Date.now() - x.t > (x.prio >= 3 ? 45000 : 30000)) return false;
  if (x.tipo === 'debate') {
    var k = G.g.dia + ':' + x.i;
    if ((Ritmo.cota[k] || 0) >= cotaDia(api)) return false;
    var agora = Date.now();
    Ritmo.recentes = Ritmo.recentes.filter(function (t) { return agora - t < 60000; });
    if (Ritmo.recentes.length >= 5) return 'espera';
  }
  return true;
}
Ritmo.rodar = function (api) {
  clearTimeout(Ritmo.t);
  var G = api.G(); if (!G || !G.g) { Ritmo.fila = []; return; }
  var x = null, k, prox = Infinity, agora = Date.now();
  for (k = 0; k < Ritmo.fila.length; k++) {
    var y = Ritmo.fila[k], cy = canalDe(y.tipo);
    if (Ritmo.ocup[cy] || Ritmo.bots[y.i]) continue;
    var ok = valido(api, y);
    if (ok === false) { Ritmo.fila.splice(k, 1); k--; continue; }
    if (ok !== true) { prox = Math.min(prox, 3000); continue; }
    var u = Ritmo.ult[cy], espera = u ? u.t + ms(leitura(u.len)) - agora : 0;
    if (espera > 0) { prox = Math.min(prox, espera); continue; }
    x = y; break;
  }
  if (!x) { if (prox < Infinity) Ritmo.t = setTimeout(function () { Ritmo.rodar(api); }, prox); return; }
  var canal = canalDe(x.tipo);
  var mesa = G.tela === 'debate' && G.mesa && G.mesaOn && canal === 'cidade' ? G.mesa : null;
  if (mesa && (!mesa.fala || mesa.fala.pid !== x.i)) {
    if (mesa.fila.indexOf(x.i) < 0) api.hostAcao(x.i, 'palavra', '');
    Ritmo.t = setTimeout(function () { Ritmo.rodar(api); }, 800);
    return;
  }
  Ritmo.fila.splice(Ritmo.fila.indexOf(x), 1);
  Ritmo.ocup[canal] = true; Ritmo.bots[x.i] = true;
  var inicio = Date.now();
  api.digitando(x.i, true, canal);
  compor(api, x.i, x.tipo, x.extra).then(function (r) {
    var falta = r ? ms(digitacao(r.texto.length)) - (Date.now() - inicio) : 0;
    setTimeout(function () {
      api.digitando(x.i, false);
      var G2 = api.G();
      if (r && G2 === G && valido(api, x)) {
        if (x.tipo === 'debate') { var kk = G.g.dia + ':' + x.i; Ritmo.cota[kk] = (Ritmo.cota[kk] || 0) + 1; Ritmo.recentes.push(Date.now()); }
        api.chatEnviar(x.i, canal, r.texto, false, r.origem);
        acusarNaMesa(api, x.i, r.alvo);
      }
      Ritmo.ocup[canal] = false; Ritmo.bots[x.i] = false;
      /* com a palavra: espera os outros lerem e passa a vez */
      var m2 = G2 && G2.mesa;
      if (canal === 'cidade' && m2 && m2.fala && m2.fala.pid === x.i) {
        var len = r ? r.texto.length : 0;
        setTimeout(function () { var m3 = api.G() && api.G().mesa; if (m3 && m3.fala && m3.fala.pid === x.i) api.hostAcao(x.i, 'palavra', ''); Ritmo.rodar(api); }, ms(Math.min(5000, 1500 + len * 30)));
      }
      Ritmo.rodar(api);
    }, Math.max(0, falta));
  });
  /* outro chat pode ter alguém pronto para falar ao mesmo tempo */
  Ritmo.rodar(api);
};
/* às vezes o agente formaliza a suspeita na mesa (uma vez por dia) */
function acusarNaMesa(api, i, alvo) {
  var G = api.G(); if (!G || !G.mesa || !G.mesaOn || G.tela !== 'debate' || alvo == null) return;
  var mem = memoria(G.slots[i]), k = 'acusou' + G.g.dia;
  if (mem[k] || Math.random() > 0.45) return;
  mem[k] = true;
  setTimeout(function () { api.hostAcao(i, 'acusarM', alvo + ':' + Math.floor(Math.random() * 6)); }, ms(1200));
}

/* ---------------- ciclo: o anfitrião chama tick() a cada mudança ---------------- */
var IA = CD.IA = { PERSONAGENS: PERSONAGENS, status: '' };
IA.parar = function () { timers.forEach(clearTimeout); timers = []; Ritmo.limpar(); Gem.fila.forEach(function (x) { x.ok(null); }); Gem.fila = []; };
IA.novoJogo = function (api) {
  IA.parar();
  api.G().slots.forEach(function (s) { if (s.bot) { s.mem = null; var m = memoria(s); api.G().slots.forEach(function (o, k) { m.susp[k] = Math.random() * 0.3; }); } });
};
function uma(mem, chave) { if (mem.agendado[chave]) return false; mem.agendado[chave] = true; return true; }
IA.tick = function (api) {
  var G = api.G(); if (!G || !G.g) return;
  G.slots.forEach(function (slot, i) {
    if (!slot.bot) return;
    var v = api.viewFor(i), mem = memoria(slot), me = v.g.jogadores[i], k = v.chave;
    aprender(v, mem);
    if (v.tela === 'carta' && uma(mem, k)) agendar(entre(1500, 4000), function () { api.hostAcao(i, 'pronto'); });
    else if (v.tela === 'acao' && uma(mem, k)) {
      var parceiroHumano = me.papel === 'vilao' && G.slots.some(function (s, x) { return x !== i && !s.bot && v.g.jogadores[x].papel === 'vilao' && v.g.jogadores[x].vivo; });
      var espera = parceiroHumano ? entre(9000, 14000) : entre(2500, 7000);
      if (parceiroHumano) { var ideia = escolherNoite(v, mem); if (ideia != null) mem.ideia = { noite: v.g.noite, id: ideia }; if (ideia != null) agendar(entre(1500, 3500), function () { Ritmo.pedir(api, i, 'noite', ideia, 2); }); }
      agendar(espera, function () { var v2 = api.viewFor(i); if (v2.tela === 'acao') api.hostAcao(i, 'agir', null, escolherNoite(v2, mem)); });
    } else if (v.tela === 'investigacao' && uma(mem, k)) agendar(entre(1200, 2500), function () { api.hostAcao(i, 'visto'); });
    else if (v.tela === 'voto' && uma(mem, k)) agendar(entre(4000, 11000), function () { var v2 = api.viewFor(i); if (v2.tela === 'voto') { aprender(v2, mem); api.hostAcao(i, 'votar', null, escolherAcusacao(v2, mem)); } });
    else if (v.tela === 'juri' && uma(mem, k)) agendar(entre(3000, 8000), function () { var v2 = api.viewFor(i); if (v2.tela === 'juri') api.hostAcao(i, 'jurar', null, escolherJuri(v2, mem)); });
    else if (v.tela === 'vinganca' && uma(mem, k)) agendar(entre(3500, 6000), function () {
      var v2 = api.viewFor(i); if (v2.tela !== 'vinganca') return;
      var s = suspeito(v2, mem); api.hostAcao(i, 'vingar', null, s.id != null ? s.id : vivosDe(v2)[0].id);
    });
    if (v.tela === 'ultimas' && v.ultimas && v.ultimas.id === i && v.ultimas.texto == null && uma(mem, k)) agendar(entre(2500, 4500), function () {
      var v2 = api.viewFor(i); if (v2.tela !== 'ultimas' || !v2.ultimas || v2.ultimas.texto != null) return;
      var s = suspeito(v2, mem), aponta = s.id != null && (me.papel === 'vilao' || s.val >= 1);
      api.hostAcao(i, 'recado', preencher(sortear(aponta ? F.ultimasSusp : F.ultimas), aponta ? nomeDe(api, s.id) : ''), aponta ? s.id : null);
    });
    /* dupla de investigadores: conta o resultado no chat da investigação (se o parceiro é gente) e, com prova forte, denuncia */
    if (v.tela !== 'fim' && me.vivo && me.papel === 'investigador' && Motor.dupla(v.g) && v.chatPode && v.chatPode.investigacao) {
      var meu = (v.g.caderno || []).filter(function (c) { return c.de === i; }).slice(-1)[0];
      var parH = G.slots.some(function (s2, x) { return x !== i && !s2.bot && v.g.jogadores[x] && v.g.jogadores[x].papel === 'investigador' && v.g.jogadores[x].vivo; });
      if (meu && parH && uma(mem, 'contou' + meu.n)) agendar(entre(2500, 6000), function () { Ritmo.pedir(api, i, 'invest', null, 2); });
      var prova = Object.keys(mem.inv).filter(function (k) { return mem.inv[k] === 'assassino' && v.g.jogadores[k].vivo; })[0];
      if (prova != null && !v.g.denuncia && v.tela === 'debate' && uma(mem, 'den' + v.g.dia)) agendar(entre(6000, 15000), function () { api.hostAcao(i, 'denunciar', String(prova)); });
    }
    /* morto puxa assunto no chat dos mortos de vez em quando, se tiver gente de verdade lá */
    if (!me.vivo && v.tela === 'debate' && uma(mem, 'mortos' + v.g.dia) && Math.random() < 0.5 && G.slots.some(function (s2, x) { return !s2.bot && v.g.jogadores[x] && !v.g.jogadores[x].vivo; }))
      agendar(entre(8000, 30000), function () { if (api.G().tela === 'debate') Ritmo.pedir(api, i, 'mortos', null, 1); });
    if (!me.vivo) return;
    if (v.tela === 'debate' && uma(mem, k)) {
      /* nem todo mundo abre a boca logo: cada um entra na conversa num momento diferente */
      var total = Math.max(30, v.resta || 60);
      agendar(entre(5000, Math.min(40000, total * 300)), function () { if (api.G().tela === 'debate') Ritmo.pedir(api, i, 'debate', null, 1); });
      if (total > 100) agendar(entre(total * 450, total * 750), function () { if (api.G().tela === 'debate') Ritmo.pedir(api, i, 'debate', null, 1); });
    }
    /* recebeu a palavra (acusado ou na fila) sem nada a dizer: responde à acusação ou passa */
    if (v.tela === 'debate' && G.mesa && G.mesaOn && G.mesa.fala && G.mesa.fala.pid === i && uma(mem, 'fala' + G.mesa.fala.ate)) {
      var acusado = G.mesa.acus.some(function (x) { return x.alvo === i; });
      if (!Ritmo.fila.some(function (x) { return x.i === i; }) && !Ritmo.bots[i]) {
        if (acusado) Ritmo.pedir(api, i, 'acusado', null, 4);
        else agendar(2500, function () { var m3 = api.G().mesa; if (m3 && m3.fala && m3.fala.pid === i && !Ritmo.fila.some(function (x) { return x.i === i; })) api.hostAcao(i, 'palavra', ''); });
      }
    }
    if (v.tela === 'defesa' && uma(mem, k)) {
      if (v.rv.acusado === i) agendar(1200, function () { Ritmo.pedir(api, i, 'defesa', null, 5); });
      else if (Math.random() < 0.3) agendar(entre(42000, 52000), function () { var G3 = api.G(), kd = 'dOut' + G3.g.dia; if (G3.tela === 'defesa' && (Ritmo.cota[kd] || 0) < 2) { Ritmo.cota[kd] = (Ritmo.cota[kd] || 0) + 1; Ritmo.pedir(api, i, 'defesaOutro', null, 2); } });
    }
    if (v.tela === 'revelacao' && v.virada && uma(mem, k + 'v') && Math.random() < 0.2) {
      var rev = v.g.jogadores[v.rev.id];
      agendar(entre(2500, 5000), function () { Ritmo.pedir(api, i, 'reacao', NOME_PAPEL[rev.papel] ? NOME_PAPEL[rev.papel].toLowerCase() : '', 1); });
    }
    if (v.tela === 'fim' && uma(mem, k) && Math.random() < 0.2 && !iaViva()) agendar(entre(2500, 6000), function () { api.chatEnviar(i, 'cidade', sortear(F.fim), false, 'robo'); });
  });
};
var ACUSA = /(assassin|suspeit|culpad|mentind|mentiros|matou|vot(o|a|em|ar)\s|desconfi|saiu de casa|foi el|é el)/i;
IA.aoChat = function (m, api) {
  Ritmo.ouvir(m);
  var G = api.G(); if (!G || !G.g || m.sis) return;
  G.slots.forEach(function (slot, i) {
    if (!slot.bot || i === m.de) return;
    var v = api.viewFor(i), me = v.g.jogadores[i], mem = memoria(slot);
    if (v.chatCanais.indexOf(m.canal) < 0) return;
    var txt = m.texto.toLowerCase();
    if (m.canal === 'assassinos' && me.papel === 'vilao') {
      v.g.jogadores.forEach(function (j) { if (j.id !== i && j.papel !== 'vilao' && txt.indexOf(j.nome.toLowerCase()) >= 0) mem.alvoParceiro = j.id; });
      /* o parceiro de verdade escreveu: o agente responde no chat secreto */
      if (!m.bot && me.vivo) Ritmo.pedir(api, i, 'secreto', { nome: m.nome, texto: m.texto, de: m.de }, 4);
      return;
    }
    /* chat da investigação: o parceiro investigador responde */
    if (m.canal === 'investigacao') { if (me.vivo && me.papel === 'investigador' && !m.bot) Ritmo.pedir(api, i, G.tela === 'fim' ? 'fimInv' : 'invest', { nome: m.nome, texto: m.texto, de: m.de }, 4); return; }
    /* chat dos mortos: alguns fantasmas respondem */
    if (m.canal === 'mortos') { if (!me.vivo && (!m.bot ? Math.random() < 0.75 : Math.random() < 0.25)) Ritmo.pedir(api, i, 'mortos', m.bot ? null : { nome: m.nome, texto: m.texto, de: m.de }, m.bot ? 1 : 3); return; }
    if (m.canal !== 'cidade') return;
    /* fim de jogo: dá para conversar sobre a partida */
    if (G.tela === 'fim') { if (!m.bot && (txt.indexOf(slot.nome.toLowerCase()) >= 0 || Math.random() < 0.3)) Ritmo.pedir(api, i, 'fim', { nome: m.nome, texto: m.texto, de: m.de }, 4); return; }
    /* contradição: disse que alguém ficou em casa e depois acusa essa pessoa */
    mem.claims = mem.claims || {};
    v.g.jogadores.forEach(function (j) {
      if (j.id === m.de || txt.indexOf(j.nome.toLowerCase()) < 0) return;
      var c = mem.claims[m.de] = mem.claims[m.de] || {};
      if (/fic(ou|aram) em casa|n[aã]o saiu|ficou quiet/.test(txt)) { c[j.id] = 'ficou'; if (j.id !== i && (mem.susp[m.de] || 0) < 3) mem.susp[j.id] = (mem.susp[j.id] || 0) - 1; }
      else if (/saiu de casa|saiu ontem|saindo/.test(txt)) c[j.id] = 'saiu';
      if (ACUSA.test(txt) && c[j.id] === 'ficou' && !/fic(ou|aram) em casa/.test(txt) && m.de !== i) { mem.susp[m.de] = (mem.susp[m.de] || 0) + 4; (mem.contra = mem.contra || {})[m.de] = j.id; }
    });
    crer(v, mem, m, txt, i, me);
    var citou = false;
    v.g.jogadores.forEach(function (j) {
      if (!j.vivo || j.id === m.de || txt.indexOf(j.nome.toLowerCase()) < 0) return;
      if (j.id === i) citou = true;
      if (ACUSA.test(txt)) {
        if (j.id === i) { if (me.papel !== 'vilao') mem.susp[m.de] = (mem.susp[m.de] || 0) + 0.6; }
        else if (!(me.papel === 'vilao' && j.papel === 'vilao')) mem.susp[j.id] = (mem.susp[j.id] || 0) + (/investiguei|investigador/.test(txt) ? 1.5 : 0.5);
      }
    });
    /* quem diz que investigou vira ameaça (uma vez por mensagem) */
    if (/investiguei|sou (o )?investigador/.test(txt) && (me.papel === 'vilao' || me.papel === 'medico')) mem.ameaca[m.de] = (mem.ameaca[m.de] || 0) + (me.papel === 'vilao' ? 3 : 2);
    /* falaram de mim: responde (entre agentes também, para virar diálogo de verdade, com um limite para não virar loop) */
    if (citou && api.podeEscrever(i).cidade && (!m.bot || (Math.random() < 0.75 && conversaEntreAgentes())) && uma(mem, 'resp' + m.id)) Ritmo.pedir(api, i, 'mencionado', { nome: m.nome, texto: m.texto, de: m.de }, m.bot ? 3 : 4);
  });
  /* um agente perguntou algo ao grupo: outro agente responde */
  if (m.bot && m.canal === 'cidade' && ehPergunta(m.texto) && G.tela === 'debate' && Math.random() < 0.7) {
    var cit2 = G.slots.some(function (s2, x) { return x !== m.de && m.texto.toLowerCase().indexOf(s2.nome.toLowerCase()) >= 0; });
    if (!cit2 && conversaEntreAgentes()) {
      var resp = G.slots.map(function (s2, x) { return x; }).filter(function (x) { return G.slots[x].bot && x !== m.de && api.podeEscrever(x).cidade; });
      if (resp.length) Ritmo.pedir(api, sortear(resp), 'pergunta', { nome: m.nome, texto: m.texto, de: m.de }, 3);
    }
  }
  /* pergunta de uma pessoa para o grupo: 1 a 3 agentes respondem de verdade */
  if (!m.bot && m.canal === 'cidade' && ehPergunta(m.texto)) {
    var citados = G.slots.filter(function (s, x) { return s.bot && m.texto.toLowerCase().indexOf(s.nome.toLowerCase()) >= 0; });
    if (citados.length) return;
    /* "você" sem nome: a pergunta é para quem acabou de falar com a pessoa, não para o grupo */
    if (/(^|[^a-zà-ú])(voc[eê]|vc|tu|te)([^a-zà-ú]|$)/i.test(m.texto)) {
      var ant = (api.chatVisivel(m.de, 12) || []).filter(function (x) { return x.canal === 'cidade' && !x.sis && x.de !== m.de && x.id !== m.id; }).pop();
      if (ant && G.slots[ant.de] && G.slots[ant.de].bot && api.podeEscrever(ant.de).cidade) { Ritmo.pedir(api, ant.de, 'mencionado', { nome: m.nome, texto: m.texto, de: m.de }, 4); return; }
    }
    var aptos = G.slots.map(function (s, x) { return x; }).filter(function (x) { return G.slots[x].bot && x !== m.de && api.podeEscrever(x).cidade; });
    aptos.sort(function () { return Math.random() - 0.5; });
    var quantos = /vot|acus|suspeit|quem (foi|matou|é o assassino)/i.test(m.texto) ? 3 : 2;
    aptos.slice(0, quantos).forEach(function (x, n) { Ritmo.pedir(api, x, 'pergunta', { nome: m.nome, texto: m.texto, de: m.de }, n === 0 ? 4 : 3); });
  }
};
/* no máximo 5 respostas entre agentes por minuto: conversa viva sem virar loop */
function conversaEntreAgentes() {
  var agora = Date.now(); Ritmo.bb = (Ritmo.bb || []).filter(function (t) { return agora - t < 60000; });
  if (Ritmo.bb.length >= 5) return false;
  Ritmo.bb.push(agora); return true;
}
function ehPergunta(t) { return /\?\s*$/.test(t) || /^\s*(quem|qual|quais|vão|vai|vocês|voces|alguém|alguem|o que|oq|por ?que|pq|cadê|cade|onde|como|e aí|e ai|e vocês|e voces|tem alguém)\b/i.test(t); }
IA.testar = function () {
  IA.status = 'testando'; definirStatus('testando');
  Gem.pausaAte = 0; IA.status = 'testando';
  if (!chaveLocal()) {
    fetch(SERVIDOR + '?teste=1').then(function (r) { return r.json(); }).then(function (j) {
      definirStatus(j.ok ? 'ok' : j.status === 429 ? 'limite' : j.status === 403 ? 'chave' : 'falha');
    }, function () { definirStatus('falha'); });
    return;
  }
  chamar('Responda só com JSON.', 'Responda {"mensagem":"ok","suspeito":""}').then(function () { definirStatus('ok'); }, function (e) {
    var st = e && e.status;
    if (st === 404 && Gem.modelo < MODELOS.length - 1) { Gem.modelo++; IA.testar(); return; }
    definirStatus(st === 429 ? 'limite' : (st === 400 || st === 401 || st === 403) ? 'chave' : 'falha');
  });
};
IA.painel = function () {
  return '<div class="iabox"><p class="rotulo">Inteligência dos agentes</p>' +
    '<p id="iaStatus" style="margin:6px 0 10px">' + textoStatus() + '</p>' +
    '<div class="linha">' + btn2('iaTestar', 'Testar') + (chaveLocal() ? btn2('iaApagar', 'Usar a chave do servidor') : '') + '</div></div>';
};
function btn2(act, txt) { return '<button type="button" class="btn sec mini" data-act="' + act + '">' + esc(txt) + '</button>'; }
})();
