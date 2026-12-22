/* Cidade Dorme: modo online (anfitrião + jogadores conectados por PeerJS), jogo solo contra agentes e chat.
   O celular do anfitrião guarda o estado verdadeiro (G) e manda para cada jogador só o que ele pode ver. */
(function () {
'use strict';
var CD = window.CD, S = CD.S, u = CD.u, esc = u.esc, av = u.av, btn = u.btn, cena = u.cena;
var MAX = 8, MIN = 5;
var SO_HOST = { aposUltimas: 1, aposCena: 1, comecar: 1, iniciarNoite: 1, aposAtaque: 1, aposAmanhecer: 1, virarRev: 1, aposRev: 1, aposPista: 1, aposEvento: 1, irVotar: 1,
  defesa: 1, irJulgar: 1, aposVeredito: 1, anoitecer: 1, denovo: 1, trocar: 1, nA: 1, min: 1, tog: 1, addBot: 1, rmBot: 1, pular: 1 };
var TELAS_DIA = { amanhecer: 1, ultimas: 1, cena: 1, revelacao: 1, pista: 1, evento: 1, debate: 1, defesa: 1, resultadoVoto: 1, veredito: 1, vinganca: 1, fim: 1, lobby: 1 };
var G = null;
var Rede = { peer: null, conn: null };

/* ================= rede: caixa de mensagens no servidor =================
   Ninguém se conecta direto a ninguém: anfitrião e jogadores deixam e buscam mensagens no servidor de salas.
   Funciona em qualquer rede (4G, Wi-Fi da empresa) e sobrevive a quedas curtas. */
var SERVIDOR = 'https://br-gentle-cell-bcimgw5n-sala.compute.c-16.us-east-1.aws.neon.tech/';
try { var qs = new URLSearchParams(location.search).get('srv'); if (qs) SERVIDOR = qs; } catch (e) {}
function post(obj, ms) {
  var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 15000);
  return fetch(SERVIDOR, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(obj), signal: ctl ? ctl.signal : undefined })
    .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error('http ' + r.status); return r.json(); }, function (e) { clearTimeout(t); throw e; });
}
function novoId() { return 'c' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
var Canal = {
  sala: '', eu: '', ultimo: 0, vivo: false, ger: 0, fila: [], enviando: false, falhas: 0, aoReceber: null, aoEstado: null,
  abrir: function (sala, eu, ultimo, aoReceber, aoEstado) {
    Canal.fechar();
    Canal.sala = sala; Canal.eu = eu; Canal.ultimo = ultimo || 0; Canal.aoReceber = aoReceber; Canal.aoEstado = aoEstado;
    Canal.vivo = true; Canal.falhas = 0; var g = ++Canal.ger;
    (function laco() {
      if (!Canal.vivo || g !== Canal.ger) return;
      post({ acao: 'rec', sala: Canal.sala, para: Canal.eu, depois: Canal.ultimo, espera: 8000 }, 20000).then(function (r) {
        if (!Canal.vivo || g !== Canal.ger) return;
        Canal.falhas = 0;
        if (Canal.aoEstado) Canal.aoEstado(true, r.hostIdade);
        (r.msgs || []).forEach(function (m) {
          if (m.id <= Canal.ultimo) return;
          Canal.ultimo = m.id;
          var d; try { d = JSON.parse(m.corpo); } catch (e) { return; }
          try { Canal.aoReceber(m.de, d); } catch (e) { if (window.console) console.error(e); }
        });
        if (r.ultimo > Canal.ultimo) Canal.ultimo = r.ultimo;
        setTimeout(laco, 0);
      }, function () {
        if (!Canal.vivo || g !== Canal.ger) return;
        Canal.falhas++;
        if (Canal.aoEstado) Canal.aoEstado(false, null);
        setTimeout(laco, Math.min(5000, 800 * Canal.falhas));
      });
    })();
  },
  enviar: function (para, d) { if (!Canal.vivo) return; Canal.fila.push({ para: para, corpo: JSON.stringify(d) }); if (!Canal.enviando) setTimeout(Canal.descarregar, 0); },
  descarregar: function () {
    if (Canal.enviando || !Canal.fila.length || !Canal.vivo) return;
    Canal.enviando = true;
    /* do mesmo destinatário só vale a visão mais recente: descarta as velhas que ainda não saíram */
    var lote = [], tam = 0;
    while (Canal.fila.length && lote.length < 20 && tam < 90000) { var it = Canal.fila.shift(); tam += it.corpo.length; lote.push(it); }
    var g = Canal.ger;
    post({ acao: 'env', sala: Canal.sala, de: Canal.eu, itens: lote }).then(function () {
      Canal.enviando = false; if (Canal.fila.length) Canal.descarregar();
    }, function () {
      Canal.enviando = false;
      if (g !== Canal.ger) return;
      Canal.fila = lote.concat(Canal.fila);
      setTimeout(Canal.descarregar, 1500);
    });
  },
  fechar: function () { Canal.vivo = false; Canal.ger++; Canal.fila = []; Canal.enviando = false; }
};
/* o anfitrião junta as visões: se um jogador já tem outra visão esperando na fila, troca pela nova */
function enviarVisao(para, d) {
  for (var i = 0; i < Canal.fila.length; i++) {
    var it = Canal.fila[i];
    if (it.para === para && it.visao) { it.corpo = JSON.stringify(d); return; }
  }
  Canal.enviar(para, d); Canal.fila[Canal.fila.length - 1].visao = true;
}
function fakeConn(id) { return { peer: id, visto: Date.now(), send: function (d) { if (d && d.t === 'view') enviarVisao(id, d); else Canal.enviar(id, d); }, close: function () {} }; }

function gerarCodigo() { var L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = ''; for (var i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)]; return c; }
function limparNome(n) { return String(n || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12) || 'Jogador'; }
function nomeUnico(n) {
  var base = n, k = 2;
  while (G.slots.some(function (s) { return s.nome.toLowerCase() === n.toLowerCase(); })) n = base.slice(0, 10) + ' ' + (k++);
  return n;
}
var batida = null, conns = {}, TVS = {};
function encerrarRede() {
  if (CD.Mic) CD.Mic.desligar();
  Canal.fechar(); clearInterval(batida); batida = null; conns = {};
  try { if (Rede.peer) Rede.peer.destroy(); } catch (e) {}
  Rede.peer = null; Rede.conn = null; S.semHost = false;
}
function falha(msg) {
  encerrarRede(); if (CD.IA) CD.IA.parar();
  G = null; S.avs = null; S.modo = 'local'; S.souHost = false; S.rede = false; S.erro = msg; S.tela = 'menu'; S.chat = []; S.chave = '';
  CD.render(true); renderChat();
}
var trava = null;
function acordar() {
  try { if (navigator.wakeLock && !trava) navigator.wakeLock.request('screen').then(function (t) { trava = t; t.addEventListener('release', function () { trava = null; }); }).catch(function () {}); } catch (e) {}
}
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && S.modo !== 'local') acordar(); });
function exigirNome() {
  S.nomeOnline = limparNome(S.nomeOnline === 'Jogador' ? '' : S.nomeOnline);
  if (!S.nomeOnline || S.nomeOnline === 'Jogador') { S.erro = 'Digite seu nome antes.'; S.tela = 'menu'; CD.render(true); return false; }
  u.gravarLS('nome', S.nomeOnline); return true;
}

/* ---------- partida salva no celular do anfitrião (para voltar depois de uma queda) ---------- */
var ultimoSalvo = 0, salvarT = null, salvoMarca = '';
window.addEventListener('pagehide', function () { ultimoSalvo = 0; salvarSessao(); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { ultimoSalvo = 0; salvarSessao(); } });
function salvarSessao() {
  if (!G || !G.rede || !S.souHost) return;
  var agora = Date.now(), marca = G.fase + '|' + G.tela + '|' + (G.g ? G.g.noite + ':' + G.g.dia : '');
  if (marca === salvoMarca && agora - ultimoSalvo < 1000) { clearTimeout(salvarT); salvarT = setTimeout(salvarSessao, 1100); return; }
  ultimoSalvo = agora; salvoMarca = marca;
  if (G.tela === 'debate' || G.tela === 'defesa') G.resta0 = restante();
  try {
    var txt = JSON.stringify({ codigo: G.codigo, ultimo: Canal.ultimo, ts: agora, G: G }, function (k, v) { return k === 'conn' ? undefined : v; });
    u.gravarLS('sessao_host', txt);
  } catch (e) {}
}
function lerSessao(k) {
  try { var x = JSON.parse(u.lerLS(k, '') || 'null'); return x && Date.now() - x.ts < 3 * 3600000 ? x : null; } catch (e) { return null; }
}
function retomarHost() {
  var x = lerSessao('sessao_host'); if (!x) { CD.render(true); return; }
  S.tela = 'conectando'; S.conectandoMsg = 'Reabrindo a sala ' + x.codigo + '...'; CD.render(true);
  post({ acao: 'criar', sala: x.codigo, retomar: true }).then(function () {
    G = x.G;
    G.slots.forEach(function (s) {
      s.chatSig = '';
      if (s.local) { s.online = true; s.voz = false; }
      else if (!s.bot) { s.online = false; s.conn = null; s.voz = false; }
      else if (s.mem) s.mem.agendado = {};
    });
    if (G.tela === 'debate' || G.tela === 'defesa') G.inicio = Date.now() - Math.max(0, (G.total - (G.resta0 || G.total)) * 1000);
    S.modo = G.tvHost ? 'tv' : 'host'; if (G.tvHost) S.me = -1; S.souHost = true; S.semHost = false; S.rede = true; S.chat = []; S.erro = ''; S.chave = '';
    abrirComoHost(x.codigo, x.ultimo);
    chatSistema('cidade', (G.tvHost ? 'A TV' : G.slots[0].nome) + ' voltou. A partida continua.');
    acordar(); transmitir(); renderChat();
  }, function () { falha('O servidor de salas não respondeu. Tente de novo em instantes.'); });
}

/* ---------- anfitrião ---------- */
function abrirComoHost(codigo, ultimo) {
  conns = {}; TVS = {};
  Canal.abrir(codigo, 'host', ultimo, function (de, d) {
    if (!/^c[a-z0-9]+$/.test(de)) return;
    var conn = conns[de] || (conns[de] = fakeConn(de));
    conn.visto = Date.now();
    hostMsg(conn, d);
  }, function (ok) { S.hostSemRede = !ok; avisoConexao(); });
  clearInterval(batida);
  /* quem não dá sinal há 30 s é marcado como sem conexão */
  batida = setInterval(function () {
    if (!G) return;
    var agora = Date.now();
    G.slots.slice().forEach(function (s) { if (s.conn && s.online && agora - s.conn.visto > 30000) hostCaiu(s.conn); });
    Object.keys(TVS).forEach(function (k) { if (agora - TVS[k].visto > 30000) delete TVS[k]; });
    if (G.tela === 'debate' || G.tela === 'defesa') salvarSessao();
  }, 5000);
}
function criarSala(tent) {
  if (!exigirNome()) return;
  tent = tent || 0;
  var codigo = gerarCodigo();
  S.tela = 'conectando'; S.conectandoMsg = 'Criando a sala...'; CD.render(true);
  post({ acao: 'criar', sala: codigo }).then(function (r) {
    if (!r.ok) { if (tent < 4) criarSala(tent + 1); else falha('Não foi possível criar a sala. Tente de novo.'); return; }
    G = novoG(true); G.codigo = codigo; G.slots.push(slotHost());
    S.modo = 'host'; S.souHost = true; S.rede = true; S.chat = []; S.erro = ''; S.chave = '';
    abrirComoHost(codigo, r.ultimo);
    acordar(); transmitir(); renderChat();
  }, function () { falha('O servidor de salas não respondeu. Verifique a internet e tente de novo.'); });
}

/* cria a sala na própria TV (ou no computador): ela só mostra a cidade, e os celulares jogam */
function criarSalaTV(tent) {
  tent = tent || 0; var codigo = gerarCodigo();
  S.tela = 'conectando'; S.conectandoMsg = 'Criando a sala...'; CD.render(true);
  post({ acao: 'criar', sala: codigo }).then(function (r) {
    if (!r.ok) { if (tent < 4) criarSalaTV(tent + 1); else falha('Não foi possível criar a sala. Tente de novo.'); return; }
    G = novoG(true); G.codigo = codigo; G.tvHost = true;
    S.modo = 'tv'; S.me = -1; S.souHost = true; S.semHost = false; S.rede = true; S.chat = []; S.erro = ''; S.chave = '';
    abrirComoHost(codigo, r.ultimo);
    acordar(); try { CD.Som.init(); } catch (e) {} transmitir(); renderChat();
  }, function () { falha('O servidor de salas não respondeu. Verifique a internet e tente de novo.'); });
}

