/* joga pela tela, como uma pessoa: devolve o que fez */
window.robo=(o={})=>{ const T=CasoDaCidade,J=T.jogo; if(!J||!J.vivo) return 'sem'; const q=(s)=>document.querySelector(s), fo=q('#folha'), r=Math.random; const clica=(e)=>{ if(e){ e.click(); return 1; } return 0; };
 if(J.S&&J.S.fim&&!fo.hidden) return 'fim';
 if(!fo.hidden){ const g=[...fo.querySelectorAll('.grupo')]; if(g.length){ g.forEach(x=>{ if(!x.querySelector('[aria-pressed=true]')){ const c=[...x.querySelectorAll('.carta:not(.gasta)')]; const v=c.length?c:[...x.querySelectorAll('.carta')]; clica(v[Math.floor(r()*v.length)]); } }); const b=fo.querySelector('[data-a=confirmar]'); if(b&&!b.disabled) clica(b); return 'cartas'; }
  const ga=[...fo.querySelectorAll('.gavetas button:not(:disabled)')]; if(ga.length){ clica(ga[Math.floor(r()*ga.length)]); return 'gaveta'; } const op=[...fo.querySelectorAll('.op')]; if(op.length){ clica(op[Math.floor(r()*op.length)]); return 'op'; } const u=fo.querySelector('[data-a=op]'); if(u){ clica(u); return 'usar'; } if(clica(fo.querySelector('[data-a=fechar]'))) return 'fechei'; return 'folha?'; }
 if(!J.resp) return J.tipo==='busca'?'busca':'espera'; const t=J.tipo;
 if(t==='destino'||t==='sirene'){ const pos=J.J(J.eu).pos, ps=['d1','d2','d3','d5','d7','p','cli','d8','pol'].filter(l=>l!==pos&&!J.S.fechados.includes(l)).sort((a,b)=>J.mapa.dist(pos,a)-J.mapa.dist(pos,b)); J.tocouMesa({lugar:ps[Math.floor(r()*2)]}); setTimeout(()=>clica(q('[data-a=ir]')),60); return t; }
 const fi=[...document.querySelectorAll('.ficha.pode')]; if(fi.length&&r()<(o.prova||.5)){ clica(fi[0]); return 'ficha'; }
 const bs=[...document.querySelectorAll('#acoes .btn')].filter(b=>b.dataset.a!=='acusar'||(J.S.hora>=(o.acusa||5)&&r()<.15)), b=t==='lugar'?(bs.find(x=>x.dataset.a==='palpite')||bs.find(x=>x.dataset.a==='busca')||bs[0]):bs[Math.floor(r()*bs.length)]; if(b){ const a=b.dataset.a; clica(b); return a; } return 'nada'; };
;0
