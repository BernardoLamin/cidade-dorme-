/* Cidade Dorme: motor de regras (sem interface) */
(function (root) {
  'use strict';
  var QUEM_SAI = { vilao: true, medico: true, investigador: true, policial: true, anjo: true };
  var EXTRAS = ['vingador', 'anjo', 'policial', 'bobo'];

  function embaralhar(a, rnd) {
    rnd = rnd || Math.random;
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  /* extras: sorteia papéis especiais (vingador, anjo, policial, bobo) a cada partida; sempre sobra ao menos 1 inocente */
  /* inv2: dupla de investigadores (só com 8 jogadores e 2 assassinos) */
  function novoJogo(nomes, rnd, nAssassinos, extras, inv2) {
    var papeis = ['medico', 'investigador'];
    if (inv2 && nomes.length >= 8 && nAssassinos === 2) papeis.push('investigador');
    for (var k = 0; k < (nAssassinos || 2); k++) papeis.push('vilao');
    if (extras) {
      var qtd = Math.min(nomes.length >= 7 ? 2 : 1, nomes.length - papeis.length - 1);
      embaralhar(EXTRAS.slice(), rnd).slice(0, Math.max(0, qtd)).forEach(function (p) { papeis.push(p); });
    }
    while (papeis.length < nomes.length) papeis.push('inocente');
    embaralhar(papeis, rnd);
    return {
      jogadores: nomes.map(function (nome, i) { return { id: i, nome: nome, papel: papeis[i], vivo: true }; }),
      noite: 0, dia: 0, ultimaProtecao: null, acoes: null, votos: null, vencedor: null, alibis: [], evento: null, ultimoEvento: null, hist: [], anjoUsou: false, policialUsou: false, abduzido: null, fantUsou: {}, caderno: [], cruzarUsado: false, cruzou: null, denuncia: null
    };
  }
  function vivos(g) { return g.jogadores.filter(function (j) { return j.vivo; }); }
  function parceiro(g, id) {
    return g.jogadores.filter(function (j) { return j.papel === 'vilao' && j.id !== id; })[0] || null;
  }
  function alvos(g, id) {
    var eu = g.jogadores[id];
    if (!eu.vivo) return vivos(g);
    if (eu.papel === 'anjo') return g.anjoUsou ? [] : g.jogadores.filter(function (j) { return !j.vivo; });
    if (eu.papel === 'policial' && g.policialUsou) return [];
    return vivos(g).filter(function (j) {
      if (eu.papel === 'vilao') return j.papel !== 'vilao';
      if (eu.papel === 'medico') return !(j.id === id && g.ultimaProtecao === id);
      return j.id !== id;
    });
  }
  var EVENTOS = ['apagao', 'tempestade', 'carta', 'furia', 'nave', 'lua', 'festa', 'testemunha', 'mortos'];
  /* papéis com ação opcional: podem passar a noite sem agir */
  function opcional(g, id) { var j = g.jogadores[id], p = j.papel; return !j.vivo || p === 'anjo' || p === 'policial'; }
  /* fantasma: quem morreu pode voltar UMA noite para acompanhar alguém; de manhã a cidade recebe o que ele viu, sem saber quem é */
  function fantasmaPode(g, id) { var j = g.jogadores[id]; return !g.semFant && !!j && !j.vivo && !(g.fantUsou || {})[id]; }
  /* noite dos mortos-vivos: todo morto age (assombra alguém), mesmo quem já voltou como fantasma */
  function mortoAge(g, id) { var j = g.jogadores[id]; return !!j && !j.vivo && (g.evento === 'mortos' || fantasmaPode(g, id)); }
  /* eventos: a partir da 2a noite, 65% de chance; nunca o mesmo duas vezes seguidas */
  function iniciarNoite(g, rnd, comEventos, semSegredo) {
    rnd = rnd || Math.random;
    g.noite++; g.acoes = { ataque: null, protegido: null, investigado: null, preso: null, revive: null, fant: [], assombra: {} }; g.evento = null; g.abduzido = null; g.assombrado = null;
    if (comEventos && g.noite >= 2 && rnd() < 0.65) {
      var mortos = g.jogadores.filter(function (j) { return !j.vivo; }).length;
      var op = EVENTOS.filter(function (e) { return e !== g.ultimoEvento && !(semSegredo && e === 'testemunha') && !(e === 'mortos' && (mortos < 2 || g.semFant)); });
      g.evento = g.ultimoEvento = op[Math.floor(rnd() * op.length)];
    }
  }
  function agir(g, id, alvo) {
    var p = g.jogadores[id].papel;
    if (!g.jogadores[id].vivo) {
      if (g.evento === 'mortos') { if (alvo != null && g.jogadores[alvo] && g.jogadores[alvo].vivo) (g.acoes.assombra || (g.acoes.assombra = {}))[id] = alvo; return null; }
      if (alvo != null && fantasmaPode(g, id)) { g.fantUsou = g.fantUsou || {}; g.fantUsou[id] = true; (g.acoes.fant || (g.acoes.fant = [])).push({ de: id, alvo: alvo }); }
      return null;
    }
    if (p === 'vilao') g.acoes.ataque = alvo;
    else if (p === 'medico') { if (g.evento !== 'apagao') g.acoes.protegido = alvo; }
    else if (p === 'policial') { if (alvo != null) { g.acoes.preso = alvo; g.policialUsou = true; } }
    else if (p === 'anjo') { if (alvo != null && !g.jogadores[alvo].vivo) { g.acoes.revive = alvo; g.anjoUsou = true; } }
    else if (p === 'inocente' || p === 'vingador' || p === 'bobo') { if (alvo != null) { (g.acoes.espias = g.acoes.espias || {})[id] = alvo; return espiar(g, alvo, Math.random); } }
    else if (p === 'investigador') {
      g.acoes.investigado = alvo; g.acoes.invs = g.acoes.invs || {};
      var outro = null; Object.keys(g.acoes.invs).forEach(function (k) { if (Number(k) !== id) outro = g.acoes.invs[k]; });
      g.acoes.invs[id] = alvo;
      var verdade = g.jogadores[alvo].papel === 'vilao' ? 'assassino' : 'naoassassino', r;
      /* cruzar pistas: os dois investigadores na mesma pessoa, na mesma noite, uma vez na partida: verdade inteira */
      if (!g.cruzarUsado && outro === alvo) {
        g.cruzarUsado = true; g.cruzou = { n: g.noite, alvo: alvo, assassino: verdade === 'assassino' };
        (g.caderno || (g.caderno = [])).forEach(function (c) { if (c.n === g.noite && c.alvo === alvo) c.r = verdade; });
        r = verdade;
      } else r = g.evento === 'lua' ? verdade : (QUEM_SAI[g.jogadores[alvo].papel] ? 'saiu' : 'ficou');
      (g.caderno || (g.caderno = [])).push({ n: g.noite, de: id, alvo: alvo, r: r });
      return r;
    }
    return null;
  }
  function checarVitoria(g) {
    var v = 0, c = 0;
    vivos(g).forEach(function (j) { if (j.papel === 'vilao') v++; else c++; });
    g.vencedor = v === 0 ? 'cidadaos' : (v >= c ? 'viloes' : null);
    return g.vencedor;
  }
  function resolverNoite(g, rnd) {
    rnd = rnd || Math.random;
    var a = g.acoes, eliminado = null, salvo = false, bloqueado = false, revivido = null;
    /* quem saiu de casa DE VERDADE nesta noite (para o fantasma): o médico só se protegeu alguém, policial e anjo só se usaram o poder, preso não sai */
    var prot0 = a.protegido, preso0 = a.preso, rev0 = a.revive;
    function saiuNoite(id) {
      var p = g.jogadores[id].papel;
      if (preso0 === id) return false;
      if (p === 'vilao') return true;
      if (p === 'medico') return prot0 != null;
      if (p === 'investigador') return (a.invs || {})[id] != null;
      if (p === 'policial') return preso0 != null;
      if (p === 'anjo') return rev0 != null;
      return false;
    }
    var preso = a.preso != null ? g.jogadores[a.preso] : null;
    /* preso pelo policial: não age e não pode ser morto */
    if (preso && preso.papel === 'medico') a.protegido = null;
    if (preso && preso.papel === 'vilao' && vivos(g).filter(function (j) { return j.papel === 'vilao'; }).length === 1) { bloqueado = a.ataque != null; a.ataque = null; }
    if (g.evento === 'festa' && a.ataque != null) { bloqueado = true; a.ataque = null; }
    if (g.evento === 'lua') a.protegido = null;
    if (a.ataque != null) {
      if (a.ataque === a.protegido || a.ataque === a.preso) salvo = true;
      else { g.jogadores[a.ataque].vivo = false; g.jogadores[a.ataque].atacado = true; eliminado = a.ataque; }
    }
    /* quem estava de olho na casa atacada (investigador ou quem espiou) viu um detalhe de quem chegou */
    if (a.ataque != null) {
      var olhos = [];
      Object.keys(a.invs || {}).forEach(function (k) { if (a.invs[k] === a.ataque) olhos.push(Number(k)); });
      Object.keys(a.espias || {}).forEach(function (k) { if (a.espias[k] === a.ataque) olhos.push(Number(k)); });
      olhos.forEach(function (w) { if (w !== a.preso && w !== a.ataque && g.jogadores[w].papel !== 'vilao') (g.visoes = g.visoes || []).push(visao(g, w, a.ataque, rnd)); });
    }
    if (a.revive != null && !g.jogadores[a.revive].vivo && a.revive !== eliminado) { g.jogadores[a.revive].vivo = true; revivido = a.revive; }
    /* quem volta dos mortos fica imune à acusação no dia em que volta */
    g.imune = revivido;
    g.sairam = g.jogadores.filter(function (j) { return saiuNoite(j.id); }).map(function (j) { return j.id; });
    var fantasmas = (a.fant || []).map(function (f) { return { alvo: f.alvo, saiu: saiuNoite(f.alvo) }; });
    /* mortos-vivos: quem os mortos mais apontaram fica sem voto no dia (empate: ninguém) */
    var assombrado = null, assombros = 0;
    if (g.evento === 'mortos') {
      var cont = {}, max = 0, lider = [];
      Object.keys(a.assombra || {}).forEach(function (k) { var al = a.assombra[k]; if (!g.jogadores[al].vivo) return; cont[al] = (cont[al] || 0) + 1; assombros++; });
      Object.keys(cont).forEach(function (k) { if (cont[k] > max) { max = cont[k]; lider = [Number(k)]; } else if (cont[k] === max) lider.push(Number(k)); });
      if (lider.length === 1) assombrado = lider[0];
    }
    g.assombrado = assombrado;
    g.ultimaProtecao = a.protegido; g.dia++; g.votos = {};
    if (g.evento === 'nave') { var vv = vivos(g); g.abduzido = vv.length > 3 ? vv[Math.floor(rnd() * vv.length)].id : null; if (g.abduzido == null) g.evento = null; }
    if (g.hist) g.hist.push({ t: 'noite', n: g.noite, ataque: a.ataque, protegido: a.protegido, investigado: a.investigado, morreu: eliminado, salvo: salvo, evento: g.evento, preso: a.preso, revivido: revivido, bloqueado: bloqueado, abduzido: g.abduzido, fantasmas: fantasmas, assombrado: assombrado });
    checarVitoria(g);
    return { eliminado: eliminado, salvo: salvo, preso: a.preso, revivido: revivido, fantasmas: fantasmas, assombrado: assombrado, assombros: assombros, mortosVivos: g.evento === 'mortos' };
  }
  /* espiar pela janela (quem não age à noite): pista fraca e incerta.
     Saiu de casa: 55% vulto, 35% escuro, 10% quieto. Ficou: 55% quieto, 35% escuro, 10% vulto. */
  function espiar(g, alvo, rnd) {
    var x = rnd(), saiu = !!QUEM_SAI[g.jogadores[alvo].papel];
    if (x < 0.35) return 'escuro';
    if (x < 0.9) return saiu ? 'vulto' : 'quieto';
    return saiu ? 'quieto' : 'vulto';
  }
  /* testemunha: alguém (não assassino) viu uma pessoa em casa; 75% de chance de ser verdade */
  function testemunha(g, rnd) {
    rnd = rnd || Math.random;
    var v = vivos(g).filter(function (j) { return j.papel !== 'vilao'; });
    if (v.length < 2) return null;
    var quem = v[Math.floor(rnd() * v.length)];
    var outros = vivos(g).filter(function (j) { return j.id !== quem.id; }), alvo = outros[Math.floor(rnd() * outros.length)];
    var verdade = rnd() < 0.75, emCasa = verdade ? !QUEM_SAI[alvo.papel] : !!QUEM_SAI[alvo.papel];
    return { quem: quem.id, alvo: alvo.id, emCasa: emCasa };
  }
  /* duelo final: restam 3 (um assassino e dois outros); esta votação decide a partida */
  function duelo(g) { return vivos(g).length === 3 && !g.vencedor; }
  /* pista da cena do crime: um traço de quem matou (rostos dos personagens), sempre compartilhado por 2+ vivos; 85% de chance de ser verdade */
  var TRACOS = {
    chapeu: { rostos: [2, 5, 7], txt: 'Um <b>chapéu</b> caiu perto da porta. Quem matou usava chapéu, boné ou gorro.' },
    capuz: { rostos: [3, 7], txt: 'Fiapos de <b>moletom com capuz</b> ficaram presos na janela.' },
    grisalho: { rostos: [2, 4], txt: 'Acharam um fio de <b>cabelo grisalho</b> no tapete.' },
    barba: { rostos: [2, 5], txt: 'Um vizinho jura que viu alguém <b>de barba</b> fugindo.' },
    pescoco: { rostos: [4, 7, 8], txt: 'Viram um vulto com algo <b>no pescoço</b>: cachecol, fones ou gola alta.' },
    comprido: { rostos: [1, 3, 6], txt: 'Um fio de <b>cabelo comprido</b> ficou na maçaneta.' },
    jaqueta: { rostos: [1, 8], txt: 'Um <b>botão de jaqueta</b> estava caído no chão.' },
    colorido: { rostos: [3, 4, 6], txt: 'Um fiapo de <b>roupa colorida</b> ficou preso no portão.' }
  };
  function visao(g, w, alvo, rnd) {
    var v = vivos(g), ass = v.filter(function (j) { return j.papel === 'vilao' && j.id !== g.acoes.preso; }), rosto = function (id) { return (g.rostos && g.rostos[id]) || (id % 8) + 1; };
    var base = { n: g.noite, de: w, alvo: alvo, traco: null, quem: [] };
    /* pista fraca de propósito: metade das vezes está escuro demais, e o traço sempre bate com 3+ pessoas */
    if (!ass.length || rnd() < 0.5) return base;
    var fonte = rnd() < 0.8 ? ass[Math.floor(rnd() * ass.length)] : v.filter(function (j) { return j.papel !== 'vilao' && j.id !== w; })[0] || ass[0];
    var ops = [];
    Object.keys(TRACOS).forEach(function (k) {
      if (TRACOS[k].rostos.indexOf(rosto(fonte.id)) < 0) return;
      var quem = v.filter(function (j) { return TRACOS[k].rostos.indexOf(rosto(j.id)) >= 0; }).map(function (j) { return j.id; });
      if (quem.length >= 3) ops.push({ traco: k, quem: quem });
    });
    if (!ops.length) return base;
    var e = ops[Math.floor(rnd() * ops.length)]; base.traco = e.traco; base.quem = e.quem; return base;
  }
  function pistaCena(g, rostoDe, rnd) {
    rnd = rnd || Math.random;
    var v = vivos(g), ass = v.filter(function (j) { return j.papel === 'vilao'; });
    if (!ass.length || v.length < 4) return null;
    var verdade = rnd() < 0.85, fonte = verdade ? ass[Math.floor(rnd() * ass.length)] : v.filter(function (j) { return j.papel !== 'vilao'; })[Math.floor(rnd() * (v.length - ass.length))];
    if (!fonte) return null;
    var r = rostoDe(fonte.id), ops = [];
    Object.keys(TRACOS).forEach(function (k) {
      if (TRACOS[k].rostos.indexOf(r) < 0) return;
      var quem = v.filter(function (j) { return TRACOS[k].rostos.indexOf(rostoDe(j.id)) >= 0; }).map(function (j) { return j.id; });
      if (quem.length >= 2 && quem.length < v.length) ops.push({ traco: k, quem: quem });
    });
    if (!ops.length) return null;
    var e = ops[Math.floor(rnd() * ops.length)];
    if (g.hist) g.hist.push({ t: 'cena', n: g.dia, traco: e.traco, quem: e.quem, verdade: verdade });
    return { traco: e.traco, txt: TRACOS[e.traco].txt, quem: e.quem };
  }
  function dupla(g) { return g.jogadores.filter(function (j) { return j.papel === 'investigador'; }).length > 1; }
  function podeVotar(g, id) { var j = g.jogadores[id]; return !!j && j.vivo && g.abduzido !== id && g.assombrado !== id; }
  function acusavel(g, id) { var j = g.jogadores[id]; return !!j && j.vivo && g.abduzido !== id && g.imune !== id; }
  function votar(g, id, alvo) { g.votos[id] = alvo; }
  function apurarAcusacao(g) {
    var cont = {}, max = 0, lider = [];
    Object.keys(g.votos).forEach(function (k) {
      var a = g.votos[k]; if (a == null || a === g.abduzido || a === g.imune || Number(k) === g.abduzido || Number(k) === g.assombrado) return;
      cont[a] = (cont[a] || 0) + 1;
    });
    Object.keys(cont).forEach(function (k) {
      if (cont[k] > max) { max = cont[k]; lider = [Number(k)]; } else if (cont[k] === max) lider.push(Number(k));
    });
    var por = {};
    Object.keys(g.votos).forEach(function (k) { var a = g.votos[k]; if (a != null) (por[a] = por[a] || []).push(Number(k)); });
    if (g.hist) g.hist.push({ t: 'acusa', n: g.dia, votos: JSON.parse(JSON.stringify(g.votos)) });
    return { contagem: cont, acusado: lider.length === 1 ? lider[0] : null, empate: lider.length > 1, por: por };
  }
  /* julgamento: todos menos o acusado votam culpado (true) ou inocente (false); empate absolve */
  function julgar(g, acusado, votos, empateCondena) {
    var sim = 0, nao = 0;
    Object.keys(votos).forEach(function (k) { if (votos[k]) sim++; else nao++; });
    var culpado = sim > nao || (!!empateCondena && sim === nao && sim > 0);
    if (culpado) g.jogadores[acusado].vivo = false;
    if (g.hist) g.hist.push({ t: 'juri', n: g.dia, reu: acusado, sim: sim, nao: nao, culpado: culpado, votos: JSON.parse(JSON.stringify(votos)) });
    checarVitoria(g);
    /* o bobo vence sozinho se a cidade o condenar */
    if (culpado && g.jogadores[acusado].papel === 'bobo') g.vencedor = 'bobo';
    return { sim: sim, nao: nao, culpado: culpado };
  }
  /* pista: da um alibi publico a um vivo que nao e assassino, mantendo ao menos 2 inocentes em duvida */
  function pista(g, rnd) {
    rnd = rnd || Math.random;
    /* álibi só para quem de fato ficou em casa na última noite (médico, investigador, policial e anjo que agiram saíram) */
    var cand = vivos(g).filter(function (j) { return j.papel !== 'vilao' && g.alibis.indexOf(j.id) < 0 && (g.sairam || []).indexOf(j.id) < 0; });
    if (cand.length < 4) return null;
    var id = cand[Math.floor(rnd() * cand.length)].id;
    g.alibis.push(id); (g.alibiDia = g.alibiDia || {})[id] = g.dia;
    return id;
  }
  /* vinganca: o vingador eliminado leva alguem junto */
  function vingar(g, alvo) { g.jogadores[alvo].vivo = false; if (g.hist) g.hist.push({ t: 'vinganca', n: g.dia, alvo: alvo }); checarVitoria(g); }
  /* carta anonima: tres vivos, exatamente um deles assassino; null se nao der para montar */
  function cartaAnonima(g, rnd) {
    rnd = rnd || Math.random;
    var v = vivos(g), ass = v.filter(function (j) { return j.papel === 'vilao'; });
    var outros = v.filter(function (j) { return j.papel !== 'vilao' && g.alibis.indexOf(j.id) < 0; });
    if (!ass.length || outros.length < 2 || v.length < 4) return null;
    embaralhar(outros, rnd);
    return embaralhar([ass[Math.floor(rnd() * ass.length)].id, outros[0].id, outros[1].id], rnd);
  }
  var api = { novoJogo: novoJogo, vivos: vivos, parceiro: parceiro, alvos: alvos, iniciarNoite: iniciarNoite, agir: agir,
    resolverNoite: resolverNoite, votar: votar, testemunha: testemunha, podeVotar: podeVotar, acusavel: acusavel, opcional: opcional, fantasmaPode: fantasmaPode, mortoAge: mortoAge, EXTRAS: EXTRAS, apurarAcusacao: apurarAcusacao, julgar: julgar, pista: pista, vingar: vingar, cartaAnonima: cartaAnonima, duelo: duelo, dupla: dupla, pistaCena: pistaCena, TRACOS: TRACOS, checarVitoria: checarVitoria, embaralhar: embaralhar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Motor = api;
})(this);