/* ---------- jogador ---------- */
var pulso = null;
function entrarTV() {
  var codigo = String(S.codigo || '').trim().toUpperCase();
  if (!/^[A-Z0-9]{4}$/.test(codigo)) { S.erro = 'Digite o código da sala (4 letras ou números) para ligar a TV.'; CD.render(true); return; }
  S.codigo = codigo; S.tela = 'conectando'; S.conectandoMsg = 'Ligando a TV na sala ' + codigo + '...'; CD.render(true);
  post({ acao: 'sala', sala: codigo }).then(function (r) {
    if (!r.existe) { falha('Sala ' + codigo + ' não encontrada. Crie a sala no celular e digite o código aqui.'); return; }
    S.modo = 'tv'; S.souHost = false; S.rede = true; S.chat = []; S.erro = ''; S.chave = ''; S.semHost = false; S.me = -1;
    Canal.abrir(codigo, novoId(), 0, function (de, d) { if (de === 'host') clienteMsg(d); }, function (ok, idade) {
      var semHost = !ok || (idade != null && idade > 25);
      if (semHost !== !!S.semHost) { S.semHost = semHost; avisoConexao(); }
    });
    var sinal = function () { Canal.enviar('host', { t: 'tv' }); };
    Rede.conn = null; sinal();
    clearInterval(batida); batida = setInterval(sinal, 8000);
    acordar(); try { CD.Som.init(); } catch (e) {}
    setTimeout(function () { if (S.modo === 'tv' && S.tela === 'conectando') falha('A sala ' + codigo + ' não respondeu. Confira se o anfitrião está com o jogo aberto.'); }, 25000);
  }, function () { falha('Não foi possível falar com o servidor de salas. Verifique a internet.'); });
}
function entrarSala() {
  if (!exigirNome()) return;
  var codigo = String(S.codigo || '').trim().toUpperCase();
  if (!/^[A-Z0-9]{4}$/.test(codigo)) { S.erro = 'O código da sala tem 4 letras ou números.'; CD.render(true); return; }
  S.codigo = codigo; S.tela = 'conectando'; S.conectandoMsg = 'Entrando na sala ' + codigo + '...'; CD.render(true);
  post({ acao: 'sala', sala: codigo }).then(function (r) {
    if (!r.existe) { falha('Sala ' + codigo + ' não encontrada. Confira o código.'); return; }
    var id = novoId();
    S.modo = 'cliente'; S.souHost = false; S.rede = true; S.chat = []; S.erro = ''; S.chave = ''; S.semHost = false;
    S.tela = 'conectando'; S.conectandoMsg = 'Esperando a resposta da sala ' + codigo + '...'; CD.render(true);
    Canal.abrir(codigo, id, 0, function (de, d) { if (de === 'host') clienteMsg(d); }, function (ok, idade) {
      var semHost = !ok || (idade != null && idade > 25);
      if (semHost !== !!S.semHost) { S.semHost = semHost; avisoConexao(); }
    });
    var entrar = Rede.entrar = function () { Canal.enviar('host', { t: 'entrar', nome: S.nomeOnline, token: S.token, av: S.meuAv }); };
    Rede.conn = { send: function (d) { Canal.enviar('host', d); }, close: function () {} };
    entrar();
    clearInterval(batida); batida = setInterval(entrar, 8000);
    u.gravarLS('sessao_cli', JSON.stringify({ codigo: codigo, ts: Date.now() }));
    acordar();
    setTimeout(function () { if (S.modo === 'cliente' && S.tela === 'conectando') falha('A sala ' + codigo + ' não respondeu. O anfitrião pode estar sem conexão; tente de novo.'); }, 25000);
  }, function () { falha('Não foi possível falar com o servidor de salas. Verifique a internet.'); });
}
/* faixa no topo quando a conexão cai: a partida não acaba, só espera */
function avisoConexao() {
  var el = document.getElementById('avisoRede');
  var txt = (S.modo === 'cliente' || S.modo === 'tv') && S.semHost ? 'Sem sinal do anfitrião. A partida continua quando ele voltar.'
    : S.souHost && S.hostSemRede ? 'Sem internet. Os outros jogadores estão esperando você voltar.' : '';
  if (!el) { el = document.createElement('div'); el.id = 'avisoRede'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = txt; el.hidden = !txt;
}

function clienteMsg(d) {
  if (!d || typeof d !== 'object') return;
  if (d.t === 'view') aplicarView(d.v);
  else if (d.t === 'msg') receberMsg(d.m);
  else if (d.t === 'quem') { if (S.modo === 'cliente' && Rede.entrar) Rede.entrar(); }
  else if (d.t === 'chatfull') { S.chat = Array.isArray(d.lista) ? d.lista : []; renderChat(); }
  else if (d.t === 'erro') { u.gravarLS('sessao_cli', ''); falha(String(d.msg || 'A sala recusou a entrada.')); }
}

/* ================= anfitrião ================= */
function novoG(rede) {
  return { rede: rede, codigo: '', fase: 'lobby', tela: 'lobby', slots: [], nA: 1, minutos: 3, mesaOn: false, revelar: S.revelar !== false, vingador: S.vingador !== false, eventos: S.eventos !== false, ultimasOn: S.ultimasOn !== false, inv2: S.inv2 !== false, alibiOn: S.alibiOn !== false, fantOn: S.fantOn !== false, dueloOn: S.dueloOn !== false, g: null, mesa: null,
    prontos: {}, feitos: {}, invs: {}, juri: {}, pulados: {}, revelados: {}, chat: [], chatSeq: 0, seq: 0, virada: false, vingou: false, manha: [] };
}
function slotHost() { return { nome: S.nomeOnline || 'Você', token: S.token, local: true, online: true, bot: false, av: S.meuAv }; }
/* cada um fica com o rosto que escolheu. Pessoas têm prioridade; um agente cujo rosto foi escolhido por alguém
   vira outro personagem com rosto livre (no lobby), para nome e rosto sempre combinarem. */
function distribuirRostos() {
  var usados = {}, lista = (CD.IA && CD.IA.PERSONAGENS) || [];
  function livre() { for (var k = 1; k <= 8; k++) if (!usados[k]) return k; return 1; }
  G.slots.forEach(function (s) {
    if (s.bot) return;
    var n = Number(s.av) || 0;
    if (n < 1 || n > 8 || usados[n]) n = livre();
    usados[n] = true; s.rosto = n;
  });
  G.slots.forEach(function (s) {
    if (!s.bot) return;
    if (usados[s.av] && G.fase === 'lobby') {
      var nomes = G.slots.map(function (o) { return o.nome; });
      for (var i = 0; i < lista.length; i++) {
        if (!usados[lista[i].av] && nomes.indexOf(lista[i].nome) < 0) { s.nome = lista[i].nome; s.perfil = i; s.av = lista[i].av; break; }
      }
    }
    var n = usados[s.av] ? livre() : s.av;
    usados[n] = true; s.rosto = n;
  });
}
function slotDaConn(conn) { for (var i = 0; i < G.slots.length; i++) if (G.slots[i].conn === conn) return i; return -1; }
function hostMsg(conn, d) {
  if (!G || !d || typeof d !== 'object') return;
  if (d.t === 'tv') { tvEntrar(conn); return; }
  if (d.t === 'entra' && d.jogo === 'detetive') { negar(conn, 'Essa sala é do Cidade Dorme. Volte e escolha esse jogo.'); return; }
  if (d.t === 'entrar') { hostEntrar(conn, d); return; }
  var pid = slotDaConn(conn);
  /* a sala acabou de ser reaberta e ainda não sabe quem é este celular: guarda o pedido e pergunta */
  if (pid < 0) { if (d.t === 'acao' || d.t === 'chat' || d.t === 'cochicho') { conn.pend = (conn.pend || []).concat([d]).slice(-6); try { conn.send({ t: 'quem' }); } catch (e) {} } return; }
  if (d.t === 'acao') hostAcao(pid, String(d.act || ''), d.v, d.sel);
  else if (d.t === 'chat') chatEnviar(pid, String(d.canal || ''), String(d.texto || ''));
  else if (d.t === 'cochicho') cochichar(pid, Number(d.para), String(d.texto || ''));
  else if (d.t === 'voz') { G.slots[pid].voz = !!d.on; G.slots[pid].vozPeer = String(d.peer || '').slice(0, 64); transmitir(); }
}
function negar(conn, msg) { try { conn.send({ t: 'erro', msg: msg }); } catch (e) {} setTimeout(function () { try { conn.close(); } catch (e) {} }, 600); }
function hostEntrar(conn, d) {
  var token = String(d.token || '').slice(0, 64), nome = limparNome(d.nome), i, s;
  for (i = 0; i < G.slots.length; i++) {
    s = G.slots[i];
    if (!s.bot && !s.local && s.token === token) {
      if (s.conn === conn && s.online) return;
      var volta = !s.online;
      s.conn = conn; s.online = true; s.voz = false; s.chatSig = '';
      if (volta && G.fase !== 'lobby') chatSistema('cidade', s.nome + ' voltou.');
      transmitir(); var pd = conn.pend; conn.pend = null; if (pd) pd.forEach(function (x) { hostMsg(conn, x); }); return;
    }
  }
  if (G.fase !== 'lobby') { negar(conn, 'A partida já começou. Espere a próxima rodada.'); return; }
  if (G.slots.length >= MAX) {
    var b = ultimoBot(); if (b < 0) { negar(conn, 'A sala está cheia (8 jogadores).'); return; }
    G.slots.splice(b, 1);
  }
  G.slots.push({ nome: nomeUnico(nome), token: token, conn: conn, online: true, bot: false, local: false, av: Math.max(1, Math.min(8, Number(d.av) || 1)) });
  chatSistema('cidade', G.slots[G.slots.length - 1].nome + ' entrou na sala.');
  transmitir();
}
function hostCaiu(conn) {
  if (!G) return;
  var pid = slotDaConn(conn); if (pid < 0) return;
  var s = G.slots[pid];
  s.online = false; s.conn = null; s.voz = false;
  if (G.fase === 'lobby') { G.slots.splice(pid, 1); chatSistema('cidade', s.nome + ' saiu da sala.'); }
  else chatSistema('cidade', s.nome + ' perdeu a conexão.');
  transmitir();
}
/* sala criada na TV: a TV guarda a partida e o primeiro celular conectado comanda */
function lider() { for (var i = 0; i < G.slots.length; i++) { var s = G.slots[i]; if (!s.bot && (s.local || s.online)) return i; } return -1; }
function dono() { return G.tvHost ? lider() : 0; }
function nomeDono() { var i = dono(); return G.slots[i] ? G.slots[i].nome : 'A TV'; }
function ultimoBot() { for (var i = G.slots.length - 1; i >= (G.tvHost ? 0 : 1); i--) if (G.slots[i].bot) return i; return -1; }
function adicionarBot() {
  var usados = G.slots.map(function (s) { return s.nome; });
  var lista = (CD.IA && CD.IA.PERSONAGENS) || [{ nome: 'Agente' }];
  for (var i = 0; i < lista.length; i++) {
    var rostos = G.slots.map(function (x) { return x.bot ? x.av : x.rosto || x.av; });
    if (usados.indexOf(lista[i].nome) < 0 && rostos.indexOf(lista[i].av) < 0) { G.slots.push({ nome: lista[i].nome, bot: true, online: true, perfil: i, mem: {}, av: lista[i].av }); return; }
  }
}
function vivo(pid) { return !!(G.g && G.g.jogadores[pid] && G.g.jogadores[pid].vivo); }

function contarPlacar() {
  if (!G.g || G.tela !== 'fim' || G.contado) return;
  G.contado = true; G.placar = G.placar || {};
  G.g.jogadores.forEach(function (j) {
    var p = G.placar[j.nome] || (G.placar[j.nome] = { j: 0, v: 0 });
    p.j++; if (u.venceu(j, G.g.vencedor)) p.v++;
  });
}
function transmitir() {
  if (!G) return;
  distribuirRostos();
  contarPlacar();
  salvarSessao();
  G.seq++;
  for (var i = 0; i < G.slots.length; i++) {
    var s = G.slots[i];
    if (s.bot) continue;
    var sig = canaisVisiveis(i).join(',');
    if (s.chatSig !== sig) { s.chatSig = sig; enviarChatCompleto(i); }
    var v = viewFor(i);
    if (s.local) aplicarView(v);
    else if (s.conn && s.online) { try { s.conn.send({ t: 'view', v: v }); } catch (e) {} }
  }
  var tvs = Object.keys(TVS);
  if (G.tvHost) aplicarView(viewTV());
  if (tvs.length) { var vt = viewTV(); tvs.forEach(function (k) { try { TVS[k].send({ t: 'view', v: vt }); } catch (e) {} }); }
  if (CD.IA) CD.IA.tick(api);
}

function pendentes() {
  var r = [], g = G.g;
  if (!g) return r;
  if (G.fase === 'cartas') G.slots.forEach(function (s, i) { if (!G.prontos[i]) r.push(i); });
  else if (G.fase === 'noite') g.jogadores.forEach(function (j) { if ((j.vivo || (G.fantasmasNoite || {})[j.id]) && !G.feitos[j.id]) r.push(j.id); });
  else if (G.fase === 'voto') Motor.vivos(g).forEach(function (j) { if (!G.feitos[j.id] && Motor.podeVotar(g, j.id)) r.push(j.id); });
  else if (G.fase === 'juri') Motor.vivos(g).forEach(function (j) { if (j.id !== G.rv.acusado && !(j.id in G.juri) && !G.pulados[j.id] && Motor.podeVotar(g, j.id)) r.push(j.id); });
  else if (G.tela === 'vinganca') r.push(G.rev.id);
  return r;
}
function sanitizar(pid) {
  var g = JSON.parse(JSON.stringify(G.g)), me = g.jogadores[pid], fim = G.tela === 'fim';
  g.jogadores.forEach(function (j) {
    var conhecido = fim || j.id === pid || G.revelados[j.id] || (G.tela === 'revelacao' && G.rev && G.rev.id === j.id) || (me && me.papel === 'vilao' && j.papel === 'vilao') || (me && me.papel === 'investigador' && j.papel === 'investigador');
    if (!conhecido) j.papel = 'oculto';
  });
  var parEsc = null;
  if (me && me.papel === 'vilao' && G.escolhas) Object.keys(G.escolhas).forEach(function (k) { if (Number(k) !== pid) parEsc = G.escolhas[k]; });
  g.acoes = me && me.papel === 'vilao' && g.acoes ? { ataque: parEsc != null ? parEsc : g.acoes.ataque, protegido: null, investigado: null } : { ataque: null, protegido: null, investigado: null };
  if (g.votos) Object.keys(g.votos).forEach(function (k) { g.votos[k] = g.votos[k] == null ? null : -1; });
  if (!me || me.papel !== 'medico') g.ultimaProtecao = null;
  if (!fim) g.hist = [];
  /* caderno da dupla, cruzamento e denúncia: só os investigadores veem (a denúncia também chega ao policial) */
  if (!fim) g.visoes = (g.visoes || []).filter(function (x) { return x.de === pid; });
  var ehInv = me && me.papel === 'investigador';
  if (!fim && !ehInv) { g.caderno = []; g.cruzou = null; }
  if (!fim && !ehInv) g.denuncia = me && me.papel === 'policial' && me.vivo && g.denuncia ? { alvo: g.denuncia.alvo, n: g.denuncia.n } : (g.denuncia ? { usada: true } : null);
  if (ehInv && G.g.acoes && G.g.acoes.invs) g.acoes.invs = JSON.parse(JSON.stringify(G.g.acoes.invs));
  return g;
}
/* quem está digitando, só nos chats que este jogador enxerga (o chat secreto não vaza para a cidade) */
function digitandoPara(pid) {
  var vis = canaisVisiveis(pid), r = {};
  Object.keys(G.digitando || {}).forEach(function (k) { var c = G.digitando[k]; if (vis.indexOf(c) >= 0) (r[c] = r[c] || []).push(Number(k)); });
  return r;
}
function canaisVisiveis(pid) {
  var c = ['cidade'], j = G.g && G.g.jogadores[pid];
  if (j && j.papel === 'vilao') c.push('assassinos');
  if (j && j.papel === 'investigador' && Motor.dupla(G.g)) c.push('investigacao');
  if (j && !j.vivo) c.push('mortos');
  return c;
}
function diaAberto() {
  return G.fase === 'lobby' || G.fase === 'voto' || G.fase === 'juri' || (G.fase === 'publico' && !!TELAS_DIA[G.tela]);
}
function podeEscrever(pid) {
  var j = G.g && G.g.jogadores[pid];
  var inv = !!(j && j.papel === 'investigador' && G.g && Motor.dupla(G.g));
  if (!j || G.tela === 'fim') return { cidade: true, assassinos: !!(j && j.papel === 'vilao'), mortos: !!(j && !j.vivo), investigacao: inv };
  /* quem a nave levou fica fora do dia: não fala na cidade */
  var naNave = G.g.abduzido === pid && G.fase !== 'noite';
  /* noite dos mortos-vivos: os mortos não falam */
  var mudos = G.g.evento === 'mortos' && G.fase === 'noite';
  return { cidade: j.vivo && diaAberto() && !naNave, assassinos: j.papel === 'vilao' && j.vivo && !naNave, mortos: !j.vivo && !mudos, investigacao: inv && j.vivo && !naNave };
}
function restante() {
  if (G.tela !== 'debate' && G.tela !== 'defesa' && G.tela !== 'ultimas') return G.total || 0;
  return Math.max(0, G.total - Math.floor((Date.now() - G.inicio) / 1000));
}
function viewFor(pid) {
  var g = G.g, me = g ? g.jogadores[pid] : null, tela = G.tela, msg = '';
  if (g && me) {
    if (G.fase === 'cartas') { msg = 'cartas'; tela = G.prontos[pid] ? 'aguarde' : 'carta'; }
    else if (G.fase === 'noite') { msg = 'noite'; tela = !me.vivo ? (Motor.mortoAge(g, pid) ? (G.feitos[pid] ? 'aguarde' : 'acao') : 'espera') : (G.invs[pid] && !G.invs[pid].visto) ? 'investigacao' : G.feitos[pid] ? 'aguarde' : 'acao'; }
    else if (G.fase === 'voto') { msg = g.abduzido === pid ? 'abduzido' : g.assombrado === pid ? 'assombrado' : 'voto'; tela = !me.vivo ? 'espera' : (G.feitos[pid] || !Motor.podeVotar(g, pid)) ? 'aguarde' : 'voto'; }
    else if (G.fase === 'juri') {
      msg = pid === G.rv.acusado ? 'reu' : 'juri';
      if (g.abduzido === pid) msg = 'abduzido'; else if (g.assombrado === pid && pid !== G.rv.acusado) msg = 'assombrado';
      tela = !me.vivo ? 'espera' : (pid === G.rv.acusado || (pid in G.juri) || G.pulados[pid] || !Motor.podeVotar(g, pid)) ? 'aguarde' : 'juri';
    } else if (G.tela === 'vinganca') { msg = 'vinganca'; tela = pid === G.rev.id ? 'vinganca' : 'aguarde'; }
  }
  var pend = pendentes();
  var hostPeer = Rede.peer && Rede.peer.open ? Rede.peer.id : '';
  return {
    seq: G.seq, me: pid, tela: tela, fase: G.fase, aguardeMsg: msg, esperando: pend,
    offlinePend: pend.filter(function (i) { var s = G.slots[i]; return s && !s.bot && !s.local && !s.online; }).length,
    chave: [tela, msg, g ? g.noite : 0, g ? g.dia : 0, G.rev ? G.rev.id + ':' + (G.rev.vinganca ? 1 : 0) + ':' + G.rev.origem : '', G.tela === 'ultimas' && G.ultimas ? G.ultimas.id + (G.ultimas.texto != null ? 'r' : '') : '', G.fase === 'noite' && me && me.papel === 'vilao' ? 'c' + (G.conflito || 0) : ''].join('|'),
    codigo: G.codigo, rede: G.rede, hostNome: G.tvHost ? nomeDono() : G.slots[0].nome, liderI: G.tvHost ? lider() : 0, lider: !!G.tvHost && pid >= 0 && pid === lider(),
    avs: G.slots.map(function (s) { return s.rosto; }),
    lobby: G.slots.map(function (s) { return { nome: s.nome, online: !!(s.bot || s.local || s.online), bot: !!s.bot }; }),
    nA: G.nA, minutos: G.minutos, vingador: G.vingador, eventos: G.eventos, regras: u.REGRAS_PARTIDA.map(function (x) { return G[x[0]] !== false; }),
    g: g ? sanitizar(pid) : null, rn: G.rn || null, rv: G.rv || null, rj: G.rj || null, rev: G.rev || null, placar: G.tela === 'fim' ? G.placar || null : null, pista: G.pista, pista2: G.pista2, carta: G.carta || null, ultimas: G.tela === 'ultimas' ? G.ultimas : null, duplo: G.fase === 'noite' && me && me.papel === 'vilao' && G.conflito ? { conflito: G.conflito, antes: G.ultEsc } : null, cena: G.tela === 'cena' ? G.cena : null,
    inv: G.invs[pid] || null, virada: G.virada, vingou: G.vingou, fila: G.fila || null,
    testemunho: G.testemunho && G.testemunho.quem === pid && G.tela !== 'fim' ? { alvo: G.testemunho.alvo, emCasa: G.testemunho.emCasa } : null,
    total: G.total || 0, resta: restante(), mesa: G.tela === 'debate' ? mesaView() : null, mesaOn: !!G.mesaOn, revelar: G.revelar !== false, digitando: Object.keys(G.digitando || {}).filter(function (k) { return G.digitando[k] === 'cidade'; }).map(Number), digCanal: digitandoPara(pid), chatCanais: canaisVisiveis(pid), chatPode: podeEscrever(pid),
    vozes: G.rede ? G.slots.map(function (s, i) { var p = s.local ? hostPeer : s.vozPeer; return s.voz && p && (s.local || s.online) ? { pid: i, peer: p } : null; }).filter(Boolean) : []
  };
}

/* ---------- fluxo da partida ---------- */
function comecarJogo() {
  if (G.slots.length < 8) G.nA = 1;
  G.contado = false;
  G.g = Motor.novoJogo(G.slots.map(function (s) { return s.nome; }), null, G.nA, G.vingador, G.inv2 !== false); G.g.rostos = G.slots.map(function (s, i) { return s.rosto || (i % 8) + 1; }); G.g.semFant = G.fantOn === false;
  G.fase = 'cartas'; G.tela = 'cartas';
  G.prontos = {}; G.feitos = {}; G.invs = {}; G.juri = {}; G.pulados = {}; G.revelados = {};
  G.rn = G.rv = G.rj = G.rev = null; G.pista = null; G.carta = null; G.fila = null; G.virada = false; G.vingou = false; G.manha = [];
  G.chat = []; G.chatSeq = 0; G.mesa = null; G.digitando = {};
  G.slots.forEach(function (s) { s.chatSig = ''; });
  if (CD.IA) CD.IA.novoJogo(api);
}
function abrirNoite() {
  Motor.iniciarNoite(G.g, null, G.eventos);
  G.fase = 'publico'; G.tela = 'noiteIntro'; G.feitos = {}; G.invs = {};
  G.fantasmasNoite = {}; G.g.jogadores.forEach(function (j) { if (Motor.mortoAge(G.g, j.id)) G.fantasmasNoite[j.id] = true; });
  chatSistema('cidade', 'A noite ' + G.g.noite + ' caiu. O chat da cidade fecha até o amanhecer.');
}
/* com 'revelar carta' desligado, a carta de quem morre só aparece no fim */
function revelar(id, origem, vinganca) {
  G.rev = { id: id, origem: origem, vinganca: !!vinganca }; G.virada = false; G.fase = 'publico';
  if (G.revelar === false) { G.tela = 'revelacao'; aposRev(); return; }
  G.tela = 'revelacao';
}
function rostoSlot(id) { return (G.slots[id] && G.slots[id].rosto) || (id % 8) + 1; }
/* últimas palavras: a vítima (ou o condenado) deixa um recado antes da carta ser revelada */
function abrirUltimas(id, origem) {
  var s = G.slots[id];
  G.ultimas = { id: id, origem: origem, texto: null, suspeito: null };
  if (G.ultimasOn === false || (s && !s.bot && !s.local && !s.online)) { revelar(id, origem); return; }
  G.fase = 'publico'; G.tela = 'ultimas'; G.total = 45; G.inicio = Date.now();
  /* segue sozinho: 45 s sem recado, ou 7 s depois do recado */
  var marca = G.inicio;
  setTimeout(function () { if (G && G.tela === 'ultimas' && G.inicio === marca && G.ultimas.texto == null) { revelar(id, origem); transmitir(); } }, 46000);
}
function seguirUltimas() {
  var marca = G.inicio;
  setTimeout(function () { if (G && G.tela === 'ultimas' && G.inicio === marca) { revelar(G.ultimas.id, G.ultimas.origem); transmitir(); } }, 7000);
}
function montarManha() {
  var g = G.g; G.manha = [];
  G.cena = null;
  /* álibi só em parte dos dias: senão a partida se resolve sozinha */
  G.pista = G.alibiOn !== false && Math.random() < 0.5 ? Motor.pista(g) : null; if (G.pista != null) G.manha.push('pista');
  G.pista2 = null;
  if (g.evento === 'carta') { G.carta = Motor.cartaAnonima(g); if (!G.carta) g.evento = null; }
  G.testemunho = null;
  if (g.evento === 'testemunha') { G.testemunho = Motor.testemunha(g); if (!G.testemunho) g.evento = null; }
  if (g.evento && ['apagao', 'lua', 'festa'].indexOf(g.evento) < 0) G.manha.push('evento');
  avancarManha();
}
function avancarManha() { var t = G.manha.shift(); if (t) { G.tela = t; G.fase = 'publico'; } else abrirDebate(); }
function abrirDebate() {
  G.g.duelo = G.dueloOn !== false && Motor.duelo(G.g);
  if (G.g.duelo) chatSistema('cidade', 'Duelo final: restam 3. Um deles mata. A votação de hoje é aberta e decide a partida.');
  G.total = Math.round(G.minutos * 60 * (G.g.evento === 'tempestade' ? 0.5 : G.g.evento === 'festa' ? 1.5 : 1)); G.inicio = Date.now();
  G.fase = 'publico'; G.tela = 'debate';
  G.mesa = { fala: null, fila: [], acus: [], diz: (G.mesa && G.mesa.diz) || {}, inv: (G.mesa && G.mesa.inv) || [], reac: [], seq: (G.mesa && G.mesa.seq) || 0, fant: {}, fantUsou: {} };
  if (G.mesaOn) chatSistema('cidade', 'O debate começou. Peça a palavra, acuse com um motivo, defenda-se.');
}
function aposRev() {
  G.virada = false;
  var j = G.g.jogadores[G.rev.id];
  if (j.papel === 'vingador' && !G.vingou && Motor.vivos(G.g).length > 0) { G.vingou = true; G.tela = 'vinganca'; return; }
  if (G.g.vencedor) { G.tela = 'fim'; return; }
  if (G.rev.origem === 'voto') { abrirNoite(); return; }
  montarManha();
}
function checarFase() {
  if (pendentes().length) return;
  if (G.fase === 'cartas') abrirNoite();
  else if (G.fase === 'noite') {
    G.rn = Motor.resolverNoite(G.g); G.fase = 'publico'; G.tela = 'ataque';
    (G.rn.fantasmas || []).forEach(function (f) { chatSistema('cidade', 'Recado do além: um fantasma acompanhou ' + nomeSlot(f.alvo) + ' esta noite e ' + (f.saiu ? 'viu a pessoa SAIR de casa.' : 'a pessoa não saiu de casa.')); });
    if (G.rn.revivido != null && G.revelar !== false) G.revelados[G.rn.revivido] = true;
  } else if (G.fase === 'voto') {
    G.fila = Motor.vivos(G.g).map(function (j) { return j.id; });
    G.rv = Motor.apurarAcusacao(G.g); G.fase = 'publico'; G.tela = 'resultadoVoto';
    /* voto aberto só no duelo final; nos outros dias ninguém sabe quem acusou quem */
    if (!G.g.duelo) delete G.rv.por;
  } else if (G.fase === 'juri') {
    G.rj = Motor.julgar(G.g, G.rv.acusado, G.juri, G.g.evento === 'furia'); G.fase = 'publico'; G.tela = 'veredito';
  }
}
/* dois assassinos vivos: cada um escolhe; só ataca quando os dois concordam. Discordaram: avisa e escolhem de novo (na 3ª, a sorte decide) */
function viloesVivos() { return Motor.vivos(G.g).filter(function (j) { return j.papel === 'vilao'; }).map(function (j) { return j.id; }); }
function dupla(pid) { var j = G.g.jogadores[pid]; return j.vivo && j.papel === 'vilao' && viloesVivos().length > 1; }
function escolherDupla(pid, num) {
  G.escolhas = G.escolhas || {}; G.escolhas[pid] = num; G.feitos[pid] = true;
  var vs = viloesVivos();
  if (!vs.every(function (id) { return id in G.escolhas; })) return;
  var alvos = vs.map(function (id) { return G.escolhas[id]; }).filter(function (a, k, l) { return l.indexOf(a) === k; });
  if (alvos.length === 1) { Motor.agir(G.g, pid, alvos[0]); return; }
  G.conflito = (G.conflito || 0) + 1;
  var quem = vs.map(function (id) { return nomeSlot(id) + ' quer ' + nomeSlot(G.escolhas[id]); }).join(', ');
  if (G.conflito >= 3) {
    var sorte = alvos[Math.floor(Math.random() * alvos.length)];
    Motor.agir(G.g, pid, sorte);
    chatSistema('assassinos', 'Sem acordo de novo (' + quem + '). A sorte decidiu: ' + nomeSlot(sorte) + '.');
    return;
  }
  G.ultEsc = JSON.parse(JSON.stringify(G.escolhas));
  vs.forEach(function (id) { delete G.feitos[id]; delete G.escolhas[id]; });
  chatSistema('assassinos', 'Vocês escolheram vítimas diferentes: ' + quem + '. Resolvam-se... ou se matem! Escolham de novo' + (G.conflito === 2 ? ' (última chance: na próxima, a sorte decide).' : '.'));
}
function alvoValido(pid, sel) { return Motor.alvos(G.g, pid).some(function (a) { return a.id === sel; }); }
function pularOffline() {
  pendentes().forEach(function (i) {
    var s = G.slots[i];
    if (!s || s.bot || s.local || s.online) return;
    if (G.fase === 'cartas') G.prontos[i] = true;
    else if (G.fase === 'noite') { G.feitos[i] = true; if (G.invs[i]) G.invs[i].visto = true; }
    else if (G.fase === 'voto') { Motor.votar(G.g, i, null); G.feitos[i] = true; }
    else if (G.fase === 'juri') G.pulados[i] = true;
    else if (G.tela === 'vinganca') {
      var vivos = Motor.vivos(G.g);
      if (vivos.length) { var alvo = vivos[Math.floor(Math.random() * vivos.length)].id; Motor.vingar(G.g, alvo); revelar(alvo, G.rev.origem, true); }
    }
  });
  checarFase();
}

function hostAcao(pid, act, v, sel) {
  if (!G) return;
  if (pid < 0 ? !G.tvHost || !SO_HOST[act] : SO_HOST[act] && pid !== dono()) return;
  var g = G.g, ok = true, num = sel == null || sel === 'nenhum' ? null : Number(sel);
  switch (act) {
    case 'nA': if (G.fase === 'lobby') G.nA = Number(v) === 2 && G.slots.length >= 8 ? 2 : 1; break;
    case 'min': if (G.fase === 'lobby') G.minutos = [1, 2, 3, 4, 5].indexOf(Number(v)) >= 0 ? Number(v) : 3; break;
    case 'tog': if (G.fase === 'lobby' && u.REGRAS_PARTIDA.some(function (x) { return x[0] === v; })) { G[v] = G[v] === false; u.salvarRegras(G); } break;
    case 'addBot': if (G.fase === 'lobby' && G.slots.length < MAX) adicionarBot(); break;
    case 'rmBot': if (G.fase === 'lobby') { var b = ultimoBot(); if (b >= 0) G.slots.splice(b, 1); } break;
    case 'comecar': if (G.fase === 'lobby' && G.slots.length >= MIN) comecarJogo(); else ok = false; break;
    case 'denovo': if (G.tela === 'fim') comecarJogo(); break;
    case 'trocar':
      if (G.tela === 'fim') {
        G.slots = G.slots.filter(function (s) { return s.bot || s.local || s.online; });
        G.fase = 'lobby'; G.tela = 'lobby'; G.g = null; G.slots.forEach(function (s) { s.chatSig = ''; });
      }
      break;
    case 'pronto': if (G.fase === 'cartas' && !G.prontos[pid]) { G.prontos[pid] = true; checarFase(); } break;
    case 'iniciarNoite': if (G.tela === 'noiteIntro') { G.fase = 'noite'; G.tela = 'noite'; G.feitos = {}; G.invs = {}; G.escolhas = {}; G.conflito = 0; G.ultEsc = null; } break;
    case 'agir':
      if (G.fase === 'noite' && (vivo(pid) || Motor.mortoAge(g, pid)) && !G.feitos[pid] && !G.invs[pid] && (num == null ? Motor.opcional(g, pid) || !Motor.alvos(g, pid).length : alvoValido(pid, num))) {
        if (dupla(pid) && num != null) { escolherDupla(pid, num); checarFase(); break; }
        var r = Motor.agir(g, pid, num);
        if (r) G.invs[pid] = { alvo: num, r: r, visto: false }; else G.feitos[pid] = true;
        checarFase();
      }
      break;
    case 'visto': if (G.fase === 'noite' && G.invs[pid] && !G.invs[pid].visto) { G.invs[pid].visto = true; G.feitos[pid] = true; checarFase(); } break;
    case 'aposAtaque':
      if (G.tela === 'ataque') { G.tela = 'amanhecer'; chatSistema('cidade', 'Amanheceu. A cidade pode falar de novo.'); }
      break;
    case 'aposAmanhecer':
      if (G.tela === 'amanhecer') { if (G.rn.eliminado != null) abrirUltimas(G.rn.eliminado, 'noite'); else { G.rev = null; montarManha(); } }
      break;
    case 'virarRev':
      if (G.tela === 'revelacao' && !G.virada) {
        G.virada = true; G.revelados[G.rev.id] = true;
        var jr = g.jogadores[G.rev.id];
        chatSistema('cidade', jr.nome + ' ' + u.eraTexto(jr).replace('!', '') + '.');
      }
      break;
    case 'aposRev': if (G.tela === 'revelacao' && G.virada) aposRev(); break;
    case 'vingar':
      if (G.tela === 'vinganca' && pid === G.rev.id && num != null && vivo(num)) {
        Motor.vingar(g, num); revelar(num, G.rev.origem, true);
      }
      break;
    case 'aposPista': if (G.tela === 'pista') avancarManha(); break;
    case 'aposEvento': if (G.tela === 'evento') avancarManha(); break;
    case 'irVotar': if (G.tela === 'debate') { G.fase = 'voto'; G.feitos = {}; g.votos = {}; } break;
    case 'votar':
      if (G.fase === 'voto' && Motor.podeVotar(g, pid) && !G.feitos[pid] && (num == null || (num !== pid && Motor.acusavel(g, num)))) {
        Motor.votar(g, pid, num); G.feitos[pid] = true; checarFase();
      }
      break;
    case 'defesa': if (G.tela === 'resultadoVoto' && G.rv.acusado != null) { G.total = 60; G.inicio = Date.now(); G.tela = 'defesa'; } break;
    case 'irJulgar': if (G.tela === 'defesa') { G.fase = 'juri'; G.juri = {}; G.pulados = {}; } break;
    case 'jurar':
      if (G.fase === 'juri' && Motor.podeVotar(g, pid) && pid !== G.rv.acusado && !(pid in G.juri) && typeof sel === 'boolean') { G.juri[pid] = sel; checarFase(); }
      break;
    case 'aposVeredito': if (G.tela === 'veredito') { if (G.rj.culpado) abrirUltimas(G.rv.acusado, 'voto'); else abrirNoite(); } break;
    case 'recado':
      if (G.tela === 'ultimas' && pid === G.ultimas.id && G.ultimas.texto == null) {
        var txt = String(v == null ? '' : v).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 90);
        G.ultimas.texto = txt || '...';
        G.ultimas.suspeito = num != null && num !== pid && vivo(num) ? num : null;
        seguirUltimas();
        chatSistema('cidade', 'Últimas palavras de ' + nomeSlot(pid) + ': "' + G.ultimas.texto + '"' + (G.ultimas.suspeito != null ? ' E apontou para ' + nomeSlot(G.ultimas.suspeito) + '.' : ''));
      }
      break;
    case 'aposUltimas': if (G.tela === 'ultimas') revelar(G.ultimas.id, G.ultimas.origem); break;
    case 'aposCena': if (G.tela === 'cena') avancarManha(); break;
    case 'denunciar':
      var dv = Number(v);
      if (g && Motor.dupla(g) && g.jogadores[pid] && g.jogadores[pid].papel === 'investigador' && vivo(pid) && !g.denuncia && vivo(dv) && dv !== pid && G.fase !== 'lobby' && G.tela !== 'fim') {
        var pol = Motor.vivos(g).filter(function (j) { return j.papel === 'policial'; })[0];
        g.denuncia = { alvo: dv, n: g.dia, de: pid, policia: !!pol };
        if (pol) chatSistema('investigacao', nomeSlot(pid) + ' mandou a denúncia à polícia: ' + nomeSlot(dv) + '. Só o policial vai saber.');
        else { chatSistema('investigacao', nomeSlot(pid) + ' fez a denúncia: ' + nomeSlot(dv) + '. Sem policial na cidade, ela vai a público.'); chatSistema('cidade', 'Denúncia anônima chegou à praça: a investigação aponta ' + nomeSlot(dv) + '.'); }
      }
      break;
    case 'anoitecer': if (G.tela === 'resultadoVoto' && G.rv.acusado == null) abrirNoite(); break;
    case 'pular': pularOffline(); break;
    default: ok = mesaAcao(pid, act, String(v == null ? '' : v));
  }
  if (ok) transmitir();
}


/* ================= modo TV (telão) =================
   A TV entra com o código, não joga e só recebe o que todos podem ver. */
function tvEntrar(conn) {
  if (TVS[conn.peer]) return;
  TVS[conn.peer] = conn;
  try { conn.send({ t: 'chatfull', lista: G.chat.filter(function (m) { return m.canal === 'cidade' && !m.priv; }).slice(-60) }); } catch (e) {}
  if (G.fase === 'lobby') chatSistema('cidade', 'Uma TV entrou na sala.');
  transmitir();
}
var FASE_TV = { cartas: 1, noite: 1, voto: 1, juri: 1 };
function viewTV() {
  var v = viewFor(-1);
  v.tv = true; v.chatPode = {}; v.inv = null; v.vozes = []; v.chatCanais = ['cidade'];
  v.prontos = G.g ? pendentesTotal() : null;
  if (FASE_TV[G.fase] || G.tela === 'vinganca') {
    v.tela = 'tvFase'; v.aguardeMsg = G.tela === 'vinganca' ? 'vinganca' : G.fase;
    v.chave = ['tvFase', v.aguardeMsg, G.g ? G.g.noite : 0, G.g ? G.g.dia : 0].join('|');
  }
  return v;
}
function pendentesTotal() {
  var g = G.g, total = 0;
  if (G.fase === 'cartas') total = G.slots.length;
  else if (G.fase === 'noite') total = Motor.vivos(g).length;
  else if (G.fase === 'voto') total = Motor.vivos(g).filter(function (j) { return Motor.podeVotar(g, j.id); }).length;
  else if (G.fase === 'juri') total = Motor.vivos(g).filter(function (j) { return j.id !== G.rv.acusado && Motor.podeVotar(g, j.id); }).length;
  else total = 1;
  return { total: total, faltam: pendentes().length };
}

/* ================= mesa de conversa (debate realista) =================
   Pedir a palavra (fila de 30 s), acusar com motivo (o acusado ganha direito de resposta), apoiar ou discordar,
   dizer qual é seu papel (pode mentir), contar o que investigou, reagir e cochichar. Tudo passa pelo anfitrião. */
var FALA_S = 30;
var MOTIVOS = ['Está quieto demais', 'Mudou a história', 'Defende demais alguém', 'Acusou sem motivo', 'A reação não bate', 'Só um pressentimento'];
var PAPEL_DIZ = { inocente: 'Inocente', medico: 'Médico', investigador: 'Investigador', vingador: 'Vingador' };
var REAC = { mentira: 'Mentira!', prova: 'Prova!', concordo: 'Concordo', suspeito: 'Suspeito...', calma: 'Calma aí!' };
var cochichoAviso = {};
function nomeSlot(i) { return G.slots[i] ? G.slots[i].nome : '?'; }
function proximaFala() {
  var m = G.mesa; m.fala = null;
  while (m.fila.length) { var p = m.fila.shift(); if (vivo(p)) { m.fala = { pid: p, ate: Date.now() + FALA_S * 1000 }; break; } }
}
function darPalavra(pid, frente) {
  var m = G.mesa;
  if (m.fala && m.fala.pid === pid) return;
  m.fila = m.fila.filter(function (x) { return x !== pid; });
  if (frente) m.fila.unshift(pid); else m.fila.push(pid);
  if (!m.fala) proximaFala();
}
function mesaAcao(pid, act, v) {
  var m = G.mesa;
  if (act === 'assombrar') {
    var alvo = Number(v), k = pid + ':' + G.g.dia;
    if (!m || G.tela !== 'debate' || !G.g.jogadores[pid] || vivo(pid) || !vivo(alvo) || m.fantUsou[k]) return false;
    m.fantUsou[k] = true; m.fant[alvo] = (m.fant[alvo] || 0) + 1;
    chatSistema('cidade', 'Um arrepio atravessa a praça... alguém do além assombrou ' + nomeSlot(alvo) + '.');
    return true;
  }
  if (!m || !G.mesaOn || G.tela !== 'debate' || !vivo(pid)) return false;
  var p = v.split(':'), a = Number(p[0]), b = p[1];
  switch (act) {
    case 'palavra':
      if (m.fala && m.fala.pid === pid) proximaFala();
      else if (m.fila.indexOf(pid) >= 0) m.fila = m.fila.filter(function (x) { return x !== pid; });
      else darPalavra(pid, false);
      return true;
    case 'acusarM':
      var mi = Number(b);
      if (a === pid || !vivo(a) || !MOTIVOS[mi]) return false;
      var velha = m.acus.filter(function (x) { return x.de === pid; })[0];
      if (velha && velha.alvo === a && velha.m === mi) return false;
      m.acus = m.acus.filter(function (x) { return x.de !== pid; });
      m.acus.push({ id: ++m.seq, de: pid, alvo: a, m: mi, apoio: [], contra: [] });
      chatSistema('cidade', nomeSlot(pid) + ' acusa ' + nomeSlot(a) + ': "' + MOTIVOS[mi] + '". ' + nomeSlot(a) + ' tem direito de resposta.');
      darPalavra(a, true);
      return true;
    case 'apoiar':
      var ac = m.acus.filter(function (x) { return x.id === a; })[0];
      if (!ac || ac.de === pid) return false;
      var lado = b === '1' ? 'apoio' : 'contra', outro = b === '1' ? 'contra' : 'apoio';
      ac[outro] = ac[outro].filter(function (x) { return x !== pid; });
      if (ac[lado].indexOf(pid) >= 0) ac[lado] = ac[lado].filter(function (x) { return x !== pid; }); else ac[lado].push(pid);
      return true;
    case 'dizer':
      if (!PAPEL_DIZ[v]) return false;
      var antes = m.diz[pid];
      if (antes === v) return false;
      m.diz[pid] = v;
      chatSistema('cidade', antes ? nomeSlot(pid) + ' mudou a versão: antes dizia ser ' + PAPEL_DIZ[antes] + ', agora diz ser ' + PAPEL_DIZ[v] + '.' : nomeSlot(pid) + ' diz que é ' + (v === 'inocente' ? 'inocente' : 'o ' + PAPEL_DIZ[v]) + '.');
      return true;
    case 'contar':
      if (a === pid || !G.g.jogadores[a]) return false;
      var saiu = b === '1';
      m.inv = m.inv.filter(function (x) { return !(x.de === pid && x.alvo === a); });
      m.inv.push({ de: pid, alvo: a, saiu: saiu, dia: G.g.dia });
      chatSistema('cidade', nomeSlot(pid) + ' diz que investigou ' + nomeSlot(a) + ': ' + (saiu ? 'SAIU de casa à noite.' : 'ficou em casa.'));
      return true;
    case 'reagir':
      if (!REAC[b]) return false;
      var agora = Date.now();
      if (m.reac.some(function (x) { return x.de === pid && agora - x.t < 2500; })) return false;
      m.reac.push({ id: ++m.seq, de: pid, alvo: isNaN(a) || a < 0 ? -1 : a, tipo: b, t: agora });
      if (m.reac.length > 8) m.reac.shift();
      return true;
  }
  return false;
}
function mesaView() {
  var m = G.mesa; if (!m) return null;
  var agora = Date.now();
  return { fala: m.fala ? { pid: m.fala.pid, resta: Math.max(0, Math.ceil((m.fala.ate - agora) / 1000)) } : null, fila: m.fila.slice(), acus: m.acus, diz: m.diz, inv: m.inv,
    reac: m.reac.filter(function (x) { return agora - x.t < 6000; }), fant: m.fant || {}, fantUsou: m.fantUsou || {} };
}
setInterval(function () {
  if (!G || !S.souHost || !G.mesa || G.tela !== 'debate' || !G.mesa.fala) return;
  if (Date.now() >= G.mesa.fala.ate) { proximaFala(); transmitir(); }
}, 500);
function cochichar(pid, para, texto) {
  if (!G || !G.g || !podeEscrever(pid).cidade || !vivo(para) || para === pid) return;
  texto = texto.replace(/\s+/g, ' ').trim().slice(0, 220); if (!texto) return;
  var s = G.slots[pid];
  var m = { id: ++G.chatSeq, canal: 'cidade', de: pid, nome: s.nome, texto: texto, priv: [pid, para], paraNome: nomeSlot(para) };
  G.chat.push(m); if (G.chat.length > 300) G.chat.shift();
  enviarPara(pid, { t: 'msg', m: m });
  if (!G.slots[para].bot) enviarPara(para, { t: 'msg', m: m });
  var k = pid + '-' + para;
  if (!cochichoAviso[k] || Date.now() - cochichoAviso[k] > 25000) { cochichoAviso[k] = Date.now(); chatSistema('cidade', s.nome + ' cochichou alguma coisa para ' + nomeSlot(para) + '...'); }
}

/* ================= chat ================= */
function chatEnviar(pid, canal, texto, sistema, origem) {
  if (!G) return;
  texto = String(texto).replace(/\s+/g, ' ').trim().slice(0, 220);
  if (!texto || ['cidade', 'assassinos', 'mortos', 'investigacao'].indexOf(canal) < 0) return;
  if (!sistema && !podeEscrever(pid)[canal]) return;
  var s = sistema ? null : G.slots[pid];
  var m = { id: ++G.chatSeq, canal: canal, de: sistema ? -1 : pid, nome: s ? s.nome : '', texto: texto, bot: !!(s && s.bot), sis: !!sistema };
  if (m.bot) m.origem = origem === 'ia' ? 'ia' : 'robo';
  G.chat.push(m); if (G.chat.length > 300) G.chat.shift();
  G.slots.forEach(function (sl, i) { if (!sl.bot && canaisVisiveis(i).indexOf(canal) >= 0) enviarPara(i, { t: 'msg', m: m }); });
  if (canal === 'cidade' && G.tvHost) clienteMsg({ t: 'msg', m: m });
  if (canal === 'cidade') Object.keys(TVS).forEach(function (k) { try { TVS[k].send({ t: 'msg', m: m }); } catch (e) {} });
  if (CD.IA) CD.IA.aoChat(m, api);
}
function chatSistema(canal, texto) { chatEnviar(-1, canal, texto, true); }
function enviarPara(i, msg) {
  var s = G.slots[i];
  if (s.local) clienteMsg(msg);
  else if (s.conn && s.online) { try { s.conn.send(msg); } catch (e) {} }
}
function enviarChatCompleto(i) {
  var vis = canaisVisiveis(i);
  enviarPara(i, { t: 'chatfull', lista: G.chat.filter(function (m) { return vis.indexOf(m.canal) >= 0 && (!m.priv || m.priv.indexOf(i) >= 0); }).slice(-120) });
}
function chatVisivel(pid, n) {
  var vis = canaisVisiveis(pid);
  return G.chat.filter(function (m) { return vis.indexOf(m.canal) >= 0 && (!m.priv || m.priv.indexOf(pid) >= 0); }).slice(-(n || 30));
}

/* ================= aplicar o que o anfitrião mandou ================= */
var ATUALIZA = { lobby: 1, aguarde: 1, espera: 1, acao: 1, voto: 1, juri: 1, vinganca: 1, investigacao: 1 };
function aplicarView(v) {
  var mudou = v.chave !== S.chave || v.tela !== S.tela;
  var vira = !mudou && v.tela === 'revelacao' && v.virada && !S.virada;
  S.me = v.me; S.avs = v.avs; S.codigo = v.codigo || S.codigo; S.hostNome = v.hostNome; S.lider = !!v.lider; S.liderI = v.liderI || 0; S.lobby = v.lobby; S.rede = v.rede;
  S.nA = v.nA; S.minutos = v.minutos; S.vingador = v.vingador; S.eventos = v.eventos;
  if (v.regras) u.REGRAS_PARTIDA.forEach(function (x, k) { S[x[0]] = v.regras[k]; });
  S.g = v.g; S.duplo = v.duplo || null; S.ultimas = v.ultimas || null; S.cena = v.cena || null; S.rn = v.rn; S.rv = v.rv; S.rj = v.rj; S.rev = v.rev; S.pista = v.pista; S.pista2 = v.pista2; S.placar = v.placar; S.carta = v.carta; S.inv = v.inv;
  S.vingou = v.vingou; S.total = v.total; S.resta = v.resta; S.esperando = v.esperando; S.offlinePend = v.offlinePend; S.aguardeMsg = v.aguardeMsg;
  S.fase = v.fase; S.fila = v.tela === 'resultadoVoto' && v.fila ? v.fila : [v.me]; S.idx = 0;
  S.chatCanais = v.chatCanais; S.chatPode = v.chatPode; S.chave = v.chave; S.mesa = v.mesa; S.mesaOn = v.mesaOn; S.revelar = v.revelar; S.testemunho = v.testemunho || null; S.digitando = v.digitando || []; S.digCanal = v.digCanal || {};
  if (v.tela !== 'debate') S.mesaAlvo = null;
  if (CD.Mic && !v.tv) CD.Mic.sincronizar(v);
  S.tvProntos = v.prontos || null;
  var eu = S.g && S.g.jogadores[v.me];
  if (mudou) {
    S.tela = v.tela; S.sel = undefined; S.virada = v.tela === 'revelacao' ? !!v.virada : false; S.renderPendente = false;
    if (v.tela === 'acao' && eu && eu.papel === 'vilao' && S.g.acoes.ataque != null) S.sel = S.g.acoes.ataque;
    CD.render(true);
  } else if (vira) {
    S.virada = true; S.animar = true; u.somRevelacao(); CD.render(false);
  } else if (v.tela === 'tvFase') {
    var tc = document.getElementById('tvCont'); if (tc) tc.innerHTML = contTV();
  } else if (v.tela === 'debate' && S.mesa) {
    if (document.getElementById('mesa')) atualizarMesa(); else CD.render(false);
  } else if (ATUALIZA[v.tela]) {
    if (v.tela === 'acao' && S.sel === undefined && eu && eu.papel === 'vilao' && S.g.acoes.ataque != null) S.sel = S.g.acoes.ataque;
    var foco = document.activeElement;
    if (foco && foco.tagName === 'INPUT' && document.getElementById('app').contains(foco)) S.renderPendente = true;
    else CD.render(false);
  }
  if (v.tela === 'debate') sinaisMesa();
  renderChat();
}
document.addEventListener('focusout', function () {
  setTimeout(function () {
    var f = document.activeElement;
    if (S.renderPendente && !(f && f.tagName === 'INPUT')) { S.renderPendente = false; CD.render(false); }
  }, 50);
});

/* ================= telas novas ================= */
function seg(act, v, atual, txt, travado) { return '<button type="button" class="seg" data-act="' + act + '" data-v="' + v + '" aria-pressed="' + (v === atual) + '"' + (travado ? ' disabled' : '') + '>' + txt + '</button>'; }
function grupo(rot, bts) { return '<div><p class="rotulo" style="margin-bottom:8px">' + rot + '</p><div class="linha">' + bts + '</div></div>'; }
function fichaJog(i, extra, cls) {
  var p = S.lobby[i] || { nome: '' };
  return '<div class="ficha ' + (cls || '') + (p.online ? '' : ' fora') + '" style="width:78px;font-size:13px">' + av(i) + esc(p.nome) + (extra || '') + '</div>';
}
function tag(txt, cor, fg) { return '<small class="tag" style="background:' + cor + ';color:' + (fg || '#fff') + '">' + txt + '</small>'; }
var T = CD.TELAS;
var menuOrig = T.menu;
T.menu = function () {
  var r = menuOrig(), h = lerSessao('sessao_host'), c = lerSessao('sessao_cli'), x = '';
  if (h && h.G && h.G.fase !== 'lobby' && h.G.tela !== 'fim') x = btn('retomarHost', 'Voltar para a partida da sala ' + esc(h.codigo));
  else if (c) x = btn('retomarCli', 'Voltar para a sala ' + esc(c.codigo));
  if (x) r[1] = r[1].replace('<div class="corpo">', '<div class="corpo"><div class="retomar"><p>Você estava numa partida.</p>' + x + '</div>');
  return r;
};
/* estava numa partida: abre direto no menu, onde fica o botão de voltar para ela */
if (S.tela === 'escolha') (function () { var h = lerSessao('sessao_host'); if ((h && h.G && h.G.fase !== 'lobby' && h.G.tela !== 'fim') || lerSessao('sessao_cli')) S.tela = 'menu'; })();
T.conectando = function () {
  return ['noite', cena('noite.jpg', 'baixa') + '<div class="corpo centro"><p class="rotulo">Conexão</p><h1 tabindex="-1" class="pulsa">' + esc(S.conectandoMsg || 'Conectando...') + '</h1>' +
    '<p>Isso leva poucos segundos.</p><div class="cresce"></div>' + btn('sair', 'Cancelar', 'sec') + '</div>'];
};
T.lobby = function () {
  var host = S.souHost || S.lider, n = S.lobby.length, bots = S.lobby.filter(function (p) { return p.bot; }).length;
  var lista = S.lobby.map(function (p, i) {
    return fichaJog(i, (i === S.liderI && S.rede ? tag(S.lider || S.liderI !== 0 ? 'comanda' : 'anfitrião', '#7a55c7') : '') + (p.bot ? tag('agente', '#3d4a73') : '') + (i === S.me ? tag('você', '#ffc22e', '#15131f') : ''));
  }).join('');
  var nx = S.vingador ? Math.max(0, Math.min(n >= 7 ? 2 : 1, n - 2 - S.nA - 1)) : 0;
  var resumo = (S.nA === 1 ? '1 assassino' : '2 assassinos') + ', 1 médico, 1 investigador' + (nx ? ', ' + nx + (nx > 1 ? ' papéis surpresa' : ' papel surpresa') + ' (vingador, anjo, policial ou bobo)' : '') + ' e ' + Math.max(0, n - 2 - S.nA - nx) + ' inocentes.';
  var topo = S.rede
    ? '<div class="sala"><div><span class="rotulo">Código da sala</span><b>' + esc(S.codigo) + '</b></div>' + btn('copiar', 'Copiar convite', 'sec mini') + '</div>' +
      (host ? '<div class="qrsala">' + qrHtml(linkSala()) + '<p>Os amigos apontam a câmera para este QR code e entram direto na sala. Para jogar com a TV, abra o jogo no iPad e escaneie também.</p></div>' : '') +
      '<p>' + (host ? 'Cada jogador abre o jogo no próprio celular e entra com este código. Só pessoas é o jeito mais real; agentes são opcionais para completar a mesa.' : 'Você está na sala. ' + esc(S.hostNome) + ' começa a partida quando todos chegarem.') + '</p>'
    : '<div><p class="rotulo">Jogo solo</p><h1 tabindex="-1" style="margin-top:4px">Você contra a cidade</h1><p style="margin-top:6px">Os outros moradores são agentes de IA. Eles mentem, desconfiam e votam. Converse com eles pelo chat.</p></div>';
  var ia = '';
  if (S.souHost && bots > 0 && CD.IA) ia = CD.IA.painel();
  return ['noite', cena('noite.jpg', 'baixa') + '<div class="corpo">' + topo +
    '<div><p class="rotulo" style="margin-bottom:8px">Jogadores (' + n + ' de 8)</p><div class="fichas" style="justify-content:flex-start">' + lista + '</div></div>' +
    (host ? '<div class="linha">' + btn('addBot', 'Adicionar agente', 'sec mini') + btn('rmBot', 'Remover agente', 'sec mini') + '</div>' : '') +
    ia +
    grupo('Assassinos', seg('nA', 1, S.nA, '1', !host) + seg('nA', 2, S.nA, '2 (só com 8)', !host || n < 8)) +
    grupo('Tempo de debate', seg('min', 2, S.minutos, '2 min', !host) + seg('min', 3, S.minutos, '3 min', !host) + seg('min', 4, S.minutos, '4 min', !host) + seg('min', 5, S.minutos, '5 min', !host)) +
    u.regrasPartidaHtml(host) +
    '<p class="aviso">' + (n >= MIN ? 'Nesta partida: ' + resumo : 'Faltam ' + (MIN - n) + ' jogadores para começar (mínimo ' + MIN + ').') + '</p>' +
    '<div class="cresce"></div>' +
    (host ? '<button type="button" class="btn" data-act="comecar"' + (n < MIN ? ' disabled' : '') + '>Começar com ' + n + ' jogadores</button>' : '') +
    btn('sair', S.rede ? 'Sair da sala' : 'Voltar', 'sec') + '</div>'];
};
function nomeDe(i) { return S.lobby[i] ? S.lobby[i].nome : ''; }
function rodapeHost() { return (S.souHost || S.lider) && S.offlinePend ? btn('pular', 'Seguir sem quem caiu (' + S.offlinePend + ')', 'sec') : ''; }
function listaEspera() {
  if (!S.esperando || !S.esperando.length) return '';
  return '<p class="rotulo">Esperando</p><div class="fichas">' + S.esperando.map(function (i) {
    var p = S.lobby[i] || {};
    return fichaJog(i, p.online ? '' : tag('sem conexão', '#b3141c'), 'pulsa');
  }).join('') + '</div>';
}
T.aguarde = function () {
  var m = S.aguardeMsg, n = S.g ? S.g.noite : 0, rev = S.rev ? nomeDe(S.rev.id) : '';
  var M = {
    cartas: ['Carta guardada', 'Esperando todos verem suas cartas.', 0, 'Cartas'],
    noite: ['Escolha feita', 'Agora é esperar. A noite continua para os outros.', 0, 'Noite ' + n],
    voto: ['Acusação enviada', 'Esperando as outras acusações.', 1, 'Dia ' + (S.g ? S.g.dia : '')],
    juri: ['Voto enviado', 'Esperando o resto da cidade decidir.', 1, 'Julgamento'],
    abduzido: ['A nave te levou', 'Hoje você não vota e não pode ser acusado. Amanhã você volta.', 1, 'Dia ' + (S.g ? S.g.dia : '')],
    assombrado: ['Os mortos te apontaram', 'Os mortos-vivos rondaram sua casa a noite toda. Hoje você não vota, mas pode falar e se defender.', 1, 'Dia ' + (S.g ? S.g.dia : '')],
    reu: ['A cidade decide seu destino', 'Você não vota no próprio julgamento. Respire fundo.', 1, 'Julgamento'],
    vinganca: [esc(rev) + ' não vai sozinho', esc(rev) + ' está escolhendo quem cai junto...', 0, 'A vingança']
  }[m] || ['Aguarde', 'Esperando os outros jogadores.', 0, ''];
  return [m && M[2] ? 'dia' : 'noite', cena(M[2] ? 'dia.jpg' : 'noite.jpg', 'baixa') + '<div class="corpo centro"><p class="rotulo">' + M[3] + '</p><h1 tabindex="-1">' + M[0] + '</h1><p>' + M[1] + '</p>' +
    listaEspera() + '<div class="cresce"></div>' + rodapeHost() + '</div>'];
};
T.espera = function () {
  var dia = S.fase === 'voto' || S.fase === 'juri';
  return [dia ? 'dia' : 'noite', cena(dia ? 'dia.jpg' : 'noite.jpg', 'baixa') + '<div class="corpo centro"><p class="rotulo">Você está fora</p><h1 tabindex="-1">Os vivos ainda estão jogando</h1>' +
    '<p>Assista em silêncio e não dê dicas. No chat dos mortos você pode conversar com quem já caiu.</p>' + listaEspera() + '<div class="cresce"></div>' + rodapeHost() + '</div>'];
};


/* ================= mesa de conversa: tela ================= */
var debateOrig = T.debate;
function pessoaNome(i) { return S.g && S.g.jogadores[i] ? S.g.jogadores[i].nome : nomeDe(i); }
function mesaHtml() {
  var M = S.mesa, g = S.g, eu = g.jogadores[S.me], euVivo = eu && eu.vivo, h = '';
  if (eu && !euVivo) {
    var usei = M.fantUsou && M.fantUsou[S.me + ':' + g.dia];
    h += '<div class="fantbox"><img src="assets/carta_fantasma.jpg" alt=""><div><b>Você é um fantasma</b><p>' + (usei ? 'Você já assombrou alguém hoje. Volte amanhã.' : 'Toque em um vivo para assombrar. Ninguém sabe quem foi. Uma vez por dia.') + '</p></div></div>';
  }
  if (S.testemunho && euVivo) h += '<div class="testbox"><b>Só você vê:</b> ontem à noite você viu ' + esc(pessoaNome(S.testemunho.alvo)) + (S.testemunho.emCasa ? ' em casa.' : ' saindo de casa.') + ' (pode ter se enganado)</div>';
  /* quem fala */
  if (M.fala) {
    var f = M.fala, minha = f.pid === S.me;
    h += '<div class="falando' + (minha ? ' minha' : '') + '">' + av(f.pid, 'g') + '<div class="cresce1"><small>' + (minha ? 'Sua vez de falar' : 'Com a palavra') + '</small><b>' + esc(pessoaNome(f.pid)) + '</b>' +
      (S.digitando && S.digitando.indexOf(f.pid) >= 0 ? '<span class="digita">digitando<i>.</i><i>.</i><i>.</i></span>' : '') + '<div class="barra fina"><i id="falaBarra" style="width:' + Math.round(f.resta / FALA_S * 100) + '%"></i></div></div><span class="falaT" id="falaT" data-r="' + f.resta + '">' + f.resta + 's</span></div>';
  } else h += '<div class="falando vazio"><div><small>Ninguém com a palavra</small><b>Peça a palavra e fale (voz ou chat)</b></div></div>';
  if (M.fila.length) h += '<p class="filaw">Na fila: ' + M.fila.map(function (i) { return '<span>' + esc(pessoaNome(i)) + '</span>'; }).join(' → ') + '</p>';
  if (euVivo) {
    var est = M.fala && M.fala.pid === S.me ? 'Passar a palavra' : M.fila.indexOf(S.me) >= 0 ? 'Sair da fila (' + (M.fila.indexOf(S.me) + 1) + 'º)' : 'Pedir a palavra';
    h += '<button type="button" class="btn ' + (est === 'Pedir a palavra' ? '' : 'sec') + ' mini2" data-act="palavra">' + est + '</button>';
  }
  /* a mesa */
  var nAc = {}; M.acus.forEach(function (a) { nAc[a.alvo] = (nAc[a.alvo] || 0) + 1; });
  var reacDe = {}; M.reac.forEach(function (r) { reacDe[r.de] = r; });
  h += '<p class="rotulo" style="margin-top:4px">Toque em alguém para acusar, reagir ou cochichar</p><div class="mesa">' + g.jogadores.map(function (j) {
    var tags = '';
    if (M.diz[j.id]) tags += '<small class="tag diz">diz: ' + PAPEL_DIZ[M.diz[j.id]] + '</small>';
    if (j.vivo && u.temAlibi(j.id)) tags += '<small class="tag">álibi</small>';
    if (nAc[j.id]) tags += '<small class="tag acu">acusado ×' + nAc[j.id] + '</small>';
    if (M.fant && M.fant[j.id]) tags += '<small class="tag fant">assombrado' + (M.fant[j.id] > 1 ? ' ×' + M.fant[j.id] : '') + '</small>';
    M.inv.forEach(function (x) { if (x.alvo === j.id) tags += '<small class="tag ' + (x.saiu ? 'acu' : 'ok') + '">' + esc(pessoaNome(x.de)) + ': ' + (x.saiu ? 'saiu' : 'ficou') + '</small>'; });
    var r = reacDe[j.id], bolha = r ? '<span class="bolha">' + REAC[r.tipo] + (r.alvo >= 0 ? ' → ' + esc(pessoaNome(r.alvo)) : '') + '</span>' : '';
    var fantasmaPode = !euVivo && eu && j.vivo && !(M.fantUsou && M.fantUsou[S.me + ':' + g.dia]);
    var cls = 'pessoa' + (j.vivo ? '' : ' fora') + (M.fala && M.fala.pid === j.id ? ' fala' : '') + (S.mesaAlvo === j.id ? ' sel' : '');
    if (fantasmaPode) return '<button type="button" class="' + cls + ' assombra" data-act="assombrar" data-v="' + j.id + '" aria-label="Assombrar ' + esc(j.nome) + '">' + bolha + av(j.id) + '<b>' + esc(j.nome) + '</b>' + tags + '</button>';
    return '<button type="button" class="' + cls + '" data-act="mAlvo" data-v="' + j.id + '"' + (j.vivo && euVivo ? '' : ' disabled') + ' aria-pressed="' + (S.mesaAlvo === j.id) + '">' + bolha + av(j.id, j.vivo ? '' : 'fora') +
      '<b>' + esc(j.nome) + (j.id === S.me ? ' (você)' : '') + '</b>' + tags + '</button>';
  }).join('') + '</div>';
  /* painel da pessoa escolhida */
  var a = S.mesaAlvo;
  if (euVivo && a != null && g.jogadores[a] && g.jogadores[a].vivo) {
    if (a === S.me) {
      h += '<div class="folha"><div class="folhacab"><b>Dizer para a cidade</b>' + btn('mFechar', 'Fechar', 'sec mini') + '</div><p class="aviso">Você pode falar a verdade... ou mentir. Mudar de versão depois chama atenção.</p><div class="chips">' +
        Object.keys(PAPEL_DIZ).map(function (k) { return '<button type="button" class="chip" data-act="dizer" data-v="' + k + '" aria-pressed="' + (M.diz[S.me] === k) + '">Sou ' + (k === 'inocente' ? 'inocente' : 'o ' + PAPEL_DIZ[k]) + '</button>'; }).join('') + '</div></div>';
    } else {
      var nm = esc(pessoaNome(a)), minhaAc = M.acus.filter(function (x) { return x.de === S.me; })[0];
      h += '<div class="folha"><div class="folhacab"><b>' + nm + '</b>' + btn('mFechar', 'Fechar', 'sec mini') + '</div>' +
        '<p class="rotulo">Acusar ' + nm + ' porque...</p><div class="chips">' + MOTIVOS.map(function (t, i) {
          return '<button type="button" class="chip acu" data-act="acusarM" data-v="' + a + ':' + i + '" aria-pressed="' + !!(minhaAc && minhaAc.alvo === a && minhaAc.m === i) + '">' + t + '</button>'; }).join('') + '</div>' +
        '<p class="rotulo">Reagir</p><div class="chips">' + Object.keys(REAC).map(function (k) { return '<button type="button" class="chip" data-act="reagir" data-v="' + a + ':' + k + '">' + REAC[k] + '</button>'; }).join('') + '</div>' +
        '<p class="rotulo">Contar o que investigou (verdade ou blefe)</p><div class="chips"><button type="button" class="chip acu" data-act="contar" data-v="' + a + ':1">' + nm + ' saiu de casa</button><button type="button" class="chip ok" data-act="contar" data-v="' + a + ':0">' + nm + ' ficou em casa</button></div>' +
        '<button type="button" class="btn sec mini2" data-act="mCochichar" data-v="' + a + '">Cochichar com ' + nm + '</button></div>';
    }
  }
  /* acusações abertas */
  if (M.acus.length) h += '<p class="rotulo">Acusações na mesa</p>' + M.acus.slice().reverse().map(function (x) {
    var ap = x.apoio.indexOf(S.me) >= 0, ct = x.contra.indexOf(S.me) >= 0, podeVotar = euVivo && x.de !== S.me;
    return '<div class="acus">' + av(x.de) + '<div class="cresce1"><b>' + esc(pessoaNome(x.de)) + ' acusa ' + esc(pessoaNome(x.alvo)) + '</b><small>"' + MOTIVOS[x.m] + '"</small></div>' +
      '<button type="button" class="chip acu" data-act="apoiar" data-v="' + x.id + ':1" aria-pressed="' + ap + '"' + (podeVotar ? '' : ' disabled') + '>Apoio ' + x.apoio.length + '</button>' +
      '<button type="button" class="chip ok" data-act="apoiar" data-v="' + x.id + ':0" aria-pressed="' + ct + '"' + (podeVotar ? '' : ' disabled') + '>Discordo ' + x.contra.length + '</button></div>';
  }).join('');
  return h;
}
/* debate simples (sem mesa): fichas com álibi e fantasmas; mortos podem assombrar */
function fichasHtml() {
  var g = S.g, eu = g.jogadores[S.me], M = S.mesa || {}, fant = M.fant || {}, usei = M.fantUsou && M.fantUsou[S.me + ':' + g.dia];
  var fantasma = false;
  var h = '';
  if (eu && !eu.vivo) h += '<div class="fantbox"><img src="assets/carta_fantasma.jpg" alt=""><div><b>Você é um fantasma</b><p>' + (Motor.fantasmaPode(g, S.me) ? 'Acompanhe o debate. Uma vez na partida, à noite, você pode voltar e acompanhar alguém. A cidade recebe o que você viu, sem saber quem foi.' : 'Você já voltou do além. Agora só observa.') + '</p></div></div>';
  if (eu && u.anotacoesHtml(S.me)) h += '<div class="invbox">' + u.anotacoesHtml(S.me) + '</div>';
  if (eu && eu.vivo && eu.papel === 'investigador' && Motor.dupla(g)) {
    var den = g.denuncia;
    h += '<div class="invbox">' + (u.cadernoHtml() || '<span class="caderno"><b>Caderno da investigação</b><span>Ainda vazio.</span></span>') +
      (den ? '<p class="aviso">Denúncia ' + (den.policia ? 'enviada à polícia' : 'feita em público') + ': <b>' + esc(pessoaNome(den.alvo)) + '</b>.</p>'
        : (S.denAberto ? '<p class="rotulo">Denunciar quem? (1 vez na partida)</p><div class="linha">' + Motor.vivos(g).filter(function (x) { return x.id !== S.me; }).map(function (x) { return '<button type="button" class="seg" data-act="denunciar" data-v="' + x.id + '">' + esc(x.nome) + '</button>'; }).join('') + '</div>'
          : '<button type="button" class="btn sec mini" data-act="denAbrir">Denunciar à polícia</button>')) + '</div>';
  }
  if (S.testemunho && eu && eu.vivo) h += '<div class="testbox"><b>Só você vê:</b> ontem à noite você viu ' + esc(pessoaNome(S.testemunho.alvo)) + (S.testemunho.emCasa ? ' em casa.' : ' saindo de casa.') + ' (pode ter se enganado)</div>';
  h += '<div class="fichas">' + g.jogadores.map(function (j) {
    var tags = (j.vivo && u.temAlibi(j.id) ? '<small class="tag">álibi</small>' : '') + (fant[j.id] ? '<small class="tag fant">assombrado' + (fant[j.id] > 1 ? ' ×' + fant[j.id] : '') + '</small>' : '') + (g.abduzido === j.id ? '<small class="tag diz">na nave</small>' : '') + (g.imune === j.id ? '<small class="tag voltou">voltou dos mortos · imune hoje</small>' : '');
    if (fantasma && j.vivo) return '<button type="button" class="ficha assombra" data-act="assombrar" data-v="' + j.id + '" aria-label="Assombrar ' + esc(j.nome) + '">' + av(j.id) + esc(j.nome) + tags + '</button>';
    return '<div class="ficha' + (j.vivo ? '' : ' fora') + '">' + av(j.id, j.vivo ? '' : 'fora') + esc(j.nome) + tags + '</div>';
  }).join('') + '</div>';
  return h;
}
function debateSimples() {
  return ['dia', (S.g.duelo ? u.cenaFx('duelo', 'baixa') : cena('dia.jpg', 'baixa')) + '<div class="corpo centro"><p class="rotulo">' + u.rotDia('debate') + '</p><h1 tabindex="-1" id="chamada">' + (S.g.duelo ? 'Quem está mentindo?' : 'Quem parece suspeito?') + '</h1>' + u.avisoDuelo() +
    '<div class="cartao" style="background:#fff"><div style="display:flex;align-items:center;gap:12px"><img src="assets/tempo.svg" alt="" width="60" height="60"><span class="relogio" id="relogio" role="timer"></span></div>' +
    '<div class="barra"><i id="barra"></i></div></div>' +
    '<p>Acusem, defendam-se, mintam se for preciso. Conversem pela voz ou pelo chat. Depois, cada um acusa alguém em segredo.</p><div id="mesa">' + fichasHtml() + '</div><div class="cresce"></div>' + btn('irVotar', 'Ir para a acusação') + '</div>'];
}
T.debate = function () {
  if (u.online() && S.g && !S.mesaOn) return debateSimples();
  if (!u.online() || !S.mesa || !S.g) return debateOrig();
  return ['dia', cena('dia.jpg', 'baixa') + '<div class="corpo"><div class="debtopo"><div><p class="rotulo">' + u.rotDia('debate') + '</p><h1 tabindex="-1" id="chamada">' + (S.g.duelo ? 'Quem está mentindo?' : 'Quem parece suspeito?') + '</h1></div>' +
    '<div class="cartao relmini"><span class="relogio" id="relogio" role="timer"></span><div class="barra"><i id="barra"></i></div></div></div>' +
    '<div id="mesa">' + mesaHtml() + '</div><div class="cresce"></div>' + btn('irVotar', 'Encerrar e ir para a acusação secreta') + '</div>'];
};
var reacVista = 0, falaVista = -1, acusVista = 0;
function sinaisMesa() {
  var M = S.mesa; if (!M || S.modo === 'tv') return;
  M.reac.forEach(function (r) {
    if (r.id <= reacVista) return; reacVista = r.id;
    if (r.de !== S.me) { mostrarAviso('<b>' + esc(pessoaNome(r.de)) + ':</b> ' + REAC[r.tipo] + (r.alvo >= 0 ? ' → ' + (r.alvo === S.me ? 'você' : esc(pessoaNome(r.alvo))) : '')); CD.Som.tom(r.tipo === 'mentira' ? 220 : 660, 0.12, 'square', 0.06); }
  });
  M.acus.forEach(function (x) {
    if (x.id <= acusVista) return; acusVista = x.id;
    if (x.alvo === S.me) { mostrarAviso('<b>' + esc(pessoaNome(x.de)) + ' acusou você!</b> "' + MOTIVOS[x.m] + '". Você fala em seguida.'); u.vibrar([120, 60, 120]); CD.Som.martelo(); }
  });
  var f = M.fala ? M.fala.pid : -1;
  if (f !== falaVista) { falaVista = f; if (f === S.me) { mostrarAviso('<b>Sua vez de falar.</b> Você tem ' + FALA_S + ' segundos.'); u.vibrar(200); CD.Som.sino(); } }
}
function atualizarMesa() {
  var el = document.getElementById('mesa'); if (!el || !S.mesa) return;
  el.innerHTML = S.modo === 'tv' ? (S.mesaOn ? mesaTV() : fichasHtml()) : (S.mesaOn ? mesaHtml() : fichasHtml());
}
/* contagem da fala no próprio celular, sem esperar o anfitrião */
setInterval(function () {
  var t = document.getElementById('falaT'); if (!t) return;
  var r = Math.max(0, Number(t.dataset.r) - 1); t.dataset.r = r; t.textContent = r + 's';
  var b = document.getElementById('falaBarra'); if (b) b.style.width = Math.round(r / FALA_S * 100) + '%';
  if (r <= 5 && r > 0 && S.mesa && S.mesa.fala && S.mesa.fala.pid === S.me) CD.Som.tique();
}, 1000);
var MESA_UI = {
  mAlvo: function (v) { var i = Number(v); S.mesaAlvo = S.mesaAlvo === i ? null : i; atualizarMesa(); },
  mFechar: function () { S.mesaAlvo = null; atualizarMesa(); },
  denAbrir: function () { S.denAberto = !S.denAberto; CD.render(false); },
  mCochichar: function (v) { S.cochPara = Number(v); S.chatCanal = 'cidade'; S.mesaAlvo = null; atualizarMesa(); abrirChat(true); }
};

/* ================= QR code do convite ================= */
function linkSala() { return location.origin + location.pathname + '?sala=' + S.codigo; }
function qrHtml(texto) {
  if (typeof qrcode === 'undefined') return '';
  try { var q = qrcode(0, 'M'); q.addData(texto); q.make(); return '<div class="qr" role="img" aria-label="QR code para entrar na sala ' + esc(S.codigo) + '">' + q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }) + '</div>'; } catch (e) { return ''; }
}

/* ================= telas da TV ================= */
function feedTV() {
  var el = document.getElementById('tvChat'); if (!el) return;
  var lista = (S.chat || []).filter(function (m) { return m.canal === 'cidade' && !m.priv; }).slice(-9);
  el.innerHTML = (lista.length ? lista.map(function (m) {
    if (m.sis) return '<p class="tvmsg sis">' + esc(m.texto) + '</p>';
    return '<div class="tvmsg">' + (/suspeit|assassin|mentind|culpad|explica|saiu de casa|vulto|acus/i.test(m.texto) ? u.avE(m.de, '', 'desconfiado') : av(m.de)) + '<div><b>' + esc(m.nome) + (m.bot ? ' <i class="' + (m.origem === 'ia' ? 'ia' : 'robo') + '">' + (m.origem === 'ia' ? 'IA' : 'robô') + '</i>' : '') + '</b><span>' + esc(m.texto) + '</span></div></div>';
  }).join('') : '<p class="tvmsg sis">Ninguém falou ainda.</p>') +
    ((S.digitando || []).length ? '<p class="tvmsg sis digita">' + S.digitando.map(function (i) { return esc(nomeDe(i)); }).join(' e ') + ' digitando<i>.</i><i>.</i><i>.</i></p>' : '');
  el.scrollTop = el.scrollHeight;
}
function mesaTV() {
  var M = S.mesa, g = S.g, h = '';
  if (M.fala) h += '<div class="falando tvfala">' + av(M.fala.pid, 'g') + '<div class="cresce1"><small>Com a palavra</small><b>' + esc(pessoaNome(M.fala.pid)) + '</b>' +
    ((S.digitando || []).indexOf(M.fala.pid) >= 0 ? '<span class="digita">digitando<i>.</i><i>.</i><i>.</i></span>' : '') +
    '<div class="barra fina"><i id="falaBarra" style="width:' + Math.round(M.fala.resta / FALA_S * 100) + '%"></i></div></div><span class="falaT" id="falaT" data-r="' + M.fala.resta + '">' + M.fala.resta + 's</span></div>';
  else h += '<div class="falando vazio tvfala"><div><small>Ninguém com a palavra</small><b>Peçam a palavra no celular</b></div></div>';
  if (M.fila.length) h += '<p class="filaw">Na fila: ' + M.fila.map(function (i) { return '<span>' + esc(pessoaNome(i)) + '</span>'; }).join(' → ') + '</p>';
  var nAc = {}; M.acus.forEach(function (a) { nAc[a.alvo] = (nAc[a.alvo] || 0) + 1; });
  var reacDe = {}; M.reac.forEach(function (r) { reacDe[r.de] = r; });
  h += '<div class="mesa tvmesa">' + g.jogadores.map(function (j) {
    var tags = '';
    if (M.diz[j.id]) tags += '<small class="tag diz">diz: ' + PAPEL_DIZ[M.diz[j.id]] + '</small>';
    if (j.vivo && u.temAlibi(j.id)) tags += '<small class="tag">álibi</small>';
    if (nAc[j.id]) tags += '<small class="tag acu">acusado ×' + nAc[j.id] + '</small>';
    if (M.fant && M.fant[j.id]) tags += '<small class="tag fant">assombrado' + (M.fant[j.id] > 1 ? ' ×' + M.fant[j.id] : '') + '</small>';
    M.inv.forEach(function (x) { if (x.alvo === j.id) tags += '<small class="tag ' + (x.saiu ? 'acu' : 'ok') + '">' + esc(pessoaNome(x.de)) + ': ' + (x.saiu ? 'saiu' : 'ficou') + '</small>'; });
    var r = reacDe[j.id], bolha = r ? '<span class="bolha">' + REAC[r.tipo] + (r.alvo >= 0 ? ' → ' + esc(pessoaNome(r.alvo)) : '') + '</span>' : '';
    return '<div class="pessoa' + (j.vivo ? '' : ' fora') + (M.fala && M.fala.pid === j.id ? ' fala' : '') + '">' + bolha + av(j.id, j.vivo ? '' : 'fora') + '<b>' + esc(j.nome) + '</b>' + tags + '</div>';
  }).join('') + '</div>';
  if (M.acus.length) h += '<div class="tvacus">' + M.acus.slice().reverse().slice(0, 4).map(function (x) {
    return '<div class="acus">' + av(x.de) + '<div class="cresce1"><b>' + esc(pessoaNome(x.de)) + ' acusa ' + esc(pessoaNome(x.alvo)) + '</b><small>"' + MOTIVOS[x.m] + '"</small></div><span class="placa acu">Apoio ' + x.apoio.length + '</span><span class="placa ok">Discordo ' + x.contra.length + '</span></div>';
  }).join('') + '</div>';
  return h;
}
function tvDebate() {
  var mesa = S.mesa ? '<div id="mesa">' + (S.mesaOn ? mesaTV() : fichasHtml()) + '</div>' : '<div class="fichas">' + S.g.jogadores.map(function (j) { return '<div class="ficha' + (j.vivo ? '' : ' fora') + '">' + av(j.id, j.vivo ? '' : 'fora') + esc(j.nome) + '</div>'; }).join('') + '</div>';
  return ['dia', '<div class="corpo tvlarga"><div class="tvgrade"><div class="tvcol"><div class="debtopo"><div><p class="rotulo">' + u.rotDia('debate') + '</p><h1 tabindex="-1" id="chamada">' + (S.g.duelo ? 'Quem está mentindo?' : 'Quem parece suspeito?') + '</h1>' + u.avisoDuelo() + '</div>' +
    '<div class="cartao relmini"><span class="relogio" id="relogio" role="timer"></span><div class="barra"><i id="barra"></i></div></div></div>' + mesa + (S.souHost ? '<div class="tvbts">' + btn('irVotar', 'Encerrar o debate e votar', 'sec mini') + '</div>' : '') + '</div>' +
    '<div class="tvcol tvlado"><p class="rotulo">Conversa da cidade</p><div id="tvChat" class="tvchat" aria-live="polite"></div></div></div></div>'];
}
function tvLobby() {
  var link = location.origin + location.pathname;
  var lista = S.lobby.map(function (p, i) { return fichaJog(i, p.bot ? tag('agente', '#3d4a73') : ''); }).join('');
  return ['noite', cena('noite.jpg') + '<div class="corpo centro"><p class="rotulo">Entre pelo celular</p><h1 tabindex="-1" class="titulo">Sala ' + esc(S.codigo) + '</h1>' +
    '<div class="qrtv">' + qrHtml(linkSala()) + '<div><p style="color:var(--fg)"><b>Aponte a câmera do celular para o QR code</b></p><p style="margin-top:10px">Ou abra <b style="color:#ffc22e">' + esc(link.replace(/^https?:\/\//, '')) + '</b>, toque em Entrar e digite <b style="color:#ffc22e">' + esc(S.codigo) + '</b>.</p></div></div>' +
    '<div class="fichas">' + lista + '</div><p>' + S.lobby.length + ' de 8 jogadores · ' + (!S.souHost ? esc(S.hostNome) + ' começa a partida pelo celular.' : S.liderI < 0 ? 'O primeiro celular a entrar comanda a partida.' : esc(S.hostNome) + ' comanda pelo celular. Também dá para começar por aqui.') + '</p>' +
    (S.souHost ? '<div class="linha tvbts">' + btn('addBot', '+ Agente', 'sec mini') + btn('rmBot', '− Agente', 'sec mini') + '<button type="button" class="btn" data-act="comecar"' + (S.lobby.length < MIN ? ' disabled' : '') + '>' + (S.lobby.length < MIN ? 'Faltam ' + (MIN - S.lobby.length) + ' para começar' : 'Começar com ' + S.lobby.length) + '</button></div>' : '') + '</div>'];
}
function contTV() {
  var p = S.tvProntos || { total: 0, faltam: 0 }, feitos = Math.max(0, p.total - p.faltam);
  return '<div class="tvcont"><b>' + feitos + '</b> de ' + p.total + ' prontos</div><div class="barra tvbarra"><i style="width:' + (p.total ? Math.round(feitos / p.total * 100) : 0) + '%"></i></div>';
}
function tvFase() {
  var m = S.aguardeMsg, g = S.g;
  var cont = m === 'vinganca' ? '' : '<div id="tvCont" class="tvcontw">' + contTV() + '</div>';
  var X = {
    cartas: ['noite', 'noite.jpg', 'Cartas', 'Olhem seus celulares', 'Cada um descobre seu papel em segredo. Ninguém mostra a carta!'],
    noite: ['noite', 'noite.jpg', 'Noite ' + (g ? g.noite : ''), 'A cidade dorme...', 'Fechem os olhos. Quem age à noite está escolhendo pelo celular.'],
    voto: g && g.duelo ? ['dia', 'dia.jpg', 'Duelo final · voto aberto', 'Quem está mentindo?', 'Restam 3. Cada um vota pelo celular, e todos vão ver em quem votou.'] : ['dia', 'dia.jpg', 'Dia ' + (g ? g.dia : '') + ' · acusação secreta', 'Quem vai a julgamento?', 'Cada um acusa alguém em segredo pelo celular.'],
    juri: ['dia', 'dia.jpg', 'Julgamento', S.rv && S.rv.acusado != null ? esc(nomeDe(S.rv.acusado)) + ' no banco dos réus' : 'Julgamento', 'Culpado ou inocente? Votem pelo celular. O voto é secreto.'],
    vinganca: ['noite', 'noite.jpg', 'A vingança', S.rev ? esc(nomeDe(S.rev.id)) + ' não vai sozinho' : 'A vingança', 'O vingador está escolhendo quem leva junto...']
  }[m] || ['noite', 'noite.jpg', '', 'Aguarde', ''];
  var foto = m === 'juri' && S.rv && S.rv.acusado != null ? u.avE(S.rv.acusado, 'g', 'medo') : m === 'vinganca' && S.rev ? av(S.rev.id, 'g') : '';
  return [X[0], (m === 'vinganca' ? u.video('vinganca.mp4', 'vinganca_poster.jpg', '', 'loop data-som') : cena(X[1])) + '<div class="corpo centro"><p class="rotulo">' + X[2] + '</p><h1 tabindex="-1">' + X[3] + '</h1>' + foto + '<p>' + X[4] + '</p>' + cont + '</div>'];
}
T.tvFase = tvFase;
CD.temTV = function () { return Object.keys(TVS).length > 0; };
var debateMesa = T.debate;
T.debate = function () { return S.modo === 'tv' && S.g ? tvDebate() : debateMesa(); };
var lobbyCel = T.lobby;
T.lobby = function () { return S.modo === 'tv' ? tvLobby() : lobbyCel(); };
CD.AO_ENTRAR.tvFase = function () { if (S.aguardeMsg === 'noite' || S.aguardeMsg === 'juri' || S.aguardeMsg === 'vinganca') CD.u.coracao(1000); };
var debateEntrar = CD.AO_ENTRAR.debate;
CD.AO_ENTRAR.debate = function () { debateEntrar(); if (S.modo === 'tv') feedTV(); };

/* ================= ganchos no app ================= */
var MENU = {
  criarSala: function () { criarSala(0); },
  criarTV: function () { criarSalaTV(0); },
  entrarSala: entrarSala,
  entrarTV: entrarTV,
  solo: function () {
    S.nomeOnline = limparNome(S.nomeOnline); if (S.nomeOnline === 'Jogador') S.nomeOnline = 'Você';
    G = novoG(false); G.slots.push(slotHost());
    for (var i = 0; i < 5; i++) adicionarBot();
    S.modo = 'host'; S.souHost = true; S.rede = false; S.chat = []; S.erro = ''; S.chave = '';
    transmitir(); renderChat();
  },
  retomarHost: retomarHost,
  retomarCli: function () { var x = lerSessao('sessao_cli'); if (x) { S.codigo = x.codigo; entrarSala(); } else CD.render(true); },
  sair: function () {
    u.gravarLS('sessao_host', ''); u.gravarLS('sessao_cli', '');
    /* avisa direto no servidor (a fila normal é descartada ao fechar a rede) */
    if (S.souHost && G && G.rede && Canal.sala) {
      var itens = G.slots.filter(function (s) { return !s.local && !s.bot && s.conn; }).map(function (s) { return s.conn.peer; }).concat(Object.keys(TVS))
        .map(function (p) { return { para: p, corpo: JSON.stringify({ t: 'erro', msg: 'O anfitrião encerrou a sala.' }) }; });
      if (itens.length) post({ acao: 'env', sala: Canal.sala, de: Canal.eu, itens: itens }).catch(function () {});
    }
    encerrarRede(); if (CD.IA) CD.IA.parar();
    G = null; S.avs = null; S.modo = 'local'; S.souHost = false; S.rede = false; S.erro = ''; S.tela = 'menu'; S.chat = []; S.chave = ''; S.chatAberto = false;
    CD.render(true); renderChat();
  },
  copiar: function (v, b) {
    var link = location.origin + location.pathname + '?sala=' + S.codigo;
    var ok = function () { b.textContent = 'Copiado!'; setTimeout(function () { if (b.isConnected) b.textContent = 'Copiar convite'; }, 2000); };
    try { navigator.clipboard.writeText('Bora jogar Cidade Dorme! Sala ' + S.codigo + ': ' + link).then(ok, function () { b.textContent = S.codigo; }); } catch (e) { b.textContent = S.codigo; }
  },
  iaTestar: function () { if (CD.IA) CD.IA.testar(); CD.render(false); },
  iaApagar: function () { S.iaChave = ''; u.gravarLS('iachave', ''); if (CD.IA) CD.IA.status = ''; CD.render(false); }
};
CD.interceptar = function (act, b) {
  if (MENU[act]) { MENU[act](b.dataset.v, b); return true; }
  if (MESA_UI[act]) { MESA_UI[act](b.dataset.v, b); return true; }
  if (!u.online()) return false;
  if (act === 'sel' || act === 'selJ' || act === 'virar') return false;
  var a = act;
  if (act === 'proximo') a = S.tela === 'carta' ? 'pronto' : 'visto';
  var sel = S.sel === undefined ? null : S.sel, val = a === 'recado' ? String(S.recadoTxt || '').slice(0, 90) : b.dataset.v;
  if (a === 'recado') S.recadoTxt = '';
  if (S.souHost) hostAcao(G && G.tvHost ? -1 : 0, a, val, sel);
  else if (Rede.conn) {
    try { Rede.conn.send({ t: 'acao', act: a, v: val, sel: sel }); } catch (e) {}
    if (b.classList.contains('btn')) b.disabled = true;
  }
  return true;
};
CD.posRender = function () {
  if (S.modo === 'tv') {
    document.body.classList.add('tv');
    /* a TV que criou a sala fica com os botões de conduzir a partida: dá para usar o controle remoto */
    document.querySelectorAll('#app .corpo [data-act]').forEach(function (b) { if (S.souHost && (SO_HOST[b.dataset.act] || b.dataset.act === 'sair')) return; if (b.classList.contains('btn')) b.remove(); else b.disabled = true; });
    return;
  }
  document.body.classList.remove('tv');
  if (S.modo !== 'cliente' || S.lider) return;
  document.querySelectorAll('#app [data-act]').forEach(function (b) {
    if (!SO_HOST[b.dataset.act]) return;
    if (b.classList.contains('btn')) {
      var p = document.createElement('p');
      p.className = 'aviso aguardando' + (b.classList.contains('revela') ? ' revela' : '');
      p.textContent = 'Aguardando ' + S.hostNome + '...';
      b.replaceWith(p);
    } else b.disabled = true;
  });
};
CD.hostAcao = function (pid, act, v, sel) { hostAcao(G && G.tvHost ? -1 : pid, act, v, sel); };
CD.rede = {
  peer: function () { return Rede.peer; },
  peerId: function () { return Rede.peer && Rede.peer.open ? Rede.peer.id : ''; },
  /* a voz ainda usa conexão direta (PeerJS); só é criada quando alguém liga o microfone */
  abrirVoz: function (pronto) {
    if (Rede.peer && Rede.peer.open) { pronto(true); return; }
    if (typeof Peer === 'undefined') { pronto(false); return; }
    try { if (Rede.peer) Rede.peer.destroy(); } catch (e) {}
    var op = { debug: 0 };
    try { var q = new URLSearchParams(location.search).get('peer'); if (q) { var pp = q.split(':'); op = { host: pp[0], port: Number(pp[1]) || 9000, path: '/', secure: false, debug: 0 }; } } catch (e) {}
    /* busca o servidor de apoio (TURN) para a voz funcionar no 4G; sem ele, segue só com STUN */
    var ice = [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.relay.metered.ca:80' }];
    var criar = function (extra) {
      if (extra && extra.length) op.config = { iceServers: ice.concat(extra) };
      var p; try { p = new Peer(op); } catch (e) { pronto(false); return; }
      Rede.peer = p;
      var t = setTimeout(function () { pronto(false); }, 12000);
      p.on('open', function () { clearTimeout(t); pronto(true); });
      p.on('call', function (call) { if (CD.Mic) CD.Mic.chamadaRecebida(call); else call.close(); });
      p.on('disconnected', function () { if (!p.destroyed) { try { p.reconnect(); } catch (e) {} } });
      p.on('error', function () {});
    };
    if (Rede.ice) { criar(Rede.ice); return; }
    post({ acao: 'turn' }, 4000).then(function (r) { Rede.ice = (r && r.ice) || []; criar(Rede.ice); }, function () { criar([]); });
  },
  avisarVoz: function (on) {
    var peer = Rede.peer && Rede.peer.open ? Rede.peer.id : '';
    if (S.souHost && G) { G.slots[0].voz = on; transmitir(); } else if (Rede.conn) { try { Rede.conn.send({ t: 'voz', on: on, peer: peer }); } catch (e) {} }
  }
};
var api = {
  G: function () { return G; }, viewFor: viewFor, hostAcao: hostAcao, chatEnviar: chatEnviar, chatVisivel: chatVisivel,
  podeEscrever: podeEscrever,
  digitando: function (i, on, canal) { if (!G) return; G.digitando = G.digitando || {}; var c = on ? (canal || 'cidade') : undefined; if (G.digitando[i] === c) return; if (on) G.digitando[i] = c; else delete G.digitando[i]; transmitir(); }
};
CD.api = api;

/* ================= interface do chat ================= */
var CANAIS = { cidade: 'Cidade', assassinos: 'Assassinos', investigacao: 'Investigação', mortos: 'Mortos' };
var chat = null;
function montarChat() {
  if (chat) return;
  var root = document.createElement('div'); root.id = 'chatRoot';
  root.innerHTML =
    '<div class="topoesq"><button type="button" class="chatbtn" id="chatBtn" aria-label="Abrir o chat" aria-expanded="false">' +
    '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg><span class="badge" hidden></span></button>' +
    '<span id="micSlot"></span></div>' +
    '<div class="chattoast" id="chatToast" aria-live="polite"></div>' +
    '<div class="chatpainel" id="chatPainel" role="dialog" aria-label="Chat" hidden>' +
    '<div class="chatcab"><div class="chattabs" id="chatTabs" role="tablist"></div><button type="button" class="chatfechar" id="chatFechar" aria-label="Fechar o chat">' +
    '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>' +
    '<div class="msgs" id="chatMsgs" role="log" aria-live="polite"></div>' +
    '<button type="button" class="cochbar" id="cochBar" hidden></button><form class="chatform" id="chatForm"><label class="sr" for="chatInput">Mensagem</label><input id="chatInput" type="text" maxlength="200" autocomplete="off" placeholder="Escreva...">' +
    '<button type="submit" class="chatenviar" aria-label="Enviar"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2-7z" fill="currentColor"/></svg></button></form></div>';
  document.body.appendChild(root);
  chat = { root: root, btn: root.querySelector('#chatBtn'), badge: root.querySelector('.badge'), painel: root.querySelector('#chatPainel'), tabs: root.querySelector('#chatTabs'),
    msgs: root.querySelector('#chatMsgs'), coch: root.querySelector('#cochBar'), form: root.querySelector('#chatForm'), input: root.querySelector('#chatInput'), toast: root.querySelector('#chatToast') };
  chat.coch.addEventListener('click', function () { S.cochPara = null; renderChat(true); });
  chat.msgs.addEventListener('click', cliqueMsgs);
  chat.btn.addEventListener('click', function () { CD.Som.init(); abrirChat(!S.chatAberto); });
  root.querySelector('#chatFechar').addEventListener('click', function () { abrirChat(false); });
  chat.tabs.addEventListener('click', function (e) { var t = e.target.closest('[data-canal]'); if (t) { S.chatCanal = t.dataset.canal; renderChat(true); } });
  chat.form.addEventListener('submit', function (e) {
    e.preventDefault();
    var txt = chat.input.value.trim(); if (!txt) return;
    var canal = S.chatCanal || 'cidade';
    if (!S.chatPode || !S.chatPode[canal]) return;
    chat.input.value = '';
    if (canal === 'cidade' && S.cochPara != null) {
      if (S.souHost) cochichar(0, S.cochPara, txt);
      else if (Rede.conn) { try { Rede.conn.send({ t: 'cochicho', para: S.cochPara, texto: txt }); } catch (x) {} }
      return;
    }
    if (S.souHost) chatEnviar(0, canal, txt);
    else if (Rede.conn) { try { Rede.conn.send({ t: 'chat', canal: canal, texto: txt }); } catch (x) {} }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S.chatAberto) { abrirChat(false); chat.btn.focus(); } });
}
function abrirChat(on) {
  S.chatAberto = on; if (on) S.naoLidas = 0;
  renderChat(true);
  if (on) setTimeout(function () { if (!chat.input.disabled) chat.input.focus(); }, 30);
}
function motivo(canal) {
  var eu = S.g && S.g.jogadores[S.me];
  if (canal === 'cidade' && eu && !eu.vivo) return 'Mortos não falam com os vivos. Use o chat dos mortos.';
  if (canal === 'cidade' && S.g && S.g.abduzido === S.me) return 'A nave te levou por hoje. Amanhã você volta a falar.';
  if (canal === 'cidade') return 'A cidade dorme. O chat volta de manhã.';
  return 'Você não pode escrever aqui agora.';
}
function renderChat(forcar) {
  montarChat();
  if (S.modo === 'tv') { if (chat) chat.root.hidden = true; feedTV(); return; }
  var ativo = u.online() && S.tela !== 'menu' && S.tela !== 'conectando';
  chat.root.hidden = !ativo;
  if (!ativo) { document.body.classList.remove('chatab'); return; }
  var canais = S.chatCanais && S.chatCanais.length ? S.chatCanais : ['cidade'];
  if (canais.indexOf(S.chatCanal) < 0) S.chatCanal = canais[0];
  chat.badge.hidden = !S.naoLidas; chat.badge.textContent = S.naoLidas > 9 ? '9+' : (S.naoLidas || '');
  chat.btn.setAttribute('aria-expanded', String(!!S.chatAberto));
  chat.painel.hidden = !S.chatAberto; document.body.classList.toggle('chatab', !!S.chatAberto);
  if (!S.chatAberto && !forcar) return;
  S.novasCanal = S.novasCanal || {}; if (S.chatAberto) S.novasCanal[S.chatCanal] = 0;
  chat.tabs.innerHTML = canais.map(function (c) { var n = c === S.chatCanal ? 0 : (S.novasCanal[c] || 0); return '<button type="button" role="tab" data-canal="' + c + '" aria-selected="' + (c === S.chatCanal) + '">' + CANAIS[c] + (n ? ' <span class="tabnovas" aria-label="' + n + ' novas">' + (n > 9 ? '9+' : n) + '</span>' : '') + '</button>'; }).join('');
  var lista = (S.chat || []).filter(function (m) { return m.canal === S.chatCanal; }).slice(-120);
  chat.msgs.innerHTML = lista.length ? lista.map(function (m, i) {
    if (m.sis) return '<p class="msg sis">' + esc(m.texto) + '</p>';
    var minha = m.de === S.me;
    if (!minha && bloqueado(m.nome)) return '<p class="msg sis">Mensagem de ' + esc(m.nome) + ' oculta (bloqueado). <button type="button" class="msglink" data-desbloq="' + esc(m.nome) + '">Desbloquear</button></p>';
    var menu = minha ? '' : '<button type="button" class="msgmais" data-msg="' + i + '" aria-label="Denunciar ou bloquear ' + esc(m.nome) + '">⋯</button>' +
      (S.msgMenu === m ? '<span class="msgacoes"><button type="button" data-denunciar="' + i + '">Denunciar</button><button type="button" data-bloq="' + esc(m.nome) + '">Bloquear ' + esc(m.nome) + '</button></span>' : '');
    if (menu) m._i = i;
    if (m.priv) return '<div class="msg coch' + (minha ? ' minha' : '') + '"><b>' + (minha ? 'Cochicho para ' + esc(m.paraNome) : 'Cochicho de ' + esc(m.nome)) + '</b><span>' + esc(m.texto) + '</span>' + menu + '</div>';
    return '<div class="msg' + (minha ? ' minha' : '') + '">' + (minha ? '' : '<b>' + esc(m.nome) + (m.bot ? (m.origem === 'ia' ? ' <i class="ia" title="Resposta criada pelo Gemini">agente · IA</i>' : ' <i class="robo" title="Fala pronta, sem IA">agente · robô</i>') : '') + '</b>') + '<span>' + esc(m.texto) + '</span>' + menu + '</div>';
  }).join('') : '<p class="msg sis">Nenhuma mensagem ainda.</p>';
  var dig = ((S.digCanal || {})[S.chatCanal] || []).filter(function (i) { return i !== S.me; });
  if (dig.length) chat.msgs.innerHTML += '<p class="msg sis digita">' + dig.map(function (i) { return esc(nomeDe(i)); }).join(' e ') + (dig.length > 1 ? ' estão' : ' está') + ' digitando<i>.</i><i>.</i><i>.</i></p>';
  if (!S.msgMenu) chat.msgs.scrollTop = chat.msgs.scrollHeight;
  chat.lista = lista;
  var pode = S.chatPode && S.chatPode[S.chatCanal];
  chat.input.disabled = !pode; chat.form.querySelector('button').disabled = !pode;
  var coch = S.cochPara != null && S.chatCanal === 'cidade' && pode && S.g && S.g.jogadores[S.cochPara] && S.g.jogadores[S.cochPara].vivo;
  if (!coch && S.cochPara != null && !(S.g && S.g.jogadores[S.cochPara] && S.g.jogadores[S.cochPara].vivo)) S.cochPara = null;
  chat.coch.hidden = !coch;
  if (coch) chat.coch.innerHTML = 'Cochichando com <b>' + esc(S.g.jogadores[S.cochPara].nome) + '</b> · só ' + esc(S.g.jogadores[S.cochPara].nome) + ' lê. Toque para falar com todos';
  chat.input.placeholder = coch ? 'Cochicho para ' + S.g.jogadores[S.cochPara].nome + '...' : pode ? (S.chatCanal === 'assassinos' ? 'Só seu parceiro lê isto...' : 'Escreva...') : motivo(S.chatCanal);
}
var toastT = null;
/* bloquear e denunciar (exigência das lojas para chats): o bloqueio vale só neste aparelho */
function bloqueados() { try { return JSON.parse(u.lerLS('bloq', '[]')) || []; } catch (e) { return []; } }
function bloqueado(nome) { return !!nome && bloqueados().indexOf(nome) >= 0; }
function cliqueMsgs(e) {
  var t = e.target.closest('button'); if (!t) return;
  var l = chat.lista || [];
  if (t.dataset.msg != null) { var m = l[+t.dataset.msg]; S.msgMenu = S.msgMenu === m ? null : m; renderChat(true); return; }
  if (t.dataset.bloq != null) { var b = bloqueados(); if (b.indexOf(t.dataset.bloq) < 0) b.push(t.dataset.bloq); u.gravarLS('bloq', JSON.stringify(b)); S.msgMenu = null; renderChat(true); return; }
  if (t.dataset.desbloq != null) { u.gravarLS('bloq', JSON.stringify(bloqueados().filter(function (n) { return n !== t.dataset.desbloq; }))); renderChat(true); return; }
  if (t.dataset.denunciar != null) {
    var d = l[+t.dataset.denunciar]; if (!d) return;
    post({ acao: 'denuncia', sala: S.codigo || '', autor: d.nome, texto: d.texto, motivo: 'chat', quem: S.nomeOnline || '', ia: !!d.bot }, 10000).then(function () {}, function () {});
    S.msgMenu = null; renderChat(true);
    mostrarAviso('<b>Denúncia enviada.</b> Obrigado. Vamos revisar a mensagem. Se quiser, bloqueie quem enviou.');
  }
}
function receberMsg(m) {
  if (!m) return;
  S.chat = (S.chat || []).concat([m]).slice(-200);
  if (S.modo === 'tv') { feedTV(); if (!m.sis) CD.Som.tom(1320, 0.07, 'sine', 0.06); return; }
  if (m.de !== S.me && !m.sis && !(S.chatAberto && S.chatCanal === m.canal)) {
    S.naoLidas = (S.naoLidas || 0) + 1;
    S.novasCanal = S.novasCanal || {}; S.novasCanal[m.canal] = (S.novasCanal[m.canal] || 0) + 1;
    if ((!S.chatAberto || S.chatCanal !== m.canal) && !bloqueado(m.nome)) {
      chat.toast.innerHTML = '<span class="toastcanal tc-' + (m.priv ? 'coch' : m.canal) + '">' + (m.priv ? 'Cochicho' : 'Chat ' + CANAIS[m.canal]) + '</span><b>' + esc(m.nome) + (m.bot ? (m.origem === 'ia' ? ' · IA' : ' · robô') : '') + '</b> ' + esc(m.texto);
      chat.toast.classList.add('on'); clearTimeout(toastT);
      toastT = setTimeout(function () { chat.toast.classList.remove('on'); }, 4200);
      CD.Som.tom(1320, 0.07, 'sine', 0.08);
    }
  }
  renderChat(S.chatAberto);
}
function mostrarAviso(html) {
  montarChat();
  chat.toast.innerHTML = html; chat.toast.classList.add('on'); clearTimeout(toastT);
  toastT = setTimeout(function () { chat.toast.classList.remove('on'); }, 3800);
}
CD.renderChat = renderChat;
})();
