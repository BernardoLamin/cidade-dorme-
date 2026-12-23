(()=>{var lf=Object.create;var qa=Object.defineProperty,cf=Object.defineProperties,hf=Object.getOwnPropertyDescriptor,uf=Object.getOwnPropertyDescriptors,ff=Object.getOwnPropertyNames,Uc=Object.getOwnPropertySymbols,df=Object.getPrototypeOf,Fc=Object.prototype.hasOwnProperty,pf=Object.prototype.propertyIsEnumerable;var Nc=(n,t,e)=>t in n?qa(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,Ut=(n,t)=>{for(var e in t||(t={}))Fc.call(t,e)&&Nc(n,e,t[e]);if(Uc)for(var e of Uc(t))pf.call(t,e)&&Nc(n,e,t[e]);return n},fe=(n,t)=>cf(n,uf(t));var mf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var gf=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ff(t))!Fc.call(n,s)&&s!==e&&qa(n,s,{get:()=>t[s],enumerable:!(i=hf(t,s))||i.enumerable});return n};var Oc=(n,t,e)=>(e=n!=null?lf(df(n)):{},gf(t||!n||!n.__esModule?qa(e,"default",{value:n,enumerable:!0}):e,n));var J=(n,t,e)=>new Promise((i,s)=>{var r=l=>{try{o(e.next(l))}catch(c){s(c)}},a=l=>{try{o(e.throw(l))}catch(c){s(c)}},o=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,a);o((e=e.apply(n,t)).next())});var Xa=mf((zc,Tr)=>{(function(n){"use strict";var t=3.4,e=1.2,i=2.2,s={d2:[0,0],ap1:[1,0],d3:[2,0],d7:[0,1],d5:[1,1],d1:[2,1],cli:[0,2],p:[1,2],ap2:[2,2],d8:[0,3],est:[1,3],pol:[2,3]},r=["d1","d2","d3","d5","d7","p","cli","d8","pol"],a={d1:"#ffb84d",d2:"#5fe3ff",d3:"#ff5f8f",d5:"#ffe066",d7:"#c79bff",p:"#7dffd0",cli:"#5dffa0",d8:"#ff8a4d",pol:"#6fb0ff"};function o(c){var h=c?4:3,u=c?3:4,f={},p={},g={},v={};function m(R,A,T){f[R]=[A,T],p[R]=[]}function d(R,A){p[R].push(A),p[A].push(R)}var w,b,M;for(w=0;w<=h;w++)for(b=0;b<=u;b++)m("i"+w+b,w*t,b*t);for(b=0;b<=u;b++)for(w=0;w<h;w++){for(M=1;M<3;M++)m("h"+w+b+M,(w+M/3)*t,b*t);d("i"+w+b,"h"+w+b+1),d("h"+w+b+1,"h"+w+b+2),d("h"+w+b+2,"i"+(w+1)+b)}for(w=0;w<=h;w++)for(b=0;b<u;b++){for(M=1;M<3;M++)m("v"+w+b+M,w*t,(b+M/3)*t);d("i"+w+b,"v"+w+b+1),d("v"+w+b+1,"v"+w+b+2),d("v"+w+b+2,"i"+w+(b+1))}return Object.keys(s).forEach(function(R){var A=s[R],T=c?A[1]:A[0],I=c?2-A[0]:A[1];g[R]={c:T,l:I,x:(T+.5)*t,z:(I+.5)*t},!(r.indexOf(R)<0)&&(m(R,g[R].x,g[R].z+i/2-.16),d(R,"h"+T+(I+1)+1),d(R,"h"+T+(I+1)+2),v[R]=1)}),{deitada:!!c,larg:h*t,prof:u*t,col:h,lin:u,casas:f,viz:p,lotes:g,inicio:c?["i11","i21","i31","i12","i22","i32"]:["i11","i21","i12","i22","i13","i23"]}}var l={P:t,RUA:e,LOTE:i,LOTES:s,LUG:r,COR:a,planta:o,TUNEL:{d2:"pol",pol:"d2",d3:"d8",d8:"d3"}};typeof Tr!="undefined"&&Tr.exports?Tr.exports=l:n.CasoCidade=l})(typeof window!="undefined"?window:zc)});var Ja=Oc(Xa());var Ws=[[1,"Bia"],[2,"Seu Tião"],[3,"Juca"],[4,"Dona Cida"],[5,"Zé Grilo"],[6,"Marta"],[7,"Rafa"],[8,"Léo"]].map(([n,t])=>({av:n,nome:t})),X={};Ws.forEach(n=>X["s"+n.av]={id:"s"+n.av,tipo:"s",nome:n.nome,av:n.av});[["faca","Faca","a faca"],["corda","Corda","a corda"],["veneno","Veneno","o veneno"],["martelo","Martelo","o martelo"],["tesoura","Tesoura","a tesoura"],["taco","Taco","o taco"]].forEach(([n,t,e])=>X[n]={id:n,tipo:"a",nome:t,com:e});[["d1","Padaria","na padaria","à padaria"],["d2","Hotel","no hotel","ao hotel"],["d3","Teatro","no teatro","ao teatro"],["d5","Banco","no banco","ao banco"],["d7","Biblioteca","na biblioteca","à biblioteca"],["p","Praça","na praça","à praça"],["cli","Clínica","na clínica","à clínica"],["d8","Restaurante","no restaurante","ao restaurante"],["pol","Delegacia","na delegacia","à delegacia"]].forEach(([n,t,e,i])=>X[n]={id:n,tipo:"l",nome:t,em:e,ao:i});var mi=Object.keys(X),je=n=>mi.filter(t=>X[t].tipo===n),Ae=je("l"),Gs=Ja.default.TUNEL,ri={d1:{nome:"Café forte",faz:"Ande 4 passos a mais nesta vez.",fase:"andar"},d2:{nome:"Chave-mestra",faz:"Entre em qualquer lugar, sem jogar os dados.",fase:"andar"},d3:{nome:"Disfarce",faz:"Quando te pedirem uma carta, recuse. A mesa fica sabendo que você tem alguma das três.",fase:"resposta"},d5:{nome:"Suborno",faz:"Escolha um rival e um tipo: veja uma carta dele.",fase:"sempre"},d7:{nome:"Arquivo",faz:"Descubra uma carta que não está no envelope.",fase:"sempre"},p:{nome:"Fofoca",faz:"Diga uma carta. Quem tiver confessa para a mesa toda.",fase:"sempre"},cli:{nome:"Perícia",faz:"Teste uma arma: está ou não está no envelope.",fase:"sempre"},d8:{nome:"Escuta",faz:"A próxima carta mostrada entre dois rivais aparece para você também.",fase:"sempre"},pol:{nome:"Viatura",faz:"Leve um rival para a delegacia. Na próxima vez ele não anda.",fase:"sempre"}},vf=["lupa","cafe","taxi","sirene","lua","lupa"],Rr=(n,t)=>(30-t+n)%24+"h",xf=["apagao","telefonema","vulto","temporal","troca","ronda"],Hs=3;function An(n,t){n=n.slice();for(let e=n.length-1;e>0;e--){let i=Math.floor(t()*(e+1));[n[e],n[i]]=[n[i],n[e]]}return n}var Ce=(n,t)=>n[Math.floor(t()*n.length)],Tn=class{constructor(t){this.p=Ja.default.planta(t),this.viz=this.p.viz,this.casas=this.p.casas,this.g={}}de(t){if(this.g[t])return this.g[t];let e={[t]:0},i={},s=[t];for(;s.length;){let r=s.shift();for(let a of this.viz[r])a in e||(e[a]=e[r]+1,i[a]=r,X[a]||s.push(a))}return this.g[t]={d:e,ant:i}}dist(t,e){return this.de(t).d[e]}rota(t,e){let{ant:i}=this.de(t),s=[],r=e;for(;r!==t;)s.unshift(r),r=i[r];return s}perto(t,e){let{d:i}=this.de(t);return Object.keys(i).filter(s=>i[s]>0&&i[s]<=e)}},Ya=class{constructor(t,e,i,s,r,a){this.me=t,this.n=e,this.tam=i,this.nivel=r,this.rnd=a,this.M={},this.cl=[],this.mostrei={};for(let o of mi)this.M[o]=new Array(e+1).fill(0),this.M[o][t]=s.includes(o)?1:-1;this.pensar()}viu(t,e){this.M[e][t]=1,this.pensar()}naoTem(t,e){for(let i of e)this.M[i][t]===0&&(this.M[i][t]=-1);this.pensar()}temUma(t,e){this.nivel>=3&&this.cl.push({p:t,cs:e}),this.pensar()}envelope(t,e){this.M[t][this.n]=e?1:-1,this.pensar()}pensar(){let{M:t,n:e}=this,i=!0,s=(r,a,o)=>{t[r][a]===0&&(t[r][a]=o,i=!0)};for(;i;){i=!1;for(let r of mi){let a=t[r].indexOf(1);if(a>=0)for(let o=0;o<=e;o++)o!==a&&s(r,o,-1);else{let o=-1,l=0;for(let c=0;c<=e;c++)t[r][c]===0&&(o=c,l++);l===1&&s(r,o,1)}}for(let r of["s","a","l"]){let a=je(r),o=a.some(c=>t[c][e]===1),l=a.filter(c=>t[c][e]===0);o?l.forEach(c=>s(c,e,-1)):l.length===1&&s(l[0],e,1)}if(this.nivel>=2)for(let r=0;r<e;r++){let a=mi.filter(l=>t[l][r]===1).length,o=mi.filter(l=>t[l][r]===0);o.length&&a===this.tam[r]?o.forEach(l=>s(l,r,-1)):o.length&&a+o.length===this.tam[r]&&o.forEach(l=>s(l,r,1))}this.cl=this.cl.filter(r=>{if(r.cs.some(o=>t[o][r.p]===1))return!1;let a=r.cs.filter(o=>t[o][r.p]===0);return a.length===1?(s(a[0],r.p,1),!1):!0})}}certa(t){return je(t).find(e=>this.M[e][this.n]===1)||null}possiveis(t){return je(t).filter(e=>this.M[e][this.n]>=0)}solucao(){let t=this.certa("s"),e=this.certa("a"),i=this.certa("l");return t&&e&&i?{s:t,arma:e,l:i}:null}chute(){let t=e=>this.certa(e)||Ce(this.possiveis(e),this.rnd);return{s:t("s"),arma:t("a"),l:t("l")}}destino(t,e){let i=t.J[this.me],s=this.certa("l"),r=c=>c!==i.pos&&!t.fechado(c),a=(s?Ae.filter(c=>c===s||this.M[c][this.me]===1):this.possiveis("l")).filter(r);a.length||(a=Ae.filter(r));let o=null,l=1e9;for(let c of a){let h=e.dist(i.pos,c)+this.rnd()*2;h<l&&(l=h,o=c)}return{c:o,d:e.dist(i.pos,o)}}palpite(t){let e=i=>{let s=this.certa(i),r=je(i).filter(a=>this.M[a][this.me]===1);return s?r.length&&this.rnd()<.6?Ce(r,this.rnd):s:Ce(this.possiveis(i),this.rnd)};return{s:e("s"),arma:e("a")}}mostrar(t,e){let i=this.mostrei[t]||(this.mostrei[t]={}),s=e.filter(a=>i[a]);s.length||(s=e.filter(a=>Object.values(this.mostrei).some(o=>o[a])));let r=Ce(s.length?s:e,this.rnd);return i[r]=!0,r}prova(t,e,i){let s=t.J[this.me],r=h=>s.provas.includes(h),a=this.rnd,o=t.J.filter(h=>h.id!==this.me);if(!s.provas.length||a()>[0,.4,.75,.95][this.nivel])return null;if(i==="andar"){let{d:h}=this.destino(t,e);return r("d2")&&h>8?{id:"d2"}:r("d1")&&h>7&&h<14?{id:"d1"}:null}let l=h=>this.certa(h)?0:this.possiveis(h).length,c=["s","a","l"].sort((h,u)=>l(u)-l(h))[0];if(r("d7")&&!this.solucao())return{id:"d7"};if(r("cli")&&!this.certa("a"))return{id:"cli",c:Ce(this.possiveis("a"),a)};if(r("p")&&l(c)){let h=this.possiveis(c).filter(u=>this.M[u][this.me]!==1);if(h.length)return{id:"p",c:Ce(h,a)}}if(r("d5")&&l(c)){let h=f=>mi.filter(p=>this.M[p][f]===0&&X[p].tipo===c).length,u=o.slice().sort((f,p)=>h(p.id)-h(f.id))[0];if(h(u.id))return{id:"d5",alvo:u.id,tipo:c}}if(r("d8")&&!s.escuta&&t.J.length>3)return{id:"d8"};if(r("pol")&&a()<.45){let h=o.filter(u=>!u.fora&&!u.preso&&u.pos!=="pol");if(h.length)return{id:"pol",alvo:Ce(h,a).id}}return null}},Cr=class{constructor(t){let e=this.rnd=t.rnd||Math.random;this.io=t.io,this.mapa=new Tn(t.deitada),this.nivel=t.nivel||2,this.horas=t.horas||(t.jog.length<4?8:7),this.env={s:Ce(je("s"),e),a:Ce(je("a"),e),l:Ce(je("l"),e)};let i=An(this.mapa.p.inicio,e);this.J=t.jog.map((a,o)=>({id:o,av:a.av,nome:a.nome||X["s"+a.av].nome,humano:!!a.humano,mao:[],pos:i[o],fora:!1,puxado:!1,provas:[],preso:!1,escuta:!1}));let s=Math.floor(e()*this.J.length);An(mi.filter(a=>!Object.values(this.env).includes(a)),e).forEach((a,o)=>this.J[(s+o)%this.J.length].mao.push(a)),this.primeiro=this.vez=Math.floor(e()*this.J.length),this.hora=0,this.turnos=0,this.fechados={},this.revirados={},this.pistas=[],this.apagao=!1,this.temporal=!1,this.fim=null,this.hist=[],this.limpas=[],this.ordem=An(xf,e),this.F=this.J.map(()=>({})),this.novos=this.J.map(()=>[]);let r=this.J.map(a=>a.mao.length);this.mentes=this.J.map(a=>new Ya(a.id,this.J.length,r,a.mao,a.humano?2:this.nivel,e)),this.J.forEach(a=>a.mao.forEach(o=>this.dono(a.id,o,a.id)))}fechado(t){return this.fechados[t]>this.turnos}revirado(t){return this.revirados[t]>this.turnos}lista(t){return Object.keys(t).filter(e=>t[e]>this.turnos)}volta(){return this.J.filter(t=>!t.fora).length}fato(t,e,i,s){let r=this.F[t],a=e+"|"+i;r[a]!==s&&(r[a]=s,this.novos[t].push([e,i,s]))}dono(t,e,i){this.J.forEach(s=>this.fato(t,e,s.id,s.id===i?1:0)),this.fato(t,e,"x",0)}todos(t,e,i){this.J.forEach(s=>this.fato(s.id,t,e,i))}emitir(i){return J(this,arguments,function*(t,e={}){this.novos.forEach((s,r)=>{s.length&&(e[r]=fe(Ut({},e[r]||{}),{f:s}),this.novos[r]=[])}),yield this.io.emitir(t,e)})}quer(t,e,i,s){return J(this,null,function*(){if(t.humano){let r=yield this.io.pedir(t.id,e);if(r&&i(r))return r}return s()})}publico(){return{J:this.J.map(t=>({id:t.id,av:t.av,nome:t.nome,humano:t.humano,pos:t.pos,fora:t.fora,n:t.mao.length,np:t.provas.length,preso:t.preso})),vez:this.vez,hora:this.hora,horas:this.horas,fechados:this.lista(this.fechados),revirados:this.lista(this.revirados),pistas:this.pistas,apagao:this.apagao,temporal:this.temporal,deitada:this.mapa.p.deitada,limpas:this.limpas,hist:this.hist}}foto(t){let e=this.J[t];return{eu:t,mao:e.mao,provas:e.provas,fatos:Object.entries(this.F[t]).map(([i,s])=>{let[r,a]=i.split("|");return[r,a==="x"?"x":+a,s]})}}rodar(){return J(this,null,function*(){this.novos=this.J.map(()=>[]);let t={};for(this.J.forEach(e=>t[e.id]={foto:this.foto(e.id)}),yield this.emitir(Ut({t:"inicio"},this.publico()),t);!this.fim;)yield this.turno(this.J[this.vez]),this.fim||(yield this.proximo());return yield this.emitir({t:"fim",venceu:this.fim.venceu,como:this.fim.como,env:this.env,J:this.J.map(e=>({id:e.id,mao:e.mao}))}),this.fim})}proximo(){return J(this,null,function*(){let t=this.J.length;do if(this.vez=(this.vez+1)%t,this.vez===this.primeiro&&(yield this.novaHora(),this.fim))return;while(this.J[this.vez].fora)})}turno(t){return J(this,null,function*(){let e=this.mentes[t.id],i=0,s=0,r=!1;for(this.turnos++,yield this.emitir({t:"vez",j:t.id,fechados:this.lista(this.fechados),revirados:this.lista(this.revirados)}),t.preso&&(t.preso=!1,r=!0,t.puxado=!1,yield this.emitir({t:"preso",j:t.id}));!r&&!this.fim;){let a=!!X[t.pos]&&t.puxado,o=Gs[t.pos]&&!this.temporal&&!this.fechado(Gs[t.pos])?Gs[t.pos]:null,l=yield this.quer(t,{tipo:"acao",aqui:a,tunel:o,bonus:i},f=>f.a==="dados"||f.a==="bueiro"&&o||f.a==="palpite"&&a&&this.valePalpite(f)||f.a==="acusar"&&this.valeAcusa(f)||f.a==="prova"&&this.valeProva(t,f,"andar"),()=>{let f=this.hora>(e.nivel>2?0:1)&&e.solucao();if(f)return Ut({a:"acusar"},f);let p=!s&&e.prova(this,this.mapa,"andar");return p?Ut({a:"prova"},p):a&&e.M[t.pos][e.n]>=0&&this.rnd()<.75?Ut({a:"palpite"},e.palpite(t.pos)):o&&!e.certa("l")&&e.M[o][e.n]>=0?{a:"bueiro"}:{a:"dados"}});if(l.a==="acusar"){yield this.acusar(t,l);return}if(l.a==="prova"){s++;let f=yield this.usar(t,l);f==="bonus"&&(i+=4),f==="chave"&&(yield this.irPara(t,"chave"),r=!0);continue}if(l.a==="bueiro"){let f=t.pos;t.pos=o,t.puxado=!1,yield this.emitir({t:"bueiro",j:t.id,de:f,para:o}),r=!0;continue}if(l.a==="palpite")return t.puxado=!1,yield this.palpitar(t,l),this.lugar(t,!0,s);let c=[1+Math.floor(this.rnd()*6),1+Math.floor(this.rnd()*6),Math.floor(this.rnd()*6)],h=vf[c[2]],u=c[0]+c[1]+i+(h==="cafe"?3:0);this.apagao&&(u=Math.ceil(u/2)),this.temporal&&(u=Math.max(1,u-1)),yield this.emitir({t:"dados",j:t.id,d:c,face:h,n:u,bonus:i}),h==="lupa"&&(yield this.ganhar(t,Ce(Ae,this.rnd),"dado")),h==="sirene"&&(yield this.sirene(t)),yield this.irPara(t,h==="taxi"?"taxi":"pe",u),r=!0}this.fim||(yield this.lugar(t,!1,s))})}irPara(t,e,i){return J(this,null,function*(){let s=this.mentes[t.id],r=h=>!!this.mapa.casas[h]&&h!==t.pos&&!(X[h]&&this.fechado(h))&&(e==="pe"||!!X[h]),{c:a}=yield this.quer(t,{tipo:"destino",como:e,n:i||0},h=>r(h.c),()=>{let h=s.destino(this,this.mapa);if(e==="pe"&&h.d>i&&t.provas.length<Hs){let u=this.pistas.filter(f=>this.mapa.dist(t.pos,f)<=i&&f!==t.pos);if(u.length)return{c:u[0]}}return h}),o=t.pos;if(t.puxado=!1,e!=="pe"){t.pos=a,yield this.emitir({t:"direto",j:t.id,como:e,de:o,para:a});return}let l=this.mapa.rota(o,a).slice(0,i);t.pos=l[l.length-1];let c=l.filter(h=>this.pistas.includes(h));this.pistas=this.pistas.filter(h=>!c.includes(h)),yield this.emitir({t:"anda",j:t.id,de:o,casas:l,pega:c});for(let h of c)yield this.ganhar(t,Ce(Ae,this.rnd),"pista")})}ganhar(t,e,i){return J(this,null,function*(){if(t.provas.length>=Hs){yield this.emitir({t:"cheio",j:t.id,como:i});return}t.provas.push(e),yield this.emitir({t:"ganha",j:t.id,como:i,np:t.provas.length},{[t.id]:{prova:e}})})}sirene(t){return J(this,null,function*(){let e=this.mentes[t.id],i=r=>Ae.includes(r)&&!this.fechado(r),{c:s}=yield this.quer(t,{tipo:"sirene"},r=>i(r.c),()=>{let r=Ae.filter(o=>i(o)&&o!==t.pos),a=r.filter(o=>e.M[o][e.n]<0);return{c:Ce(a.length?a:r,this.rnd)}});yield this.fechar(s,"sirene",t.id)})}fechar(t,e,i){return J(this,null,function*(){this.fechados[t]=this.turnos+this.volta(),yield this.emitir({t:"fecha",l:t,como:e,j:i})})}lugar(t,e,i){return J(this,null,function*(){let s=this.mentes[t.id],r=!1;for(;!this.fim;){let a=X[t.pos]?t.pos:null,o={palpite:!!a&&!e,busca:!!a&&!r&&!this.revirado(a)&&t.provas.length<Hs,revirado:!!a&&this.revirado(a),cheio:t.provas.length>=Hs},l=yield this.quer(t,{tipo:"lugar",l:a,pode:o},c=>c.a==="passar"||c.a==="palpite"&&o.palpite&&this.valePalpite(c)||c.a==="busca"&&o.busca||c.a==="acusar"&&this.valeAcusa(c)||c.a==="prova"&&this.valeProva(t,c,"sempre"),()=>{let c=this.hora>(s.nivel>2?0:1)&&s.solucao();if(c)return Ut({a:"acusar"},c);if(o.palpite)return Ut({a:"palpite"},s.palpite(a));if(o.busca&&this.rnd()<[0,.45,.6,.75][s.nivel])return{a:"busca"};let h=i<1&&s.prova(this,this.mapa,"sempre");return h?Ut({a:"prova"},h):{a:"passar"}});if(l.a==="passar")return;if(l.a==="acusar"){yield this.acusar(t,l);return}l.a==="palpite"&&(e=!0,yield this.palpitar(t,l)),l.a==="prova"&&(i++,yield this.usar(t,l)),l.a==="busca"&&(r=!0,yield this.buscar(t,a))}})}buscar(t,e){return J(this,null,function*(){let i=this.mentes[t.id],s=Math.floor(this.rnd()*1e6),r=this.apagao;yield this.emitir({t:"busca",j:t.id,l:e,semente:s});let{achou:a}=yield this.quer(t,{tipo:"busca",l:e,semente:s,dobro:r},o=>typeof o.achou=="boolean",()=>({achou:!t.humano&&this.rnd()<[0,.6,.75,.9][i.nivel]}));if(!a){yield this.emitir({t:"nada",j:t.id,l:e});return}this.revirados[e]=this.turnos+2*this.volta(),yield this.ganhar(t,e,"busca"),r&&t.provas.length<Hs&&(yield this.ganhar(t,Ce(Ae,this.rnd),"dobro"))})}valePalpite(t){return X[t.s]&&X[t.s].tipo==="s"&&X[t.arma]&&X[t.arma].tipo==="a"}valeAcusa(t){return X[t.s]&&X[t.s].tipo==="s"&&X[t.arma]&&X[t.arma].tipo==="a"&&X[t.l]&&X[t.l].tipo==="l"}valeProva(t,e,i){let s=ri[e.id];if(!s||!t.provas.includes(e.id)||s.fase!=="sempre"&&s.fase!==i)return!1;let r=this.J[e.alvo];return e.id==="d5"?!!r&&r!==t&&["s","a","l"].includes(e.tipo):e.id==="pol"?!!r&&r!==t&&!r.fora&&!r.preso:e.id==="cli"?!!X[e.c]&&X[e.c].tipo==="a":e.id==="p"?!!X[e.c]:e.id==="d8"?!t.escuta:!0}palpitar(t,e){return J(this,null,function*(){let i=e.s,s=e.arma,r=t.pos,a=[i,s,r],o=this.J.find(h=>"s"+h.av===i),l=null;o&&o!==t&&o.pos!==r&&(l=o.id,o.pos=r,o.puxado=!0);let c={de:t.id,s:i,a:s,l:r,passou:[],quem:null,hora:this.hora};this.hist.push(c),yield this.emitir({t:"palpite",j:t.id,s:i,a:s,l:r,trazido:l});for(let h=1;h<this.J.length;h++){let u=this.J[(t.id+h)%this.J.length],f=u.mao.filter(d=>a.includes(d));if(!f.length){c.passou.push(u.id),a.forEach(d=>this.todos(d,u.id,0)),this.mentes.length&&this.mentes.forEach(d=>{(d.nivel>=2||d.me===t.id)&&d.naoTem(u.id,a)}),yield this.emitir({t:"passa",j:u.id,para:t.id});continue}let p=this.mentes[u.id],g=u.provas.includes("d3"),v=f.length===1&&!g?{c:p.mostrar(t.id,f)}:yield this.quer(u,{tipo:"mostrar",para:t.id,ops:f,disfarce:g,tr:a},d=>g&&d.disfarce||f.includes(d.c),()=>g&&!u.humano&&this.rnd()<.4?{disfarce:!0}:{c:p.mostrar(t.id,f)});if(c.quem=u.id,this.mentes.forEach(d=>{d.me!==u.id&&d.temUma(u.id,a)}),v.disfarce){u.provas.splice(u.provas.indexOf("d3"),1),c.disfarce=!0,yield this.emitir({t:"disfarce",j:u.id,para:t.id});return}let m={[t.id]:{c:v.c},[u.id]:{c:v.c}};(p.mostrei[t.id]=p.mostrei[t.id]||{})[v.c]=!0,this.dono(t.id,v.c,u.id),this.mentes[t.id].viu(u.id,v.c),this.J.forEach(d=>{d.escuta&&d!==t&&d!==u&&(d.escuta=!1,m[d.id]={c:v.c,escuta:1},this.dono(d.id,v.c,u.id),this.mentes[d.id].viu(u.id,v.c))}),yield this.emitir({t:"mostra",de:u.id,para:t.id},m);return}yield this.emitir({t:"silencio",j:t.id})})}usar(t,e){return J(this,null,function*(){let i=e.id,s=this.mentes[t.id],r=t.id;t.provas.splice(t.provas.indexOf(i),1);let a={t:"prova",j:r,id:i,np:t.provas.length};if(i==="d1")return yield this.emitir(a),"bonus";if(i==="d2")return yield this.emitir(a),"chave";if(i==="d8"){t.escuta=!0,yield this.emitir(a);return}if(i==="d7"){let o=mi.filter(c=>!Object.values(this.env).includes(c)&&this.F[r][c+"|x"]==null),l=o.length?Ce(o,this.rnd):null;l&&(this.fato(r,l,"x",0),s.envelope(l,!1)),yield this.emitir(a,{[r]:{c:l}});return}if(i==="cli"){let o=this.env.a===e.c;this.fato(r,e.c,"x",o?1:0),s.envelope(e.c,o),yield this.emitir(a,{[r]:{c:e.c,sim:o}});return}if(i==="p"){let o=this.J.find(c=>c!==t&&c.mao.includes(e.c)),l=e.c;o?(this.J.forEach(c=>this.dono(c.id,l,o.id)),this.mentes.forEach(c=>c.viu(o.id,l))):(this.J.forEach(c=>{c!==t&&this.todos(l,c.id,0)}),t.mao.includes(l)||this.fato(r,l,"x",1),this.mentes.forEach(c=>this.J.forEach(h=>{h!==t&&c.naoTem(h.id,[l])}))),yield this.emitir(fe(Ut({},a),{c:l,quem:o?o.id:null}));return}if(i==="d5"){let o=this.J[e.alvo],l=o.mao.filter(u=>X[u].tipo===e.tipo),c=l.filter(u=>this.F[r][u+"|"+o.id]!==1),h=l.length?Ce(c.length?c:l,this.rnd):null;h?(this.dono(r,h,o.id),s.viu(o.id,h)):(je(e.tipo).forEach(u=>this.fato(r,u,o.id,0)),s.naoTem(o.id,je(e.tipo))),yield this.emitir(fe(Ut({},a),{alvo:o.id,tipo:e.tipo}),{[r]:{c:h},[o.id]:{c:h}});return}if(i==="pol"){let o=this.J[e.alvo],l=o.pos;o.pos="pol",o.preso=!0,o.puxado=!0,yield this.emitir(fe(Ut({},a),{alvo:o.id,de:l}))}})}acusar(t,e){return J(this,null,function*(){let i={s:e.s,a:e.arma,l:e.l},s=i.s===this.env.s&&i.a===this.env.a&&i.l===this.env.l;return yield this.emitir(Ut({t:"acusa",j:t.id},i)),s?(this.fim={venceu:[t.id],como:"acusou"},!0):(t.fora=!0,yield this.emitir({t:"erro",j:t.id},{[t.id]:{env:this.env}}),this.J.every(r=>r.fora)?this.fim={venceu:[],como:"todos"}:this.J.every(r=>r.fora||!r.humano)&&this.J.some(r=>r.humano)&&this.io.sozinhos&&(yield this.io.sozinhos())&&(this.fim={venceu:[],como:"desistiu"}),!1)})}novaHora(){return J(this,null,function*(){this.hora++;let t={apagao:this.apagao,temporal:this.temporal};if(this.apagao=this.temporal=!1,this.hora>=this.horas)return this.amanhecer(t);let e=this.ordem[(this.hora-1)%this.ordem.length],i={t:"hora",h:this.hora,ev:e,era:t},s=this.rnd;if(e==="apagao")return this.apagao=!0,this.emitir(i);if(e==="temporal")return this.temporal=!0,this.emitir(i);if(e==="telefonema"){let h=mi.filter(p=>!Object.values(this.env).includes(p)&&!this.limpas.includes(p)),u=h.filter(p=>this.J.filter(g=>this.F[g.id][p+"|x"]===0).length<=1),f=Ce(u.length?u:h,s);return this.limpas.push(f),this.J.forEach(p=>this.fato(p.id,f,"x",0)),this.mentes.forEach(p=>p.envelope(f,!1)),this.emitir(fe(Ut({},i),{c:f}))}if(e==="vulto"){let h=Object.keys(this.mapa.casas).filter(p=>!X[p]&&!this.pistas.includes(p)&&this.J.every(g=>this.mapa.dist(g.pos,p)>2)),u=Ce(h,s),f=Ce(h.filter(p=>this.mapa.dist(u,p)>4),s);return this.pistas=this.pistas.concat([u,f].filter(Boolean)),this.emitir(fe(Ut({},i),{pistas:this.pistas}))}if(e==="ronda"){let h=Ce(Ae.filter(u=>!this.fechado(u)),s);return this.fechados[h]=this.turnos+this.volta()+1,this.emitir(fe(Ut({},i),{l:h}))}yield this.emitir(i);let r=this.J.length,a=h=>{let u=h;do u=(u+1)%r;while(this.J[u].fora&&u!==h);return u},o=yield Promise.all(this.J.map(h=>{let u=a(h.id);return u===h.id?null:this.quer(h,{tipo:"troca",para:u,ops:h.mao},f=>h.mao.includes(f.c),()=>({c:this.mentes[h.id].mostrar(u,h.mao)}))})),l={},c=[];this.J.forEach((h,u)=>{if(!o[u])return;let f=a(u),p=o[u].c;c.push([u,f]),(l[u]=l[u]||{}).dei=p,(l[f]=l[f]||{}).vi=(l[f].vi||[]).concat([[u,p]]),(this.mentes[u].mostrei[f]=this.mentes[u].mostrei[f]||{})[p]=!0,this.dono(f,p,u),this.mentes[f].viu(u,p)}),yield this.emitir({t:"trocou",pares:c},l)})}amanhecer(t){return J(this,null,function*(){yield this.emitir({t:"hora",h:this.hora,ev:"amanhece",era:t});let e=this.J.filter(r=>!r.fora),i=yield Promise.all(e.map(r=>this.quer(r,{tipo:"final"},a=>this.valeAcusa(a),()=>this.mentes[r.id].chute()))),s=e.map((r,a)=>({j:r.id,s:i[a].s,a:i[a].arma,l:i[a].l}));this.fim={venceu:s.filter(r=>r.s===this.env.s&&r.a===this.env.a&&r.l===this.env.l).map(r=>r.j),como:"amanheceu"},yield this.emitir({t:"finais",lista:s})})}};var _f=0,Bc=1,yf=2;var Yh=1,Mf=2,ji=3,hi=0,Ye=1,li=2,_n=0,zn=1,_s=2,kc=3,Vc=4,bf=5,Nn=100,Sf=101,wf=102,Ef=103,Af=104,Tf=200,Cf=201,Rf=202,Pf=203,To=204,Co=205,If=206,Lf=207,Df=208,Uf=209,Nf=210,Ff=211,Of=212,zf=213,Bf=214,Ro=0,Po=1,Io=2,ys=3,Lo=4,Do=5,ir=6,Uo=7,Jh=0,kf=1,Vf=2,yn=0,Hf=1,Gf=2,Wf=3,qf=4,Xf=5,Yf=6,Jf=7;var Zh=300,Ms=301,bs=302,No=303,Fo=304,Sa=306,Oo=1e3,Qi=1001,zo=1002,ci=1003,Zf=1004;var Pr=1005;var xi=1006,Za=1007;var tn=1008;var sn=1009,$h=1010,Kh=1011,nr=1012,Wl=1013,Bn=1014,zi=1015,hr=1016,ql=1017,Xl=1018,Ss=1020,jh=35902,Qh=1021,tu=1022,Ri=1023,eu=1024,iu=1025,gs=1026,ws=1027,Yl=1028,Jl=1029,nu=1030,Zl=1031;var $l=1033,ea=33776,ia=33777,na=33778,sa=33779,Bo=35840,ko=35841,Vo=35842,Ho=35843,Go=36196,Wo=37492,qo=37496,Xo=37808,Yo=37809,Jo=37810,Zo=37811,$o=37812,Ko=37813,jo=37814,Qo=37815,tl=37816,el=37817,il=37818,nl=37819,sl=37820,rl=37821,ra=36492,al=36494,ol=36495,su=36283,ll=36284,cl=36285,hl=36286;var aa=2300,ul=2301,$a=2302,Hc=2400,Gc=2401,Wc=2402;var $f=3200,Kf=3201;var jf=0,Qf=1,ei="",vi="srgb",Cs="srgb-linear",wa="linear",de="srgb";var ts=7680;var qc=519,td=512,ed=513,id=514,ru=515,nd=516,sd=517,rd=518,ad=519,Xc=35044;var Yc="300 es",en=2e3,oa=2001,Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,fl=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ti(n,t,e){return Math.max(t,Math.min(e,n))}function od(n,t){return(n%t+t)%t}function ja(n,t,e){return(1-e)*n+e*t}function qs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ti(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],v=s[0],m=s[3],d=s[6],w=s[1],b=s[4],M=s[7],R=s[2],A=s[5],T=s[8];return r[0]=a*v+o*w+l*R,r[3]=a*m+o*b+l*A,r[6]=a*d+o*M+l*T,r[1]=c*v+h*w+u*R,r[4]=c*m+h*b+u*A,r[7]=c*d+h*M+u*T,r[2]=f*v+p*w+g*R,r[5]=f*m+p*b+g*A,r[8]=f*d+p*M+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new Vt;function au(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ld(){let n=sr("canvas");return n.style.display="block",n}var Jc={};function Qs(n){n in Jc||(Jc[n]=!0,console.warn(n))}function cd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function hd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ud(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(n.r=nn(n.r),n.g=nn(n.g),n.b=nn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(n.r=vs(n.r),n.g=vs(n.g),n.b=vs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ei?wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function nn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zc=[.64,.33,.3,.6,.15,.06],$c=[.2126,.7152,.0722],Kc=[.3127,.329],jc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Cs]:{primaries:Zc,whitePoint:Kc,transfer:wa,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:$c,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:Zc,whitePoint:Kc,transfer:de,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:$c,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}});var es,dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=sr("canvas")),es.width=t.width,es.height=t.height;let i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=nn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(nn(e[i]/255)*255):e[i]=nn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(to(s[a].image)):r.push(to(s[a]))}else r=to(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function to(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dd=0,He=class n extends Mn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=xi,a=tn,o=Ri,l=sn,c=n.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ur(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Zh;He.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(p+1)/2,R=(d+1)/2,A=(h+f)/4,T=(u+v)/4,I=(g+m)/4;return b>M&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=T/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=I/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=T/r,s=I/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Mn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new He(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*v,w=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let R=Math.sqrt(b),A=Math.atan2(R,d*w);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let M=o*w;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ti(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ti(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eo=new N,th=new Oe,an=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Lr.subVectors(this.max,Xs),is.subVectors(t.a,Xs),ns.subVectors(t.b,Xs),ss.subVectors(t.c,Xs),dn.subVectors(ns,is),pn.subVectors(ss,ns),Cn.subVectors(is,ss);let e=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Cn.z,Cn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Cn.z,0,-Cn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Cn.y,Cn.x,0];return!io(e,is,ns,ss,Lr)||(e=[1,0,0,0,1,0,0,0,1],!io(e,is,ns,ss,Lr))?!1:(Dr.crossVectors(dn,pn),e=[Dr.x,Dr.y,Dr.z],io(e,is,ns,ss,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yi=[new N,new N,new N,new N,new N,new N,new N,new N],Ei=new N,Ir=new an,is=new N,ns=new N,ss=new N,dn=new N,pn=new N,Cn=new N,Xs=new N,Lr=new N,Dr=new N,Rn=new N;function io(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rn.fromArray(n,r);let o=s.x*Math.abs(Rn.x)+s.y*Math.abs(Rn.y)+s.z*Math.abs(Rn.z),l=t.dot(Rn),c=e.dot(Rn),h=i.dot(Rn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pd=new an,Ys=new N,no=new N,bn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ys,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(no)),this.expandByPoint(Ys.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new N,so=new N,Ur=new N,mn=new N,ro=new N,Nr=new N,ao=new N,rr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){so.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),mn.copy(this.origin).sub(so);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ur),o=mn.dot(this.direction),l=-mn.dot(Ur),c=mn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(so).addScaledVector(Ur,f),p}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){ro.subVectors(e,t),Nr.subVectors(i,t),ao.crossVectors(ro,Nr);let a=this.direction.dot(ao),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mn.subVectors(this.origin,t);let l=o*this.direction.dot(Nr.crossVectors(mn,Nr));if(l<0)return null;let c=o*this.direction.dot(ro.cross(mn));if(c<0||l+c>a)return null;let h=-o*mn.dot(ao);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,i){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),gn.crossVectors(i,ai),gn.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),gn.crossVectors(i,ai)),gn.normalize(),Fr.crossVectors(ai,gn),s[0]=gn.x,s[4]=Fr.x,s[8]=ai.x,s[1]=gn.y,s[5]=Fr.y,s[9]=ai.y,s[2]=gn.z,s[6]=Fr.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],w=i[3],b=i[7],M=i[11],R=i[15],A=s[0],T=s[4],I=s[8],S=s[12],y=s[1],C=s[5],V=s[9],F=s[13],H=s[2],Z=s[6],G=s[10],j=s[14],k=s[3],it=s[7],ct=s[11],dt=s[15];return r[0]=a*A+o*y+l*H+c*k,r[4]=a*T+o*C+l*Z+c*it,r[8]=a*I+o*V+l*G+c*ct,r[12]=a*S+o*F+l*j+c*dt,r[1]=h*A+u*y+f*H+p*k,r[5]=h*T+u*C+f*Z+p*it,r[9]=h*I+u*V+f*G+p*ct,r[13]=h*S+u*F+f*j+p*dt,r[2]=g*A+v*y+m*H+d*k,r[6]=g*T+v*C+m*Z+d*it,r[10]=g*I+v*V+m*G+d*ct,r[14]=g*S+v*F+m*j+d*dt,r[3]=w*A+b*y+M*H+R*k,r[7]=w*T+b*C+M*Z+R*it,r[11]=w*I+b*V+M*G+R*ct,r[15]=w*S+b*F+M*j+R*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+v*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],w=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,b=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,M=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,R=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,A=e*w+i*b+s*M+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=w*T,t[1]=(v*f*r-u*m*r-v*s*p+i*m*p+u*s*d-i*f*d)*T,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*d+i*l*d)*T,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*T,t[4]=b*T,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*T,t[8]=M*T,t[9]=(g*u*r-h*v*r-g*i*p+e*v*p+h*i*d-e*u*d)*T,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*d+e*o*d)*T,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*T,t[12]=R*T,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*m+e*u*m)*T,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,w=l*c,b=l*h,M=l*u,R=i.x,A=i.y,T=i.z;return s[0]=(1-(v+d))*R,s[1]=(p+M)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(f+d))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+b)*T,s[9]=(m-w)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),a=rs.set(s[4],s[5],s[6]).length(),o=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ai.copy(this);let c=1/r,h=1/a,u=1/o;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=en){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(o===en)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===oa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=en){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,p=(i+s)*h,g,v;if(o===en)g=(a+r)*u,v=-2*u;else if(o===oa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rs=new N,Ai=new pe,md=new N(0,0,0),gd=new N(1,1,1),gn=new N,Fr=new N,ai=new N,eh=new pe,ih=new Oe,on=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ti(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ti(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ti(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,nh=new N,as=new Oe,Zi=new pe,Or=new N,Js=new N,xd=new N,_d=new Oe,sh=new N(1,0,0),rh=new N(0,1,0),ah=new N(0,0,1),oh={type:"added"},yd={type:"removed"},os={type:"childadded",child:null},oo={type:"childremoved",child:null},Je=class n extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new on,i=new Oe,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Vt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Or.copy(t):Or.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Js,Or,this.up):Zi.lookAt(Or,Js,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Zi),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Je.DEFAULT_UP=new N(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new N,$i=new N,lo=new N,Ki=new N,ls=new N,cs=new N,lh=new N,co=new N,ho=new N,uo=new N,fo=new Se,po=new Se,mo=new Se,Fn=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ti.subVectors(s,e),$i.subVectors(i,e),lo.subVectors(t,e);let a=Ti.dot(Ti),o=Ti.dot($i),l=Ti.dot(lo),c=$i.dot($i),h=$i.dot(lo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,i),mo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fo,r.x),a.addScaledVector(po,r.y),a.addScaledVector(mo,r.z),a}static isFrontFacing(t,e,i,s){return Ti.subVectors(i,e),$i.subVectors(t,e),Ti.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Ti.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,i),cs.subVectors(r,i),co.subVectors(t,i);let l=ls.dot(co),c=cs.dot(co);if(l<=0&&c<=0)return e.copy(i);ho.subVectors(t,s);let h=ls.dot(ho),u=cs.dot(ho);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(ls,a);uo.subVectors(t,r);let p=ls.dot(uo),g=cs.dot(uo);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(cs,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return lh.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(lh,o);let d=1/(m+v+f);return a=v*d,o=f*d,e.copy(i).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},zr={h:0,s:0,l:0};function go(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var At=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=od(t,1),e=ti(e,0,1),i=ti(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=go(a,r,t+1/3),this.g=go(a,r,t),this.b=go(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=vi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vi){let i=ou[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vi){return ee.fromWorkingColorSpace(Ve.copy(this),t),Math.round(ti(Ve.r*255,0,255))*65536+Math.round(ti(Ve.g*255,0,255))*256+Math.round(ti(Ve.b*255,0,255))}getHexString(t=vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=vi){ee.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==vi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(zr);let i=ja(vn.h,zr.h,e),s=ja(vn.s,zr.s,e),r=ja(vn.l,zr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new At;At.NAMES=ou;var Md=0,kn=class extends Mn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ur(),this.name="",this.blending=zn,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=To,this.blendDst=Co,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zn&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==To&&(i.blendSrc=this.blendSrc),this.blendDst!==Co&&(i.blendDst=this.blendDst),this.blendEquation!==Nn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ha=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new N,Br=new ae,ne=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xc,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}};var ua=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pi=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},bd=0,gi=new pe,vo=new Je,hs=new N,oi=new an,Zs=new an,Ue=new N,Pe=class n extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pi(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(oi.min,Zs.min),oi.expandByPoint(Ue),Ue.addVectors(oi.max,Zs.max),oi.expandByPoint(Ue)):(oi.expandByPoint(Zs.min),oi.expandByPoint(Zs.max))}oi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Ue.add(hs)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new N,l[I]=new N;let c=new N,h=new N,u=new N,f=new ae,p=new ae,g=new ae,v=new N,m=new N;function d(I,S,y){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[I].add(v),o[S].add(v),o[y].add(v),l[I].add(m),l[S].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,S=w.length;I<S;++I){let y=w[I],C=y.start,V=y.count;for(let F=C,H=C+V;F<H;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new N,M=new N,R=new N,A=new N;function T(I){R.fromBufferAttribute(s,I),A.copy(R);let S=o[I];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),M.crossVectors(A,S);let C=M.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,C)}for(let I=0,S=w.length;I<S;++I){let y=w[I],C=y.start,V=y.count;for(let F=C,H=C+V;F<H;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new ne(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ch=new pe,Pn=new rr,kr=new bn,hh=new N,Vr=new N,Hr=new N,Gr=new N,xo=new N,Wr=new N,uh=new N,qr=new N,Wt=class extends Je{constructor(t=new Pe,e=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(xo.fromBufferAttribute(u,t),a?Wr.addScaledVector(xo,h):Wr.addScaledVector(xo.sub(e),h))}e.add(Wr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(r),Pn.copy(t.ray).recast(t.near),!(kr.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(kr,hh)===null||Pn.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),Pn.copy(t.ray).applyMatrix4(ch),!(i.boundingBox!==null&&Pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,R=b;M<R;M+=3){let A=o.getX(M),T=o.getX(M+1),I=o.getX(M+2);s=Xr(this,d,t,i,c,h,u,A,T,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let w=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Xr(this,a,t,i,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,R=b;M<R;M+=3){let A=M,T=M+1,I=M+2;s=Xr(this,d,t,i,c,h,u,A,T,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let w=m,b=m+1,M=m+2;s=Xr(this,a,t,i,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sd(n,t,e,i,s,r,a,o){let l;if(t.side===Ye?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;qr.copy(o),qr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qr);return c<e.near||c>e.far?null:{distance:c,point:qr.clone(),object:n}}function Xr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Vr),n.getVertexPosition(l,Hr),n.getVertexPosition(c,Gr);let h=Sd(n,t,e,i,Vr,Hr,Gr,uh);if(h){let u=new N;Fn.getBarycoord(uh,Vr,Hr,Gr,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,l,c,u,new ae)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Fn.getNormal(Vr,Hr,Gr,f.normal),h.face=f,h.barycoord=u}return h}var Vn=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pi(c,3)),this.setAttribute("normal",new Pi(h,3)),this.setAttribute("uv",new Pi(u,2));function g(v,m,d,w,b,M,R,A,T,I,S){let y=M/T,C=R/I,V=M/2,F=R/2,H=A/2,Z=T+1,G=I+1,j=0,k=0,it=new N;for(let ct=0;ct<G;ct++){let dt=ct*C-F;for(let Ct=0;Ct<Z;Ct++){let Ot=Ct*y-V;it[v]=Ot*w,it[m]=dt*b,it[d]=H,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[d]=A>0?1:-1,h.push(it.x,it.y,it.z),u.push(Ct/T),u.push(1-ct/I),j+=1}}for(let ct=0;ct<I;ct++)for(let dt=0;dt<T;dt++){let Ct=f+dt+Z*ct,Ot=f+dt+Z*(ct+1),q=f+(dt+1)+Z*(ct+1),Q=f+(dt+1)+Z*ct;l.push(Ct,Ot,Q),l.push(Ot,q,Q),k+=6}o.addGroup(p,k,S),p+=k,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function wd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Ed={clone:Es,merge:Xe},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,se=class extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},da=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=en}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xn=new N,fh=new ae,dh=new ae,Fe=class extends da{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xn.x,xn.y).multiplyScalar(-t/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xn.x,xn.y).multiplyScalar(-t/xn.z)}getViewSize(t,e){return this.getViewBounds(t,fh,dh),e.subVectors(dh,fh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,gl=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new Fe(us,fs,t,e);r.layers=this.layers,this.add(r);let a=new Fe(us,fs,t,e);a.layers=this.layers,this.add(a);let o=new Fe(us,fs,t,e);o.layers=this.layers,this.add(o);let l=new Fe(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new Fe(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pa=class extends He{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vl=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new pa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vn(5,5,5),r=new se({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:_n});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===tn&&(e.minFilter=xi),new gl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},_o=new N,Cd=new N,Rd=new Vt,Ci=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_o.subVectors(i,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_o),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(_o).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},In=new bn,Yr=new N,ma=class{constructor(t=new Ci,e=new Ci,i=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=en){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],w=s[13],b=s[14],M=s[15];if(i[0].setComponents(l-r,f-c,m-p,M-d).normalize(),i[1].setComponents(l+r,f+c,m+p,M+d).normalize(),i[2].setComponents(l+a,f+h,m+g,M+w).normalize(),i[3].setComponents(l-a,f-h,m-g,M-w).normalize(),i[4].setComponents(l-o,f-u,m-v,M-b).normalize(),e===en)i[5].setComponents(l+o,f+u,m+v,M+b).normalize();else if(e===oa)i[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),In.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),In.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(In)}intersectsSprite(t){return In.center.set(0,0,0),In.radius=.7071067811865476,In.applyMatrix4(t.matrixWorld),this.intersectsSphere(In)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yr.x=s.normal.x>0?t.max.x:t.min.x,Yr.y=s.normal.y>0?t.max.y:t.min.y,Yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pd(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var _i=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let w=d*f-a;for(let b=0;b<c;b++){let M=b*u-r;g.push(M,-w,0),v.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let b=w+c*d,M=w+c*(d+1),R=w+1+c*(d+1),A=w+1+c*d;p.push(b,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Pi(g,3)),this.setAttribute("normal",new Pi(v,3)),this.setAttribute("uv",new Pi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ip=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Sp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Em=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Km=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,l0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:Id,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:zd,batching_pars_vertex:Bd,batching_vertex:kd,begin_vertex:Vd,beginnormal_vertex:Hd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:qd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:Zd,color_fragment:$d,color_pars_fragment:Kd,color_pars_vertex:jd,color_vertex:Qd,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:ip,displacementmap_pars_vertex:np,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Sp,envmap_vertex:dp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:_p,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Ap,lights_phong_pars_fragment:Tp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:Bp,map_particle_pars_fragment:kp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:qp,morphtarget_pars_vertex:Xp,morphtarget_vertex:Yp,normal_fragment_begin:Jp,normal_fragment_maps:Zp,normal_pars_fragment:$p,normal_pars_vertex:Kp,normal_vertex:jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:im,iridescence_pars_fragment:nm,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:dm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:vm,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:bm,tonemapping_pars_fragment:Sm,transmission_fragment:wm,transmission_pars_fragment:Em,uv_pars_fragment:Am,uv_pars_vertex:Tm,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Pm,background_frag:Im,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:Bm,equirect_vert:km,equirect_frag:Vm,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:qm,meshlambert_vert:Xm,meshlambert_frag:Ym,meshmatcap_vert:Jm,meshmatcap_frag:Zm,meshnormal_vert:$m,meshnormal_frag:Km,meshphong_vert:jm,meshphong_frag:Qm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:i0,meshtoon_frag:n0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0},at={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Oi={basic:{uniforms:Xe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Xe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new At(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Xe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Xe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Xe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new At(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Xe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Xe([at.points,at.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Xe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Xe([at.common,at.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Xe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Xe([at.sprite,at.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Xe([at.common,at.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Xe([at.lights,at.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Oi.physical={uniforms:Xe([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Jr={r:0,b:0,g:0},Ln=new on,h0=new pe;function u0(n,t,e,i,s,r,a){let o=new At(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function v(w){let b=!1,M=g(w);M===null?d(o,l):M&&M.isColor&&(d(M,1),b=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,b){let M=g(b);M&&(M.isCubeTexture||M.mapping===Sa)?(h===void 0&&(h=new Wt(new Vn(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:Es(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ln.copy(b.backgroundRotation),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Ln)),h.material.toneMapped=ee.getTransfer(M.colorSpace)!==de,(u!==M||f!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Wt(new _i(2,2),new se({name:"BackgroundMaterial",uniforms:Es(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ee.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,b){w.getRGB(Jr,lu(n)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(o,l)},render:v,addToRenderList:m}}function f0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(y,C,V,F,H){let Z=!1,G=u(F,V,C);r!==G&&(r=G,c(r.object)),Z=p(y,F,V,H),Z&&g(y,F,V,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(y,C,V,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,V){let F=V.wireframe===!0,H=i[y.id];H===void 0&&(H={},i[y.id]=H);let Z=H[C.id];Z===void 0&&(Z={},H[C.id]=Z);let G=Z[F];return G===void 0&&(G=f(l()),Z[F]=G),G}function f(y){let C=[],V=[],F=[];for(let H=0;H<e;H++)C[H]=0,V[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,C,V,F){let H=r.attributes,Z=C.attributes,G=0,j=V.getAttributes();for(let k in j)if(j[k].location>=0){let ct=H[k],dt=Z[k];if(dt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor)),ct===void 0||ct.attribute!==dt||dt&&ct.data!==dt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(y,C,V,F){let H={},Z=C.attributes,G=0,j=V.getAttributes();for(let k in j)if(j[k].location>=0){let ct=Z[k];ct===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let dt={};dt.attribute=ct,ct&&ct.data&&(dt.data=ct.data),H[k]=dt,G++}r.attributes=H,r.attributesNum=G,r.index=F}function v(){let y=r.newAttributes;for(let C=0,V=y.length;C<V;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){let V=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;V[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),H[y]!==C&&(n.vertexAttribDivisor(y,C),H[y]=C)}function w(){let y=r.newAttributes,C=r.enabledAttributes;for(let V=0,F=C.length;V<F;V++)C[V]!==y[V]&&(n.disableVertexAttribArray(V),C[V]=0)}function b(y,C,V,F,H,Z,G){G===!0?n.vertexAttribIPointer(y,C,V,H,Z):n.vertexAttribPointer(y,C,V,F,H,Z)}function M(y,C,V,F){v();let H=F.attributes,Z=V.getAttributes(),G=C.defaultAttributeValues;for(let j in Z){let k=Z[j];if(k.location>=0){let it=H[j];if(it===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let ct=it.normalized,dt=it.itemSize,Ct=t.get(it);if(Ct===void 0)continue;let Ot=Ct.buffer,q=Ct.type,Q=Ct.bytesPerElement,mt=q===n.INT||q===n.UNSIGNED_INT||it.gpuType===Wl;if(it.isInterleavedBufferAttribute){let rt=it.data,wt=rt.stride,Lt=it.offset;if(rt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<k.locationSize;Xt++)d(k.location+Xt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Xt=0;Xt<k.locationSize;Xt++)m(k.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let Xt=0;Xt<k.locationSize;Xt++)b(k.location+Xt,dt/k.locationSize,q,ct,wt*Q,(Lt+dt/k.locationSize*Xt)*Q,mt)}else{if(it.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)d(k.location+rt,it.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let rt=0;rt<k.locationSize;rt++)b(k.location+rt,dt/k.locationSize,q,ct,dt*Q,dt/k.locationSize*rt*Q,mt)}}else if(G!==void 0){let ct=G[j];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(k.location,ct);break;case 3:n.vertexAttrib3fv(k.location,ct);break;case 4:n.vertexAttrib4fv(k.location,ct);break;default:n.vertexAttrib1fv(k.location,ct)}}}}w()}function R(){I();for(let y in i){let C=i[y];for(let V in C){let F=C[V];for(let H in F)h(F[H].object),delete F[H];delete C[V]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let V in C){let F=C[V];for(let H in F)h(F[H].object),delete F[H];delete C[V]}delete i[y.id]}function T(y){for(let C in i){let V=i[C];if(V[y.id]===void 0)continue;let F=V[y.id];for(let H in F)h(F[H].object),delete F[H];delete V[y.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function d0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Ri&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let I=T===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==sn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zi&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:R,maxSamples:A}}function m0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ci,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,b=w*4,M=d.clippingState||null;l.value=M,M=h(g,f,b,p);for(let R=0;R!==b;++R)M[R]=e[R];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==v;++b,M+=4)a.copy(u[b]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function g0(n){let t=new WeakMap;function e(a,o){return o===No?a.mapping=Ms:o===Fo&&(a.mapping=bs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===No||o===Fo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new vl(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var xl=class extends da{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,ph=[.125,.215,.35,.446,.526,.582],On=20,yo=new xl,mh=new At,Mo=null,bo=0,So=0,wo=!1,Un=(1+Math.sqrt(5))/2,ds=1/Un,gh=[new N(-Un,ds,0),new N(Un,ds,0),new N(-ds,0,Un),new N(ds,0,Un),new N(0,Un,-ds),new N(0,Un,ds),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,bo,So),this._renderer.xr.enabled=wo,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:hr,format:Ri,colorSpace:Cs,depthBuffer:!1},s=vh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(r)),this._blurMaterial=x0(r,t,e)}return s}_compileMaterial(t){let e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,i,s){let o=new Fe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(mh),h.toneMapping=yn,h.autoClear=!1;let p=new ha({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new Wt(new Vn,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(mh),v=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let b=this._cubeSize;Zr(s,w*b,d>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ms||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Wt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Zr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,yo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=gh[(s-r-1)%gh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Wt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*On-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):On;m>On&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${On}`);let d=[],w=0;for(let T=0;T<On;++T){let I=T/v,S=Math.exp(-I*I/2);d.push(S),T===0?w+=S:T<m&&(w+=2*S)}for(let T=0;T<d.length;T++)d[T]=d[T]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let M=this._sizeLods[s],R=3*M*(s>b-ms?s-b+ms:0),A=4*(this._cubeSize-M);Zr(e,R,A,3*M,2*M),l.setRenderTarget(e),l.render(u,yo)}};function v0(n){let t=[],e=[],i=[],s=n,r=n-ms+1+ph.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ms?l=ph[a-n+ms-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,w=new Float32Array(v*g*p),b=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,I=A>2?0:-1,S=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];w.set(S,v*g*A),b.set(f,m*g*A);let y=[A,A,A,A,A,A];M.set(y,d*g*A)}let R=new Pe;R.setAttribute("position",new ne(w,v)),R.setAttribute("uv",new ne(b,m)),R.setAttribute("faceIndex",new ne(M,d)),t.push(R),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vh(n,t,e){let i=new rn(n,t,e);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function x0(n,t,e){let i=new Float32Array(On),s=new N(0,1,0);return new se({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function xh(){return new se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function _h(){return new se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function Kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===No||l===Fo,h=l===Ms||l===bs;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ga(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ga(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function y0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function M0(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let b=0,M=w.length;b<M;b+=3){let R=w[b+0],A=w[b+1],T=w[b+2];f.push(R,A,A,T,T,R)}}else if(g!==void 0){let w=g.array;v=g.version;for(let b=0,M=w.length/3-1;b<M;b+=3){let R=b+0,A=b+1,T=b+2;f.push(R,A,A,T,T,R)}}else return;let m=new(au(f)?fa:ua)(f,1);m.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function b0(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*v[w];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function S0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function w0(n,t,e){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*u),T=new ca(A,M,R,u);T.type=zi,T.needsUpdate=!0;let I=b*4;for(let y=0;y<u;y++){let C=m[y],V=d[y],F=w[y],H=M*R*4*y;for(let Z=0;Z<C.count;Z++){let G=Z*I;p===!0&&(s.fromBufferAttribute(C,Z),A[H+G+0]=s.x,A[H+G+1]=s.y,A[H+G+2]=s.z,A[H+G+3]=0),g===!0&&(s.fromBufferAttribute(V,Z),A[H+G+4]=s.x,A[H+G+5]=s.y,A[H+G+6]=s.z,A[H+G+7]=0),v===!0&&(s.fromBufferAttribute(F,Z),A[H+G+8]=s.x,A[H+G+9]=s.y,A[H+G+10]=s.z,A[H+G+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new ae(M,R)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function E0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var va=class extends He{constructor(t,e,i,s,r,a,o,l,c,h=gs){if(h!==gs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===gs&&(i=Bn),i===void 0&&h===ws&&(i=Ss),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hu=new He,yh=new va(1,1),uu=new ca,fu=new ml,du=new pa,Mh=[],bh=[],Sh=new Float32Array(16),wh=new Float32Array(9),Eh=new Float32Array(4);function Rs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ea(n,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function A0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function P0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Eh.set(i),n.uniformMatrix2fv(this.addr,!1,Eh),De(e,i)}}function I0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;wh.set(i),n.uniformMatrix3fv(this.addr,!1,wh),De(e,i)}}function L0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Sh.set(i),n.uniformMatrix4fv(this.addr,!1,Sh),De(e,i)}}function D0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function U0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function O0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function k0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function V0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yh.compareFunction=ru,r=yh):r=hu,e.setTexture2D(t||r,s)}function H0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fu,s)}function G0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||du,s)}function W0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||uu,s)}function q0(n){switch(n){case 5126:return A0;case 35664:return T0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return z0;case 36295:return B0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}function X0(n,t){n.uniform1fv(this.addr,t)}function Y0(n,t){let e=Rs(t,this.size,2);n.uniform2fv(this.addr,e)}function J0(n,t){let e=Rs(t,this.size,3);n.uniform3fv(this.addr,e)}function Z0(n,t){let e=Rs(t,this.size,4);n.uniform4fv(this.addr,e)}function $0(n,t){let e=Rs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function K0(n,t){let e=Rs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function j0(n,t){let e=Rs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Q0(n,t){n.uniform1iv(this.addr,t)}function t1(n,t){n.uniform2iv(this.addr,t)}function e1(n,t){n.uniform3iv(this.addr,t)}function i1(n,t){n.uniform4iv(this.addr,t)}function n1(n,t){n.uniform1uiv(this.addr,t)}function s1(n,t){n.uniform2uiv(this.addr,t)}function r1(n,t){n.uniform3uiv(this.addr,t)}function a1(n,t){n.uniform4uiv(this.addr,t)}function o1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hu,r[a])}function l1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fu,r[a])}function c1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||du,r[a])}function h1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uu,r[a])}function u1(n){switch(n){case 5126:return X0;case 35664:return Y0;case 35665:return J0;case 35666:return Z0;case 35674:return $0;case 35675:return K0;case 35676:return j0;case 5124:case 35670:return Q0;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return i1;case 5125:return n1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}var _l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=q0(e.type)}},yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u1(e.type)}},Ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Eo=/(\w+)(\])?(\[|\.)?/g;function Ah(n,t){n.seq.push(t),n.map[t.id]=t}function f1(n,t,e){let i=n.name,s=i.length;for(Eo.lastIndex=0;;){let r=Eo.exec(i),a=Eo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ah(e,c===void 0?new _l(o,n,t):new yl(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ml(o),Ah(e,u)),e=u}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);f1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Th(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var d1=37297,p1=0;function m1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ch=new Vt;function g1(n){ee._getMatrix(Ch,ee.workingColorSpace,n);let t=`mat3( ${Ch.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m1(n.getShaderSource(t),a)}else return s}function v1(n,t){let e=g1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x1(n,t){let e;switch(t){case Hf:e="Linear";break;case Gf:e="Reinhard";break;case Wf:e="Cineon";break;case qf:e="ACESFilmic";break;case Yf:e="AgX";break;case Jf:e="Neutral";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $r=new N;function _1(){ee.getLuminanceCoefficients($r);let n=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function M1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function tr(n){return n!==""}function Ph(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ih(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(S1,E1)}var w1=new Map;function E1(n,t){let e=Gt[t];if(e===void 0){let i=w1.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}var A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(n){return n.replace(A1,T1)}function T1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function R1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function I1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case kf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function L1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function D1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=C1(e),c=R1(e),h=P1(e),u=I1(e),f=L1(e),p=y1(e),g=M1(r),v=s.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),d.length>0&&(d+=`
`)):(m=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),d=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==yn?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),_1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),a=bl(a),a=Ph(a,e),a=Ih(a,e),o=bl(o),o=Ph(o,e),o=Ih(o,e),a=Lh(a),o=Lh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=w+m+a,M=w+d+o,R=Th(s,s.VERTEX_SHADER,b),A=Th(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(R).trim(),H=s.getShaderInfoLog(A).trim(),Z=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,A);else{let j=Rh(s,R,"vertex"),k=Rh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+j+`
`+k)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||H==="")&&(G=!1);G&&(C.diagnostics={runnable:Z,programLog:V,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(R),s.deleteShader(A),I=new xs(s,v),S=b1(s,v)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,d1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}var U1=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wl(t),e.set(t,i)),i}},wl=class{constructor(t){this.id=U1++,this.code=t,this.usedTimes=0}};function N1(n,t,e,i,s,r,a){let o=new ar,l=new Sl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,V,F){let H=V.fog,Z=F.geometry,G=S.isMeshStandardMaterial?V.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),k=j&&j.mapping===Sa?j.image.height:null,it=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dt=ct!==void 0?ct.length:0,Ct=0;Z.morphAttributes.position!==void 0&&(Ct=1),Z.morphAttributes.normal!==void 0&&(Ct=2),Z.morphAttributes.color!==void 0&&(Ct=3);let Ot,q,Q,mt;if(it){let ue=Oi[it];Ot=ue.vertexShader,q=ue.fragmentShader}else Ot=S.vertexShader,q=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),mt=l.getFragmentShaderID(S);let rt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Lt=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,me=!!S.map,Jt=!!S.matcap,Me=!!j,U=!!S.aoMap,di=!!S.lightMap,$t=!!S.bumpMap,Kt=!!S.normalMap,Rt=!!S.displacementMap,xe=!!S.emissiveMap,Et=!!S.metalnessMap,E=!!S.roughnessMap,x=S.anisotropy>0,O=S.clearcoat>0,$=S.dispersion>0,tt=S.iridescence>0,Y=S.sheen>0,bt=S.transmission>0,lt=x&&!!S.anisotropyMap,gt=O&&!!S.clearcoatMap,te=O&&!!S.clearcoatNormalMap,nt=O&&!!S.clearcoatRoughnessMap,vt=tt&&!!S.iridescenceMap,Pt=tt&&!!S.iridescenceThicknessMap,Dt=Y&&!!S.sheenColorMap,xt=Y&&!!S.sheenRoughnessMap,jt=!!S.specularMap,Ht=!!S.specularColorMap,ge=!!S.specularIntensityMap,P=bt&&!!S.transmissionMap,ot=bt&&!!S.thicknessMap,W=!!S.gradientMap,K=!!S.alphaMap,ft=S.alphaTest>0,ht=!!S.alphaHash,Bt=!!S.extensions,we=yn;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(we=n.toneMapping);let Be={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Ot,fragmentShader:q,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&F.instanceColor!==null,instancingMorph:Lt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Cs,alphaToCoverage:!!S.alphaToCoverage,map:me,matcap:Jt,envMap:Me,envMapMode:Me&&j.mapping,envMapCubeUVHeight:k,aoMap:U,lightMap:di,bumpMap:$t,normalMap:Kt,displacementMap:f&&Rt,emissiveMap:xe,normalMapObjectSpace:Kt&&S.normalMapType===Qf,normalMapTangentSpace:Kt&&S.normalMapType===jf,metalnessMap:Et,roughnessMap:E,anisotropy:x,anisotropyMap:lt,clearcoat:O,clearcoatMap:gt,clearcoatNormalMap:te,clearcoatRoughnessMap:nt,dispersion:$,iridescence:tt,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:Y,sheenColorMap:Dt,sheenRoughnessMap:xt,specularMap:jt,specularColorMap:Ht,specularIntensityMap:ge,transmission:bt,transmissionMap:P,thicknessMap:ot,gradientMap:W,opaque:S.transparent===!1&&S.blending===zn&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ft,alphaHash:ht,combine:S.combine,mapUv:me&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:di&&v(S.lightMap.channel),bumpMapUv:$t&&v(S.bumpMap.channel),normalMapUv:Kt&&v(S.normalMap.channel),displacementMapUv:Rt&&v(S.displacementMap.channel),emissiveMapUv:xe&&v(S.emissiveMap.channel),metalnessMapUv:Et&&v(S.metalnessMap.channel),roughnessMapUv:E&&v(S.roughnessMap.channel),anisotropyMapUv:lt&&v(S.anisotropyMap.channel),clearcoatMapUv:gt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(S.sheenRoughnessMap.channel),specularMapUv:jt&&v(S.specularMap.channel),specularColorMapUv:Ht&&v(S.specularColorMap.channel),specularIntensityMapUv:ge&&v(S.specularIntensityMap.channel),transmissionMapUv:P&&v(S.transmissionMap.channel),thicknessMapUv:ot&&v(S.thicknessMap.channel),alphaMapUv:K&&v(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Kt||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(me||K),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ct,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:me&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===li,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function d(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(w(y,S),b(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let y=g[S.type],C;if(y){let V=Oi[y];C=Ed.clone(V.uniforms)}else C=S.uniforms;return C}function R(S,y){let C;for(let V=0,F=h.length;V<F;V++){let H=h[V];if(H.cacheKey===y){C=H,++C.usedTimes;break}}return C===void 0&&(C=new D1(n,y,S,r),h.push(C)),C}function A(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:I}}function F1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function O1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Uh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,v,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||O1),i.length>1&&i.sort(f||Uh),s.length>1&&s.sort(f||Uh)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function z1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Nh,n.set(i,[a])):s>=r.length?(a=new Nh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function B1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new At};break;case"SpotLight":e={position:new N,direction:new N,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function k1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var V1=0;function H1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function G1(n){let t=new B1,e=k1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new pe,a=new pe;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,w=0,b=0,M=0,R=0,A=0,T=0;c.sort(H1);for(let S=0,y=c.length;S<y;S++){let C=c[S],V=C.color,F=C.intensity,H=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*F,u+=V.g*F,f+=V.b*F;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],F);T++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,k=e.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=C.shadow.matrix,w++}i.directional[p]=G,p++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(V).multiplyScalar(F),G.distance=H,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[v]=G;let j=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,j.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[v]=j.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=Z,M++}v++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(V).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=G,m++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let j=C.shadow,k=e.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(F),G.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[d]=G,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==M||I.numSpotMaps!==R||I.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=M,I.numSpotMaps=R,I.numLightProbes=T,i.version=V1++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let b=c[d];if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Fh(n){let t=new G1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function W1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fh(n),t.set(s,[o])):r>=a.length?(o=new Fh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var El=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Y1(n,t,e){let i=new ma,s=new ae,r=new ae,a=new Se,o=new El({depthPacking:Kf}),l=new Al,c={},h=e.maxTextureSize,u={[hi]:Ye,[Ye]:hi,[li]:li},f=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:q1,fragmentShader:X1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Wt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let d=this.type;this.render=function(A,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),V=n.state;V.setBlending(_n),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=d!==ji&&this.type===ji,H=d===ji&&this.type!==ji;for(let Z=0,G=A.length;Z<G;Z++){let j=A[Z],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let it=k.getFrameExtents();if(s.multiply(it),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||F===!0||H===!0){let dt=this.type!==ji?{minFilter:ci,magFilter:ci}:{};k.map!==null&&k.map.dispose(),k.map=new rn(s.x,s.y,dt),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ct=k.getViewportCount();for(let dt=0;dt<ct;dt++){let Ct=k.getViewport(dt);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),V.viewport(a),k.updateMatrices(j,dt),i=k.getFrustum(),M(T,I,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===ji&&w(k,I),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,C)};function w(A,T){let I=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new rn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,I,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,I,p,v,null)}function b(A,T,I,S){let y=null,C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let V=y.uuid,F=T.uuid,H=c[V];H===void 0&&(H={},c[V]=H);let Z=H[F];Z===void 0&&(Z=y.clone(),H[F]=Z,T.addEventListener("dispose",R)),y=Z}if(y.visible=T.visible,y.wireframe=T.wireframe,S===ji?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=n.properties.get(y);V.light=I}return y}function M(A,T,I,S,y){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ji)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let F=t.update(A),H=A.material;if(Array.isArray(H)){let Z=F.groups;for(let G=0,j=Z.length;G<j;G++){let k=Z[G],it=H[k.materialIndex];if(it&&it.visible){let ct=b(A,it,S,y);A.onBeforeShadow(n,A,T,I,F,ct,k),n.renderBufferDirect(I,null,F,ct,A,k),A.onAfterShadow(n,A,T,I,F,ct,k)}}}else if(H.visible){let Z=b(A,H,S,y);A.onBeforeShadow(n,A,T,I,F,Z,null),n.renderBufferDirect(I,null,F,Z,A,null),A.onAfterShadow(n,A,T,I,F,Z,null)}}let V=A.children;for(let F=0,H=V.length;F<H;F++)M(V[F],T,I,S,y)}function R(A){A.target.removeEventListener("dispose",R);for(let I in c){let S=c[I],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var J1={[Ro]:Po,[Io]:ir,[Lo]:Uo,[ys]:Do,[Po]:Ro,[ir]:Io,[Uo]:Lo,[Do]:ys};function Z1(n,t){function e(){let P=!1,ot=new Se,W=null,K=new Se(0,0,0,0);return{setMask:function(ft){W!==ft&&!P&&(n.colorMask(ft,ft,ft,ft),W=ft)},setLocked:function(ft){P=ft},setClear:function(ft,ht,Bt,we,Be){Be===!0&&(ft*=we,ht*=we,Bt*=we),ot.set(ft,ht,Bt,we),K.equals(ot)===!1&&(n.clearColor(ft,ht,Bt,we),K.copy(ot))},reset:function(){P=!1,W=null,K.set(-1,0,0,0)}}}function i(){let P=!1,ot=!1,W=null,K=null,ft=null;return{setReversed:function(ht){if(ot!==ht){let Bt=t.get("EXT_clip_control");ot?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let we=ft;ft=null,this.setClear(we)}ot=ht},getReversed:function(){return ot},setTest:function(ht){ht?rt(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(ht){W!==ht&&!P&&(n.depthMask(ht),W=ht)},setFunc:function(ht){if(ot&&(ht=J1[ht]),K!==ht){switch(ht){case Ro:n.depthFunc(n.NEVER);break;case Po:n.depthFunc(n.ALWAYS);break;case Io:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Lo:n.depthFunc(n.EQUAL);break;case Do:n.depthFunc(n.GEQUAL);break;case ir:n.depthFunc(n.GREATER);break;case Uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ht}},setLocked:function(ht){P=ht},setClear:function(ht){ft!==ht&&(ot&&(ht=1-ht),n.clearDepth(ht),ft=ht)},reset:function(){P=!1,W=null,K=null,ft=null,ot=!1}}}function s(){let P=!1,ot=null,W=null,K=null,ft=null,ht=null,Bt=null,we=null,Be=null;return{setTest:function(ue){P||(ue?rt(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(ue){ot!==ue&&!P&&(n.stencilMask(ue),ot=ue)},setFunc:function(ue,Si,qi){(W!==ue||K!==Si||ft!==qi)&&(n.stencilFunc(ue,Si,qi),W=ue,K=Si,ft=qi)},setOp:function(ue,Si,qi){(ht!==ue||Bt!==Si||we!==qi)&&(n.stencilOp(ue,Si,qi),ht=ue,Bt=Si,we=qi)},setLocked:function(ue){P=ue},setClear:function(ue){Be!==ue&&(n.clearStencil(ue),Be=ue)},reset:function(){P=!1,ot=null,W=null,K=null,ft=null,ht=null,Bt=null,we=null,Be=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,b=null,M=null,R=null,A=null,T=new At(0,0,0),I=0,S=!1,y=null,C=null,V=null,F=null,H=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=j>=2);let it=null,ct={},dt=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),Ot=new Se().fromArray(dt),q=new Se().fromArray(Ct);function Q(P,ot,W,K){let ft=new Uint8Array(4),ht=n.createTexture();n.bindTexture(P,ht),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<W;Bt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(ot+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ht}let mt={};mt[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(ys),$t(!1),Kt(Bc),rt(n.CULL_FACE),U(_n);function rt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function wt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Lt(P,ot){return u[P]!==ot?(n.bindFramebuffer(P,ot),u[P]=ot,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function Xt(P,ot){let W=p,K=!1;if(P){W=f.get(ot),W===void 0&&(W=[],f.set(ot,W));let ft=P.textures;if(W.length!==ft.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Bt=ft.length;ht<Bt;ht++)W[ht]=n.COLOR_ATTACHMENT0+ht;W.length=ft.length,K=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,K=!0);K&&n.drawBuffers(W)}function me(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let Jt={[Nn]:n.FUNC_ADD,[Sf]:n.FUNC_SUBTRACT,[wf]:n.FUNC_REVERSE_SUBTRACT};Jt[Ef]=n.MIN,Jt[Af]=n.MAX;let Me={[Tf]:n.ZERO,[Cf]:n.ONE,[Rf]:n.SRC_COLOR,[To]:n.SRC_ALPHA,[Nf]:n.SRC_ALPHA_SATURATE,[Df]:n.DST_COLOR,[If]:n.DST_ALPHA,[Pf]:n.ONE_MINUS_SRC_COLOR,[Co]:n.ONE_MINUS_SRC_ALPHA,[Uf]:n.ONE_MINUS_DST_COLOR,[Lf]:n.ONE_MINUS_DST_ALPHA,[Ff]:n.CONSTANT_COLOR,[Of]:n.ONE_MINUS_CONSTANT_COLOR,[zf]:n.CONSTANT_ALPHA,[Bf]:n.ONE_MINUS_CONSTANT_ALPHA};function U(P,ot,W,K,ft,ht,Bt,we,Be,ue){if(P===_n){v===!0&&(wt(n.BLEND),v=!1);return}if(v===!1&&(rt(n.BLEND),v=!0),P!==bf){if(P!==m||ue!==S){if((d!==Nn||M!==Nn)&&(n.blendEquation(n.FUNC_ADD),d=Nn,M=Nn),ue)switch(P){case zn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _s:n.blendFunc(n.ONE,n.ONE);break;case kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _s:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,b=null,R=null,A=null,T.set(0,0,0),I=0,m=P,S=ue}return}ft=ft||ot,ht=ht||W,Bt=Bt||K,(ot!==d||ft!==M)&&(n.blendEquationSeparate(Jt[ot],Jt[ft]),d=ot,M=ft),(W!==w||K!==b||ht!==R||Bt!==A)&&(n.blendFuncSeparate(Me[W],Me[K],Me[ht],Me[Bt]),w=W,b=K,R=ht,A=Bt),(we.equals(T)===!1||Be!==I)&&(n.blendColor(we.r,we.g,we.b,Be),T.copy(we),I=Be),m=P,S=!1}function di(P,ot){P.side===li?wt(n.CULL_FACE):rt(n.CULL_FACE);let W=P.side===Ye;ot&&(W=!W),$t(W),P.blending===zn&&P.transparent===!1?U(_n):U(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let K=P.stencilWrite;o.setTest(K),K&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(P){y!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),y=P)}function Kt(P){P!==_f?(rt(n.CULL_FACE),P!==C&&(P===Bc?n.cullFace(n.BACK):P===yf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),C=P}function Rt(P){P!==V&&(G&&n.lineWidth(P),V=P)}function xe(P,ot,W){P?(rt(n.POLYGON_OFFSET_FILL),(F!==ot||H!==W)&&(n.polygonOffset(ot,W),F=ot,H=W)):wt(n.POLYGON_OFFSET_FILL)}function Et(P){P?rt(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function E(P){P===void 0&&(P=n.TEXTURE0+Z-1),it!==P&&(n.activeTexture(P),it=P)}function x(P,ot,W){W===void 0&&(it===null?W=n.TEXTURE0+Z-1:W=it);let K=ct[W];K===void 0&&(K={type:void 0,texture:void 0},ct[W]=K),(K.type!==P||K.texture!==ot)&&(it!==W&&(n.activeTexture(W),it=W),n.bindTexture(P,ot||mt[P]),K.type=P,K.texture=ot)}function O(){let P=ct[it];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Dt(P){Ot.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Ot.copy(P))}function xt(P){q.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),q.copy(P))}function jt(P,ot){let W=c.get(ot);W===void 0&&(W=new WeakMap,c.set(ot,W));let K=W.get(P);K===void 0&&(K=n.getUniformBlockIndex(ot,P.name),W.set(P,K))}function Ht(P,ot){let K=c.get(ot).get(P);l.get(ot)!==K&&(n.uniformBlockBinding(ot,K,P.__bindingPointIndex),l.set(ot,K))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,ct={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,b=null,M=null,R=null,A=null,T=new At(0,0,0),I=0,S=!1,y=null,C=null,V=null,F=null,H=null,Ot.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:wt,bindFramebuffer:Lt,drawBuffers:Xt,useProgram:me,setBlending:U,setMaterial:di,setFlipSided:$t,setCullFace:Kt,setLineWidth:Rt,setPolygonOffset:xe,setScissorTest:Et,activeTexture:E,bindTexture:x,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:vt,texImage3D:Pt,updateUBOMapping:jt,uniformBlockBinding:Ht,texStorage2D:te,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:bt,compressedTexSubImage2D:lt,compressedTexSubImage3D:gt,scissor:Dt,viewport:xt,reset:ge}}function Oh(n,t,e,i){let s=$1(i);switch(e){case Qh:return n*t;case eu:return n*t;case iu:return n*t*2;case Yl:return n*t/s.components*s.byteLength;case Jl:return n*t/s.components*s.byteLength;case nu:return n*t*2/s.components*s.byteLength;case Zl:return n*t*2/s.components*s.byteLength;case tu:return n*t*3/s.components*s.byteLength;case Ri:return n*t*4/s.components*s.byteLength;case $l:return n*t*4/s.components*s.byteLength;case ea:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ko:case Ho:return Math.max(n,16)*Math.max(t,8)/4;case Bo:case Vo:return Math.max(n,8)*Math.max(t,8)/2;case Go:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ra:case al:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case su:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $1(n){switch(n){case sn:case $h:return{byteLength:1,components:1};case nr:case Kh:case hr:return{byteLength:2,components:1};case ql:case Xl:return{byteLength:2,components:4};case Bn:case Wl:case zi:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function K1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function g(E,x){return p?new OffscreenCanvas(E,x):sr("canvas")}function v(E,x,O){let $=1,tt=Et(E);if((tt.width>O||tt.height>O)&&($=O/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let Y=Math.floor($*tt.width),bt=Math.floor($*tt.height);u===void 0&&(u=g(Y,bt));let lt=x?g(Y,bt):u;return lt.width=Y,lt.height=bt,lt.getContext("2d").drawImage(E,0,0,Y,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+bt+")."),lt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,x,O,$,tt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=x;if(x===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),x===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),x===n.RGBA){let bt=tt?wa:ee.getTransfer($);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=bt===de?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(E,x){let O;return E?x===null||x===Bn||x===Ss?O=n.DEPTH24_STENCIL8:x===zi?O=n.DEPTH32F_STENCIL8:x===nr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bn||x===Ss?O=n.DEPTH_COMPONENT24:x===zi?O=n.DEPTH_COMPONENT32F:x===nr&&(O=n.DEPTH_COMPONENT16),O}function R(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ci&&E.minFilter!==xi?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),I(x),x.isVideoTexture&&h.delete(x)}function T(E){let x=E.target;x.removeEventListener("dispose",T),y(x)}function I(E){let x=i.get(E);if(x.__webglInit===void 0)return;let O=E.source,$=f.get(O);if($){let tt=$[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(E),Object.keys($).length===0&&f.delete(O)}i.remove(E)}function S(E){let x=i.get(E);n.deleteTexture(x.__webglTexture);let O=E.source,$=f.get(O);delete $[x.__cacheKey],a.memory.textures--}function y(E){let x=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let tt=0;tt<x.__webglFramebuffer[$].length;tt++)n.deleteFramebuffer(x.__webglFramebuffer[$][tt]);else n.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)n.deleteFramebuffer(x.__webglFramebuffer[$]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=E.textures;for(let $=0,tt=O.length;$<tt;$++){let Y=i.get(O[$]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(O[$])}i.remove(E)}let C=0;function V(){C=0}function F(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function H(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Z(E,x){let O=i.get(E);if(E.isVideoTexture&&Rt(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,E,x);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+x)}function G(E,x){let O=i.get(E);if(E.version>0&&O.__version!==E.version){q(O,E,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+x)}function j(E,x){let O=i.get(E);if(E.version>0&&O.__version!==E.version){q(O,E,x);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+x)}function k(E,x){let O=i.get(E);if(E.version>0&&O.__version!==E.version){Q(O,E,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+x)}let it={[Oo]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},ct={[ci]:n.NEAREST,[Zf]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[tn]:n.LINEAR_MIPMAP_LINEAR},dt={[td]:n.NEVER,[ad]:n.ALWAYS,[ed]:n.LESS,[ru]:n.LEQUAL,[id]:n.EQUAL,[rd]:n.GEQUAL,[nd]:n.GREATER,[sd]:n.NOTEQUAL};function Ct(E,x){if(x.type===zi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===xi||x.magFilter===Za||x.magFilter===Pr||x.magFilter===tn||x.minFilter===xi||x.minFilter===Za||x.minFilter===Pr||x.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,it[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,it[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,it[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ct[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,dt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ci||x.minFilter!==Pr&&x.minFilter!==tn||x.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ot(E,x){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let $=x.source,tt=f.get($);tt===void 0&&(tt={},f.set($,tt));let Y=H(x);if(Y!==E.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),tt[Y].usedTimes++;let bt=tt[E.__cacheKey];bt!==void 0&&(tt[E.__cacheKey].usedTimes--,bt.usedTimes===0&&S(x)),E.__cacheKey=Y,E.__webglTexture=tt[Y].texture}return O}function q(E,x,O){let $=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=n.TEXTURE_3D);let tt=Ot(E,x),Y=x.source;e.bindTexture($,E.__webglTexture,n.TEXTURE0+O);let bt=i.get(Y);if(Y.version!==bt.__version||tt===!0){e.activeTexture(n.TEXTURE0+O);let lt=ee.getPrimaries(ee.workingColorSpace),gt=x.colorSpace===ei?null:ee.getPrimaries(x.colorSpace),te=x.colorSpace===ei||lt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let nt=v(x.image,!1,s.maxTextureSize);nt=xe(x,nt);let vt=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type),Dt=b(x.internalFormat,vt,Pt,x.colorSpace,x.isVideoTexture);Ct($,x);let xt,jt=x.mipmaps,Ht=x.isVideoTexture!==!0,ge=bt.__version===void 0||tt===!0,P=Y.dataReady,ot=R(x,nt);if(x.isDepthTexture)Dt=M(x.format===ws,x.type),ge&&(Ht?e.texStorage2D(n.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,nt.width,nt.height,0,vt,Pt,null));else if(x.isDataTexture)if(jt.length>0){Ht&&ge&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,jt[0].width,jt[0].height);for(let W=0,K=jt.length;W<K;W++)xt=jt[W],Ht?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,xt.width,xt.height,vt,Pt,xt.data):e.texImage2D(n.TEXTURE_2D,W,Dt,xt.width,xt.height,0,vt,Pt,xt.data);x.generateMipmaps=!1}else Ht?(ge&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,nt.width,nt.height),P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,vt,Pt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,nt.width,nt.height,0,vt,Pt,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ht&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Dt,jt[0].width,jt[0].height,nt.depth);for(let W=0,K=jt.length;W<K;W++)if(xt=jt[W],x.format!==Ri)if(vt!==null)if(Ht){if(P)if(x.layerUpdates.size>0){let ft=Oh(xt.width,xt.height,x.format,x.type);for(let ht of x.layerUpdates){let Bt=xt.data.subarray(ht*ft/xt.data.BYTES_PER_ELEMENT,(ht+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ht,xt.width,xt.height,1,vt,Bt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,xt.width,xt.height,nt.depth,vt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Dt,xt.width,xt.height,nt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,xt.width,xt.height,nt.depth,vt,Pt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Dt,xt.width,xt.height,nt.depth,0,vt,Pt,xt.data)}else{Ht&&ge&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,jt[0].width,jt[0].height);for(let W=0,K=jt.length;W<K;W++)xt=jt[W],x.format!==Ri?vt!==null?Ht?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,xt.width,xt.height,vt,Pt,xt.data):e.texImage2D(n.TEXTURE_2D,W,Dt,xt.width,xt.height,0,vt,Pt,xt.data)}else if(x.isDataArrayTexture)if(Ht){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Dt,nt.width,nt.height,nt.depth),P)if(x.layerUpdates.size>0){let W=Oh(nt.width,nt.height,x.format,x.type);for(let K of x.layerUpdates){let ft=nt.data.subarray(K*W/nt.data.BYTES_PER_ELEMENT,(K+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,vt,Pt,ft)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Pt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,vt,Pt,nt.data);else if(x.isData3DTexture)Ht?(ge&&e.texStorage3D(n.TEXTURE_3D,ot,Dt,nt.width,nt.height,nt.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Pt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,vt,Pt,nt.data);else if(x.isFramebufferTexture){if(ge)if(Ht)e.texStorage2D(n.TEXTURE_2D,ot,Dt,nt.width,nt.height);else{let W=nt.width,K=nt.height;for(let ft=0;ft<ot;ft++)e.texImage2D(n.TEXTURE_2D,ft,Dt,W,K,0,vt,Pt,null),W>>=1,K>>=1}}else if(jt.length>0){if(Ht&&ge){let W=Et(jt[0]);e.texStorage2D(n.TEXTURE_2D,ot,Dt,W.width,W.height)}for(let W=0,K=jt.length;W<K;W++)xt=jt[W],Ht?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,vt,Pt,xt):e.texImage2D(n.TEXTURE_2D,W,Dt,vt,Pt,xt);x.generateMipmaps=!1}else if(Ht){if(ge){let W=Et(nt);e.texStorage2D(n.TEXTURE_2D,ot,Dt,W.width,W.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Pt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Dt,vt,Pt,nt);m(x)&&d($),bt.__version=Y.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Q(E,x,O){if(x.image.length!==6)return;let $=Ot(E,x),tt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);let Y=i.get(tt);if(tt.version!==Y.__version||$===!0){e.activeTexture(n.TEXTURE0+O);let bt=ee.getPrimaries(ee.workingColorSpace),lt=x.colorSpace===ei?null:ee.getPrimaries(x.colorSpace),gt=x.colorSpace===ei||bt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let te=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,vt=[];for(let K=0;K<6;K++)!te&&!nt?vt[K]=v(x.image[K],!0,s.maxCubemapSize):vt[K]=nt?x.image[K].image:x.image[K],vt[K]=xe(x,vt[K]);let Pt=vt[0],Dt=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),jt=b(x.internalFormat,Dt,xt,x.colorSpace),Ht=x.isVideoTexture!==!0,ge=Y.__version===void 0||$===!0,P=tt.dataReady,ot=R(x,Pt);Ct(n.TEXTURE_CUBE_MAP,x);let W;if(te){Ht&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,jt,Pt.width,Pt.height);for(let K=0;K<6;K++){W=vt[K].mipmaps;for(let ft=0;ft<W.length;ft++){let ht=W[ft];x.format!==Ri?Dt!==null?Ht?P&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ht.width,ht.height,Dt,ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,jt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ht.width,ht.height,Dt,xt,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,jt,ht.width,ht.height,0,Dt,xt,ht.data)}}}else{if(W=x.mipmaps,Ht&&ge){W.length>0&&ot++;let K=Et(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,jt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,vt[K].width,vt[K].height,Dt,xt,vt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,jt,vt[K].width,vt[K].height,0,Dt,xt,vt[K].data);for(let ft=0;ft<W.length;ft++){let Bt=W[ft].image[K].image;Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Bt.width,Bt.height,Dt,xt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,jt,Bt.width,Bt.height,0,Dt,xt,Bt.data)}}else{Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,xt,vt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,jt,Dt,xt,vt[K]);for(let ft=0;ft<W.length;ft++){let ht=W[ft];Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Dt,xt,ht.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,jt,Dt,xt,ht.image[K])}}}m(x)&&d(n.TEXTURE_CUBE_MAP),Y.__version=tt.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function mt(E,x,O,$,tt,Y){let bt=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),gt=b(O.internalFormat,bt,lt,O.colorSpace),te=i.get(x),nt=i.get(O);if(nt.__renderTarget=x,!te.__hasExternalTextures){let vt=Math.max(1,x.width>>Y),Pt=Math.max(1,x.height>>Y);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,gt,vt,Pt,x.depth,0,bt,lt,null):e.texImage2D(tt,Y,gt,vt,Pt,0,bt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Kt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,tt,nt.__webglTexture,0,$t(x)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,tt,nt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(E,x,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){let $=x.depthTexture,tt=$&&$.isDepthTexture?$.type:null,Y=M(x.stencilBuffer,tt),bt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=$t(x);Kt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Y,x.width,x.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,E)}else{let $=x.textures;for(let tt=0;tt<$.length;tt++){let Y=$[tt],bt=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),gt=b(Y.internalFormat,bt,lt,Y.colorSpace),te=$t(x);O&&Kt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,gt,x.width,x.height):Kt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,gt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,gt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let tt=$.__webglTexture,Y=$t(x);if(x.depthTexture.format===gs)Kt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(x.depthTexture.format===ws)Kt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Lt(E){let x=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=$}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");wt(x.__webglFramebuffer,E)}else if(O){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=n.createRenderbuffer(),rt(x.__webglDepthbuffer[$],E,!1);else{let tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),rt(x.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(E,x,O){let $=i.get(E);x!==void 0&&mt($.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Lt(E)}function me(E){let x=E.texture,O=i.get(E),$=i.get(x);E.addEventListener("dispose",T);let tt=E.textures,Y=E.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=x.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let gt=0;gt<x.mipmaps.length;gt++)O.__webglFramebuffer[lt][gt]=n.createFramebuffer()}else O.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)O.__webglFramebuffer[lt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(bt)for(let lt=0,gt=tt.length;lt<gt;lt++){let te=i.get(tt[lt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Kt(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let gt=tt[lt];O.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);let te=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),vt=b(gt.internalFormat,te,nt,gt.colorSpace,E.isXRRenderTarget===!0),Pt=$t(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,vt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)mt(O.__webglFramebuffer[lt][gt],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else mt(O.__webglFramebuffer[lt],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let lt=0,gt=tt.length;lt<gt;lt++){let te=tt[lt],nt=i.get(te);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),Ct(n.TEXTURE_2D,te),mt(O.__webglFramebuffer,E,te,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),m(te)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(lt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Ct(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)mt(O.__webglFramebuffer[gt],E,x,n.COLOR_ATTACHMENT0,lt,gt);else mt(O.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,lt,0);m(x)&&d(lt),e.unbindTexture()}E.depthBuffer&&Lt(E)}function Jt(E){let x=E.textures;for(let O=0,$=x.length;O<$;O++){let tt=x[O];if(m(tt)){let Y=w(E),bt=i.get(tt).__webglTexture;e.bindTexture(Y,bt),d(Y),e.unbindTexture()}}}let Me=[],U=[];function di(E){if(E.samples>0){if(Kt(E)===!1){let x=E.textures,O=E.width,$=E.height,tt=n.COLOR_BUFFER_BIT,Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(E),lt=x.length>1;if(lt)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);let te=i.get(x[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,O,$,0,0,O,$,tt,n.NEAREST),l===!0&&(Me.length=0,U.length=0,Me.push(n.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Me.push(Y),U.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[gt]);let te=i.get(x[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function $t(E){return Math.min(s.maxSamples,E.samples)}function Kt(E){let x=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Rt(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function xe(E,x){let O=E.colorSpace,$=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Cs&&O!==ei&&(ee.getTransfer(O)===de?($!==Ri||tt!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Et(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=Xt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=di,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Kt}function j1(n,t){function e(i,s=ei){let r,a=ee.getTransfer(s);if(i===sn)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return n.BYTE;if(i===Kh)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===Bn)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===hr)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===tu)return n.RGB;if(i===Ri)return n.RGBA;if(i===eu)return n.LUMINANCE;if(i===iu)return n.LUMINANCE_ALPHA;if(i===gs)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===Yl)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===nu)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===ea||i===ia||i===na||i===sa)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bo||i===ko||i===Vo||i===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Go||i===Wo||i===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Go||i===Wo)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xo||i===Yo||i===Jo||i===Zo||i===$o||i===Ko||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$o)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ko)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ra||i===al||i===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ra)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Tl=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Te=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q1={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new se({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends Mn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new Cl,m=e.getContextAttributes(),d=null,w=null,b=[],M=[],R=new ae,A=null,T=new Fe;T.viewport=new Se;let I=new Fe;I.viewport=new Se;let S=[T,I],y=new Tl,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=b[q];return Q===void 0&&(Q=new er,b[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=b[q];return Q===void 0&&(Q=new er,b[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=b[q];return Q===void 0&&(Q=new er,b[q]=Q),Q.getHandSpace()};function F(q){let Q=M.indexOf(q.inputSource);if(Q===-1)return;let mt=b[Q];mt!==void 0&&(mt.update(q.inputSource,q.frame,c||a),mt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<b.length;q++){let Q=M[q];Q!==null&&(M[q]=null,b[q].disconnect(Q))}C=null,V=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=function(q){return J(this,null,function*(){if(s=q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&(yield e.makeXRCompatible()),A=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new rn(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,mt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?ws:gs,mt=m.stencil?Ss:Bn);let wt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new rn(f.textureWidth,f.textureHeight,{format:Ri,type:sn,depthTexture:new va(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=yield s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}})},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(q){for(let Q=0;Q<q.removed.length;Q++){let mt=q.removed[Q],rt=M.indexOf(mt);rt>=0&&(M[rt]=null,b[rt].disconnect(mt))}for(let Q=0;Q<q.added.length;Q++){let mt=q.added[Q],rt=M.indexOf(mt);if(rt===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=M.length){M.push(mt),rt=Lt;break}else if(M[Lt]===null){M[Lt]=mt,rt=Lt;break}if(rt===-1)break}let wt=b[rt];wt&&wt.connect(mt)}}let G=new N,j=new N;function k(q,Q,mt){G.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(mt.matrixWorld);let rt=G.distanceTo(j),wt=Q.projectionMatrix.elements,Lt=mt.projectionMatrix.elements,Xt=wt[14]/(wt[10]-1),me=wt[14]/(wt[10]+1),Jt=(wt[9]+1)/wt[5],Me=(wt[9]-1)/wt[5],U=(wt[8]-1)/wt[0],di=(Lt[8]+1)/Lt[0],$t=Xt*U,Kt=Xt*di,Rt=rt/(-U+di),xe=Rt*-U;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(xe),q.translateZ(Rt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),wt[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Et=Xt+Rt,E=me+Rt,x=$t-xe,O=Kt+(rt-xe),$=Jt*me/E*Et,tt=Me*me/E*Et;q.projectionMatrix.makePerspective(x,O,$,tt,Et,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,mt=q.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(mt=v.depthFar)),y.near=I.near=T.near=Q,y.far=I.far=T.far=mt,(C!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,V=y.far),T.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,y.layers.mask=T.layers.mask|I.layers.mask;let rt=q.parent,wt=y.cameras;it(y,rt);for(let Lt=0;Lt<wt.length;Lt++)it(wt[Lt],rt);wt.length===2?k(y,T,I):y.projectionMatrix.copy(T.projectionMatrix),ct(q,y,rt)};function ct(q,Q,mt){mt===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=fl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let dt=null;function Ct(q,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let rt=!1;mt.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Lt=0;Lt<mt.length;Lt++){let Xt=mt[Lt],me=null;if(p!==null)me=p.getViewport(Xt);else{let Me=u.getViewSubImage(f,Xt);me=Me.viewport,Lt===0&&(t.setRenderTargetTextures(w,Me.colorTexture,f.ignoreDepthValues?void 0:Me.depthStencilTexture),t.setRenderTarget(w))}let Jt=S[Lt];Jt===void 0&&(Jt=new Fe,Jt.layers.enable(Lt),Jt.viewport=new Se,S[Lt]=Jt),Jt.matrix.fromArray(Xt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Xt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(me.x,me.y,me.width,me.height),Lt===0&&(y.matrix.copy(Jt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(Jt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Lt=u.getDepthInformation(mt[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,s.renderState)}}for(let mt=0;mt<b.length;mt++){let rt=M[mt],wt=b[mt];rt!==null&&wt!==void 0&&wt.update(rt,Q,c||a)}dt&&dt(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Ot=new cu;Ot.setAnimationLoop(Ct),this.setAnimationLoop=function(q){dt=q},this.dispose=function(){}}},Dn=new on,ig=new pe;function ng(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,lu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ye&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ye&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,Dn.copy(M),Dn.x*=-1,Dn.y*=-1,Dn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Dn.y*=-1,Dn.z*=-1),m.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(Dn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sg(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let M=b.program;i.uniformBlockBinding(w,M)}function c(w,b){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let R=b.program;i.updateUBOMapping(w,R);let A=t.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function h(w){let b=u();w.__bindingPointIndex=b;let M=n.createBuffer(),R=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],M=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,T=M.length;A<T;A++){let I=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,y=I.length;S<y;S++){let C=I[S];if(p(C,A,S,R)===!0){let V=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],H=0;for(let Z=0;Z<F.length;Z++){let G=F[Z],j=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,V+H,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,b,M,R){let A=w.value,T=b+"_"+M;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{let I=R[T];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return R[T]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(w){let b=w.uniforms,M=0,R=16;for(let T=0,I=b.length;T<I;T++){let S=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,C=S.length;y<C;y++){let V=S[y],F=Array.isArray(V.value)?V.value:[V.value];for(let H=0,Z=F.length;H<Z;H++){let G=F[H],j=v(G),k=M%R,it=k%j.boundary,ct=k+it;M+=it,ct!==0&&R-ct<j.storage&&(M+=R-ct),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=j.storage}}}let A=M%R;return A>0&&(M+=R-A),w.__size=M,w.__cache={},this}function v(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var or=class{constructor(t={}){let{canvas:e=ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vi,this.toneMapping=yn,this.toneMappingExposure=1;let M=this,R=!1,A=0,T=0,I=null,S=-1,y=null,C=new Se,V=new Se,F=null,H=new At(0),Z=0,G=e.width,j=e.height,k=1,it=null,ct=null,dt=new Se(0,0,G,j),Ct=new Se(0,0,G,j),Ot=!1,q=new ma,Q=!1,mt=!1,rt=new pe,wt=new pe,Lt=new N,Xt=new Se,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Me(){return I===null?k:1}let U=i;function di(_,L){return e.getContext(_,L)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),U===null){let L="webgl2";if(U=di(L,_),U===null)throw di(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let $t,Kt,Rt,xe,Et,E,x,O,$,tt,Y,bt,lt,gt,te,nt,vt,Pt,Dt,xt,jt,Ht,ge,P;function ot(){$t=new y0(U),$t.init(),Ht=new j1(U,$t),Kt=new p0(U,$t,t,Ht),Rt=new Z1(U,$t),Kt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),xe=new S0(U),Et=new F1,E=new K1(U,$t,Rt,Et,Kt,Ht,xe),x=new g0(M),O=new _0(M),$=new Pd(U),ge=new f0(U,$),tt=new M0(U,$,xe,ge),Y=new E0(U,tt,$,xe),Dt=new w0(U,Kt,E),nt=new m0(Et),bt=new N1(M,x,O,$t,Kt,ge,nt),lt=new ng(M,Et),gt=new z1,te=new W1($t),Pt=new u0(M,x,O,Rt,Y,p,l),vt=new Y1(M,Y,Kt),P=new sg(U,xe,Kt,Rt),xt=new d0(U,$t,xe),jt=new b0(U,$t,xe),xe.programs=bt.programs,M.capabilities=Kt,M.extensions=$t,M.properties=Et,M.renderLists=gt,M.shadowMap=vt,M.state=Rt,M.info=xe}ot();let W=new Rl(M,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let _=$t.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=$t.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(_){_!==void 0&&(k=_,this.setSize(G,j,!1))},this.getSize=function(_){return _.set(G,j)},this.setSize=function(_,L,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,j=L,e.width=Math.floor(_*k),e.height=Math.floor(L*k),z===!0&&(e.style.width=_+"px",e.style.height=L+"px"),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(G*k,j*k).floor()},this.setDrawingBufferSize=function(_,L,z){G=_,j=L,k=z,e.width=Math.floor(_*z),e.height=Math.floor(L*z),this.setViewport(0,0,_,L)},this.getCurrentViewport=function(_){return _.copy(C)},this.getViewport=function(_){return _.copy(dt)},this.setViewport=function(_,L,z,B){_.isVector4?dt.set(_.x,_.y,_.z,_.w):dt.set(_,L,z,B),Rt.viewport(C.copy(dt).multiplyScalar(k).round())},this.getScissor=function(_){return _.copy(Ct)},this.setScissor=function(_,L,z,B){_.isVector4?Ct.set(_.x,_.y,_.z,_.w):Ct.set(_,L,z,B),Rt.scissor(V.copy(Ct).multiplyScalar(k).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(_){Rt.setScissorTest(Ot=_)},this.setOpaqueSort=function(_){it=_},this.setTransparentSort=function(_){ct=_},this.getClearColor=function(_){return _.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(_=!0,L=!0,z=!0){let B=0;if(_){let D=!1;if(I!==null){let st=I.texture.format;D=st===$l||st===Zl||st===Jl}if(D){let st=I.texture.type,ut=st===sn||st===Bn||st===nr||st===Ss||st===ql||st===Xl,_t=Pt.getClearColor(),yt=Pt.getClearAlpha(),Nt=_t.r,kt=_t.g,Mt=_t.b;ut?(g[0]=Nt,g[1]=kt,g[2]=Mt,g[3]=yt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Nt,v[1]=kt,v[2]=Mt,v[3]=yt,U.clearBufferiv(U.COLOR,0,v))}else B|=U.COLOR_BUFFER_BIT}L&&(B|=U.DEPTH_BUFFER_BIT),z&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),gt.dispose(),te.dispose(),Et.dispose(),x.dispose(),O.dispose(),Y.dispose(),ge.dispose(),P.dispose(),bt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ac),W.removeEventListener("sessionend",Tc),En.stop()};function K(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let _=xe.autoReset,L=vt.enabled,z=vt.autoUpdate,B=vt.needsUpdate,D=vt.type;ot(),xe.autoReset=_,vt.enabled=L,vt.autoUpdate=z,vt.needsUpdate=B,vt.type=D}function ht(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Bt(_){let L=_.target;L.removeEventListener("dispose",Bt),we(L)}function we(_){Be(_),Et.remove(_)}function Be(_){let L=Et.get(_).programs;L!==void 0&&(L.forEach(function(z){bt.releaseProgram(z)}),_.isShaderMaterial&&bt.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,z,B,D,st){L===null&&(L=me);let ut=D.isMesh&&D.matrixWorld.determinant()<0,_t=rf(_,L,z,B,D);Rt.setMaterial(B,ut);let yt=z.index,Nt=1;if(B.wireframe===!0){if(yt=tt.getWireframeAttribute(z),yt===void 0)return;Nt=2}let kt=z.drawRange,Mt=z.attributes.position,ie=kt.start*Nt,ve=(kt.start+kt.count)*Nt;st!==null&&(ie=Math.max(ie,st.start*Nt),ve=Math.min(ve,(st.start+st.count)*Nt)),yt!==null?(ie=Math.max(ie,0),ve=Math.min(ve,yt.count)):Mt!=null&&(ie=Math.max(ie,0),ve=Math.min(ve,Mt.count));let _e=ve-ie;if(_e<0||_e===1/0)return;ge.setup(D,B,_t,z,yt);let Ke,ce=xt;if(yt!==null&&(Ke=$.get(yt),ce=jt,ce.setIndex(Ke)),D.isMesh)B.wireframe===!0?(Rt.setLineWidth(B.wireframeLinewidth*Me()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(D.isLine){let St=B.linewidth;St===void 0&&(St=1),Rt.setLineWidth(St*Me()),D.isLineSegments?ce.setMode(U.LINES):D.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else D.isPoints?ce.setMode(U.POINTS):D.isSprite&&ce.setMode(U.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ce.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))ce.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let St=D._multiDrawStarts,Xi=D._multiDrawCounts,he=D._multiDrawCount,wi=yt?$.get(yt).bytesPerElement:1,Qn=Et.get(B).currentProgram.getUniforms();for(let si=0;si<he;si++)Qn.setValue(U,"_gl_DrawID",si),ce.render(St[si]/wi,Xi[si])}else if(D.isInstancedMesh)ce.renderInstances(ie,_e,D.count);else if(z.isInstancedBufferGeometry){let St=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Xi=Math.min(z.instanceCount,St);ce.renderInstances(ie,_e,Xi)}else ce.render(ie,_e)};function ue(_,L,z){_.transparent===!0&&_.side===li&&_.forceSinglePass===!1?(_.side=Ye,_.needsUpdate=!0,Ar(_,L,z),_.side=hi,_.needsUpdate=!0,Ar(_,L,z),_.side=li):Ar(_,L,z)}this.compile=function(_,L,z=null){z===null&&(z=_),d=te.get(z),d.init(L),b.push(d),z.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),_!==z&&_.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();let B=new Set;return _.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let st=D.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){let _t=st[ut];ue(_t,z,D),B.add(_t)}else ue(st,z,D),B.add(st)}),b.pop(),d=null,B},this.compileAsync=function(_,L,z=null){let B=this.compile(_,L,z);return new Promise(D=>{function st(){if(B.forEach(function(ut){Et.get(ut).currentProgram.isReady()&&B.delete(ut)}),B.size===0){D(_);return}setTimeout(st,10)}$t.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Si=null;function qi(_){Si&&Si(_)}function Ac(){En.stop()}function Tc(){En.start()}let En=new cu;En.setAnimationLoop(qi),typeof self!="undefined"&&En.setContext(self),this.setAnimationLoop=function(_){Si=_,W.setAnimationLoop(_),_===null?En.stop():En.start()},W.addEventListener("sessionstart",Ac),W.addEventListener("sessionend",Tc),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(L),L=W.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,L,I),d=te.get(_,b.length),d.init(L),b.push(d),wt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(wt),mt=this.localClippingEnabled,Q=nt.init(this.clippingPlanes,mt),m=gt.get(_,w.length),m.init(),w.push(m),W.enabled===!0&&W.isPresenting===!0){let st=M.xr.getDepthSensingMesh();st!==null&&Wa(st,L,-1/0,M.sortObjects)}Wa(_,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(it,ct),Jt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Jt&&Pt.addToRenderList(m,_),this.info.render.frame++,Q===!0&&nt.beginShadows();let z=d.state.shadowsArray;vt.render(z,_,L),Q===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,D=m.transmissive;if(d.setupLights(),L.isArrayCamera){let st=L.cameras;if(D.length>0)for(let ut=0,_t=st.length;ut<_t;ut++){let yt=st[ut];Rc(B,D,_,yt)}Jt&&Pt.render(_);for(let ut=0,_t=st.length;ut<_t;ut++){let yt=st[ut];Cc(m,_,yt,yt.viewport)}}else D.length>0&&Rc(B,D,_,L),Jt&&Pt.render(_),Cc(m,_,L);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),_.isScene===!0&&_.onAfterRender(M,_,L),ge.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],Q===!0&&nt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Wa(_,L,z,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||q.intersectsSprite(_)){B&&Xt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(wt);let ut=Y.update(_),_t=_.material;_t.visible&&m.push(_,ut,_t,z,Xt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||q.intersectsObject(_))){let ut=Y.update(_),_t=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Xt.copy(_.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Xt.copy(ut.boundingSphere.center)),Xt.applyMatrix4(_.matrixWorld).applyMatrix4(wt)),Array.isArray(_t)){let yt=ut.groups;for(let Nt=0,kt=yt.length;Nt<kt;Nt++){let Mt=yt[Nt],ie=_t[Mt.materialIndex];ie&&ie.visible&&m.push(_,ut,ie,z,Xt.z,Mt)}}else _t.visible&&m.push(_,ut,_t,z,Xt.z,null)}}let st=_.children;for(let ut=0,_t=st.length;ut<_t;ut++)Wa(st[ut],L,z,B)}function Cc(_,L,z,B){let D=_.opaque,st=_.transmissive,ut=_.transparent;d.setupLightsView(z),Q===!0&&nt.setGlobalState(M.clippingPlanes,z),B&&Rt.viewport(C.copy(B)),D.length>0&&Er(D,L,z),st.length>0&&Er(st,L,z),ut.length>0&&Er(ut,L,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Rc(_,L,z,B){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new rn(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?hr:sn,minFilter:tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let st=d.state.transmissionRenderTarget[B.id],ut=B.viewport||C;st.setSize(ut.z,ut.w);let _t=M.getRenderTarget();M.setRenderTarget(st),M.getClearColor(H),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Jt&&Pt.render(z);let yt=M.toneMapping;M.toneMapping=yn;let Nt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),Q===!0&&nt.setGlobalState(M.clippingPlanes,B),Er(_,z,B),E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st),$t.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Mt=0,ie=L.length;Mt<ie;Mt++){let ve=L[Mt],_e=ve.object,Ke=ve.geometry,ce=ve.material,St=ve.group;if(ce.side===li&&_e.layers.test(B.layers)){let Xi=ce.side;ce.side=Ye,ce.needsUpdate=!0,Pc(_e,z,B,Ke,ce,St),ce.side=Xi,ce.needsUpdate=!0,kt=!0}}kt===!0&&(E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st))}M.setRenderTarget(_t),M.setClearColor(H,Z),Nt!==void 0&&(B.viewport=Nt),M.toneMapping=yt}function Er(_,L,z){let B=L.isScene===!0?L.overrideMaterial:null;for(let D=0,st=_.length;D<st;D++){let ut=_[D],_t=ut.object,yt=ut.geometry,Nt=B===null?ut.material:B,kt=ut.group;_t.layers.test(z.layers)&&Pc(_t,L,z,yt,Nt,kt)}}function Pc(_,L,z,B,D,st){_.onBeforeRender(M,L,z,B,D,st),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),D.onBeforeRender(M,L,z,B,_,st),D.transparent===!0&&D.side===li&&D.forceSinglePass===!1?(D.side=Ye,D.needsUpdate=!0,M.renderBufferDirect(z,L,B,D,_,st),D.side=hi,D.needsUpdate=!0,M.renderBufferDirect(z,L,B,D,_,st),D.side=li):M.renderBufferDirect(z,L,B,D,_,st),_.onAfterRender(M,L,z,B,D,st)}function Ar(_,L,z){L.isScene!==!0&&(L=me);let B=Et.get(_),D=d.state.lights,st=d.state.shadowsArray,ut=D.state.version,_t=bt.getParameters(_,D.state,st,L,z),yt=bt.getProgramCacheKey(_t),Nt=B.programs;B.environment=_.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(_.isMeshStandardMaterial?O:x).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Nt===void 0&&(_.addEventListener("dispose",Bt),Nt=new Map,B.programs=Nt);let kt=Nt.get(yt);if(kt!==void 0){if(B.currentProgram===kt&&B.lightsStateVersion===ut)return Lc(_,_t),kt}else _t.uniforms=bt.getUniforms(_),_.onBeforeCompile(_t,M),kt=bt.acquireProgram(_t,yt),Nt.set(yt,kt),B.uniforms=_t.uniforms;let Mt=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),Lc(_,_t),B.needsLights=of(_),B.lightsStateVersion=ut,B.needsLights&&(Mt.ambientLightColor.value=D.state.ambient,Mt.lightProbe.value=D.state.probe,Mt.directionalLights.value=D.state.directional,Mt.directionalLightShadows.value=D.state.directionalShadow,Mt.spotLights.value=D.state.spot,Mt.spotLightShadows.value=D.state.spotShadow,Mt.rectAreaLights.value=D.state.rectArea,Mt.ltc_1.value=D.state.rectAreaLTC1,Mt.ltc_2.value=D.state.rectAreaLTC2,Mt.pointLights.value=D.state.point,Mt.pointLightShadows.value=D.state.pointShadow,Mt.hemisphereLights.value=D.state.hemi,Mt.directionalShadowMap.value=D.state.directionalShadowMap,Mt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Mt.spotShadowMap.value=D.state.spotShadowMap,Mt.spotLightMatrix.value=D.state.spotLightMatrix,Mt.spotLightMap.value=D.state.spotLightMap,Mt.pointShadowMap.value=D.state.pointShadowMap,Mt.pointShadowMatrix.value=D.state.pointShadowMatrix),B.currentProgram=kt,B.uniformsList=null,kt}function Ic(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=xs.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Lc(_,L){let z=Et.get(_);z.outputColorSpace=L.outputColorSpace,z.batching=L.batching,z.batchingColor=L.batchingColor,z.instancing=L.instancing,z.instancingColor=L.instancingColor,z.instancingMorph=L.instancingMorph,z.skinning=L.skinning,z.morphTargets=L.morphTargets,z.morphNormals=L.morphNormals,z.morphColors=L.morphColors,z.morphTargetsCount=L.morphTargetsCount,z.numClippingPlanes=L.numClippingPlanes,z.numIntersection=L.numClipIntersection,z.vertexAlphas=L.vertexAlphas,z.vertexTangents=L.vertexTangents,z.toneMapping=L.toneMapping}function rf(_,L,z,B,D){L.isScene!==!0&&(L=me),E.resetTextureUnits();let st=L.fog,ut=B.isMeshStandardMaterial?L.environment:null,_t=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Cs,yt=(B.isMeshStandardMaterial?O:x).get(B.envMap||ut),Nt=B.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,kt=!!z.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Mt=!!z.morphAttributes.position,ie=!!z.morphAttributes.normal,ve=!!z.morphAttributes.color,_e=yn;B.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_e=M.toneMapping);let Ke=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ce=Ke!==void 0?Ke.length:0,St=Et.get(B),Xi=d.state.lights;if(Q===!0&&(mt===!0||_!==y)){let pi=_===y&&B.id===S;nt.setState(B,_,pi)}let he=!1;B.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Xi.state.version||St.outputColorSpace!==_t||D.isBatchedMesh&&St.batching===!1||!D.isBatchedMesh&&St.batching===!0||D.isBatchedMesh&&St.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&St.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&St.instancing===!1||!D.isInstancedMesh&&St.instancing===!0||D.isSkinnedMesh&&St.skinning===!1||!D.isSkinnedMesh&&St.skinning===!0||D.isInstancedMesh&&St.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&St.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&St.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&St.instancingMorph===!1&&D.morphTexture!==null||St.envMap!==yt||B.fog===!0&&St.fog!==st||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==nt.numPlanes||St.numIntersection!==nt.numIntersection)||St.vertexAlphas!==Nt||St.vertexTangents!==kt||St.morphTargets!==Mt||St.morphNormals!==ie||St.morphColors!==ve||St.toneMapping!==_e||St.morphTargetsCount!==ce)&&(he=!0):(he=!0,St.__version=B.version);let wi=St.currentProgram;he===!0&&(wi=Ar(B,L,D));let Qn=!1,si=!1,ks=!1,ye=wi.getUniforms(),Fi=St.uniforms;if(Rt.useProgram(wi.program)&&(Qn=!0,si=!0,ks=!0),B.id!==S&&(S=B.id,si=!0),Qn||y!==_){Rt.buffers.depth.getReversed()?(rt.copy(_.projectionMatrix),hd(rt),ud(rt),ye.setValue(U,"projectionMatrix",rt)):ye.setValue(U,"projectionMatrix",_.projectionMatrix),ye.setValue(U,"viewMatrix",_.matrixWorldInverse);let un=ye.map.cameraPosition;un!==void 0&&un.setValue(U,Lt.setFromMatrixPosition(_.matrixWorld)),Kt.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ye.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,si=!0,ks=!0)}if(D.isSkinnedMesh){ye.setOptional(U,D,"bindMatrix"),ye.setOptional(U,D,"bindMatrixInverse");let pi=D.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),ye.setValue(U,"boneTexture",pi.boneTexture,E))}D.isBatchedMesh&&(ye.setOptional(U,D,"batchingTexture"),ye.setValue(U,"batchingTexture",D._matricesTexture,E),ye.setOptional(U,D,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",D._indirectTexture,E),ye.setOptional(U,D,"batchingColorTexture"),D._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",D._colorsTexture,E));let Vs=z.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Dt.update(D,z,wi),(si||St.receiveShadow!==D.receiveShadow)&&(St.receiveShadow=D.receiveShadow,ye.setValue(U,"receiveShadow",D.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Fi.envMap.value=yt,Fi.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(Fi.envMapIntensity.value=L.environmentIntensity),si&&(ye.setValue(U,"toneMappingExposure",M.toneMappingExposure),St.needsLights&&af(Fi,ks),st&&B.fog===!0&&lt.refreshFogUniforms(Fi,st),lt.refreshMaterialUniforms(Fi,B,k,j,d.state.transmissionRenderTarget[_.id]),xs.upload(U,Ic(St),Fi,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(xs.upload(U,Ic(St),Fi,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ye.setValue(U,"center",D.center),ye.setValue(U,"modelViewMatrix",D.modelViewMatrix),ye.setValue(U,"normalMatrix",D.normalMatrix),ye.setValue(U,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let pi=B.uniformsGroups;for(let un=0,fn=pi.length;un<fn;un++){let Dc=pi[un];P.update(Dc,wi),P.bind(Dc,wi)}}return wi}function af(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function of(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(_,L,z){Et.get(_.texture).__webglTexture=L,Et.get(_.depthTexture).__webglTexture=z;let B=Et.get(_);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=z===void 0,B.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,L){let z=Et.get(_);z.__webglFramebuffer=L,z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,z=0){I=_,A=L,T=z;let B=!0,D=null,st=!1,ut=!1;if(_){let yt=Et.get(_);if(yt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(U.FRAMEBUFFER,null),B=!1;else if(yt.__webglFramebuffer===void 0)E.setupRenderTarget(_);else if(yt.__hasExternalTextures)E.rebindTextures(_,Et.get(_.texture).__webglTexture,Et.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Mt=_.depthTexture;if(yt.__boundDepthTexture!==Mt){if(Mt!==null&&Et.has(Mt)&&(_.width!==Mt.image.width||_.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(_)}}let Nt=_.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ut=!0);let kt=Et.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(kt[L])?D=kt[L][z]:D=kt[L],st=!0):_.samples>0&&E.useMultisampledRTT(_)===!1?D=Et.get(_).__webglMultisampledFramebuffer:Array.isArray(kt)?D=kt[z]:D=kt,C.copy(_.viewport),V.copy(_.scissor),F=_.scissorTest}else C.copy(dt).multiplyScalar(k).floor(),V.copy(Ct).multiplyScalar(k).floor(),F=Ot;if(Rt.bindFramebuffer(U.FRAMEBUFFER,D)&&B&&Rt.drawBuffers(_,D),Rt.viewport(C),Rt.scissor(V),Rt.setScissorTest(F),st){let yt=Et.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,yt.__webglTexture,z)}else if(ut){let yt=Et.get(_.texture),Nt=L||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,z||0,Nt)}S=-1},this.readRenderTargetPixels=function(_,L,z,B,D,st,ut){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Et.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){Rt.bindFramebuffer(U.FRAMEBUFFER,_t);try{let yt=_.texture,Nt=yt.format,kt=yt.type;if(!Kt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&z>=0&&z<=_.height-D&&U.readPixels(L,z,B,D,Ht.convert(Nt),Ht.convert(kt),st)}finally{let yt=I!==null?Et.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=function(_,L,z,B,D,st,ut){return J(this,null,function*(){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Et.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){let yt=_.texture,Nt=yt.format,kt=yt.type;if(!Kt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=_.width-B&&z>=0&&z<=_.height-D){Rt.bindFramebuffer(U.FRAMEBUFFER,_t);let Mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.bufferData(U.PIXEL_PACK_BUFFER,st.byteLength,U.STREAM_READ),U.readPixels(L,z,B,D,Ht.convert(Nt),Ht.convert(kt),0);let ie=I!==null?Et.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,ie);let ve=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),yield cd(U,ve,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,st),U.deleteBuffer(Mt),U.deleteSync(ve),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}})},this.copyFramebufferToTexture=function(_,L=null,z=0){_.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,_=arguments[1]);let B=Math.pow(2,-z),D=Math.floor(_.image.width*B),st=Math.floor(_.image.height*B),ut=L!==null?L.x:0,_t=L!==null?L.y:0;E.setTexture2D(_,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,ut,_t,D,st),Rt.unbindTexture()},this.copyTextureToTexture=function(_,L,z=null,B=null,D=0){_.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,_=arguments[1],L=arguments[2],D=arguments[3]||0,z=null);let st,ut,_t,yt,Nt,kt,Mt,ie,ve,_e=_.isCompressedTexture?_.mipmaps[D]:_.image;z!==null?(st=z.max.x-z.min.x,ut=z.max.y-z.min.y,_t=z.isBox3?z.max.z-z.min.z:1,yt=z.min.x,Nt=z.min.y,kt=z.isBox3?z.min.z:0):(st=_e.width,ut=_e.height,_t=_e.depth||1,yt=0,Nt=0,kt=0),B!==null?(Mt=B.x,ie=B.y,ve=B.z):(Mt=0,ie=0,ve=0);let Ke=Ht.convert(L.format),ce=Ht.convert(L.type),St;L.isData3DTexture?(E.setTexture3D(L,0),St=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(E.setTexture2DArray(L,0),St=U.TEXTURE_2D_ARRAY):(E.setTexture2D(L,0),St=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Xi=U.getParameter(U.UNPACK_ROW_LENGTH),he=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wi=U.getParameter(U.UNPACK_SKIP_PIXELS),Qn=U.getParameter(U.UNPACK_SKIP_ROWS),si=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,yt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);let ks=_.isDataArrayTexture||_.isData3DTexture,ye=L.isDataArrayTexture||L.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let Fi=Et.get(_),Vs=Et.get(L),pi=Et.get(Fi.__renderTarget),un=Et.get(Vs.__renderTarget);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,pi.__webglFramebuffer),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let fn=0;fn<_t;fn++)ks&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(_).__webglTexture,D,kt+fn),_.isDepthTexture?(ye&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(L).__webglTexture,D,ve+fn),U.blitFramebuffer(yt,Nt,st,ut,Mt,ie,st,ut,U.DEPTH_BUFFER_BIT,U.NEAREST)):ye?U.copyTexSubImage3D(St,D,Mt,ie,ve+fn,yt,Nt,st,ut):U.copyTexSubImage2D(St,D,Mt,ie,ve+fn,yt,Nt,st,ut);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ye?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(St,D,Mt,ie,ve,st,ut,_t,Ke,ce,_e.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(St,D,Mt,ie,ve,st,ut,_t,Ke,_e.data):U.texSubImage3D(St,D,Mt,ie,ve,st,ut,_t,Ke,ce,_e):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,D,Mt,ie,st,ut,Ke,ce,_e.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,D,Mt,ie,_e.width,_e.height,Ke,_e.data):U.texSubImage2D(U.TEXTURE_2D,D,Mt,ie,st,ut,Ke,ce,_e);U.pixelStorei(U.UNPACK_ROW_LENGTH,Xi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,si),D===0&&L.generateMipmaps&&U.generateMipmap(St),Rt.unbindTexture()},this.copyTextureToTexture3D=function(_,L,z=null,B=null,D=0){return _.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,B=arguments[1]||null,_=arguments[2],L=arguments[3],D=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,L,z,B,D)},this.initRenderTarget=function(_){Et.get(_).__webglFramebuffer===void 0&&E.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?E.setTextureCube(_,0):_.isData3DTexture?E.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?E.setTexture2DArray(_,0):E.setTexture2D(_,0),Rt.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,Rt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Sn=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Pl=class extends He{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ci,h=ci,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class extends ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new pe,zh=new pe,Kr=[],Bh=new an,rg=new pe,$s=new Wt,Ks=new bn,lr=class extends Wt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ps),Bh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ps),Ks.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(i),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),zh.multiplyMatrices(i,ps),$s.matrixWorld=zh,$s.raycast(t,Kr);for(let a=0,o=Kr.length;a<o;a++){let l=Kr[a];l.instanceId=r,l.object=this,e.push(l)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pl(new Float32Array(s*this.count),s,this.count,Yl,zi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Il=class extends kn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xa=new N,_a=new N,kh=new pe,js=new rr,jr=new bn,Ao=new N,Vh=new N,Ll=class extends Je{constructor(t=new Pe,e=new Il){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)xa.fromBufferAttribute(e,s-1),_a.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=xa.distanceTo(_a);t.setAttribute("lineDistance",new Pi(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;kh.copy(s).invert(),js.copy(t.ray).applyMatrix4(kh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=h.getX(v),w=h.getX(v+1),b=Qr(this,t,js,l,d,w);b&&e.push(b)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),d=Qr(this,t,js,l,v,m);d&&e.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=Qr(this,t,js,l,v,v+1);d&&e.push(d)}if(this.isLineLoop){let v=Qr(this,t,js,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qr(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(xa.fromBufferAttribute(a,s),_a.fromBufferAttribute(a,r),e.distanceSqToSegment(xa,_a,Ao,Vh)>i)return;Ao.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ao);if(!(l<t.near||l>t.far))return{distance:l,point:Vh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Hh=new N,Gh=new N,ya=class extends Ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Hh.fromBufferAttribute(e,s),Gh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hh.distanceTo(Gh);t.setAttribute("lineDistance",new Pi(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gn=class extends He{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};function ta(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ag(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var As=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends As{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,o=2*e-i;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:a=t,l=2*i-e;break;case Wc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*v+.5*g,M=p*m-p*v;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+w*a[c+R]+b*a[l+R]+M*a[u+R];return r}},Ul=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Nl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ag(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=ul;var Wn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=aa;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Ii{};Fl.prototype.ValueTypeName="color";var Ol=class extends Ii{};Ol.prototype.ValueTypeName="number";var zl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Ii{InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Ii{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=aa;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Ii{};Bl.prototype.ValueTypeName="vector";var Wh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},kl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},og=new kl,cr=class{constructor(t){this.manager=t!==void 0?t:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vl=class extends cr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Wh.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=sr("img");function l(){h(),Wh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var ba=class extends cr{constructor(t){super(t)}load(t,e,i,s){let r=new He,a=new Vl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var jl="\\[\\]\\.:\\/",lg=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",cg="[^"+jl.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",Ql),ug=/(WCOD+)?/.source.replace("WCOD",cg),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),pg=new RegExp("^"+hg+ug+fg+dg+"$"),mg=["material","materials","bones","map"],Hl=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(t){let e=pg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Hl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uv=new Float32Array(1);var qh=new pe,Ts=class{constructor(t,e,i=0,s=1/0){this.ray=new rr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qh),this}intersectObject(t,e=!0,i=[]){return Gl(t,this,i,e),i.sort(Xh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Gl(t[s],this,i,e);return i.sort(Xh),i}};function Xh(n,t){return n.distance-t.distance}function Gl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Gl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ui=Uint8Array,Ps=Uint16Array,gg=Int32Array,pu=new ui([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mu=new ui([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vg=new ui([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),gu=function(n,t){for(var e=new Ps(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new gg(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},vu=gu(pu,2),xu=vu.b,xg=vu.r;xu[28]=258,xg[258]=28;var _u=gu(mu,0),_g=_u.b,pv=_u.r,ic=new Ps(32768);for(oe=0;oe<32768;++oe)ln=(oe&43690)>>1|(oe&21845)<<1,ln=(ln&52428)>>2|(ln&13107)<<2,ln=(ln&61680)>>4|(ln&3855)<<4,ic[oe]=((ln&65280)>>8|(ln&255)<<8)>>1;var ln,oe,fr=(function(n,t,e){for(var i=n.length,s=0,r=new Ps(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new Ps(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Ps(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=a[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[ic[u]>>l]=c}else for(o=new Ps(i),s=0;s<i;++s)n[s]&&(o[s]=ic[a[n[s]-1]++]>>15-n[s]);return o}),dr=new ui(288);for(oe=0;oe<144;++oe)dr[oe]=8;var oe;for(oe=144;oe<256;++oe)dr[oe]=9;var oe;for(oe=256;oe<280;++oe)dr[oe]=7;var oe;for(oe=280;oe<288;++oe)dr[oe]=8;var oe,yu=new ui(32);for(oe=0;oe<32;++oe)yu[oe]=5;var oe;var yg=fr(dr,9,1);var Mg=fr(yu,5,1),tc=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Li=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},ec=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},bg=function(n){return(n+7)/8|0},Sg=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new ui(n.subarray(t,e))};var wg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Di=function(n,t,e){var i=new Error(t||wg[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Di),!e)throw i;return i},Eg=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,p=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!p)return o?new ui(0):e.subarray(0,t.b||0);o&&(e=new ui(s*3));var d=function(me){var Jt=e.length;if(me>Jt){var Me=new ui(Math.max(Jt*2,me));Me.set(e),e=Me}};do{if(!p){h=Li(n,u,1);var w=Li(n,u+1,3);if(u+=3,w)if(w==1)p=yg,g=Mg,v=9,m=5;else if(w==2){var A=Li(n,u,31)+257,T=Li(n,u+10,15)+4,I=A+Li(n,u+5,31)+1;u+=14;for(var S=new ui(I),y=new ui(19),C=0;C<T;++C)y[vg[C]]=Li(n,u+C*3,7);u+=T*3;for(var V=tc(y),F=(1<<V)-1,H=fr(y,V,1),C=0;C<I;){var Z=H[Li(n,u,F)];u+=Z&15;var b=Z>>4;if(b<16)S[C++]=b;else{var G=0,j=0;for(b==16?(j=3+Li(n,u,3),u+=2,G=S[C-1]):b==17?(j=3+Li(n,u,7),u+=3):b==18&&(j=11+Li(n,u,127),u+=7);j--;)S[C++]=G}}var k=S.subarray(0,A),it=S.subarray(A);v=tc(k),m=tc(it),p=fr(k,v,1),g=fr(it,m,1)}else Di(1);else{var b=bg(u)+4,M=n[b-4]|n[b-3]<<8,R=b+M;if(R>s){l&&Di(0);break}c&&d(f+M),e.set(n.subarray(b,Math.min(R,b+e.length-f)),f),t.b=f+=M,t.p=u=R*8,t.f=h;continue}if(u>a){l&&Di(0);break}}c&&d(f+131072);for(var ct=(1<<v)-1,dt=(1<<m)-1,Ct=u;;Ct=u){var G=p[ec(n,u)&ct],Ot=G>>4;if(u+=G&15,u>a){l&&Di(0);break}if(G||Di(2),Ot<256)e[f++]=Ot;else if(Ot==256){Ct=u,p=null;break}else{var q=Ot-254;if(Ot>264){var C=Ot-257,Q=pu[C];q=Li(n,u,(1<<Q)-1)+xu[C],u+=Q}var mt=g[ec(n,u)&dt],rt=mt>>4;mt||Di(3),u+=mt&15;var it=_g[rt];if(rt>3){var Q=mu[rt];it+=ec(n,u)&(1<<Q)-1,u+=Q}if(u>a){l&&Di(0);break}c&&d(f+131072);var wt=f+q;if(f<it){var Lt=r-it,Xt=Math.min(it,wt);for(Lt+f<0&&Di(3);f<Xt;++f)e[f]=i[Lt+f]}for(;f<wt;++f)e[f]=e[f-it]}}t.l=p,t.p=Ct,t.b=f,t.f=h,p&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&o?Sg(e,0,f):e.subarray(0,f)};var Ag=new ui(0);var Tg=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Di(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},Cg=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function Mu(n,t){var e=Tg(n),i=n.length-e-8,s=Cg(n);return(i<0||s>i*1032)&&Di(6,"invalid gzip data"),Eg(n.subarray(e,-8),{i:2},t&&t.out||new ui(s),t&&t.dictionary)}var Rg=typeof TextDecoder!="undefined"&&new TextDecoder,Pg=0;try{Rg.decode(Ag,{stream:!0}),Pg=1}catch(n){}function gr(n){return J(this,null,function*(){let t=yield fetch(n);if(!t.ok)throw new Error(n);let e=new Uint8Array(yield t.arrayBuffer());return e[0]===31&&e[1]===139&&(e=Mu(e)),e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)})}var It={tempo:{value:0},ceu:{value:new At(1,1,1)},lamp:{value:1},zona:{value:new Array(14).fill(1)},fundo:{value:new At("#0c0f22")},nevoa:{value:new Se(0,0,30,60)},raio:{value:0},esp:{value:.014},olho:{value:new N}},Ig={Int16Array,Uint8Array,Uint32Array,Int8Array,Float32Array};function Lg(n){return J(this,null,function*(){let t=yield gr(n),e=new DataView(t).getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,e))),s=8+e,r={};for(let a in i.blocos){let[o,l,c]=i.blocos[a];r[a]=new Ig[c](t,s+o,l)}return i.b=r,i})}var bu=n=>new Promise((t,e)=>new ba().load(n,i=>{i.colorSpace=ei,i.minFilter=tn,i.magFilter=xi,i.wrapS=i.wrapT=Qi,i.anisotropy=4,t(i)},void 0,e)),Aa=`uniform vec3 uCeu,uFundo; uniform float uLamp,uRaio; uniform vec4 uNevoa;
vec3 saida(vec3 l,vec3 p){ float d=length((p.xz-uNevoa.xy)*vec2(1.)); l=mix(l,uFundo*uFundo*1.6,smoothstep(uNevoa.z,uNevoa.w,d)); l=l*(1.+l*.12)/(1.+l*.62); return sqrt(max(l,0.)); }`,Dg=`attribute vec3 ca,cb; attribute float zona; uniform float uZona[14]; varying vec3 vA,vB,vP; varying float vZ;
void main(){ vec3 p=position*.001; vA=ca; vB=cb; vP=p; vZ=uZona[int(zona+.5)]; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,Ug=`precision highp float; varying vec3 vA,vB,vP; varying float vZ; ${Aa}
void main(){ if(vZ<0.) discard; vec3 l=vA*vA*(uCeu+uRaio)+vB*vB*uLamp*2.1; float k=vZ; l*=k<1.?k:1.; l+=max(0.,k-1.)*(vA*vA*2.2+vB*vB*1.1+.012); gl_FragColor=vec4(saida(l,vP),1.); }`,Ng=`attribute vec3 nor; attribute float zona; uniform float uEsp; uniform float uZona[14]; varying vec3 vP; varying float vZ;
void main(){ vec3 p=position*.001; vP=p; vZ=uZona[int(zona+.5)]; vec4 v=viewMatrix*vec4(p+nor/64.*uEsp,1.); gl_Position=projectionMatrix*v; }`,wu=`precision highp float; varying vec3 vP; varying float vZ; ${Aa} void main(){ if(vZ<0.) discard; gl_FragColor=vec4(saida(vec3(.0016,.0018,.005),vP),1.); }`,Fg=`attribute float zona; uniform float uZona[14]; uniform vec4 uCaixa; varying vec3 vP; varying vec2 vU; varying float vZ,vL;
void main(){ vP=position; vZ=uZona[int(zona+.5)]; vL=zona>0.5?1.:0.; vU=vec2((position.x-uCaixa.x)/uCaixa.z,1.-(position.z-uCaixa.y)/uCaixa.w); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,Og=`precision highp float; varying vec3 vP; varying vec2 vU; varying float vZ,vL; uniform sampler2D tA,tB; uniform vec3 uOlho; uniform float uTempo,uMolho; uniform vec4 uCaixa; uniform vec3 uNeonP[9]; uniform vec3 uNeonC[9]; uniform float uNeonZ[9]; ${Aa}
float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){ vec3 a=texture2D(tA,vU).rgb,b=texture2D(tB,vU).rgb; vec3 l=a*a*(uCeu+uRaio)+b*b*uLamp*3.1; vec3 V=normalize(vP-uOlho);
 float poca=smoothstep(.36,.66,ru(vP.xz*1.7+3.)*.62+ru(vP.xz*5.1)*.38)*(1.-vL*.72)*uMolho; vec2 on=vec2(ru(vP.xz*7.+uTempo*1.1)-.5,ru(vP.xz*7.-uTempo*.9+7.)-.5)*.085+vec2(ru(vP.xz*26.-uTempo*2.)-.5,ru(vP.xz*26.+uTempo*2.+9.)-.5)*.05; vec3 N=normalize(vec3(on.x,1.,on.y)),R=reflect(V,N); vec3 e=vec3(0.);
 if(uMolho>.01){ vec2 dv=normalize(V.xz)*vec2(1./uCaixa.z,-1./uCaixa.w); for(int i=1;i<5;i++){ vec3 q=texture2D(tB,vU+dv*(float(i)*.23+on.x)).rgb; e+=q*q*.34*uLamp; }
 for(int i=0;i<9;i++){ vec3 D=uNeonP[i]-vP; float d=length(D); D/=d; vec2 r=normalize(R.xz+1e-4),s=normalize(D.xz+1e-4); float lado=max(0.,dot(r,s)); float alt=abs(R.y-D.y); e+=uNeonC[i]*uNeonZ[i]*pow(lado,70.)*exp(-alt*alt*6.)*4.6/(1.+d*.5); } }
 float fr=.18+.82*pow(1.-max(0.,-V.y),2.5); l+=e*poca*fr*(uLamp*.8+.2); l+=poca*fr*uCeu*vec3(.010,.014,.032);
 l*=vZ<1.?vZ:1.; l+=max(0.,vZ-1.)*(a*a*1.8+b*b*.9); gl_FragColor=vec4(saida(l,vP),1.); }`,zg=`attribute vec3 cor; uniform vec4 uCaixa; varying vec3 vC,vN,vP; varying vec2 vU;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vC=cor; vN=normalize(mat3(modelMatrix)*normal); vec3 o=(modelMatrix*vec4(0.,0.,0.,1.)).xyz; vU=vec2((o.x-uCaixa.x)/uCaixa.z,1.-(o.z-uCaixa.y)/uCaixa.w); gl_Position=projectionMatrix*viewMatrix*w; }`,Bg=`precision highp float; varying vec3 vC,vN,vP; varying vec2 vU; uniform sampler2D tB; uniform vec3 uOlho,uTinta; uniform float uBrilho,uLuzP; ${Aa}
void main(){ vec3 N=normalize(vN); vec3 b=texture2D(tB,vU).rgb; vec3 q=(b*b*uLamp*7.+vec3(.10,.085,.06)*uLuzP); float m=dot(N,normalize(vec3(-.55,.78,.5))),k=dot(N,normalize(vec3(.35,.55,.75))); float t=smoothstep(-.05,.12,m)*.55+smoothstep(.42,.55,m)*.45,u=smoothstep(-.12,.05,k)*.6+smoothstep(.4,.55,k)*.4; vec3 cl=vC*uTinta; cl*=cl;
 vec3 l=cl*((uCeu+uRaio)*(vec3(.30,.36,.62)+vec3(.55,.66,1.05)*t*.9)+q*(.35+.9*u)); float rim=pow(1.-max(0.,dot(N,normalize(uOlho-vP))),3.); l+=rim*vec3(.10,.14,.30)*(uCeu.b*.8+.2); l+=cl*uBrilho; gl_FragColor=vec4(saida(l*1.35,vP),1.); }`,pr=()=>({uCeu:It.ceu,uFundo:It.fundo,uLamp:It.lamp,uRaio:It.raio,uNevoa:It.nevoa}),Su={};function Bi(n,t={}){return new se({vertexShader:zg,fragmentShader:Bg,uniforms:fe(Ut({},pr()),{tB:{value:n.tB},uCaixa:{value:n.caixa},uOlho:It.olho,uTinta:{value:new At(1,1,1)},uBrilho:{value:t.brilho||0},uLuzP:{value:1}}),side:t.dupla?li:hi})}var Ta=()=>Su.traco||(Su.traco=new se({uniforms:fe(Ut({},pr()),{uEsp:It.esp}),vertexShader:"attribute vec3 suave; uniform float uEsp; varying vec3 vP; varying float vZ; void main(){ vZ=1.; float s=length(modelMatrix[0].xyz); vec4 w=modelMatrix*vec4(position+suave*uEsp/s,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:wu})),Eu=n=>new se({depthWrite:!1,depthFunc:ir,uniforms:{c:{value:new At(n)}},vertexShader:"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; uniform vec3 c; void main(){ vec2 q=mod(gl_FragCoord.xy+vec2(mod(floor(gl_FragCoord.y/5.),2.)*2.5,0.),5.)-2.5; if(dot(q,q)>3.4) discard; gl_FragColor=vec4(c,1.); }"});function Au(n,t){return J(this,null,function*(){let e=n+(t.deitada?"cidade_p":"cidade_r"),[i,s,r]=yield Promise.all([Lg(e+".bin.gz"),bu(e+"_a.webp"),bu(e+"_b.webp")]),a=i.b,o=new Te,l=new Se(i.x0,i.z0,i.lg,i.pf),c=(V,F,H)=>new ne(V,F,H),h={grupo:o,cab:i,tA:s,tB:r,caixa:l,neon:{p:[],c:[],z:new Array(9).fill(1)}};It.nevoa.value.set(t.larg/2,t.prof/2,Math.max(t.larg,t.prof)*.78,Math.max(t.larg,t.prof)*1.5);let u=new Pe;u.setAttribute("position",c(a.pos,3)),u.setAttribute("ca",c(a.ca,3,!0)),u.setAttribute("cb",c(a.cb,3,!0)),u.setAttribute("zona",c(a.zona,1)),u.setIndex(c(a.idx,1));let f=new se({vertexShader:Dg,fragmentShader:Ug,uniforms:fe(Ut({},pr()),{uZona:It.zona})}),p=new Wt(u,f);p.frustumCulled=!1,o.add(p),u=new Pe,u.setAttribute("position",c(a.cpos,3)),u.setAttribute("nor",c(a.cnor,3)),u.setAttribute("zona",c(a.czona,1)),u.setIndex(c(a.cidx,1));let g=new se({vertexShader:Ng,fragmentShader:wu,uniforms:fe(Ut({},pr()),{uEsp:It.esp,uZona:It.zona})}),v=new Wt(u,g);v.frustumCulled=!1,o.add(v),h.contorno=v;let m=[],d=[],w=[],b=i.alt,M=(V,F,H,Z,G,j)=>{let k=m.length/3;m.push(V,G,F,V+H,G,F,V+H,G,F+Z,V,G,F+Z),d.push(j,j,j,j),w.push(k,k+3,k+1,k+1,k+3,k+2)},R=(V,F,H,Z,G,j,k)=>{let it=m.length/3,ct=[[V,F],[V+H,F],[V+H,F+Z],[V,F+Z]];for(let dt of ct)m.push(dt[0],G,dt[1],dt[0],j,dt[1]),d.push(k,k);for(let dt=0;dt<4;dt++){let Ct=it+dt*2,Ot=it+(dt+1)%4*2;w.push(Ct,Ot,Ct+1,Ot,Ot+1,Ct+1)}};M(i.x0,i.z0,i.lg,i.pf,0,0);let A=1.1,T=["","d1","d2","d3","d5","d7","p","cli","d8","pol","ap1","ap2","est"];for(let V in t.lotes){let F=t.lotes[V],H=T.indexOf(V);M(F.x-A,F.z-A,A*2,A*2,b,H),R(F.x-A,F.z-A,A*2,A*2,b,0,H)}u=new Pe,u.setAttribute("position",new ne(new Float32Array(m),3)),u.setAttribute("zona",new ne(new Float32Array(d),1)),u.setIndex(w);let I=Array.from({length:9},()=>new N(0,-99,0)),S=Array.from({length:9},()=>new N);h.uNeon={p:{value:I},c:{value:S},z:{value:new Array(9).fill(1)}},h.matChao=new se({vertexShader:Fg,fragmentShader:Og,side:li,uniforms:fe(Ut({},pr()),{uZona:It.zona,uCaixa:{value:l},tA:{value:s},tB:{value:r},uOlho:It.olho,uTempo:It.tempo,uMolho:{value:1},uNeonP:h.uNeon.p,uNeonC:h.uNeon.c,uNeonZ:h.uNeon.z})});let y=new Wt(u,h.matChao);y.frustumCulled=!1,o.add(y),h.chao=y;let C=(V,F,H,Z)=>{let G=i.x0-H,j=i.z0-H,k=i.lg+2*H,it=i.pf+2*H,ct=[[G,j],[G+k,j],[G+k,j+it],[G,j+it]],dt=[],Ct=[];ct.forEach(Q=>dt.push(Q[0],F,Q[1],Q[0],V,Q[1]));for(let Q=0;Q<4;Q++){let mt=Q*2,rt=(Q+1)%4*2;Ct.push(mt,rt,mt+1,rt,rt+1,mt+1)}Ct.push(0,4,2,0,6,4);let Ot=new Pe;Ot.setAttribute("position",new ne(new Float32Array(dt),3)),Ot.setIndex(Ct);let q=new Wt(Ot,new se({side:li,uniforms:{c:{value:new At(Z)}},vertexShader:"varying float y; void main(){ y=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; uniform vec3 c; varying float y; void main(){ gl_FragColor=vec4(c*(1.+y*.6),1.); }"}));q.frustumCulled=!1,o.add(q)};return C(-.62,-.09,0,"#1b1838"),C(-.09,-.02,.05,"#c99a3f"),C(-.8,-.62,.12,"#120f26"),h})}var Tu={d1:"M5 17h22l-3 9H8zM9 17c-3-7 3-11 7-9 4-2 10 2 7 9M16 8v9",d2:"M4 24V9M4 19h24v5M28 19v-3c0-3-2-4-4-4H13v7",d3:"M5 7c5 2 9 2 13 0 1 9-2 15-6.500 17C7 22 4 16 5 7zM9 12h1M14 12h1M8.500 17c2 2 4 2 6 0M20 11c3 1 5 1 8 0 0 8-2 12-6 14",d5:"M4 12L16 5l12 7zM7 13v10M13 13v10M19 13v10M25 13v10M4 26h24",d7:"M16 9c-4-3-8-3-12-2v17c4-1 8-1 12 2 4-3 8-3 12-2V7c-4-1-8-1-12 2zM16 9v17",p:"M16 28v-8M9 28h14M8 20h16c0-3-2-5-4-6 1-4-1-8-4-10-3 2-5 6-4 10-2 1-4 3-4 6z",cli:"M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8z",d8:"M9 4v9c0 2 1 3 2.500 3S14 15 14 13V4M11.500 4v24M22 4c-3 3-4 8-3 13h3zM22 4v24",pol:"M16 4l10 4v8c0 6-4 10-10 12C10 26 6 22 6 16V8zM16 10l1.800 3.700 4 .6-2.900 2.800.7 4L16 19.200 12.400 21l.7-4-2.900-2.800 4-.6z"};function Cu(n,t){let e=[],i=[],s=n.larg+5,r=n.prof+5;for(let c=0;c<t;c++){let h=Math.random()*s-2.5,u=Math.random()*r-2.5,f=Math.random()*9,p=7+Math.random()*4;e.push(h,f,u,h,f,u),i.push(0,p,1,p)}let a=new Pe;a.setAttribute("position",new ne(new Float32Array(e),3)),a.setAttribute("a",new ne(new Float32Array(i),2));let o=new se({transparent:!0,depthWrite:!1,blending:_s,uniforms:{uTempo:It.tempo,uForca:{value:1}},vertexShader:"attribute vec2 a; uniform float uTempo; varying float v; void main(){ vec3 p=position; float y=mod(p.y-uTempo*a.y,9.); p.y=y+a.x*.34; p.x+=(y*.06+a.x*.02); v=a.x*.8+.2; v*=smoothstep(0.,.5,y)*smoothstep(9.,7.,y); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"precision mediump float; varying float v; uniform float uForca; void main(){ gl_FragColor=vec4(vec3(.42,.52,.85)*v*.34*uForca,1.); }"}),l=new ya(a,o);return l.frustumCulled=!1,l.renderOrder=5,l}var mr=class{constructor(){this.c=new Fe(24,1,.5,120),this.at={x:0,y:0,z:0,d:30,az:0,el:.9},this.al=Ut({},this.at),this.v={x:0,y:0,z:0,d:0,az:0,el:0},this.rig=5,this.tremor=0,this.area={t:0,r:0,b:0,l:0},this.w=this.h=1}tamanho(t,e,i){this.w=t,this.h=e,i&&(this.area=i);let s=this.area,r=(s.l+t-s.r)/2,a=(s.t+e-s.b)/2;this.c.aspect=t/e,this.c.setViewOffset(t,e,t/2-r,e/2-a,t,e),this.c.updateProjectionMatrix()}por(t){let e=Math.cos(t.el)*t.d;this.c.position.set(t.x+Math.sin(t.az)*e,t.y+Math.sin(t.el)*t.d,t.z+Math.cos(t.az)*e),this.c.lookAt(t.x,t.y,t.z)}caber(t,e,i,s=.97){let r=this.area,a=(this.w-r.l-r.r)*s,o=(this.h-r.t-r.b)*s,l=t.reduce((p,g)=>p.map((v,m)=>v+g[m]/t.length),[0,0,0]),c={x:l[0],y:l[1],z:l[2],d:30,az:i,el:e},h=new N,u=(r.l+this.w-r.r)/2,f=(r.t+this.h-r.b)/2;for(let p=0;p<14;p++){this.por(c),this.c.updateMatrixWorld();let g=1e9,v=-1e9,m=1e9,d=-1e9;for(let A of t){h.set(A[0],A[1],A[2]).project(this.c);let T=(h.x*.5+.5)*this.w,I=(.5-h.y*.5)*this.h;g=Math.min(g,T),v=Math.max(v,T),m=Math.min(m,I),d=Math.max(d,I)}let w=Math.max((v-g)/a,(d-m)/o),b=2*c.d*Math.tan(this.c.fov*Math.PI/360)/this.h,M=((g+v)/2-u)*b,R=((m+d)/2-f)*b/Math.sin(e);c.x+=Math.cos(i)*M+Math.sin(i)*R,c.z+=-Math.sin(i)*M+Math.cos(i)*R,c.d*=1+(w-1)*.9}return this.por(this.at),c}ir(t,e){Object.assign(this.al,t),this.rig=e||4.2}cortar(t){Object.assign(this.al,t||{}),Object.assign(this.at,this.al);for(let e in this.v)this.v[e]=0}passo(t){let e=this.rig,i=Math.exp(-e*t);for(let r in this.v){let a=this.at[r]-this.al[r],o=(this.v[r]+e*a)*t;this.v[r]=(this.v[r]-e*o)*i,this.at[r]=this.al[r]+(a+o)*i}let s=Ut({},this.at);this.tremor>.001&&(s.x+=(Math.random()-.5)*this.tremor,s.y+=(Math.random()-.5)*this.tremor,this.tremor*=Math.exp(-6*t)),this.por(s),It.olho.value.copy(this.c.position),It.esp.value=Math.min(.03,Math.max(.006,s.d*Math.tan(this.c.fov*Math.PI/360)*2*1.15/this.h))}};var kg={I2:Int16Array,I1:Int8Array,U1:Uint8Array,U2:Uint16Array};function sc(n){return J(this,null,function*(){let t=yield gr(n),e=new DataView(t).getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,e))),s=8+e,r={},a=l=>new kg[l[2]](t,s+l[0],l[1]),o=(l,c)=>Float32Array.from(a(l),h=>h/c);for(let l in i.malhas){let c=i.malhas[l],h=new Pe,u=new Pe;h.setAttribute("position",new ne(o(c.p,8e3),3)),h.setAttribute("normal",new ne(a(c.n),3,!0)),h.setAttribute("cor",new ne(a(c.c),3,!0)),h.setIndex(new ne(a(c.i),1)),u.setAttribute("position",new ne(o(c.hp,8e3),3)),u.setAttribute("suave",new ne(o(c.hn,64),3)),u.setIndex(new ne(a(c.hi),1)),h.computeBoundingSphere(),u.boundingSphere=h.boundingSphere.clone(),u.boundingSphere.radius*=1.2,r[l]={g:h,h:u}}return{G:r,clipes:i.clipes,juntas:i.juntas}})}function Xn(n,t,e){let i=new Te,s=n.G[t];return i.add(new Wt(s.g,e)),i.add(new Wt(s.h,Ta())),i}var xr={root:"","leg-left":"root","leg-right":"root",torso:"root","arm-left":"torso","arm-right":"torso",head:"torso"},nc=Object.keys(xr),Ca=new Oe,vr=new Oe,Is=class{constructor(t,e,i,s={}){this.P=t,this.id=e,this.g=new Te,this.corpo=new Te,this.g.add(this.corpo),this.mat=s.mats?s.mats.corpo:Bi(i);let r=s.mats?s.mats.traco:Ta();this.j={},this.base=null,this.r={};for(let a of nc){let o=t.juntas[a],l=xr[a]?t.juntas[xr[a]]:[0,0,0],c=new Je;c.position.set(o[0]-l[0],o[1]-l[1],o[2]-l[2]),this.r[a]={t:c.position.clone(),q:new Oe},(xr[a]?this.j[xr[a]]:this.corpo).add(c),this.j[a]=c;let h=t.G[e+"."+a];if(!h)continue;let u=new Wt(h.g,this.mat),f=new Wt(h.h,r);if(u.renderOrder=2,f.renderOrder=2,c.add(u,f),s.sombra){let p=new Wt(h.g,s.sombra);p.renderOrder=1,c.add(p)}}if(this.pose={},this.de=null,this.mist=1,this.t=0,this.vel=1,this.clipe="",this.loop=!0,this.fim=null,this.dur=1,this.tocar("idle"),s.cor){let a=t.G.base;this.matBase=Bi(i),this.matBase.uniforms.uTinta.value.set(s.cor),this.matBase.uniforms.uBrilho.value=.45;let o=new Te;if(o.add(new Wt(a.g,this.matBase),new Wt(a.h,Ta())),o.children.forEach(l=>l.renderOrder=2),s.sombra){let l=new Wt(a.g,s.sombra);l.renderOrder=1,o.add(l)}this.g.add(o),this.base=o,this.corpo.position.y=.075}}tocar(t,e={}){if(!(this.clipe===t&&this.loop&&e.loop!==!1)){this.de={};for(let i of nc)this.de[i]={t:this.j[i].position.clone(),q:this.j[i].quaternion.clone()};return this.mist=0,this.fade=e.fade||.14,this.clipe=t,this.t=e.t||0,this.vel=e.vel||1,this.loop=e.loop!==!1,this.segura=!!e.segura,this.volta=e.volta||"idle",this.dur=Math.max(.01,...this.P.clipes[t].map(i=>i[2][i[2].length-1])),new Promise(i=>this.fim=i)}}passo(t){if(this.t+=t*this.vel,this.t>=this.dur)if(this.loop)this.t%=this.dur;else{this.t=this.dur;let s=this.fim;this.fim=null,this.segura||this.tocar(this.volta),s&&s()}this.mist=Math.min(1,this.mist+t/this.fade);let e=this.mist,i={};for(let[s,r,a,o]of this.P.clipes[this.clipe]){let l=0;for(;l<a.length-1&&a[l+1]<this.t;)l++;let c=Math.min(a.length-1,l+1),h=c===l?0:Math.min(1,Math.max(0,(this.t-a[l])/(a[c]-a[l]))),u=this.j[s],f=this.de&&this.de[s];if(i[s+r]=1,r==="r")Ca.fromArray(o,l*4),vr.fromArray(o,c*4),Ca.slerp(vr,h),e<1&&f?(vr.copy(f.q),vr.slerp(Ca,e),u.quaternion.copy(vr)):u.quaternion.copy(Ca);else{let p=o[l*3]+(o[c*3]-o[l*3])*h,g=o[l*3+1]+(o[c*3+1]-o[l*3+1])*h,v=o[l*3+2]+(o[c*3+2]-o[l*3+2])*h;e<1&&f?u.position.set(f.t.x+(p-f.t.x)*e,f.t.y+(g-f.t.y)*e,f.t.z+(v-f.t.z)*e):u.position.set(p,g,v)}}for(let s of nc){let r=this.j[s],a=this.de&&this.de[s],o=this.r[s];i[s+"r"]||(e<1&&a?r.quaternion.copy(a.q).slerp(o.q,e):r.quaternion.copy(o.q)),i[s+"t"]||(e<1&&a?r.position.copy(a.t).lerp(o.t,e):r.position.copy(o.t))}}};var rc=[[-346,423,692,20,-809,213,-548,-148,363,648,46,-113,844,-522,99,505,699,-248,-915,-38,-317,-342,420,639,65,-855,267,-439,-163,314,548,188,-117,880,-421,111,490,619,-242,-900,-15,-361,-331,409,589,119,-887,319,-312,-172,262,449,359,-126,875,-299,123,470,539,-235,-884,8,-404,-319,393,538,170,-898,364,-178,-180,204,350,514,-129,832,-164,135,445,459,-227,-865,30,-446,-308,371,487,217,-890,400,-40,-189,141,250,646,-127,753,-22,147,413,379,-219,-844,53,-486,-297,344,436,259,-861,427,98,-217,130,175,676,120,720,99,159,376,300,-211,-821,75,-525,-285,310,386,295,-813,444,233,-255,169,120,634,344,681,124,170,333,220,-202,-796,96,-562,-274,275,338,335,-760,429,355,-292,202,62,578,505,629,123,182,285,140,-192,-769,118,-598,-265,255,305,418,-750,280,429,-327,207,-11,562,530,635,14,194,230,60,-182,-740,139,-632,-255,230,272,486,-714,123,488,-329,207,-80,645,493,573,-111,206,170,-19,-171,-710,160,-664,-245,198,238,538,-655,-38,530,-324,200,-148,728,429,480,-235,209,138,-75,-150,-690,164,-689,-236,161,205,571,-573,-197,554,-319,187,-215,784,351,372,-350,196,167,-81,-101,-693,144,-699,-219,152,196,571,-476,-316,589,-329,167,-199,760,326,397,-398,183,191,-87,-52,-694,124,-707,-198,155,198,551,-371,-412,624,-337,143,-165,714,305,464,-426,169,209,-94,-3,-693,103,-714,-177,153,200,519,-257,-497,646,-339,143,-143,654,297,514,-469,156,221,-100,46,-690,82,-718,-157,144,202,476,-139,-572,653,-345,148,-127,589,302,539,-522,143,227,-106,95,-685,61,-720,-146,146,200,408,-138,-654,622,-351,147,-112,519,304,559,-570,129,228,-113,143,-678,40,-720,-136,143,197,335,-136,-728,582,-357,141,-96,446,304,576,-614,116,223,-119,191,-670,19,-717,-126,138,192,257,-138,-793,535,-365,140,-82,382,303,582,-651,103,212,-125,238,-659,-2,-713,-117,138,188,194,-142,-828,507,-370,146,-70,344,302,583,-671,89,195,-131,284,-647,-23,-707,-110,141,188,152,-143,-835,509,-373,151,-58,309,300,587,-686,76,173,-138,329,-633,-44,-700,-105,143,189,113,-137,-839,515,-375,153,-47,278,296,594,-694,64,171,-138,354,-620,-70,-696,-102,144,192,79,-125,-839,524,-376,154,-36,248,291,605,-698,53,177,-135,369,-608,-100,-696,-100,144,196,48,-107,-835,537,-375,153,-25,221,284,620,-697,42,178,-132,383,-596,-129,-694,-99,141,201,21,-85,-828,554,-372,151,-13,194,275,638,-693,30,172,-130,397,-582,-158,-691,-100,137,209,-2,-57,-816,575,-368,146,-2,167,263,660,-684,19,161,-127,411,-569,-187,-688,-102,130,217,-20,-26,-801,598,-362,140,11,140,248,687,-668,6,155,-121,421,-548,-227,-687,-105,122,228,-32,13,-778,627,-360,137,23,106,223,704,-666,-9,149,-113,428,-523,-272,-685,-112,114,236,-45,43,-751,657,-361,132,36,68,193,713,-671,-23,137,-105,435,-496,-317,-682,-125,108,240,-62,52,-721,688,-364,126,49,26,158,715,-680,-39,133,-105,461,-475,-353,-661,-135,102,245,-63,68,-697,711,-369,117,63,-19,120,711,-692,-55,130,-109,497,-457,-385,-630,-134,105,249,-48,81,-700,708,-375,104,77,-67,77,701,-706,-72,121,-113,531,-437,-414,-596,-131,107,251,-40,88,-706,701,-372,104,82,-80,66,714,-692,-88,106,-118,563,-415,-443,-561,-131,107,251,-41,88,-706,701,-368,107,81,-78,68,726,-680,-89,108,-127,583,-434,-427,-538,-132,105,249,-48,81,-705,703,-367,108,81,-75,72,730,-675,-85,113,-134,592,-459,-402,-527,-133,101,245,-62,67,-704,705,-368,107,81,-76,70,727,-679,-80,115,-139,594,-479,-381,-522,-132,101,244,-65,64,-708,701,-371,104,80,-75,72,717,-689,-79,118,-142,598,-487,-372,-516,-132,100,244,-65,64,-705,703,-376,99,79,-73,73,700,-706,-79,119,-143,603,-489,-369,-511,-133,100,244,-64,65,-703,705,-375,101,80,-74,72,704,-703,-79,119,-143,602,-488,-370,-512,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-704,-80,117,-141,599,-482,-376,-517,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-703,-81,114,-136,591,-472,-388,-526,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-703,-83,110,-130,580,-457,-404,-539,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-703,-85,103,-122,565,-437,-426,-556,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-703,-86,102,-119,559,-429,-434,-562,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-703,-86,100,-120,560,-430,-432,-561,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-703,-86,100,-120,560,-431,-431,-560,-133,100,244,-64,64,-704,704,-375,100,79,-73,73,703,-703,-86,100,-120,560,-431,-431,-560],[-88,350,730,-539,-655,371,-377,135,389,684,-660,329,416,-532,349,430,692,818,-503,-65,-271,-161,338,686,-356,-809,323,-338,54,389,602,-570,347,465,-582,330,437,641,774,-488,45,-400,-241,313,647,-253,-862,311,-311,-21,389,516,-481,319,514,-635,310,439,589,715,-448,144,-518,-321,283,608,-149,-901,295,-282,-95,384,430,-386,288,555,-678,290,436,538,634,-395,239,-620,-334,259,551,-79,-925,340,-150,-170,373,344,-287,254,589,-712,270,426,486,536,-332,327,-704,-319,238,493,-26,-919,394,16,-239,355,252,-204,143,607,-754,251,411,434,424,-259,405,-767,-307,211,439,28,-887,430,169,-306,332,156,-126,-8,605,-786,231,390,382,300,-179,472,-809,-295,178,385,80,-829,454,316,-372,304,60,-45,-157,585,-794,211,364,331,168,-95,525,-829,-290,159,338,124,-739,500,433,-346,236,-3,-72,-323,710,-621,192,331,279,32,-9,564,-825,-299,176,306,148,-604,606,495,-321,163,-65,-95,-464,784,-401,172,293,227,-104,78,587,-799,-308,187,274,166,-449,692,541,-293,173,-82,-71,-506,809,-289,152,249,176,-237,162,594,-752,-316,193,243,179,-280,753,568,-265,195,-88,-32,-512,833,-205,133,200,124,-363,241,585,-685,-325,192,211,185,-102,790,576,-237,212,-94,7,-514,849,-119,113,144,72,-478,313,560,-599,-334,186,180,186,78,800,565,-208,223,-100,46,-511,858,-33,111,120,18,-425,423,500,-626,-338,179,157,128,172,825,522,-185,223,-115,-5,-570,821,-11,130,141,-25,-280,534,465,-648,-333,174,144,149,231,797,537,-164,216,-131,-74,-637,767,-3,145,168,-64,-166,602,423,-657,-327,163,131,171,288,764,551,-142,204,-148,-143,-696,703,5,160,190,-104,-51,656,374,-653,-322,146,118,192,343,728,562,-121,185,-165,-209,-747,632,13,175,206,-143,64,699,318,-638,-314,129,103,214,390,682,580,-99,161,-181,-273,-788,552,21,190,216,-183,178,728,257,-610,-298,128,94,244,408,635,609,-87,156,-201,-307,-763,568,6,211,216,-219,265,739,146,-602,-282,131,93,274,411,600,629,-78,150,-221,-335,-725,602,-13,233,206,-236,290,719,84,-626,-265,129,92,303,412,564,648,-64,145,-223,-352,-694,627,22,256,186,-234,261,675,83,-685,-249,121,91,332,413,527,665,-52,146,-218,-353,-681,638,62,279,161,-233,230,628,82,-739,-245,125,94,343,420,515,664,-42,146,-212,-346,-678,641,99,299,142,-224,193,571,88,-793,-244,126,97,350,428,509,659,-33,144,-204,-334,-681,638,135,315,141,-202,146,498,111,-847,-244,123,100,356,438,507,652,-24,140,-194,-318,-687,630,170,328,138,-180,102,424,132,-890,-247,119,104,358,450,514,636,-17,142,-191,-335,-684,619,192,329,144,-158,82,368,153,-914,-249,115,110,374,443,533,616,-9,142,-190,-353,-677,610,212,330,144,-136,61,310,172,-933,-249,109,118,395,430,553,595,0,141,-189,-372,-668,602,232,331,141,-115,33,251,179,-951,-251,100,128,418,411,578,568,8,140,-187,-391,-660,589,253,332,135,-93,-2,192,175,-966,-252,105,130,423,406,584,562,18,138,-185,-410,-651,576,275,330,129,-73,-39,137,163,-976,-253,105,131,425,404,588,558,28,135,-183,-431,-641,560,299,322,137,-66,-55,107,159,-980,-252,104,130,423,406,585,561,39,131,-181,-454,-628,542,326,314,139,-59,-71,77,154,-982,-251,101,127,416,412,576,570,51,126,-178,-480,-612,520,355,306,138,-53,-81,48,146,-985,-250,101,125,412,417,570,576,64,118,-175,-506,-593,494,386,296,137,-49,-81,20,130,-988,-251,101,126,413,416,571,575,74,109,-173,-539,-559,457,434,290,132,-45,-71,20,86,-994,-251,100,126,415,414,573,573,77,106,-173,-558,-534,435,463,289,121,-39,-58,48,17,-997,-251,100,126,414,414,573,573,78,106,-174,-561,-530,436,462,291,111,-37,-30,81,-29,-996,-251,100,126,414,414,573,573,76,104,-173,-555,-536,439,461,300,108,-40,27,124,-28,-992,-251,100,126,414,414,573,573,72,101,-173,-544,-546,449,451,306,109,-40,42,140,18,-989,-251,100,126,414,414,573,573,71,101,-174,-544,-546,453,448,308,111,-38,27,149,34,-988,-251,100,126,414,414,573,573,72,100,-174,-546,-545,450,451,308,111,-36,7,158,43,-987,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,306,109,-34,-12,165,39,-986,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,302,106,-34,-16,168,17,-985,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,299,102,-36,-10,171,-4,-985,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,301,101,-39,5,171,1,-985,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,301,101,-38,-1,171,6,-985,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,300,100,-38,-1,171,-1,-985,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,300,100,-38,0,171,0,-985,-251,100,126,414,414,573,573,72,100,-174,-545,-545,450,450,300,100,-38,0,171,0,-985],[-345,467,695,-643,-194,513,534,-186,338,685,277,942,188,-12,59,452,701,43,-892,310,-327,-329,486,647,-652,-95,612,437,-157,335,636,368,926,21,-76,134,441,657,-42,-794,344,-499,-312,500,599,-640,3,695,329,-129,326,587,440,875,-147,-140,209,424,614,-124,-659,362,-648,-295,508,551,-609,97,758,212,-101,311,539,492,789,-309,-200,283,401,571,-201,-494,362,-765,-278,510,502,-562,189,800,90,-72,291,490,524,672,-459,-252,325,382,526,-262,-329,342,-840,-261,507,454,-499,275,821,-34,-44,264,441,534,530,-590,-293,300,376,480,-303,-202,306,-880,-244,498,406,-423,354,819,-156,-16,232,392,525,367,-697,-323,276,364,433,-338,-72,263,-901,-227,483,357,-336,422,796,-274,12,194,344,494,191,-777,-340,251,346,386,-366,60,215,-903,-210,462,309,-241,480,751,-384,32,161,296,451,20,-834,-317,232,326,341,-381,189,182,-886,-193,435,261,-140,524,687,-483,11,170,257,425,-115,-864,-246,231,324,300,-384,323,227,-835,-176,403,212,-35,554,605,-570,-14,169,218,401,-251,-852,-223,235,321,258,-395,440,240,-770,-161,367,164,82,567,528,-627,-38,160,180,372,-377,-829,-181,239,312,216,-399,548,248,-692,-157,347,113,214,531,537,-620,-42,152,145,354,-466,-804,-102,243,298,174,-396,647,252,-601,-157,348,65,231,519,486,-664,-31,152,109,330,-561,-755,-76,248,277,132,-386,733,252,-501,-159,345,17,254,505,440,-698,-20,145,72,308,-646,-698,-41,252,251,90,-369,806,247,-392,-160,336,-32,277,489,394,-727,-8,133,36,281,-722,-632,-8,256,220,48,-346,865,237,-276,-163,330,-77,349,504,319,-723,1,145,19,253,-759,-599,28,260,182,7,-317,908,224,-157,-166,319,-121,428,520,233,-701,10,155,-1,218,-788,-568,94,270,168,-31,-255,943,183,-112,-169,303,-165,501,528,145,-670,18,161,-22,173,-809,-539,160,285,174,-69,-208,968,75,-116,-173,281,-209,566,529,54,-629,26,165,-43,121,-821,-512,221,299,175,-106,-157,980,-32,-118,-167,253,-215,563,498,45,-658,34,166,-64,61,-826,-488,275,314,169,-143,-105,978,-139,-119,-164,235,-208,588,515,10,-624,45,167,-80,-10,-798,-478,367,328,158,-181,-51,961,-243,-117,-165,219,-203,621,540,-76,-563,56,166,-94,-95,-757,-475,438,340,147,-217,-4,933,-342,-112,-170,198,-200,633,549,-187,-512,71,157,-107,-171,-729,-464,473,328,160,-218,6,913,-402,-69,-176,172,-198,636,550,-294,-455,67,152,-111,-177,-748,-445,460,335,163,-223,-81,904,-417,-56,-182,139,-195,629,543,-396,-391,67,150,-118,-182,-766,-424,447,339,160,-221,-160,885,-435,-37,-183,117,-187,610,541,-446,-368,69,146,-126,-191,-785,-401,432,340,160,-219,-157,885,-438,-24,-182,119,-172,572,569,-420,-416,77,140,-131,-237,-763,-378,468,342,160,-219,-148,884,-443,-14,-181,116,-157,531,594,-391,-461,85,142,-131,-259,-751,-375,477,345,159,-219,-136,883,-450,-7,-186,119,-150,501,614,-386,-473,93,143,-130,-276,-737,-377,489,350,157,-220,-119,880,-459,-2,-190,123,-145,481,628,-381,-479,101,141,-127,-288,-719,-384,503,356,154,-222,-98,877,-470,1,-191,125,-141,470,635,-373,-487,108,138,-122,-295,-698,-396,519,364,150,-225,-71,872,-484,0,-190,125,-138,466,636,-362,-497,116,136,-119,-314,-677,-419,518,374,144,-228,-40,865,-501,-5,-190,126,-138,465,637,-361,-498,126,132,-118,-340,-655,-442,510,385,135,-232,-5,855,-518,-12,-190,125,-139,467,635,-364,-496,137,126,-117,-370,-633,-465,496,386,135,-240,0,840,-542,-14,-190,123,-142,475,630,-371,-491,150,120,-116,-399,-609,-491,478,387,131,-248,4,824,-567,-15,-188,121,-147,487,620,-380,-484,160,112,-114,-417,-580,-514,475,385,130,-251,-21,812,-583,10,-187,117,-153,504,606,-393,-473,169,106,-114,-440,-550,-533,469,385,129,-255,-21,799,-601,20,-185,111,-161,525,588,-410,-459,169,105,-116,-453,-519,-541,482,386,127,-256,-16,798,-603,13,-182,103,-171,551,564,-430,-440,169,104,-117,-471,-513,-535,478,389,125,-256,-8,796,-605,7,-182,102,-174,558,556,-437,-434,167,101,-119,-485,-519,-520,474,392,123,-258,4,790,-613,-2,-182,101,-174,558,557,-437,-433,165,101,-118,-476,-522,-515,486,394,123,-259,8,784,-620,-9,-182,100,-174,557,557,-435,-435,166,101,-118,-478,-520,-517,484,394,121,-260,5,781,-624,-7,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-519,481,391,119,-261,-3,777,-630,0,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,391,118,-263,-4,769,-639,6,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,392,115,-263,0,764,-645,3,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,393,114,-267,6,753,-658,-1,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,395,113,-269,11,742,-670,-11,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,395,110,-274,11,727,-686,-16,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,392,106,-275,2,718,-696,-5,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,390,100,-277,-2,704,-710,1,-182,100,-174,557,557,-435,-435,167,100,-118,-481,-518,-518,481,391,102,-278,0,701,-713,-1],[-62,541,688,-896,38,389,-212,167,356,646,186,-571,-317,734,389,561,604,-372,-487,496,-615,-93,546,613,-865,-21,456,-207,191,306,564,30,-721,-247,647,343,607,521,-596,-198,448,-636,-123,546,539,-827,-81,519,-200,215,250,481,-127,-827,-162,523,292,649,434,-715,49,359,-598,-153,539,464,-782,-139,576,-191,239,189,398,-276,-885,-68,368,240,685,348,-774,290,240,-510,-184,527,389,-731,-196,629,-181,257,157,308,-378,-905,79,180,189,716,262,-768,505,102,-381,-214,509,314,-673,-251,675,-169,268,173,218,-445,-852,274,-18,137,741,176,-699,679,-44,-221,-244,485,240,-609,-303,716,-156,282,201,133,-494,-717,448,-204,86,760,89,-573,797,-186,-44,-275,455,165,-541,-353,750,-142,295,224,49,-501,-520,584,-370,35,773,3,-402,850,-312,136,-305,420,90,-468,-399,778,-126,308,240,-35,-465,-281,670,-506,-17,780,-83,-200,835,-413,305,-329,380,17,-386,-434,809,-86,321,251,-119,-391,-19,700,-598,-68,782,-169,18,754,-481,448,-319,344,-52,-259,-411,870,85,335,257,-203,-285,243,671,-640,-120,770,-241,235,637,-490,546,-310,302,-121,-121,-367,888,251,338,238,-221,-284,306,654,-631,-178,717,-240,446,596,-367,557,-301,255,-190,23,-305,862,404,338,206,-206,-343,273,658,-612,-229,667,-220,614,516,-224,554,-280,221,-209,131,-261,810,509,337,168,-191,-400,239,660,-590,-275,620,-183,735,406,-76,538,-249,201,-178,202,-243,756,574,338,141,-184,-432,230,654,-577,-320,568,-146,820,277,76,496,-217,175,-147,269,-222,693,631,344,145,-196,-417,272,639,-586,-362,510,-109,866,116,223,432,-186,143,-116,333,-198,621,681,349,143,-208,-402,314,623,-593,-332,459,-91,886,-106,201,404,-174,143,-87,396,-249,601,648,355,135,-219,-385,354,606,-600,-295,423,-74,848,-284,165,416,-165,144,-56,432,-329,564,622,360,121,-231,-368,394,587,-605,-258,425,-52,769,-331,191,512,-156,140,-26,463,-405,522,591,363,110,-237,-364,413,575,-605,-222,422,-29,677,-371,213,599,-147,131,4,490,-477,475,554,359,110,-230,-391,393,579,-598,-185,413,-7,573,-404,231,674,-140,120,32,516,-535,431,512,356,106,-225,-412,377,582,-591,-149,399,15,459,-430,245,738,-146,123,46,549,-545,420,474,356,105,-226,-409,380,580,-594,-113,381,37,351,-456,238,782,-154,122,53,566,-534,424,464,358,103,-228,-398,390,582,-592,-82,373,55,303,-514,102,796,-159,122,56,582,-526,420,456,360,100,-228,-395,394,589,-585,-51,362,72,247,-554,-37,794,-157,124,60,589,-541,392,455,360,101,-228,-395,393,589,-585,-14,355,85,200,-558,-139,793,-156,125,63,591,-547,385,451,360,100,-229,-394,394,587,-587,22,343,98,151,-554,-239,783,-156,126,64,594,-547,383,448,360,100,-229,-394,394,587,-587,59,325,111,99,-544,-336,763,-156,125,63,593,-546,385,450,360,100,-229,-394,394,587,-587,95,302,124,47,-526,-428,733,-157,124,60,589,-541,392,455,360,100,-229,-394,394,587,-587,132,273,137,-5,-503,-515,695,-157,122,56,582,-533,402,465,360,100,-229,-394,394,587,-587,168,237,150,-57,-473,-594,648,-158,118,50,571,-521,417,478,360,100,-229,-394,394,587,-587,205,197,163,-109,-438,-667,594,-159,113,42,557,-504,436,496,360,100,-229,-394,394,587,-587,241,150,176,-158,-397,-731,532,-160,105,33,539,-484,458,516,360,100,-229,-394,394,587,-587,250,168,172,-202,-396,-736,511,-161,102,25,521,-463,478,534,360,100,-229,-394,394,587,-587,260,180,169,-245,-393,-739,489,-161,107,24,520,-462,480,535,360,100,-229,-394,394,587,-587,269,187,165,-287,-390,-741,465,-161,105,23,519,-460,482,536,360,100,-229,-394,394,587,-587,279,188,162,-328,-386,-741,441,-160,103,25,521,-467,474,534,360,100,-229,-394,394,587,-587,288,183,159,-368,-381,-740,416,-160,101,29,530,-474,468,525,360,100,-229,-394,394,587,-587,297,172,155,-407,-375,-736,390,-160,101,28,529,-473,469,526,360,100,-229,-394,394,587,-587,307,156,152,-445,-368,-731,363,-161,100,27,527,-471,471,528,360,100,-228,-394,394,587,-587,315,151,140,-487,-374,-718,326,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,322,145,128,-529,-381,-702,286,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,327,146,121,-552,-388,-688,267,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,331,147,117,-567,-394,-676,259,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,332,149,115,-578,-396,-665,259,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,333,149,116,-585,-397,-656,264,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,333,148,118,-590,-395,-648,276,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,332,146,122,-591,-391,-642,292,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,330,142,127,-588,-386,-637,315,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,327,137,135,-582,-377,-633,344,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,322,136,138,-576,-379,-626,364,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,315,135,139,-571,-388,-615,380,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,308,131,137,-569,-404,-600,392,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,299,127,136,-562,-425,-581,408,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,289,120,136,-545,-446,-563,433,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,277,114,136,-523,-474,-539,459,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,264,103,135,-499,-503,-513,485,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,258,105,135,-483,-516,-501,500,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,257,108,135,-480,-519,-497,504,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,255,106,135,-476,-523,-493,507,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,257,105,134,-483,-520,-496,500,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,261,100,135,-491,-509,-507,493,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,262,101,135,-492,-508,-508,491,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,262,100,135,-492,-508,-508,492,-161,100,27,528,-471,471,528,360,100,-228,-394,394,587,-587,262,100,135,-492,-508,-508,492],[-314,457,673,-128,-735,-664,-53,-91,530,657,547,459,-480,-509,116,431,694,-193,635,317,-678,-257,474,624,32,-773,-624,106,-23,551,581,626,254,-594,-437,167,431,647,7,694,243,-678,-205,482,580,166,-797,-537,221,50,571,500,687,86,-627,-357,217,425,600,206,719,159,-645,-155,483,537,291,-795,-426,319,124,585,418,727,-70,-628,-268,268,413,553,394,709,68,-581,-104,478,494,404,-763,-300,405,198,594,336,743,-223,-608,-170,319,396,506,562,666,-26,-490,-53,467,451,502,-704,-163,476,272,596,254,733,-368,-567,-67,346,369,461,660,675,-75,-321,-2,451,408,581,-619,-21,529,346,593,172,700,-500,-508,39,348,334,417,675,729,-78,-82,49,429,365,638,-512,121,562,334,582,103,784,-514,-348,7,350,292,373,650,739,-75,162,95,401,322,667,-400,242,580,294,569,39,853,-490,-174,-49,357,245,330,602,694,-78,386,102,368,275,607,-431,207,635,254,551,-25,889,-446,6,-104,358,202,311,560,708,-16,429,98,330,233,477,-518,159,692,213,526,-89,890,-386,186,-155,346,161,296,470,753,88,452,84,295,188,327,-591,141,724,173,496,-153,858,-311,357,-199,327,159,299,369,783,165,472,61,264,141,164,-644,151,731,133,460,-216,793,-225,514,-236,320,151,302,245,799,224,502,38,227,95,-3,-679,158,717,73,428,-204,683,-160,620,-351,314,158,300,170,776,230,562,15,184,48,-169,-694,159,682,12,391,-191,545,-90,701,-451,309,158,298,93,746,234,616,-10,148,2,-305,-700,178,621,-48,347,-178,386,-16,753,-533,303,153,297,16,709,236,664,-47,155,-25,-201,-759,259,563,-108,313,-181,292,114,754,-577,301,153,291,-59,666,228,708,-76,167,-16,-93,-766,308,556,-167,294,-206,303,268,671,-622,299,150,285,-134,617,216,745,-103,169,-4,-11,-766,372,524,-228,273,-234,303,397,563,-658,299,145,277,-210,565,199,773,-132,165,5,74,-767,398,497,-269,270,-228,250,479,500,-676,300,142,268,-279,516,174,791,-160,156,15,158,-762,421,466,-300,273,-206,170,536,463,-685,296,144,262,-292,490,152,807,-188,141,26,239,-765,424,421,-332,270,-186,92,568,437,-692,290,145,259,-298,462,136,824,-206,144,33,296,-763,440,370,-360,263,-172,21,563,417,-714,285,145,258,-298,432,126,842,-208,150,43,312,-785,458,277,-356,271,-170,-49,557,401,-726,278,143,258,-294,399,122,860,-210,155,51,318,-799,476,184,-351,273,-169,-118,547,387,-733,271,140,260,-288,367,124,876,-212,158,57,318,-805,493,92,-346,270,-167,-186,534,371,-737,270,141,260,-300,350,125,878,-215,160,61,311,-802,510,1,-341,260,-166,-253,519,353,-737,271,141,260,-314,336,120,880,-217,161,64,301,-791,526,-88,-337,245,-164,-318,501,333,-733,270,141,259,-316,335,120,880,-220,161,65,288,-771,540,-175,-332,225,-163,-381,481,312,-725,270,141,259,-315,335,120,880,-225,161,65,285,-748,547,-243,-328,202,-165,-428,476,279,-716,271,141,260,-314,335,120,880,-236,159,64,307,-730,544,-279,-325,181,-176,-433,505,221,-713,271,140,260,-311,336,119,881,-247,156,61,329,-707,541,-313,-320,172,-184,-423,540,182,-704,272,140,261,-307,336,117,883,-259,151,57,355,-681,539,-347,-314,175,-192,-400,583,160,-689,273,140,263,-301,337,115,885,-272,145,51,385,-648,536,-380,-308,171,-199,-375,624,139,-671,275,140,265,-294,338,112,887,-286,135,44,415,-612,533,-412,-301,164,-206,-348,663,117,-652,277,139,267,-284,339,108,890,-299,125,37,431,-567,529,-462,-294,161,-215,-318,711,98,-619,279,139,270,-272,340,104,894,-311,114,29,452,-511,515,-520,-286,158,-222,-279,753,77,-591,282,138,273,-258,342,98,898,-317,106,20,474,-453,521,-546,-279,157,-221,-224,766,94,-595,286,137,277,-240,344,91,903,-317,106,17,456,-427,558,-546,-273,149,-225,-168,779,99,-596,290,135,282,-219,346,83,909,-317,106,18,437,-425,577,-544,-268,135,-228,-111,789,104,-595,295,132,288,-193,348,73,914,-319,104,19,419,-429,575,-557,-266,126,-237,-60,793,82,-601,301,129,294,-162,351,62,920,-322,101,19,418,-422,564,-574,-265,124,-248,-18,789,45,-613,308,123,302,-125,353,48,926,-322,101,18,421,-418,569,-569,-259,125,-250,20,783,30,-621,316,116,310,-82,355,31,931,-322,100,18,420,-420,568,-570,-253,120,-251,59,776,14,-628,325,108,321,-28,356,11,934,-322,100,18,420,-420,569,-569,-252,118,-250,63,767,-1,-639,332,103,328,13,356,-5,934,-322,100,18,420,-420,569,-569,-254,116,-247,50,757,-17,-651,333,106,329,21,356,-9,934,-322,100,18,420,-420,569,-569,-257,108,-244,33,747,-33,-663,333,105,330,24,356,-10,934,-322,100,18,420,-420,569,-569,-261,105,-236,-3,748,-19,-664,332,103,328,15,356,-6,934,-322,100,18,420,-420,569,-569,-260,105,-231,-18,748,4,-663,329,99,325,-5,356,2,935,-322,100,18,420,-420,569,-569,-257,105,-229,-15,748,20,-663,329,101,325,-4,356,2,935,-322,100,18,420,-420,569,-569,-257,105,-229,-11,748,18,-663,330,100,326,1,356,0,935,-322,100,18,420,-420,569,-569,-258,102,-232,-6,748,6,-663,330,100,326,-1,356,0,935,-322,100,18,420,-420,569,-569,-258,101,-235,3,748,-3,-663,330,100,326,0,356,0,935,-322,100,18,420,-420,569,-569,-258,101,-234,2,748,-2,-663,330,100,326,0,356,0,935,-322,100,18,420,-420,569,-569,-258,100,-234,0,748,0,-663,330,100,326,0,356,0,935,-322,100,18,420,-420,569,-569,-258,100,-234,0,748,0,-663,330,100,326,0,356,0,935],[-45,535,683,161,-633,226,-723,212,290,662,-170,-706,202,-657,325,520,704,877,-195,438,36,-58,539,628,370,-439,385,-723,164,232,592,-305,-672,244,-630,334,533,661,872,-189,451,-15,-72,538,574,538,-200,502,-647,116,168,522,-434,-622,281,-588,342,539,620,853,-189,481,-74,-85,531,520,650,59,567,-503,93,148,448,-381,-592,418,-574,348,538,582,801,-202,543,-151,-98,519,466,694,311,572,-308,86,151,373,-218,-549,585,-555,354,531,544,740,-213,597,-225,-111,500,412,666,529,519,-82,89,162,299,-48,-487,695,-527,359,519,507,670,-221,644,-296,-125,476,358,571,693,413,151,92,168,224,124,-402,773,-474,365,500,469,591,-226,684,-363,-138,446,304,418,787,266,368,95,167,150,290,-300,816,-400,361,475,438,515,-232,699,-438,-151,410,249,224,801,93,547,98,161,76,442,-185,822,-308,346,443,414,442,-237,689,-524,-164,369,195,9,735,-89,672,101,149,2,573,-61,791,-203,331,406,390,364,-239,669,-602,-178,321,141,-206,598,-261,729,104,132,-72,679,64,726,-90,316,362,365,282,-239,641,-672,-191,268,87,-400,403,-407,716,122,140,-128,756,138,640,19,301,313,341,197,-235,606,-734,-204,210,33,-555,169,-513,633,149,158,-175,811,184,542,122,286,258,317,110,-228,563,-787,-222,176,-20,-638,-57,-563,523,175,170,-209,846,218,437,212,271,198,293,21,-219,513,-829,-248,198,-74,-648,-234,-569,449,197,179,-181,874,215,367,236,258,160,263,-6,-178,469,-865,-275,215,-127,-634,-401,-554,360,219,181,-152,895,210,295,260,246,172,222,92,-74,437,-892,-301,226,-181,-598,-554,-519,258,241,178,-123,911,204,221,282,235,178,182,188,31,395,-899,-324,229,-209,-541,-656,-494,180,261,168,-106,928,199,121,290,226,179,152,233,201,357,-882,-340,222,-186,-479,-690,-517,167,283,165,-105,954,192,53,223,217,179,140,234,408,316,-824,-333,219,-170,-446,-709,-530,133,308,153,-115,974,198,49,104,205,176,137,256,548,267,-750,-321,213,-155,-419,-724,-540,94,332,135,-126,979,201,44,-16,194,167,135,272,672,211,-655,-309,200,-141,-391,-737,-549,55,355,127,-134,993,114,22,-8,181,159,133,267,765,176,-559,-297,182,-127,-362,-748,-556,16,377,113,-142,1e3,27,0,1,163,157,130,233,820,191,-486,-285,158,-112,-333,-757,-562,-23,391,105,-147,1e3,-25,-16,4,146,152,127,191,866,208,-413,-275,149,-92,-337,-719,-606,-50,387,112,-147,1e3,-6,-15,2,128,145,123,133,900,232,-345,-266,149,-69,-353,-657,-663,-66,383,114,-146,1e3,13,-15,-1,109,138,119,62,923,247,-288,-261,159,-53,-352,-612,-706,-62,378,110,-145,999,32,-15,-4,98,141,113,3,945,194,-264,-256,164,-37,-350,-565,-745,-57,378,107,-147,999,32,-15,6,87,138,106,-56,960,140,-237,-252,167,-20,-344,-520,-780,-55,382,106,-149,1e3,15,-16,13,76,133,98,-113,968,80,-211,-250,168,-5,-337,-475,-811,-52,386,103,-148,1e3,-3,-16,9,68,128,89,-159,970,23,-185,-248,168,11,-328,-430,-840,-48,386,101,-145,1e3,-2,-17,-5,64,131,86,-156,973,-5,-170,-247,166,28,-317,-382,-867,-43,385,101,-146,1e3,3,-17,-2,63,133,85,-147,977,-27,-153,-246,162,44,-306,-333,-891,-36,385,100,-146,1e3,-1,-17,-1,64,133,85,-132,981,-41,-135,-247,155,62,-294,-280,-914,-27,385,100,-146,1e3,0,-17,0,67,130,86,-110,986,-50,-117,-248,148,81,-281,-219,-934,-13,385,100,-146,1e3,0,-17,0,71,126,89,-81,990,-53,-99,-250,136,100,-268,-156,-951,2,385,100,-146,1e3,0,-17,0,78,119,93,-45,994,-50,-82,-252,118,120,-253,-93,-963,16,385,100,-146,1e3,0,-17,0,85,109,98,-2,997,-43,-65,-249,109,143,-244,6,-970,24,385,100,-146,1e3,0,-17,0,90,105,108,27,998,9,-57,-239,114,155,-237,62,-970,-3,385,100,-146,1e3,0,-17,0,89,109,114,14,998,38,-54,-230,119,163,-232,105,-967,-30,385,100,-146,1e3,0,-17,0,86,111,118,0,997,58,-53,-226,125,170,-230,139,-962,-40,385,100,-146,1e3,0,-17,0,86,112,119,-1,997,63,-53,-224,128,178,-228,170,-958,-41,385,100,-146,1e3,0,-17,0,87,111,118,5,997,60,-52,-221,130,183,-228,191,-954,-46,385,100,-146,1e3,0,-17,0,87,109,115,5,998,45,-52,-219,132,187,-227,207,-950,-49,385,100,-146,1e3,0,-17,0,86,105,110,2,998,23,-52,-218,133,189,-226,218,-948,-52,385,100,-146,1e3,0,-17,0,85,100,104,0,999,-5,-52,-217,134,191,-226,224,-947,-53,385,100,-146,1e3,0,-17,0,85,101,104,-1,999,-6,-52,-217,134,191,-226,225,-946,-54,385,100,-146,1e3,0,-17,0,86,100,105,0,999,1,-52,-217,134,190,-226,222,-947,-53,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-218,133,188,-226,214,-949,-51,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-220,132,185,-227,201,-952,-48,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-222,130,181,-228,183,-955,-44,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-225,127,175,-229,160,-960,-38,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-229,123,168,-230,129,-964,-31,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-233,118,159,-231,91,-968,-22,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-238,110,149,-232,45,-972,-11,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-244,100,138,-232,-8,-973,2,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-244,104,138,-232,-8,-973,1,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-244,102,138,-232,-9,-973,1,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-243,100,140,-232,1,-973,0,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-243,100,139,-232,0,-973,0,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52,-243,100,139,-232,0,-973,0,385,100,-146,1e3,0,-17,0,85,100,105,0,999,0,-52],[-384,453,684,754,48,652,59,-133,566,684,-3,-701,70,-710,142,361,667,-436,-486,-189,-734,-359,464,649,835,91,542,16,-34,608,614,82,-707,5,-703,152,355,597,-445,-462,-40,-766,-333,472,612,892,115,436,-15,65,643,543,167,-704,-59,-688,162,343,527,-444,-427,110,-780,-307,474,575,935,136,325,-44,164,673,472,249,-694,-122,-665,172,325,457,-432,-382,256,-776,-281,470,538,963,155,210,-72,262,698,402,328,-675,-184,-635,182,302,387,-410,-329,395,-754,-255,460,501,976,172,92,-99,361,716,331,403,-649,-244,-598,192,273,317,-378,-268,525,-714,-230,445,464,974,185,-28,-124,359,718,324,400,-659,-268,-577,201,238,247,-339,-201,642,-658,-204,424,428,958,196,-146,-148,355,714,319,398,-644,-285,-588,211,197,178,-291,-130,744,-587,-178,397,391,928,204,-261,-169,352,705,314,396,-628,-303,-598,221,159,107,-223,-40,824,-520,-152,364,354,884,209,-373,-188,349,689,310,393,-612,-319,-608,231,157,34,-67,142,842,-516,-126,325,317,828,211,-478,-204,346,668,305,390,-595,-336,-618,236,170,-35,78,310,800,-507,-101,281,280,760,210,-576,-216,343,641,301,386,-578,-352,-627,239,186,-102,212,460,712,-486,-75,231,243,681,205,-665,-226,340,608,296,383,-561,-368,-635,241,197,-169,336,587,590,-441,-49,175,206,593,198,-745,-232,337,570,292,379,-543,-384,-644,244,202,-235,442,685,440,-376,-21,140,167,533,130,-798,-249,333,526,287,375,-525,-399,-651,277,196,-221,550,608,388,-422,4,166,124,568,-37,-788,-233,330,475,282,370,-507,-414,-659,310,183,-207,644,516,328,-460,28,187,81,586,-203,-756,-211,327,420,278,366,-489,-429,-666,343,165,-193,724,413,261,-487,53,203,39,586,-362,-702,-182,324,358,273,361,-470,-444,-672,354,155,-184,790,331,202,-475,77,212,-4,569,-510,-627,-149,321,291,269,356,-451,-458,-678,348,156,-183,797,329,167,-479,102,216,-47,537,-643,-535,-111,318,218,264,351,-432,-471,-684,344,155,-181,789,337,136,-496,127,213,-89,489,-757,-428,-70,310,154,256,364,-416,-486,-676,339,153,-177,777,344,107,-516,137,218,-118,444,-789,-425,-11,283,160,227,465,-411,-504,-601,336,155,-182,779,368,184,-473,132,229,-136,454,-804,-382,-34,256,161,198,557,-400,-513,-516,339,158,-188,789,366,207,-447,126,235,-153,464,-816,-338,-58,229,155,169,640,-382,-515,-423,342,160,-192,796,364,233,-425,120,235,-171,473,-827,-293,-82,203,150,143,710,-357,-510,-330,345,161,-194,799,361,259,-405,115,229,-189,481,-835,-248,-105,178,168,129,753,-322,-510,-263,346,162,-196,799,360,278,-393,109,217,-206,487,-840,-202,-128,153,181,116,791,-285,-506,-194,346,162,-196,799,361,280,-390,102,204,-223,526,-815,-184,-158,129,187,102,822,-246,-498,-124,344,162,-198,798,368,283,-384,95,187,-239,570,-781,-172,-191,104,188,89,847,-205,-487,-54,341,163,-198,795,375,287,-382,79,171,-239,613,-740,-165,-224,80,183,75,866,-163,-472,17,339,162,-198,789,382,292,-383,66,156,-230,616,-707,-186,-292,55,172,62,878,-120,-454,87,336,161,-195,781,387,298,-389,51,151,-224,650,-642,-212,-347,31,156,58,880,-72,-445,151,332,159,-191,771,392,306,-398,39,142,-213,672,-576,-241,-397,8,144,69,879,-9,-439,185,328,156,-186,757,396,315,-413,33,142,-196,668,-543,-260,-437,-13,142,85,885,81,-425,169,324,152,-178,740,400,326,-431,26,136,-180,662,-508,-278,-476,-29,145,98,886,151,-412,150,319,147,-169,719,402,338,-455,21,128,-162,643,-477,-296,-521,-40,152,110,885,200,-401,128,313,139,-159,694,403,351,-482,15,119,-143,620,-437,-328,-564,-49,157,122,882,242,-390,105,307,130,-147,662,403,365,-517,6,108,-126,591,-386,-374,-602,-57,161,133,878,278,-380,82,301,115,-134,628,401,378,-550,-4,109,-120,593,-350,-407,-600,-64,163,145,874,310,-370,57,293,100,-118,573,393,394,-601,-12,117,-122,610,-332,-425,-581,-69,163,157,869,338,-359,29,294,106,-121,584,399,390,-590,-17,122,-124,624,-321,-435,-564,-73,162,170,864,364,-347,-1,295,106,-124,593,404,387,-578,-21,125,-127,638,-316,-439,-549,-77,159,183,859,388,-333,-34,295,104,-125,593,406,386,-578,-23,125,-131,650,-318,-437,-534,-79,154,197,852,410,-317,-71,296,101,-122,588,399,394,-584,-23,123,-136,662,-327,-429,-521,-81,147,213,844,431,-298,-112,296,101,-120,584,394,399,-587,-21,122,-139,665,-338,-420,-517,-82,138,230,835,451,-273,-161,296,100,-121,586,397,396,-585,-18,121,-138,659,-345,-414,-525,-90,143,243,814,485,-257,-192,296,100,-121,586,396,396,-586,-14,117,-135,647,-350,-410,-539,-97,141,256,791,517,-241,-222,296,100,-121,586,396,396,-586,-9,112,-131,630,-357,-403,-560,-106,136,269,763,551,-226,-250,296,100,-121,586,396,396,-586,-1,105,-128,610,-372,-388,-582,-117,129,281,730,589,-213,-274,296,100,-121,586,396,396,-586,5,101,-125,591,-382,-379,-601,-130,119,293,687,632,-202,-296,296,100,-121,586,396,396,-586,5,103,-126,595,-385,-376,-597,-142,117,296,651,666,-213,-295,296,100,-121,586,396,396,-586,4,101,-127,599,-384,-377,-593,-154,114,294,620,694,-234,-282,296,100,-121,586,396,396,-586,3,101,-125,596,-378,-383,-596,-161,116,291,604,707,-252,-269,296,100,-121,586,396,396,-586,3,100,-126,597,-381,-380,-595,-163,118,287,601,708,-264,-261,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-162,118,284,605,703,-273,-256,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-159,116,281,615,693,-278,-253,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-154,110,278,632,675,-282,-254,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-148,103,276,653,655,-279,-260,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-145,102,281,655,652,-261,-279,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-145,104,282,652,654,-259,-282,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-145,103,281,653,654,-263,-278,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-146,100,278,653,653,-273,-269,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-147,101,278,652,654,-273,-268,296,100,-121,586,396,396,-586,4,100,-126,596,-381,-381,-596,-146,100,279,654,653,-270,-271,296,100,-121,586,396,396,-586],[-151,474,685,197,-574,179,-775,108,547,716,380,-616,361,-588,355,529,688,603,-299,-708,213,-175,477,597,163,-651,227,-705,102,539,657,393,-624,360,-571,333,547,635,453,-469,-680,334,-199,474,510,127,-719,272,-627,90,531,606,452,-567,410,-554,319,551,575,405,-533,-605,431,-224,465,423,89,-777,312,-539,74,517,555,514,-521,455,-507,308,551,515,367,-591,-512,504,-248,451,335,51,-824,348,-445,58,497,503,571,-470,496,-455,296,545,455,323,-638,-408,568,-272,431,248,11,-859,379,-345,43,471,452,622,-415,531,-399,285,533,395,272,-672,-298,621,-297,405,161,-28,-882,405,-240,27,440,401,666,-356,561,-339,274,515,335,217,-694,-183,662,-321,374,74,-67,-893,425,-133,12,403,349,703,-294,586,-276,262,492,276,158,-703,-64,691,-345,336,-13,-105,-892,439,-24,-4,360,298,734,-229,604,-210,251,462,216,97,-699,55,707,-363,297,-99,-128,-871,464,99,-19,311,247,757,-162,617,-143,239,427,156,34,-682,172,710,-346,275,-177,-84,-774,551,299,-35,257,196,772,-94,624,-74,228,387,96,-30,-653,286,700,-316,249,-230,-59,-674,558,480,-51,196,144,781,-25,624,-6,217,340,36,-92,-613,395,678,-310,213,-214,-12,-714,454,533,-66,130,93,782,43,619,63,205,288,-24,-153,-562,495,644,-304,171,-199,35,-741,342,577,-96,130,86,760,121,639,6,194,230,-84,-211,-502,587,599,-295,160,-168,92,-759,231,602,-123,147,93,735,182,650,-63,183,166,-143,-265,-433,668,544,-283,161,-131,151,-766,121,613,-150,159,100,704,241,655,-131,194,139,-193,-331,-326,700,542,-283,160,-111,190,-761,138,605,-166,162,124,665,248,674,-207,225,144,-215,-364,-201,681,603,-286,154,-94,225,-755,183,588,-178,157,151,617,242,695,-279,250,136,-199,-306,-115,658,679,-287,153,-84,247,-759,214,563,-191,160,172,568,240,709,-344,269,132,-182,-246,-35,639,728,-288,157,-79,258,-775,229,530,-203,170,189,517,241,717,-400,277,140,-163,-191,29,645,739,-288,156,-75,267,-789,244,496,-215,174,205,465,240,721,-454,285,143,-144,-134,93,647,745,-288,157,-73,266,-803,261,465,-226,172,221,409,238,721,-505,293,140,-125,-75,154,647,743,-286,157,-73,261,-815,281,435,-238,164,237,352,235,717,-553,301,135,-106,-5,198,662,723,-284,156,-74,250,-824,303,407,-253,160,253,291,227,709,-601,309,127,-87,69,232,682,690,-280,154,-77,235,-832,328,381,-269,151,268,228,216,697,-645,317,116,-67,148,246,698,656,-275,151,-81,214,-837,356,357,-285,137,283,164,204,680,-685,326,110,-52,236,194,691,655,-270,146,-86,189,-838,387,335,-290,139,305,106,175,687,-697,334,114,-48,272,175,655,683,-263,141,-94,158,-835,422,316,-294,136,326,47,145,692,-706,339,118,-44,289,159,639,695,-263,143,-99,145,-835,436,302,-298,127,347,-12,114,693,-711,341,121,-40,302,146,634,697,-265,142,-104,136,-837,445,289,-303,112,368,-70,83,692,-714,342,122,-36,313,136,635,693,-269,140,-109,137,-838,453,270,-298,106,381,-107,71,708,-694,342,123,-36,315,134,635,693,-274,138,-113,143,-836,466,252,-291,112,382,-119,71,722,-678,342,123,-37,312,137,634,694,-277,136,-118,146,-824,491,242,-286,114,381,-124,78,731,-666,340,121,-39,305,145,638,692,-281,133,-125,150,-811,515,234,-282,114,378,-124,90,737,-659,337,118,-43,292,158,644,689,-285,130,-133,155,-792,544,229,-278,111,374,-117,109,738,-655,333,114,-48,274,177,652,685,-291,125,-142,165,-770,575,220,-281,110,371,-116,117,730,-664,328,108,-55,250,203,661,677,-297,118,-152,174,-743,610,213,-286,107,369,-117,121,716,-677,322,99,-63,219,234,672,667,-305,110,-163,190,-709,650,198,-292,100,368,-124,120,696,-697,321,105,-64,215,238,674,666,-312,102,-174,199,-670,689,190,-292,101,366,-119,125,697,-696,320,106,-65,211,242,676,664,-311,107,-176,196,-663,696,194,-292,100,368,-123,121,696,-697,321,104,-64,212,241,674,665,-311,107,-178,195,-658,700,195,-292,100,367,-122,122,697,-696,323,101,-62,223,230,671,669,-312,105,-176,198,-663,696,191,-292,100,367,-122,122,697,-697,324,101,-60,230,222,669,671,-311,102,-172,199,-676,683,190,-292,100,367,-122,122,697,-697,324,101,-60,228,225,669,671,-309,101,-171,192,-683,676,198,-292,100,367,-122,122,697,-697,323,100,-61,226,227,670,670,-309,101,-172,192,-680,679,197,-292,100,367,-122,122,697,-697,323,100,-61,226,226,670,670,-310,100,-171,196,-681,679,193,-292,100,367,-122,122,697,-697,323,100,-61,226,226,670,670,-310,100,-172,194,-680,680,195,-292,100,367,-122,122,697,-697,323,100,-61,226,226,670,670,-310,100,-172,195,-680,680,195,-292,100,367,-122,122,697,-697,323,100,-61,226,226,670,670],[-368,515,700,-18,-172,978,-118,-229,336,653,-852,283,355,-261,18,309,713,-318,743,93,-581,-346,562,675,-57,-314,939,-128,-194,294,580,-780,447,398,-185,64,250,681,-332,768,-113,-535,-324,604,651,-95,-448,879,-136,-159,246,508,-677,592,424,-101,109,185,648,-332,758,-314,-465,-302,640,626,-130,-571,798,-140,-124,192,435,-549,714,434,-14,151,134,605,-270,719,-515,-381,-281,671,601,-163,-681,700,-141,-95,167,375,-444,800,400,58,165,138,537,-118,662,-668,-318,-259,695,576,-192,-775,587,-139,-84,207,335,-397,856,322,81,173,147,475,2,584,-756,-296,-237,714,551,-216,-851,460,-134,-78,238,283,-295,907,294,69,187,166,435,69,481,-810,-329,-215,727,527,-235,-908,324,-126,-73,265,231,-190,945,262,55,202,179,394,133,374,-847,-353,-194,734,502,-249,-944,182,-115,-68,285,179,-83,970,227,41,217,186,353,195,261,-870,-371,-172,736,477,-258,-960,36,-102,-62,299,127,25,981,188,26,231,187,313,253,143,-877,-383,-150,731,452,-261,-955,-110,-86,-57,308,75,133,980,148,11,246,183,272,306,24,-869,-388,-129,721,427,-258,-930,-253,-69,-51,311,23,238,966,105,-4,261,173,231,354,-95,-846,-386,-107,705,403,-250,-885,-390,-50,-46,308,-29,339,939,62,-19,274,177,191,395,-206,-814,-374,-85,684,378,-237,-821,-519,-30,-41,299,-81,435,899,17,-33,286,179,151,430,-311,-770,-355,-64,656,353,-218,-740,-636,-10,-35,285,-132,526,849,-27,-47,298,175,112,458,-412,-715,-331,-42,623,329,-196,-645,-739,10,-30,265,-184,609,787,-71,-61,310,166,72,479,-506,-650,-303,-20,584,304,-169,-537,-826,30,-24,239,-236,684,716,-113,-74,322,151,32,494,-592,-577,-270,1,539,279,-139,-418,-897,49,-33,206,-250,711,691,-35,-122,336,133,-7,496,-675,-493,-234,23,489,254,-106,-291,-948,68,-52,175,-232,702,688,106,-150,345,154,-30,491,-729,-432,-203,45,433,230,-72,-159,-981,84,-71,137,-213,678,671,245,-174,354,170,-52,482,-776,-369,-171,66,371,205,-36,-24,-994,100,-98,153,-200,598,721,271,-222,362,178,-72,460,-821,-289,-177,88,303,180,1,111,-987,113,-124,166,-187,526,756,283,-268,353,176,-83,493,-811,-238,-207,110,229,156,37,243,-961,123,-150,172,-174,450,785,291,-312,344,168,-94,524,-797,-186,-235,131,150,131,73,369,-917,132,-176,174,-160,370,806,298,-352,333,165,-107,566,-770,-143,-258,183,165,127,87,375,-922,-35,-202,169,-147,288,821,302,-389,323,158,-120,607,-737,-101,-279,234,174,124,99,368,-903,-200,-228,159,-133,203,829,303,-423,311,150,-135,655,-694,-62,-293,283,178,122,98,348,-857,-368,-254,142,-120,118,830,302,-454,301,139,-152,700,-649,-44,-295,325,173,119,60,253,-801,-540,-273,157,-123,69,838,264,-472,303,135,-169,706,-664,-62,-239,367,162,116,20,148,-710,-688,-293,166,-126,21,843,226,-488,307,131,-186,696,-689,-73,-188,386,142,124,-93,81,-687,-716,-312,169,-128,-28,844,187,-502,308,125,-202,695,-707,-34,-126,386,128,131,-155,48,-706,-690,-331,166,-131,-76,842,148,-513,309,113,-217,691,-720,5,-62,387,128,130,-151,49,-705,-691,-350,158,-134,-123,836,108,-523,305,106,-231,703,-709,47,-6,387,126,129,-141,47,-706,-693,-358,144,-140,-113,823,87,-550,296,114,-235,732,-679,56,6,388,124,126,-128,42,-705,-696,-360,124,-148,-74,805,74,-583,290,120,-237,752,-656,57,10,390,120,122,-109,38,-705,-700,-367,112,-161,-28,788,18,-615,285,124,-237,768,-638,53,10,394,115,119,-77,32,-705,-704,-370,104,-171,9,772,-17,-635,281,125,-235,780,-625,44,4,399,109,116,-33,30,-705,-708,-364,108,-170,24,769,6,-638,279,124,-232,788,-615,30,-7,398,107,116,-25,25,-707,-706,-360,108,-167,30,767,26,-640,278,123,-227,790,-613,17,-19,399,105,114,-19,18,-707,-707,-359,109,-165,26,766,38,-641,280,122,-226,783,-622,12,-23,398,101,110,-4,4,-707,-707,-360,109,-165,23,766,34,-642,284,119,-227,772,-635,12,-20,398,101,108,1,-1,-707,-707,-362,106,-167,20,766,20,-642,290,114,-229,757,-653,17,-12,398,100,109,0,0,-707,-707,-367,102,-168,4,767,0,-642,298,109,-230,734,-679,19,-9,398,100,109,0,0,-707,-707,-368,101,-166,-5,767,5,-642,308,101,-229,703,-711,14,-12,398,100,108,0,0,-707,-707,-368,101,-166,-5,767,4,-642,308,104,-225,703,-711,0,-24,398,100,108,0,0,-707,-707,-368,100,-168,1,767,-1,-642,306,105,-223,708,-706,-6,-30,398,100,108,0,0,-707,-707,-368,100,-167,0,767,0,-642,306,104,-224,707,-707,-4,-27,398,100,108,0,0,-707,-707,-368,100,-167,0,767,0,-642,306,102,-227,707,-707,5,-18,398,100,108,0,0,-707,-707,-368,100,-167,0,767,0,-642,306,100,-229,707,-707,12,-11,398,100,108,0,0,-707,-707,-368,100,-167,0,767,0,-642,306,100,-229,707,-707,12,-12],[-160,407,687,-867,-11,357,-348,130,332,712,-27,-858,316,403,373,429,709,-17,-889,-439,-131,-206,408,641,-890,76,243,-378,100,308,685,-47,-801,362,474,352,412,683,59,-862,-466,-191,-257,404,598,-892,178,89,-406,77,277,653,-84,-748,401,523,332,388,658,145,-829,-486,-236,-308,395,556,-863,273,-69,-420,55,241,620,-120,-688,437,567,312,358,633,229,-787,-501,-278,-360,379,514,-804,358,-223,-420,33,199,588,-154,-624,469,606,292,322,608,311,-737,-510,-317,-341,348,491,-779,413,-116,-458,13,160,554,-190,-548,506,638,272,281,583,389,-679,-513,-353,-317,313,470,-742,454,-12,-494,0,156,509,-267,-445,532,669,256,239,557,452,-611,-511,-401,-294,272,448,-694,488,92,-522,-18,141,465,-371,-346,500,702,246,197,529,501,-534,-501,-461,-288,235,426,-684,442,158,-558,-20,129,421,-463,-260,527,663,237,150,502,539,-451,-479,-525,-291,202,406,-725,318,165,-588,-21,143,395,-537,-221,531,617,232,108,472,571,-374,-421,-598,-296,165,388,-768,173,144,-600,-20,157,369,-595,-179,536,571,238,116,449,632,-407,-365,-550,-313,144,366,-760,67,100,-639,-19,167,343,-641,-132,546,522,246,129,433,654,-452,-314,-519,-339,138,340,-705,5,33,-708,-18,172,316,-681,-87,553,472,253,137,417,672,-494,-261,-486,-366,126,315,-639,-57,-34,-766,-17,173,289,-716,-43,556,420,262,140,401,684,-531,-207,-455,-376,142,304,-606,-83,-59,-789,-16,168,262,-747,2,555,365,272,141,387,689,-565,-154,-427,-377,149,298,-587,-102,-74,-799,-15,162,235,-775,48,552,305,280,142,371,695,-592,-110,-393,-369,147,296,-587,-115,-78,-798,-14,150,207,-797,95,544,242,287,140,355,702,-614,-66,-356,-361,145,295,-594,-118,-55,-794,-13,133,180,-815,140,533,179,293,136,338,708,-632,-21,-314,-353,140,295,-606,-116,-27,-787,-27,143,166,-831,126,529,117,301,130,321,707,-652,26,-271,-342,133,296,-621,-111,6,-776,-40,148,153,-844,110,523,55,311,120,304,699,-675,76,-223,-330,124,298,-639,-101,43,-762,-54,147,139,-853,95,514,-8,320,109,286,687,-694,136,-167,-316,111,302,-661,-83,87,-740,-68,140,125,-858,79,503,-70,324,107,274,685,-696,174,-130,-307,108,314,-700,-74,112,-701,-80,132,114,-860,61,491,-122,322,114,269,695,-684,189,-115,-307,110,322,-720,-81,114,-680,-89,139,115,-865,35,483,-132,320,117,265,702,-676,200,-104,-310,110,328,-734,-93,109,-663,-98,141,117,-869,9,475,-142,319,119,264,704,-673,203,-101,-312,112,330,-739,-103,105,-657,-106,137,118,-871,-16,466,-152,320,118,265,703,-675,200,-104,-313,112,329,-737,-105,106,-659,-115,132,123,-876,-47,457,-150,321,114,268,698,-681,191,-113,-313,109,327,-730,-102,111,-667,-122,127,129,-879,-75,448,-142,323,108,274,688,-692,175,-128,-313,105,322,-714,-103,113,-683,-121,127,131,-881,-78,448,-133,322,102,281,688,-693,151,-151,-316,100,317,-697,-108,108,-701,-119,126,133,-883,-72,448,-122,319,103,282,699,-683,146,-156,-316,100,318,-700,-108,108,-698,-114,122,134,-885,-56,450,-110,318,104,280,702,-679,151,-150,-316,100,318,-699,-108,108,-699,-108,118,138,-887,-42,451,-86,319,103,279,698,-684,154,-147,-316,100,318,-699,-108,108,-699,-102,112,143,-890,-29,452,-52,321,100,281,690,-692,150,-151,-316,100,318,-699,-108,108,-699,-93,104,149,-891,-7,453,-14,321,100,281,691,-690,151,-151,-316,100,318,-699,-108,108,-699,-88,103,151,-891,13,453,5,321,100,281,691,-691,151,-151,-316,100,318,-699,-108,108,-699,-86,105,150,-891,20,453,7,321,100,281,691,-691,151,-151,-316,100,318,-699,-108,108,-699,-87,105,150,-891,16,453,5,321,100,281,691,-691,151,-151,-316,100,318,-699,-108,108,-699,-90,101,151,-892,3,453,0,321,100,281,691,-691,151,-151,-316,100,318,-699,-108,108,-699,-91,101,152,-892,-7,453,3,321,100,281,691,-691,151,-151,-316,100,318,-699,-108,108,-699,-91,101,152,-892,-6,453,3,321,100,281,691,-691,151,-151,-316,100,318,-699,-108,108,-699,-90,100,151,-892,0,453,0,321,100,281,691,-691,151,-151]];var Hg=["lupa","cafe","taxi","sirene","lua","lupa"],Gg={lupa:"M27 27m-15 0a15 15 0 1 0 30 0a15 15 0 1 0 -30 0M38 38l14 14",cafe:"M12 24h30v14c0 8-6 12-12 12h-6c-6 0-12-4-12-12zM42 28h5c7 0 7 12 0 12h-5M20 8c-4 5 4 6 0 11M31 8c-4 5 4 6 0 11",taxi:"M8 40v-9l6-2 5-11h26l5 11 6 2v9zM18 29h28M24 18v-6h16v6M18 40m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M46 40m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",sirene:"M16 46V32c0-10 7-16 16-16s16 6 16 16v14M10 46h44v8H10zM32 8V4M12 14l-3-3M52 14l3-3M5 30H2M62 30h-3M32 26v12",lua:"M44 38C32 44 18 36 18 23c0-5 2-9 5-13C12 13 6 23 9 35c3 13 17 20 29 15 6-2 10-7 12-13-2 1-4 1-6 1z"},Ru={lupa:"#ffc22e",cafe:"#ff9f6e",taxi:"#ffe066",sirene:"#6fb0ff",lua:"#c79bff"},Iu=[3,4,1,6,2,5];function Pu(n){let t=document.createElement("canvas");t.width=768,t.height=128;let e=t.getContext("2d");for(let s=0;s<6;s++){e.save(),e.translate(s*128,0);let r=n==="noite",a=e.createLinearGradient(0,0,0,128);if(a.addColorStop(0,r?"#3a2f78":"#fffaf0"),a.addColorStop(1,r?"#241c52":"#eadfc8"),e.fillStyle=a,e.fillRect(0,0,128,128),r){let o=Hg[s];e.translate(24,24),e.scale(1.25,1.25),e.strokeStyle=Ru[o],e.lineWidth=5,e.lineCap=e.lineJoin="round",e.shadowColor=Ru[o],e.shadowBlur=10;let l=new Path2D(Gg[o]);e.stroke(l),e.shadowBlur=0,e.lineWidth=1.6,e.strokeStyle="#fff",e.stroke(l)}else{let o=Iu[s],l={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]}[o];e.fillStyle=o===1?"#c22730":"#15131f";for(let[c,h]of l)e.beginPath(),e.arc(34+c*30,34+h*30,o===1?19:12,0,7),e.fill()}e.restore()}let i=new Gn(t);return i.colorSpace=ei,i.anisotropy=4,i}function Wg(){let n=new Vn(1,1,1,6,6,6),t=n.attributes.position,e=n.attributes.normal,i=n.attributes.uv,s=new N,r=new N,a=.13,o=.5-a,l=new Float32Array(t.count*3);for(let c=0;c<t.count;c++){let h=Math.floor(c/49);s.fromBufferAttribute(t,c),r.set(Math.max(-o,Math.min(o,s.x)),Math.max(-o,Math.min(o,s.y)),Math.max(-o,Math.min(o,s.z))),s.sub(r),s.lengthSq()<1e-9&&s.fromBufferAttribute(e,c),s.normalize(),l.set([s.x,s.y,s.z],c*3),e.setXYZ(c,s.x,s.y,s.z),r.addScaledVector(s,a),t.setXYZ(c,r.x,r.y,r.z),i.setX(c,(h+.02+i.getX(c)*.96)/6)}return n.setAttribute("suave",new ne(l,3)),n}var ac=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(n=>new N(...n)),Ra=class{constructor(){this.cena=new Sn,this.cam=new Fe(32,1,.1,60),this.vis=!1;let t=Wg(),e=new se({transparent:!0,depthWrite:!1,uniforms:{a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision mediump float; varying vec2 u; uniform float a; void main(){ gl_FragColor=vec4(0.,0.,.03,smoothstep(1.,.25,length(u))*.62*a); }"});this.mats=[];let i={passos:Pu("passos"),noite:Pu("noite")};this.d=[0,1,2].map(s=>{let r=new se({uniforms:{t:{value:s===2?i.noite:i.passos},bri:{value:0},br:{value:s===2?1:0}},vertexShader:"varying vec2 u; varying vec3 n; varying vec3 v; void main(){ u=uv; n=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); v=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"precision highp float; varying vec2 u; varying vec3 n,v; uniform sampler2D t; uniform float bri,br; void main(){ vec3 c=texture2D(t,u).rgb; vec3 N=normalize(n); float l=dot(N,normalize(vec3(-.4,.85,.4))); float k=smoothstep(-.1,.05,l)*.4+smoothstep(.45,.6,l)*.32+.36; float e=pow(max(0.,dot(reflect(-normalize(v),N),normalize(vec3(-.4,.85,.4)))),30.); c=c*mix(k,.55+k*.5,br)*vec3(1.02,1.,1.04)+e*.35+bri*vec3(.3,.24,.1); gl_FragColor=vec4(c,1.); }"}),a=new se({vertexShader:"attribute vec3 suave; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position+suave*.045,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(.03,.03,.07,1.); }",side:1}),o=new Te,l=new Te;l.add(new Wt(t,r),new Wt(t,a)),o.add(l);let c=new Wt(new _i(1.9,1.9).rotateX(-Math.PI/2),e);return this.cena.add(c,o),this.mats.push(r),{o,dentro:l,s:c}}),this.sombra=e,this.t=0,this.fila=null}tamanho(t,e,i){let s=t-i.l-i.r,r=e-i.t-i.b,a=(i.l+t-i.r)/2,o=(i.t+e-i.b)/2;this.cam.aspect=t/e;let l=Math.min(s,r*1.15,620),c=7.4*e/(l*2*Math.tan(this.cam.fov*Math.PI/360));this.cam.position.set(0,Math.sin(1)*c,Math.cos(1)*c+.2),this.cam.lookAt(0,0,.2),this.cam.setViewOffset(t,e,t/2-a,e/2-o,t,e),this.cam.updateProjectionMatrix()}rolar(t,e){let i=Math.floor(Math.random()*rc.length),s=rc[i],r=s.length/21;this.q=s,this.n=r,this.t=0,this.vis=!0,this.fim=null,this.bate=e,this.ySt=[0,0,0],this.sombra.uniforms.a.value=1,this.sai=0,this.mats.forEach(l=>l.uniforms.bri.value=0);let a=new Oe,o=new N;return this.d.forEach((l,c)=>{let h=((r-1)*3+c)*7;a.set(s[h+3],s[h+4],s[h+5],s[h+6]).normalize();let u=-2,f=0;ac.forEach((g,v)=>{o.copy(g).applyQuaternion(a),o.y>u&&(u=o.y,f=v)});let p=c<2?Iu.indexOf(t[c]):t[2];l.dentro.quaternion.copy(qg(p,f)),l.o.scale.setScalar(1)}),this.passo(0),new Promise(l=>this.fim=l)}passo(t){if(!this.vis)return;this.t+=t;let e=Math.min(this.n-1,this.t*30),i=Math.floor(e),s=Math.min(this.n-1,i+1),r=e-i,a=new Oe,o=new Oe;if(this.d.forEach((l,c)=>{let h=(i*3+c)*7,u=(s*3+c)*7,f=this.q;l.o.position.set((f[h]+(f[u]-f[h])*r)/200,(f[h+1]+(f[u+1]-f[h+1])*r)/200,(f[h+2]+(f[u+2]-f[h+2])*r)/200),a.set(f[h+3],f[h+4],f[h+5],f[h+6]).normalize(),o.set(f[u+3],f[u+4],f[u+5],f[u+6]).normalize(),l.o.quaternion.copy(a.slerp(o,r));let p=l.o.position.y,g=p-this.ySt[c];this.vy&&this.vy[c]<-.05&&g>=-.01&&this.bate&&p<.9&&this.bate(Math.min(1,-this.vy[c]*3)),(this.vy=this.vy||[0,0,0])[c]=g,this.ySt[c]=p,l.s.position.set(l.o.position.x,.01,l.o.position.z),l.s.scale.setScalar(.8+p*.35)}),e>=this.n-1){let l=this.t-(this.n-1)/30;if(this.mats.forEach(c=>c.uniforms.bri.value=Math.max(0,.9-l*2.2)),this.d.forEach(c=>{c.o.position.y+=Math.max(0,Math.sin(Math.min(1,l*3.2)*Math.PI))*.35}),this.fim&&l>.32){let c=this.fim;this.fim=null,c()}}if(this.sai){this.sai+=t*4.5;let l=Math.max(0,1-(this.sai-1));this.d.forEach(c=>c.o.scale.setScalar(Math.max(.001,l))),this.sombra.uniforms.a.value=l,l<=0&&(this.vis=!1)}}sumir(){this.vis&&!this.sai&&(this.sai=1)}};function qg(n,t){let e=new Oe,i=ac[n],s=ac[t];if(n===t)return e;if(i.dot(s)<-.5){let r=Math.abs(i.y)>.5?new N(1,0,0):new N(0,1,0);return e.setFromAxisAngle(r,Math.PI)}return e.setFromUnitVectors(i,s)}var Xg={Int16Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},re={amb:{value:new At(.1,.12,.24)},ap:{value:new N},ac:{value:new At},fp:{value:new N(.2,2.2,.5)},fc:{value:new At(0,0,0)},lp:{value:new N(0,3,6)},ld:{value:new N(0,-.4,-1)},lf:{value:0},la:{value:.12},clarao:{value:0}},Yg=`uniform vec3 uAmb,uAp,uAc,uFp,uFc,uLp,uLd,uOlho; uniform float uLf,uLa,uCla;
float deg(float d){ return smoothstep(-.08,.1,d)*.55+smoothstep(.38,.52,d)*.45; }
vec3 luzes(vec3 b,vec3 p,vec3 n,float ao,float emi){
 vec3 l=b*uAmb*(.35+.65*ao)*(.72+.28*n.y); vec3 d=uAp-p; float r=length(d); l+=b*uAc*(.22+.78*deg(dot(n,d/r)))*(1./(1.+r*r*1.15))*ao*2.6;
 d=uFp-p; r=length(d); d/=r; float co=smoothstep(.80,.93,d.y); l+=b*uFc*co*(.2+.8*deg(dot(n,d)))*ao;
 if(uLf>0.){ d=p-uLp; r=length(d); d/=r; float c=1.-dot(d,uLd); float k=smoothstep(uLa,uLa*.72,c); float an=1.+.25*smoothstep(uLa*.62,uLa*.7,c)*smoothstep(uLa*.8,uLa*.72,c)-.18*smoothstep(uLa*.3,0.,c); l+=b*vec3(1.,.93,.74)*uLf*k*an*(.32+.68*deg(dot(n,-d)))*(.35+.65*ao); l+=b*vec3(.5,.55,.8)*uLf*.035*smoothstep(uLa*4.,uLa,c)*ao; }
 l+=b*uCla*vec3(.8,.9,1.3)*(.3+.7*max(0.,n.y)); l+=b*emi*(1.4+uAc*.8); return l; }
vec3 fecha(vec3 l){ l=l*(1.+l*.12)/(1.+l*.62); return sqrt(max(l,0.)); }`,Du=()=>({uAmb:re.amb,uAp:re.ap,uAc:re.ac,uFp:re.fp,uFc:re.fc,uLp:re.lp,uLd:re.ld,uLf:re.lf,uLa:re.la,uCla:re.clarao,uOlho:It.olho}),Uu="attribute vec3 cor; attribute vec2 ae; varying vec3 vC,vN,vP; varying vec2 vA; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vC=cor; vN=normalize(mat3(modelMatrix)*normal); vA=ae; gl_Position=projectionMatrix*viewMatrix*w; }",Nu=`precision highp float; varying vec3 vC,vN,vP; varying vec2 vA; uniform vec3 uTinta; uniform float uBri; ${Yg} void main(){ vec3 n=normalize(vN);
#ifdef SALA
 float ao=vA.x*vA.x,e=vA.y;
#else
 float ao=1.,e=uBri;
#endif
 vec3 b=vC*uTinta; b*=b; vec3 l=luzes(b,vP,n,ao,e);
#ifndef SALA
 l+=pow(1.-max(0.,dot(n,normalize(uOlho-vP))),3.)*(uAmb*.5+uFc*.05);
#endif
 gl_FragColor=vec4(fecha(l),1.); }`,Jg=()=>new se({defines:{SALA:1},vertexShader:Uu,fragmentShader:Nu,uniforms:fe(Ut({},Du()),{uTinta:{value:new At(1,1,1)},uBri:{value:0}}),side:hi}),lc=(n={})=>new se({vertexShader:Uu,fragmentShader:Nu,uniforms:fe(Ut({},Du()),{uTinta:{value:new At(n.tinta||"#ffffff")},uBri:{value:n.brilho||0}}),side:hi}),Lu=null,Pa=()=>Lu||(Lu=new se({uniforms:{uEsp:It.esp},vertexShader:"attribute vec3 suave; uniform float uEsp; void main(){ float s=length(modelMatrix[0].xyz); gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position+suave*uEsp/s,1.); }",fragmentShader:"precision mediump float; void main(){ gl_FragColor=vec4(.028,.026,.06,1.); }"})),oc={};function cc(n,t){return oc[t]||(oc[t]=gr(n+"sala_"+t+".bin.gz").then(e=>{let i=new DataView(e).getUint32(4,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,i))),r=p=>{let[g,v,m]=s.blocos[p];return new Xg[m](e,8+i+g,v)},a=(p,g)=>Float32Array.from(r(p),v=>v/g),o=(p,g,v)=>new ne(p,g,v),l=new Pe;l.setAttribute("position",o(a("p",8e3),3)),l.setAttribute("normal",o(r("n"),3,!0)),l.setAttribute("cor",o(r("c"),3,!0)),l.setAttribute("ae",o(r("a"),2,!0)),l.setIndex(o(r("i"),1));let c=new Pe;c.setAttribute("position",o(a("hp",8e3),3)),c.setAttribute("suave",o(a("hn",64),3)),c.setIndex(o(r("hi"),1));let h=new Te,u=new Wt(l,Jg()),f=new Wt(c,Pa());return u.frustumCulled=f.frustumCulled=!1,h.add(u,f),{id:t,g:h,esc:s.esc,luz:s.luz,aberta:s.aberta}}).catch(e=>{throw delete oc[t],e}))}var _r=Oc(Xa());var ki=["#ffc22e","#ff5f6b","#4cc9f0","#7be88b","#c77dff","#ff9a5a"],Fu=["chave","bilhete","batom","luva","relogio"],Zg=n=>n[Math.floor(Math.random()*n.length)],Ia=["","d1","d2","d3","d5","d7","p","cli","d8","pol","ap1","ap2","est"],ze=(n,t,e)=>n+(t-n)*e,Ge=(n,t,e)=>Math.max(t,Math.min(e,n)),ii={io:n=>n*n*(3-2*n),sai:n=>1-(1-n)**3,entra:n=>n*n*n,pula:n=>1+(1.9+1)*(n-1)**3+1.9*(n-1)**2,lin:n=>n},La=[[0,[.74,.78,1.04],1.05,"#0c0f22"],[.45,[.58,.64,1],1.12,"#080a1b"],[.72,[.66,.66,1.06],1.05,"#0f0c26"],[.88,[1.5,.95,1.2],.85,"#2a1840"],[1,[7.4,3.5,1.25],.2,"#6f4a72"]],hc=n=>{let t=document.createElement("div");return t.innerHTML=n,t.firstElementChild},yr=class n{static criar(t,e){return J(this,null,function*(){let i=new n(t,e);return yield i.montar(),i})}constructor(t,e){this.el=t,this.o=e,this.base=e.base||"assets/det/",this.mapa=new Tn(e.deitada),this.pl=this.mapa.p,this.som=e.som||(()=>{}),this.tw=[],this.ritmo=1,this.pe={},this.area={t:0,r:0,b:0,l:0},this.onde="cidade",this.k=0,this.pistasO={},this.fechosO={},this.toca=null,this.vivo=!0,this.modo="geral",this.sala=null,this.lento=0,this.q=1,this.giro=0,this.calmo=!!e.calmo,this.meio=!0,this.passa=[],this.proxC=3;let i=e.gl?{}:{failIfMajorPerformanceCaveat:!0};this.r=new or(Ut({antialias:!0,alpha:!1,powerPreference:"high-performance"},i)),this.r.autoClear=!1,this.cv=this.r.domElement,this.cv.className="tela3d",t.appendChild(this.cv),this.rot=hc('<div class="rotulos"></div>'),t.appendChild(this.rot),this.cam=new mr,this.camS=new mr,this.dprMax=Math.min(e.dpr||window.devicePixelRatio||1,2)}montar(){return J(this,null,function*(){if(this.o.soSala){this.P=yield sc(this.base+"pecas.bin.gz"),this.onde="sala",this.rai=new Ts,this.gestos(),this.rot.hidden=!0,this.r.setClearColor("#0b0a17",1),this.ligar();return}let t=this.cid=yield Au(this.base,this.pl),e=this.s=new Sn;e.add(t.grupo),this.P=yield sc(this.base+"pecas.bin.gz"),this.chuva=Cu(this.pl,420),e.add(this.chuva),this.rai=new Ts,this.chao=new Ci(new N(0,1,0),0),Ae.forEach((i,s)=>{let r=this.pl.lotes[i];t.uNeon.p.value[s].set(r.x,.62,r.z+1.25);{let o=new At(_r.default.COR[i]);t.uNeon.c.value[s].set(o.r,o.g,o.b)}let a=hc('<button type="button" class="placa" data-l="'+i+'" style="--c:'+_r.default.COR[i]+'"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Tu[i]+'"/></svg><span>'+X[i].nome+"</span><i hidden></i></button>");a.addEventListener("click",()=>this.tocar({lugar:i})),this.rot.appendChild(a),(this.placas=this.placas||{})[i]=a});for(let i of Ae){let s=this.placas[i];s.style.setProperty("--m",-s.children[1].offsetWidth/2+"px")}this.casinhas(),this.outdoor(),this.dados=new Ra,this.gestos(),this.hora(0,7,!0),this.carros={};for(let i of["policia","taxi"]){let s=Xn(this.P,i,Bi(t));s.visible=!1,s.scale.setScalar(1.15),e.add(s),this.carros[i]=s}this.ligar()})}ligar(){this.tamanho(),this.geral(!0),this.ultimo=performance.now();let t=e=>{this.vivo&&(requestAnimationFrame(t),this.quadro(e))};requestAnimationFrame(t),this.reserva=setInterval(()=>{let e=performance.now();e-this.ultimo>450&&this.quadro(e,!0)},250)}destruir(){this.vivo=!1,clearInterval(this.reserva),this.tw.forEach(t=>t.ok()),this.tw=[],this.r.dispose();try{this.r.forceContextLoss()}catch(t){}this.cv.remove(),this.rot.remove()}tamanho(t){t&&(this.area=t);let e=this.w=this.el.clientWidth||1,i=this.h=this.el.clientHeight||1,s=Math.max(.6,this.dprMax*this.q);this.r.setPixelRatio(s),this.r.setSize(e,i,!1),this.cv.style.width=e+"px",this.cv.style.height=i+"px";let r=Ut({},this.area);this.cam.tamanho(e,i,r),this.dados&&this.dados.tamanho(e,i,r),this.gEst=null,this.modo==="geral"&&this.geral(),this.sala&&this.enquadrar(this.sala.pose,!0)}mov(t,e,i){return new Promise(s=>{if(!this.vivo)return s();this.tw.push({t:0,ms:Math.max(1,t),fn:e,e:i||ii.io,ok:s}),e(0)})}espera(t){return this.mov(t,()=>{},ii.lin)}quadro(t,e){let i=Math.min(.25,Math.max(0,(t-this.ultimo)/1e3));if(!e&&this.meio&&!this.mexe()&&i<.03)return;this.ultimo=t;let s=i;e||(i=Math.min(.06,i));let r=i*this.ritmo;this.t=t;for(let o of this.tw.slice()){o.t+=(e?s:i)*1e3*this.ritmo;let l=Math.min(1,o.t/o.ms);o.fn(o.e(l),l),l>=1&&(this.tw.splice(this.tw.indexOf(o),1),o.ok())}if(It.tempo.value+=i,this.onde==="cidade"){for(let o in this.pe)this.passoPeao(this.pe[o],r);for(let o in this.pistasO){let l=this.pistasO[o];l.rotation.y+=i*2,l.position.y=.42+Math.sin(It.tempo.value*3+l.position.x)*.06}this.sirene(i),this.transito(i)}else this.sala&&this.passoSala(r,i);if(this.dados&&this.dados.passo(r),e||!this.s&&!this.sala)return;let a=this.onde==="cidade"?this.cam:this.camS;this.modo==="vitrine"&&(this.giro+=i,this.cam.al.az=Math.sin(this.giro*.13)*.5),a.passo(i),this.r.clear(),this.r.render(this.onde==="cidade"?this.s:this.sala.s,a.c),this.dados&&this.dados.vis&&(this.r.clearDepth(),this.r.render(this.dados.cena,this.dados.cam)),this.rotulos(),this.medir(s)}mexe(){return this.tw.length||this.dados&&this.dados.vis||this.dedo||this.sala||Object.keys(this.cam.v).some(t=>Math.abs(this.cam.v[t])>.02)}medir(t){if(t>.2||!this.mexe()||(this.md=ze(this.md||.016,t,.06),this.mn=(this.mn||0)+1,this.mn<50))return;let e=.031;if(this.md>e&&this.q*this.dprMax>.7)this.q*=.8,this.mn=0,this.md=.016,this.tamanho();else if(this.md>e*1.5&&!this.magro){if(this.magro=!0,this.mn=0,!this.s)return;this.chuva.visible=!1,this.cid.matChao.uniforms.uMolho.value=.001}}geral(t){if(!this.s)return;this.modo="geral";let e=this.pl;if(!this.gEst){let i=[[-.5,0,-.35],[e.larg+.5,0,-.35],[-.5,0,e.prof+.55],[e.larg+.5,0,e.prof+.55],[1.2,2.5,1.2],[e.larg-1.2,2.5,1.2]],s=null;for(let a of e.deitada?[1,.92,.84,.76]:[1,.92,.84,.76]){let o=this.cam.caber(i,a,0,.99);(!s||o.d<s.d*.985)&&(s=o)}this.gEst=s;let r=2*s.d*Math.tan(this.cam.c.fov*Math.PI/360)/this.h;this.te=+Ge(_r.default.P/r/112,.86,2.4).toFixed(2)}this.cam.ir(this.gEst,3.4),t&&this.cam.cortar()}vitrine(){this.s&&(this.geral(!0),this.modo="vitrine",Object.assign(this.cam.al,{d:this.gEst.d*.82,el:.62}),this.cam.cortar(),this.rot.hidden=!0)}sairVitrine(){this.modo==="vitrine"&&(this.rot.hidden=!1,this.geral())}perto(t){let e=Math.min(this.w-this.area.l-this.area.r,(this.h-this.area.t-this.area.b)*1.05);return t*Ge(560/e,.72,1.5)*(this.h/844)}foco(t,e,i,s,r,a){this.modo="foco",this.cam.ir({x:t,y:.45,z:e,d:Math.min(this.perto(i||13),(this.gEst||{d:60}).d*.95),el:r||.72,az:a||0},s||3.6)}focoLugar(t,e,i){let s=this.pl.lotes[t],r=s.l<this.pl.lin-1;this.foco(s.x,s.z+(r?.7:.5),e||13,i,r?.95:.66,(s.c+.5<this.pl.col/2?1:s.c+.5>this.pl.col/2?-1:0)*.16)}focoPeao(t,e,i){let s=this.pe[t];s&&this.foco(s.b.g.position.x,s.b.g.position.z-.2,e||13,i)}tremer(t){this.calmo||(this.cam.tremor=this.camS.tremor=t||.25)}casinhas(){this.ruas=Object.keys(this.pl.casas).filter(a=>!X[a]);let t=this.ruas.length,e=new _i(.52,.52).rotateX(-Math.PI/2),i=new pe;this.est=new Hn(new Float32Array(t),1),e.setAttribute("e",this.est);let s=new se({transparent:!0,depthWrite:!1,uniforms:{t:It.tempo,c:{value:new At("#ffc22e")},a:{value:1}},vertexShader:"attribute float e; varying vec2 u; varying float v; varying float f; void main(){ u=uv*2.-1.; v=e; vec4 w=instanceMatrix*vec4(position,1.); f=w.x*.9+w.z*.9; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"precision highp float; varying vec2 u; varying float v,f; uniform float t,a; uniform vec3 c; float cx(vec2 p,float r){ vec2 q=abs(p)-r+.22; return length(max(q,0.))-.22; } void main(){ float d=cx(u,.86); float dentro=smoothstep(.03,-.03,d), borda=smoothstep(.13,.07,abs(d+.07)); float pul=.5+.5*sin(t*4.-f); vec3 k=vec3(.80,.86,1.); float o=dentro*.10+borda*.30; if(v>2.5){ k=vec3(.35,1.,.78); o=dentro*.55+borda; } else if(v>1.5){ k=vec3(1.); o=dentro*.9; } else if(v>.5){ k=c; o=dentro*(.28+.22*pul)+borda*.95; } gl_FragColor=vec4(k,o*a); }"}),r=this.ims=new lr(e,s,t);this.ruas.forEach((a,o)=>{let l=this.pl.casas[a];r.setMatrixAt(o,i.makeTranslation(l[0],.014,l[1]))}),r.frustumCulled=!1,r.renderOrder=0,this.s.add(r)}pintarCasas(t){this.ruas.forEach((e,i)=>this.est.array[i]=t(e)),this.est.needsUpdate=!0}alcance(t,e,i){this.alc=e;let s=this.pe[t],r=It.zona.value,a=this.placas;if(!e){for(let l=1;l<13;l++)r[l]=1;Ae.forEach((l,c)=>{a[l].classList.remove("pode","longe","atual"),a[l].lastChild.hidden=!0,this.cid.uNeon.z.value[c]=1}),this.pintarCasas(()=>0),this.escuros();return}let o=s.no;this.ims.material.uniforms.c.value.set(i||"#ffc22e");for(let l=10;l<13;l++)r[l]=.4;Ae.forEach((l,c)=>{let h=this.mapa.dist(o,l),u=(this.fechados||[]).includes(l),f=h>0&&!u&&(e.tudo||h<=e.n);r[Ia.indexOf(l)]=f?1.5:.36,this.cid.uNeon.z.value[c]=f?1.5:.15;let p=a[l],g=p.lastChild;p.classList.toggle("pode",f),p.classList.toggle("longe",!f),p.classList.toggle("atual",h===0),g.hidden=h===0||!!e.tudo||u,g.textContent=h}),this.pintarCasas(l=>{let c=this.mapa.dist(o,l);return!e.tudo&&c>0&&c<=e.n?1:0})}rotaAcesa(t){this.pintarCasas(e=>t&&t.includes(e)?3:0)}outdoor(){let t=document.createElement("canvas");t.width=512,t.height=200;let e=t.getContext("2d");e.fillStyle="#150f36",e.fillRect(0,0,512,200),e.textAlign="center",e.lineJoin="round";for(let[a,o,l,c]of[["O CASO DA",78,54,"#5fe3ff"],["CIDADE",164,92,"#ff5f8f"]])e.font=l+'px "Lilita One",sans-serif',e.shadowColor=c,e.shadowBlur=26,e.fillStyle=c,e.fillText(a,256,o),e.fillText(a,256,o),e.shadowBlur=0,e.fillStyle="rgba(255,255,255,.8)",e.fillText(a,256,o);let i=new Gn(t);i.colorSpace=ei,i.anisotropy=4;let s=this.pl.lotes.est,r=new Wt(new _i(1.62,.64),new se({uniforms:{t:{value:i},l:It.lamp,s:It.tempo},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision mediump float; varying vec2 u; uniform sampler2D t; uniform float l,s; void main(){ float k=min(1.,l)*(sin(s*37.)*sin(s*3.1)>.93?.55:1.); gl_FragColor=vec4(texture2D(t,u).rgb*(k*.95+.05),1.); }"}));r.position.set(s.x,1.43,s.z-.905),this.s.add(r)}jogadores(t){for(let e in this.pe)this.s.remove(this.pe[e].b.g),this.pe[e].pin.remove();this.pe={},t.forEach((e,i)=>{let s=ki[e.id],r=new Is(this.P,"b"+e.av,this.cid,{cor:s,sombra:Eu(s)}),a=hc('<div class="pin" style="--c:'+s+'"><img src="assets/avatar_'+e.av+'.jpg" alt=""><b'+(e.eu?"":" hidden")+">você</b></div>");r.t=i*.3,this.s.add(r.g),this.rot.appendChild(a),this.pe[e.id]={id:e.id,av:e.av,b:r,pin:a,no:e.pos,alvo:new N,dir:0,ax:new N,anda:!1,esc:1,some:0}}),this.arrumar(!0)}lugarDe(t,e){let i=this.pl.casas[t],s=Object.values(this.pe).filter(c=>c.no===t),r=Math.max(0,s.findIndex(c=>c.id===e)),a=s.length;if(a<2)return[i[0],i[1]];let o=X[t]?.62:.46,l=Math.min(o,2.3/a);return[i[0]+(r-(a-1)/2)*l,i[1]+(X[t]?r%2*.24:r%2?.16:-.16)]}arrumar(t){for(let e in this.pe){let i=this.pe[e];if(i.anda)continue;let[s,r]=this.lugarDe(i.no,i.id);i.alvo.set(s,0,r),t&&i.b.g.position.set(s,this.alt(i.no),r)}}alt(t){return X[t]?.07:0}passoPeao(t,e){let i=t.b.g,s=this.cam.at.d/this.h*844,r=Ge(s*.042,1.12,1.6)*t.esc;if(i.scale.setScalar(Math.max(.001,r)),!t.anda){let a=1-Math.exp(-7*e);i.position.x+=(t.alvo.x-i.position.x)*a,i.position.z+=(t.alvo.z-i.position.z)*a,i.position.y+=(this.alt(t.no)-t.some-i.position.y)*a,t.dir=ze(t.dir,0,a*.6)}i.rotation.y=t.dir,i.visible=t.esc>.02,t.b.passo(e)}andar(s,r){return J(this,arguments,function*(t,e,i={}){let a=this.pe[t],o=a.b,l=o.g,c=i.ms||Ge(2600/e.length,190,330);a.anda=!0,this.rotaAcesa(e),o.tocar(c<215?"sprint":"walk",{vel:.67/(c/500)});let h=e.length;for(let f=0;f<h;f++){let p=[l.position.x,l.position.y,l.position.z],g=f===h-1;a.no=e[f];let v=g?this.lugarDe(e[f],t):this.pl.casas[e[f]],m=this.alt(e[f]),d=Math.atan2(v[0]-p[0],v[1]-p[2]),w=a.dir,b=(d-w+Math.PI*3)%(Math.PI*2)-Math.PI;if(!i.longe){let M=e[Math.min(h-1,f+2)],R=this.pl.casas[M];this.foco(ze(v[0],R[0],.4),ze(v[1],R[1],.4)-.1,i.d||14,2.6)}yield this.mov(c,(M,R)=>{l.position.set(ze(p[0],v[0],R),ze(p[1],m,R)+Math.sin(R*Math.PI)*.16,ze(p[2],v[1],R)),a.dir=w+b*Math.min(1,R*2.4)},ii.lin),this.som("passo",X[e[f]]?1:0),i.aoPisar&&i.aoPisar(e[f])}a.anda=!1,o.tocar("idle"),this.rotaAcesa(null),this.arrumar();let u=e[h-1];X[u]&&this.chegou(u)})}chegou(t){let e=Ia.indexOf(t),i=this.placas[t];this.mov(900,s=>It.zona.value[e]=1+(1-s)*1.6),i.classList.remove("chega"),i.offsetWidth,i.classList.add("chega")}sumirPeao(t,e){return J(this,null,function*(){let i=this.pe[t];yield this.mov(e||260,s=>i.esc=1-s,ii.entra)})}surgirPeao(t,e){return J(this,null,function*(){let i=this.pe[t];yield this.mov(e||420,s=>i.esc=s,ii.pula)})}porPeao(t,e){let i=this.pe[t];i.no=e;let[s,r]=this.lugarDe(e,t);i.alvo.set(s,0,r),i.b.g.position.set(s,this.alt(e),r),this.arrumar()}gesto(t,e,i){let s=this.pe[t];if(s)return s.b.tocar(e,Ut({loop:!1},i||{}))}foraDoCaso(t){let e=this.pe[t];e.pin.classList.add("fora"),e.b.mat.uniforms.uTinta.value.setRGB(.5,.5,.56)}bueiro(t,e){return J(this,null,function*(){let i=this.pe[t],s=i.b.g,r=(u,f)=>J(this,null,function*(){let p=Xn(this.P,"tampa",Bi(this.cid)),g=new Wt(new _i(.62,.62).rotateX(-Math.PI/2),new se({transparent:!0,vertexShader:"varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; void main(){ gl_FragColor=vec4(.01,.01,.03,step(length(u),.95)); }"}));return g.position.set(u,.085,f),g.renderOrder=1,p.position.set(u,.08,f),p.scale.setScalar(1.25),this.s.add(p,g),this.som("bueiro"),yield this.mov(380,v=>{p.position.x=u+v*.66,p.rotation.y=v*1.4}),()=>this.mov(300,v=>{p.position.x=u+(1-v)*.66}).then(()=>this.mov(200,v=>p.scale.setScalar(1.25*(1-v)+.001)).then(()=>this.s.remove(p,g)))});this.foco(s.position.x,s.position.z,10,4),i.anda=!0;let a=yield r(s.position.x,s.position.z+.02),o=s.position.y;i.b.tocar("jump",{loop:!1}),yield this.mov(520,(u,f)=>{s.position.y=o+Math.sin(Math.min(1,f*1.5)*Math.PI)*.5-(f>.6?(f-.6)*1.6:0),i.esc=f>.62?Math.max(0,1-(f-.62)*3):1},ii.lin),i.esc=0,a(),i.no=e;let[l,c]=this.lugarDe(e,t);this.focoLugar(e,11,3),yield this.espera(900),s.position.set(l,this.alt(e),c);let h=yield r(l,c+.02);i.b.tocar("jump",{loop:!1}),yield this.mov(520,(u,f)=>{s.position.y=this.alt(e)+Math.sin(f*Math.PI)*.6,i.esc=Math.min(1,f*2.6)},ii.lin),i.esc=1,h(),i.anda=!1,this.arrumar(),this.chegou(e)})}carro(t,e,i,s){return J(this,null,function*(){let r=this.pe[e],a=this.carros[t],o=r.b.g,l=(g,v,m)=>J(this,null,function*(){let d=g.map(R=>this.pl.casas[R]);a.visible=!0;let w=0,b=[0];for(let R=1;R<d.length;R++)w+=Math.hypot(d[R][0]-d[R-1][0],d[R][1]-d[R-1][1]),b.push(w);let M=Math.atan2(d[1][0]-d[0][0],d[1][1]-d[0][1]);yield this.mov(v,(R,A)=>{let T=R*w,I=1;for(;I<d.length-1&&b[I]<T;)I++;let S=(T-b[I-1])/Math.max(1e-6,b[I]-b[I-1]),y=d[I-1],C=d[I],V=ze(y[0],C[0],S),F=ze(y[1],C[1],S),H=Math.atan2(C[0]-y[0],C[1]-y[1]),Z=(H-M+Math.PI*3)%(Math.PI*2)-Math.PI;M+=Z*.28,a.position.set(V+Math.cos(M)*-.16,.05+Math.abs(Math.sin(T*9))*.012,F+Math.sin(M)*.16),a.rotation.y=M,m!==0&&this.foco(V,F,14,4)},ii.io)}),c=g=>X[g]?this.pl.viz[g][0]:g,h=(g,v)=>{let m=c(g),d=c(v);return m===d?[this.pl.viz[m].find(w=>!X[w]),m]:[m,...this.mapa.rota(m,d)]};if(s)this.som("sirene"),this.luzes=a,yield l(h(s,r.no),1500);else{a.visible=!0;let g=this.pl.casas[c(r.no)],v=this.pl.casas[this.pl.viz[c(r.no)].find(m=>!X[m])];this.som("carro"),yield l([this.pl.viz[c(r.no)].find(m=>!X[m]),c(r.no)],500)}this.som("porta"),yield this.sumirPeao(e,220);let u=h(r.no,i);this.som(s?"sirene":"carro"),yield l(u,Ge(u.length*130,900,2300)),r.no=i;let[f,p]=this.lugarDe(i,e);r.alvo.set(f,0,p),o.position.set(f,this.alt(i),p),this.som("porta"),this.surgirPeao(e,380),this.arrumar(),this.chegou(i),yield this.espera(450),this.luzes=null,yield this.mov(260,g=>a.scale.setScalar(1.15*(1-g)+.001)),a.visible=!1,a.scale.setScalar(1.15),It.raio.value=0})}transito(t){if(this.magro||this.calmo)return;for(let f of this.passa.slice()){f.t+=t*f.v;let p=f.t/f.ate,g=f.o;(p>=1||!this.livre(f))&&(f.fim=(f.fim||0)+t*4),g.position[f.eixo]=f.de+f.s*f.t,g.position.y=.05+Math.abs(Math.sin(f.t*9))*.01,g.scale.setScalar(1.02*Math.max(.001,Math.min(1,f.t*1.6)*(1-Math.min(1,f.fim||0)))),f.fim>=1&&(this.s.remove(g),this.passa.splice(this.passa.indexOf(f),1))}if(this.proxC-=t,this.proxC>0||this.passa.length>1)return;this.proxC=3+Math.random()*7;let e=Math.random()<.5,i=_r.default.P,s=e?this.pl.lin:this.pl.col,r=Math.floor(Math.random()*(s+1)),a=Math.random()<.5?1:-1,o=this.cid.caixa,l=e?o.x+.4:o.y+.4,c=(e?o.z:o.w)-.8,h={eixo:e?"x":"z",lado:e?"z":"x",linha:r*i,s:a,de:a>0?l:l+c,ate:c,t:0,v:2.6+Math.random()*1.4};if(!this.livre(h)){this.proxC=1;return}let u=Xn(this.P,Zg(["carro1","carro2","carro3","taxi"]),Bi(this.cid));u.position[h.lado]=h.linha+(e?a:-a)*.27,u.position[h.eixo]=h.de,u.rotation.y=e?a>0?1.5708:-1.5708:a>0?0:3.1416,u.scale.setScalar(.001),h.o=u,this.s.add(u),this.passa.push(h)}livre(t){for(let e in this.pe)if(Math.abs(this.pe[e].b.g.position[t.lado]-t.linha)<.62)return!1;for(let e in this.pistasO)if(Math.abs(this.pistasO[e].position[t.lado]-t.linha)<.5)return!1;for(let e of["policia","taxi"])if(this.carros[e].visible)return!1;return!this.extra}susto(){for(let t in this.pe){let e=this.pe[t];e.anda||setTimeout(()=>this.vivo&&!e.anda&&e.b.tocar("jump",{loop:!1}),Math.random()*260)}}sirene(t){if(this.luzes){this.ls=(this.ls||0)+t;let e=Math.sin(this.ls*11)>0;It.ceu.value.setRGB(this.ceuB.r+(e?.75:0),this.ceuB.g,this.ceuB.b+(e?0:1.1)),this.lsOn=!0}else this.lsOn&&(this.lsOn=!1,It.ceu.value.copy(this.ceuB))}pistas(t,e){for(let i in this.pistasO)if(!t.includes(i)){let s=this.pistasO[i];delete this.pistasO[i],this.mov(420,r=>{s.position.y=.42+r*1.3,s.scale.setScalar(1.3*(1-r)+.001),s.rotation.y+=.3}).then(()=>this.s.remove(s))}for(let i of t)if(!this.pistasO[i]){let s=Xn(this.P,"lupa",Bi(this.cid,{brilho:.5})),r=this.pl.casas[i],a=new Wt(new _i(.95,.95).rotateX(-Math.PI/2),new se({transparent:!0,depthWrite:!1,blending:_s,uniforms:{t:It.tempo},vertexShader:"varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision mediump float; varying vec2 u; uniform float t; void main(){ float r=length(u); float a=smoothstep(1.,0.,r)*.45+smoothstep(.09,0.,abs(r-fract(t*.6)))*(1.-fract(t*.6))*.7; gl_FragColor=vec4(vec3(1.,.78,.25)*a,1.); }"}));a.position.y=-.4,s.add(a),s.position.set(r[0],.42,r[1]),s.children.forEach(o=>o.renderOrder=3),this.s.add(s),this.pistasO[i]=s,e?s.scale.setScalar(1.3):this.mov(500,o=>s.scale.setScalar(1.3*o+.001),ii.pula)}}estados(t,e){t=t||[],this.fechados=t;for(let i of Ae){let s=this.placas[i],r=t.includes(i);if(r!==s.classList.contains("fechada")&&s.classList.toggle("fechada",r),s.classList.toggle("revirada",!!e&&e.includes(i)),r&&!this.fechosO[i]&&this.barrar(i,!0),!r&&this.fechosO[i]){let a=this.fechosO[i];delete this.fechosO[i],this.mov(400,o=>a.scale.setScalar(1-o+.001)).then(()=>this.s.remove(a))}}this.escuros()}escuros(){if(!this.alc)for(let t of Ae)It.zona.value[Ia.indexOf(t)]=(this.fechados||[]).includes(t)?.45:1}barrar(t,e){let i=this.pl.lotes[t],s=new Te,r=Xn(this.P,"fita",Bi(this.cid,{brilho:.25})),a=[];s.add(r);for(let o of[-.62,0,.62]){let l=Xn(this.P,"cone",Bi(this.cid,{brilho:.2}));l.position.set(o,0,.22),l.scale.setScalar(1.25),s.add(l),a.push(l)}return s.position.set(i.x,.07,i.z+1.02),this.s.add(s),this.fechosO[t]=s,e?Promise.resolve():Promise.all([r,...a].map((o,l)=>{let c=o.position.y;return o.position.y=4,this.espera(l*130).then(()=>this.mov(420,h=>o.position.y=c+(1-h)*4,h=>h<1/2.75?7.5625*h*h:h<2/2.75?7.5625*(h-=1.5/2.75)*h+.75:h<2.5/2.75?7.5625*(h-=2.25/2.75)*h+.9375:7.5625*(h-=2.625/2.75)*h+.984)).then(()=>this.som("cone"))}))}fechar(t){return J(this,null,function*(){this.focoLugar(t,15,3),this.som("sirene"),this.luzes=this.carros.policia,yield this.espera(500),this.fechados=(this.fechados||[]).concat([t]),yield this.barrar(t),this.placas[t].classList.add("fechada");let e=Ia.indexOf(t);yield this.mov(500,i=>It.zona.value[e]=1-i*.55),this.luzes=null})}hora(t,e,i){let s=Ge(t/e,0,1),r=0;for(;r<La.length-2&&La[r+1][0]<s;)r++;let a=La[r],o=La[r+1],l=Ge((s-a[0])/(o[0]-a[0]),0,1),c={c:new At(...a[1].map((f,p)=>ze(f,o[1][p],l))),l:ze(a[2],o[2],l),f:new At(a[3]).lerp(new At(o[3]),l)};this.lampB=c.l;let h={c:(this.ceuB||c.c).clone(),l:It.lamp.value,f:It.fundo.value.clone()};this.ceuB=c.c.clone();let u=f=>{It.ceu.value.copy(h.c).lerp(c.c,f),It.lamp.value=ze(h.l,c.l,f),It.fundo.value.copy(h.f).lerp(c.f,f),this.r.setClearColor(It.fundo.value.clone().multiplyScalar(.9),1),this.el.style.setProperty("--ceu","#"+It.fundo.value.getHexString())};return i?(u(1),Promise.resolve()):this.mov(1700,u)}apagao(t,e){return J(this,null,function*(){this.apagado=t,t&&!e&&this.susto();let i=this.cid.uNeon.z.value,s=t?.05:this.lampB;if(this.rot.classList.toggle("breu",t),e){It.lamp.value=s,i.fill(t?0:1);return}this.som(t?"queda":"liga");for(let r of t?[.2,1,.1,.7,0]:[.6,.1,1])It.lamp.value=ze(.05,this.lampB,r),i.fill(r),yield this.espera(90+Math.random()*120);It.lamp.value=s,i.fill(t?0:1)})}temporal(t){this.temp=t,this.chuva.material.uniforms.uForca.value=t?2.3:1,t&&(this.relampago(),this.susto())}relampago(){return J(this,null,function*(){if(!this.calmo){for(let t of[1,.15,.7,0])It.raio.value=t*2.4,yield this.espera(70);It.raio.value=0}})}vulto(t){return J(this,null,function*(){let e=new Is(this.P,"vul",this.cid,{}),i=[t[0],...this.mapa.rota(t[0],t[t.length-1])],s=e.g;s.scale.setScalar(1.45),this.s.add(s);let r=this.pl.casas[i[0]];s.position.set(r[0],0,r[1]),this.foco(r[0],r[1],13,3.4),e.tocar("sprint",{vel:1.3}),this.extra=e;let a=this.passoPeao,o=c=>e.passo(c);yield this.mov(400,c=>{s.scale.setScalar(1.45*c+.001),o(.016)});let l=[t[0]];this.pistas(l),this.som("vulto");for(let c=1;c<i.length;c++){let h=this.pl.casas[i[c-1]],u=this.pl.casas[i[c]];s.rotation.y=Math.atan2(u[0]-h[0],u[1]-h[1]),this.foco(u[0],u[1],14,3);let f=0;yield this.mov(150,(p,g)=>{s.position.set(ze(h[0],u[0],g),0,ze(h[1],u[1],g)),o((g-f)*.15),f=g},ii.lin),this.som("passo",0)}this.pistas(t),yield this.mov(500,c=>{s.scale.setScalar(1.45*(1-c)+.001),o(.016)}),this.s.remove(s),this.extra=null})}rotulos(){if(this.onde!=="cidade"||this.rot.hidden){this.rotFora||(this.rotFora=!0,this.rot.style.visibility="hidden");return}this.rotFora&&(this.rotFora=!1,this.rot.style.visibility="");let t=this.cam.c,e=new N,i=this.w,s=this.h,r=(o,l,c,h)=>{e.set(l,c,h).project(t);let u=Math.round((e.x*.5+.5)*i*2)/2,f=Math.round((.5-e.y*.5)*s*2)/2,p="translate("+u+"px,"+f+"px)"+(this.te===1?"":" scale("+this.te+")");o._t!==p&&(o._t=p,o.style.transform=p)},a=this.modo==="geral"||this.modo==="vitrine";for(let o in this.placas){let l=this.pl.lotes[o],c=this.placas[o];r(c,l.x,a?.1:.5,l.z+1.3);let h=this.modo==="foco"&&Math.hypot(l.x-this.cam.al.x,l.z+.6-this.cam.al.z)>2.5;c._s!==h&&(c._s=h,c.classList.toggle("some",h))}for(let o in this.pe){let l=this.pe[o],c=l.b.g,h=l.esc>.3;l.pin._v!==h&&(l.pin._v=h,l.pin.style.opacity=h?"":"0"),r(l.pin,c.position.x,c.position.y+c.scale.x*1.02,c.position.z);let u=20+Math.round(c.position.z*10)+(this.vezI===l.id?300:0);l.pin._z!==u&&(l.pin._z=u,l.pin.style.zIndex=u)}}vez(t){this.vezI=t;for(let e in this.pe)this.pe[e].pin.classList.toggle("vez",+e===t)}tocar(t){this.toca&&this.onde==="cidade"&&this.toca(t)}achar(t,e){let i=new ae(t/this.w*2-1,1-e/this.h*2);this.rai.setFromCamera(i,this.cam.c);let s=this.rai.ray,r=null,a=1e9,o=new N;for(let l of Ae){let c=this.pl.lotes[l],h=l==="p"?.9:1.9,u=[c.x-1.1,0,c.z-1.1],f=[c.x+1.1,h,c.z+1.1],p=s.origin.toArray(),g=s.direction.toArray(),v=0,m=1e9;for(let d=0;d<3;d++){let w=(u[d]-p[d])/g[d],b=(f[d]-p[d])/g[d];w>b&&([w,b]=[b,w]),v=Math.max(v,w),m=Math.min(m,b)}v<m&&v<a&&(a=v,r={lugar:l})}if(s.intersectPlane(this.chao,o)){let l=null,c=.6;for(let h of this.ruas){let u=this.pl.casas[h],f=Math.hypot(u[0]-o.x,u[1]-o.z);f<c&&(c=f,l=h)}if(l&&(!r||o.distanceTo(s.origin)<a+.3))return{casa:l}}return r}gestos(){let t=new Map,e=this.cv,i=l=>{let c=e.getBoundingClientRect();return[l.clientX-c.left,l.clientY-c.top]},s=null,r=0,a=0;e.addEventListener("pointerdown",l=>{try{e.setPointerCapture(l.pointerId)}catch(c){}if(t.set(l.pointerId,i(l)),this.dedo=!0,r=0,s=i(l),this.sala&&this.sala.mira&&this.sala.mira(s),t.size===2){let[c,h]=[...t.values()];a=Math.hypot(c[0]-h[0],c[1]-h[1])}}),e.addEventListener("pointermove",l=>{let c=i(l);if(this.sala&&this.sala.mira&&(t.has(l.pointerId)||l.pointerType==="mouse")){this.sala.mira(c);return}let h=t.get(l.pointerId);if(!h||(t.set(l.pointerId,c),r+=Math.hypot(c[0]-h[0],c[1]-h[1]),this.onde!=="cidade"||r<9||this.modo==="vitrine"))return;let u=this.cam.al;if(t.size===2){let[f,p]=[...t.values()],g=Math.hypot(f[0]-p[0],f[1]-p[1]);a&&(u.d=Ge(u.d*a/g,this.gEst.d*.32,this.gEst.d*1.05)),a=g}else{let f=2*u.d*Math.tan(this.cam.c.fov*Math.PI/360)/this.h;u.x=Ge(u.x-(c[0]-h[0])*f,0,this.pl.larg),u.z=Ge(u.z-(c[1]-h[1])*f/Math.sin(u.el),0,this.pl.prof)}this.modo="livre",this.cam.rig=11});let o=l=>{let c=t.delete(l.pointerId);if(t.size||(this.dedo=!1),c&&!t.size&&r<12&&s&&l.type==="pointerup"&&this.onde==="cidade"&&this.modo!=="vitrine"){let h=this.achar(s[0],s[1]);h&&this.tocar(h)}};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("wheel",l=>{this.onde!=="cidade"||this.modo==="vitrine"||(l.preventDefault(),this.cam.al.d=Ge(this.cam.al.d*(1+l.deltaY*.001),this.gEst.d*.32,this.gEst.d*1.05),this.modo="livre",this.cam.rig=9)},{passive:!1})}iris(t){if(this.calmo)return Promise.resolve();let e=this.area,i=(e.l+this.w-e.r)/2,s=(e.t+this.h-e.b)/2,r=Math.hypot(this.w,this.h)*.75;return this.mov(t?330:420,a=>{let o=t?r*(1-a):r*a;this.cv.style.clipPath=this.cv.style.webkitClipPath=!t&&a>=1?"":"circle("+o.toFixed(0)+"px at "+i+"px "+s+"px)"},t?ii.sai:ii.entra)}enquadrar(t,e){let i={geral:[[[-1.95,-.1,1.45],[1.9,-.1,1.45],[1.9,0,-1.5],[-1.95,1.5,-1.5],[1.9,1.5,-1.5],[-1.95,1.4,1.45]],.74,.3],cadeira:[[[-1.05,0,.95],[1.2,0,.95],[-1.05,1.3,0],[1.2,1.3,0]],.44,.24]}[t];this.sala.pose=t;let s=Ut({},this.area);t==="cadeira"&&this.extra&&(s.b+=this.extra.b),this.camS.tamanho(this.w,this.h,s);let r=this.camS.caber(i[0],i[1],i[2],.98);this.camS.ir(r,1.8),e&&this.camS.cortar()}entrar(t,e){return J(this,null,function*(){let i=yield cc(this.base,t),s=new Sn;s.add(i.g),this.onde==="cidade"&&(yield this.iris(!0)),this.sala={l:t,S:i,s,bon:[],obj:[],t:0},this.onde="sala",this.el.classList.add("dentro"),re.ap.value.fromArray(i.luz),re.lf.value=0,re.clarao.value=0,re.fc.value.setRGB(0,0,0),this.salaCor=new At(i.luz[3]),this.enquadrar(e,!0)})}preparar(){return J(this,null,function*(){for(let t of Ae){if(!this.vivo)return;try{yield cc(this.base,t)}catch(e){}yield new Promise(e=>setTimeout(e,250))}})}sair(){return J(this,null,function*(){if(!(this.onde==="cidade"||!this.sala)){if(yield this.iris(!0),this.sala=null,!this.s){this.cv.style.clipPath=this.cv.style.webkitClipPath="",this.r.clear();return}this.onde="cidade",this.el.classList.remove("dentro"),this.iris(!1)}})}boneco(t,e,i,s,r){let a=new Is(this.P,t,this.cid,{mats:{corpo:lc(),traco:Pa()}});return a.g.position.set(e,0,i),a.g.rotation.y=s,a.tocar(r||"idle"),a.passo(.2),this.sala.s.add(a.g),this.sala.bon.push(a),a}coisa(t,e,i,s,r,a,o){let l=new Te,c=this.P.G[t];return l.add(new Wt(c.g,lc(o)),new Wt(c.h,Pa())),l.position.set(e,i,s),l.rotation.y=r||0,l.scale.setScalar(a||1),this.sala.s.add(l),l}cena(t,e,i,s){return J(this,null,function*(){yield this.entrar(t,"cadeira");let r=t==="p"?[.14,.17,.32]:[.085,.09,.17];re.amb.value.setRGB(...r),re.ac.value.copy(this.salaCor).multiplyScalar(.3),re.fp.value.set(.12,2.5,.42),this.coisa("cadeira",.12,0,.3,.25,1.05);let a=this.boneco(e,.12,.33,.25,"sit");a.corpo.position.y=.2,this.coisa("mesinha",.88,0,.52,0,1);let o=this.coisa(i,.88,.34,.52,-.3,i==="corda"?.62:.78),l=s?this.boneco(s,-.72,.72,2.1,"idle"):null,c=this.coisa("lustre",.12,1.42,.42,0,1,{brilho:.6});["faca","tesoura"].includes(i)&&(o.position.y+=i==="faca"?.22:0),this.sala.lu=c,this.sala.arma=o,this.sala.sus=a,this.sala.det=l,this.som("luz"),this.iris(!1),this.camS.al.d*=.9,this.camS.al.az-=.14,this.camS.rig=.75,yield this.mov(520,(h,u)=>{let f=u<.25?.9:u<.4?.1:1;re.fc.value.setRGB(2.5*f,2.1*f,1.42*f)},ii.lin),l&&l.tocar("interact-right",{loop:!1}),this.mov(700,(h,u)=>{o.scale.setScalar((i==="corda"?.62:.78)*(1+Math.sin(u*Math.PI)*.45)),o.rotation.y=-.3+h*Math.PI*2})})}reacao(t){let e=this.sala;e&&e.sus&&e.sus.tocar(t?"emote-yes":"emote-no",{loop:!1,volta:"sit"})}passoSala(t,e){let i=this.sala;i.t+=e;for(let s of i.bon)s.passo(t);i.lu&&(i.lu.rotation.z=Math.sin(i.t*1.7)*.07,re.fp.value.x=.12+Math.sin(i.t*1.7)*.12),i.passo&&i.passo(t,e)}raioSala(t,e){let i=new ae(t/this.w*2-1,1-e/this.h*2);this.rai.setFromCamera(i,this.camS.c);let s=this.rai.ray,r=s.origin,a=s.direction,o=1e9;return a.y<0&&(o=Math.min(o,-r.y/a.y)),a.z<0&&(o=Math.min(o,Math.max(0,(-1.45-r.z)/a.z))),a.x<0&&(o=Math.min(o,Math.max(0,(-1.85-r.x)/a.x))),r.clone().addScaledVector(a,o)}buscar(t){return J(this,null,function*(){yield this.entrar(t.l,"geral");let e=this.sala,i=e.S.esc,s=i[t.semente%i.length],r=Fu[Math.floor(t.semente/17)%Fu.length],a=this.coisa(r,s[0],s[1]+(r==="bilhete"?.012:r==="luva"?.02:.03),s[2],.42+(t.semente%7-3)*.12,r==="bilhete"?1.25:1.4),o=new N(s[0],s[1]+.12,s[2]);r==="chave"&&(a.position.y+=.12),re.amb.value.setRGB(.022,.027,.062),re.ac.value.setRGB(0,0,0),re.lp.value.copy(this.camS.c.position),this.camS.passo(0),this.camS.c.updateMatrixWorld(),re.lp.value.copy(this.camS.c.position);let l=new N,c=()=>(l.copy(o).project(this.camS.c),[(l.x*.5+.5)*this.w,(.5-l.y*.5)*this.h]),h=this.area,u=[(h.l+this.w-h.r)/2,(h.t+this.h-h.b)/2],f=Ge(Math.min(this.w-h.l-h.r,this.h-h.t-h.b)*.155,40,150),p=c(),g=[p[0]>u[0]?h.l+(this.w-h.l-h.r)*.2:this.w-h.r-(this.w-h.l-h.r)*.2,p[1]>u[1]?ze(u[1],h.t,.42):ze(u[1],this.h-h.b,.42)],v=g.slice(),m=0,d={x:0,y:0},w=()=>{let M=this.raioSala(v[0],v[1]),R=M.sub(re.lp.value).normalize();re.ld.value.copy(R);let A=f/this.h*2*Math.tan(this.camS.c.fov*Math.PI/360);re.la.value=1-Math.cos(Math.atan(A))};w(),this.som("lanterna"),this.iris(!1),yield this.mov(260,M=>re.lf.value=M*2.6);let b=!1;if(t.interativo){e.mira=A=>{g=A.slice()};let M=A=>{let T={ArrowLeft:["x",-1],ArrowRight:["x",1],ArrowUp:["y",-1],ArrowDown:["y",1]}[A.key];T&&(d[T[0]]=A.type==="keydown"?T[1]:0,A.preventDefault(),A.stopPropagation())};window.addEventListener("keydown",M,!0),window.addEventListener("keyup",M,!0);let R=0;b=yield new Promise(A=>{let T=0,I=!1;e.passo=(S,y)=>{if(I)return;T+=y;let C=Math.min(this.w,this.h)*.75*y;(d.x||d.y)&&(g[0]=Ge(g[0]+d.x*C,0,this.w),g[1]=Ge(g[1]+d.y*C,0,this.h));let V=1-Math.exp(-16*y);v[0]+=(g[0]-v[0])*V,v[1]+=(g[1]-v[1])*V,w();let F=c(),H=Math.hypot(F[0]-v[0],F[1]-v[1]);m=H<f*.62?m+y:Math.max(0,m-y*2),a.children[0].material.uniforms.uBri.value=0+(H<f?.5+.4*Math.sin(e.t*16):0),a.scale.setScalar((r==="bilhete"?1.25:1.4)*(1+Math.min(1,m*2)*.35)),R-=y,R<0&&(this.som("bip",Ge(1-H/(this.w*.7),0,1)),R=Ge(H/this.w,.12,.9)),t.aoTempo&&t.aoTempo(1-T/t.tempo,m/.45,v,f),m>.45?(I=!0,A(!0)):T>t.tempo&&(I=!0,A(!1))}}),window.removeEventListener("keydown",M,!0),window.removeEventListener("keyup",M,!0),e.mira=null,e.passo=null}else{let M=t.det?this.boneco(t.det,-.2,.95,2.7,"idle"):null,R=this.w*.24;e.passo=(A,T)=>{let I=e.t*1.9;v[0]=u[0]+Math.sin(I)*R,v[1]=u[1]+Math.sin(I*1.7+1)*R*.55,w(),M&&(M.g.rotation.y=2.7+Math.sin(I)*-.7)},yield Promise.race([this.espera(t.espera||2100),t.ate||new Promise(()=>{})]),e.passo=null,b=!!t.achou}if(b){this.som("achou");let M=a.position.clone(),R=this.camS.c.position.clone().sub(M).normalize();re.fc.value.setRGB(.4,.34,.2),a.children[0].material.uniforms.uBri.value=.7,yield this.mov(760,(A,T)=>{a.position.copy(M).addScaledVector(R,A*2.2),a.position.y+=Math.sin(T*Math.PI)*.12,a.scale.setScalar(1.6+A*1.5),a.rotation.y=.42+A*6.28,re.amb.value.setRGB(.03+A*.14,.035+A*.14,.08+A*.2)},ii.sai),yield this.espera(260)}else t.interativo&&(this.som("apaga"),yield this.mov(380,M=>re.lf.value=2.6*(1-M)));return re.lf.value=0,yield this.sair(),b})}rolar(t){return J(this,null,function*(){this.geral(),this.rot.classList.add("rola"),setTimeout(()=>this.rot.classList.remove("rola"),2900/this.ritmo),yield this.dados.rolar(t,e=>this.som("dado",e)),setTimeout(()=>this.dados.sumir(),900/this.ritmo)})}};var Tt=(n,t)=>(t||document).querySelector(n),ni=(n,t)=>Array.from((t||document).querySelectorAll(n)),Vi=(n,t)=>{try{let e=localStorage.getItem("cd_det_"+n);return e==null?t:e}catch(e){return t}},Ze=(n,t)=>{try{t==null?localStorage.removeItem("cd_det_"+n):localStorage.setItem("cd_det_"+n,t)}catch(e){}},wn=n=>n[Math.floor(Math.random()*n.length)],Ou=n=>n.charAt(0).toUpperCase()+n.slice(1),yi=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),le=(n,t)=>'<svg viewBox="0 0 '+(t||24)+" "+(t||24)+'" fill="none" stroke="currentColor" stroke-width="'+(t===32?2.6:2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n+"</svg>",zt={bloco:le('<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>'),sair:le('<path d="M15 5l-7 7 7 7"/>'),x:le('<path d="M6 6l12 12M18 6L6 18"/>'),som:le('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9c1.500 2 1.500 4 0 6"/>'),mudo:le('<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>'),lua:le('<path d="M20 14A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10z"/>'),sol:le('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),mapa:le('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'),tv:le('<path d="M3 5h18v12H3zM8 21h8"/>'),gente:le('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2.500.8 3.500 2.800 3.500 5.500"/>'),um:le('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.500-7 8-7s8 2 8 7"/>'),cadeado:le('<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'),dado:le('<path d="M4 4h16v16H4z"/><path d="M8.500 8.500h.01M15.500 15.500h.01M12 12h.01" stroke-width="3"/>'),copiar:le('<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>'),raio:le('<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'),breu:le('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.8.8 1 1.500 1 2.500h6c0-1 .2-1.700 1-2.500A6 6 0 0 0 12 3zM4 4l16 16"/>'),fone:le('<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2C10.500 21 3 13.500 3 5a2 2 0 0 1 2-2z"/>'),vulto:le('<path d="M5 9h14M7.500 9l1-5h7l1 5M12 12c-4 0-7 3-7 9h14c0-6-3-9-7-9z"/>'),troca:le('<path d="M4 8h13l-3-4M20 16H7l3 4"/>'),sirene:le('<path d="M6 17v-4a6 6 0 0 1 12 0v4M4 17h16v4H4zM12 4V2M4.500 7L3 5.500M19.500 7L21 5.500"/>'),lupa:le('<circle cx="10" cy="10" r="6"/><path d="M14.500 14.500L21 21"/>'),cafe:le('<path d="M4 9h12v5c0 4-3 6-6 6s-6-2-6-6zM16 10h2c3 0 3 5 0 5h-2M8 3c-1.500 2 1.500 2 0 4M12 3c-1.500 2 1.500 2 0 4"/>'),taxi:le('<path d="M3 16v-4l2.500-1 2-4h9l2 4L21 12v4zM10 7V4h4v3M5.500 11h13"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>')},Ls={d1:zt.cafe,d2:le('<circle cx="8" cy="8" r="4.500"/><path d="M11.500 11.500L20 20M17 17l2.500-2.500M14 14l2-2"/>'),d3:le('<path d="M4 5c5 2 11 2 16 0 1 8-3 15-8 15S3 13 4 5zM8 10h2M14 10h2M9 15c2 1.500 4 1.500 6 0"/>'),d5:le('<path d="M9 7L7 3h10l-2 4M9 7h6c4 4 5 7 5 10 0 2-1.500 4-4 4H8c-2.500 0-4-2-4-4 0-3 1-6 5-10zM12 10.500v7M14 12h-3a1.500 1.500 0 0 0 0 3h2a1.500 1.500 0 0 1 0 3h-3"/>'),d7:le('<path d="M3 6h7l2 2h9v12H3zM8 13h8M8 16h5"/>'),p:le('<path d="M4 4h12v8H9l-4 3v-3H4zM19 8h2v8h-1v3l-4-3h-5"/>'),cli:le('<path d="M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9"/>'),d8:le('<path d="M7 10a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5.500 1.500M10 10a2 2 0 0 1 4 0c0 1.500-1.500 2-1.500 3.500M20 5c1.500 3 1.500 7 0 10"/>'),pol:le('<path d="M3 16v-4l2.500-1 2-4h9l2 4L21 12v4zM10 7V4.500h4V7M5.500 11h13"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/><path d="M8 3L7 2M16 3l1-1"/>')},$g='<svg class="bolha" viewBox="0 0 64 64" fill="#6fe86a" stroke="#0b0a17" stroke-width="1.8" aria-hidden="true"><circle cx="50" cy="22" r="3.4"/><circle cx="56" cy="12" r="2.4"/><circle cx="11" cy="17" r="2.8"/></svg>',cn=(n,t,e)=>'<img class="av '+(e||"")+'" src="assets/avatar_'+n+(t?"_"+t:"")+'.jpg" alt="">';function We(n,t,e){let i=X[n],s=t?"button":"span";return"<"+s+(t?' type="button" '+t:"")+' class="carta '+i.tipo+" k-"+n+(e?" "+e:"")+'">'+(i.tipo==="s"?'<img src="assets/avatar_'+i.av+'.jpg" alt="">':i.tipo==="a"?'<div><img class="arma" src="assets/arma_'+n+'.webp" alt="">'+(n==="veneno"?$g:"")+"</div>":'<img class="lg" src="assets/det/lug_'+n+'.webp" alt="">')+"<b"+(i.nome.length>8?' class="lg"':"")+">"+i.nome+"</b></"+s+">"}var Ua=(n,t,e)=>{let i=ri[n],s=t?"button":"span";return"<"+s+(t?' type="button" '+t:"")+' class="prova '+(e||"")+'"><i>'+Ls[n]+"</i><b>"+i.nome+"</b><small>"+i.faz+"</small></"+s+">"};function Na(n,t){let e=i=>'<img class="'+i+'" src="assets/env_'+i+'.webp" alt="">';return'<div class="env '+n+'">'+e("dentro")+(t||"")+e("frente")+'<div class="tampa">'+e("aba")+e("verso")+"</div>"+e("lacre1")+e("lacre2")+"</div>"}var qt=(n,t,e,i)=>'<button type="button" class="btn '+(e||"")+'" data-a="'+n+'"'+(i||"")+">"+t+"</button>",hn=(n,t)=>'<div class="cab"><h2>'+n+"</h2>"+(t?"":'<button type="button" class="ic" data-a="fechar" aria-label="Fechar">'+zt.x+"</button>")+"</div>";function Yn(n,t){n&&(n.classList.remove(t),n.offsetWidth,n.classList.add(t))}var fi=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(t){}},uc=null,Da=null,Zt={el:null,meio:!1,aberta:()=>!Zt.el.hidden};function Ui(n,t={}){let e=Zt.el,i=e.firstElementChild,s=t.fica&&!e.hidden?i.scrollTop:0;if(e.hidden&&(Da=document.activeElement),e.className=(t.meio?"meio ":"")+(t.cls||""),Zt.preso=!!t.preso,i.innerHTML=n,e.hidden=!1,i.scrollTop=s,t.fica||(uc=t.aoFechar||null),document.body.classList.contains("setas")&&!i.contains(document.activeElement)){let r=Tt("button:not(:disabled)",i);r&&r.focus()}return i}function Mi(n){if(Zt.el.hidden)return;Zt.el.hidden=!0,Zt.el.firstElementChild.innerHTML="";let t=uc;uc=null,document.body.classList.contains("setas")&&Da&&document.contains(Da)&&Da.focus(),t&&t(n)}function Fa(n){let t={},e={s:"Quem?",a:"Com que arma?",l:"Onde?"},i=n.tipos,s=n.fora||(()=>!1),r=()=>'<div class="vagas">'+["s","a","l"].filter(a=>i.includes(a)||n.fixo&&n.fixo[a]).map(a=>{let o=t[a]||n.fixo&&n.fixo[a];return o?We(o):'<span class="vaga">'+{s:"Quem",a:"Arma",l:"Lugar"}[a]+"</span>"}).join("")+"</div>";return new Promise(a=>{let o=Ui(hn(n.titulo,n.preso)+(n.texto?"<p>"+n.texto+"</p>":"")+(i.length>1||n.fixo?r():"")+i.map(l=>'<div class="grupo"><div class="rot">'+e[l]+'</div><div class="g '+l+'">'+(n.so||je(l)).filter(c=>X[c].tipo===l).map(c=>We(c,'data-a="marcar" data-v="'+c+'" aria-pressed="false"',s(c)?"gasta":"")).join("")+"</div></div>").join("")+(n.nota===!1?"":'<p class="mini">As apagadas você já sabe que não estão no envelope.</p>')+'<div class="pe">'+qt("confirmar",n.rotulo,n.cor||""," disabled")+"</div>",{preso:n.preso,aoFechar:l=>a(l===!0?t:null)});Zt.marcar=(l,c)=>{t[X[l].tipo]=l,ni(".g .carta",o).forEach(u=>u.setAttribute("aria-pressed",t[X[u.dataset.v].tipo]===u.dataset.v));let h=Tt(".vagas",o);h&&(h.outerHTML=r()),Yn(c,"mexe"),Tt("[data-a=confirmar]",o).disabled=!i.every(u=>t[u])}})}function Hi(n,t,e,i={}){return new Promise(s=>Ui(hn(n,i.preso)+(t?"<p>"+t+"</p>":"")+'<div class="ops '+(i.cls||"")+'">'+e.map(r=>'<button type="button" class="op '+(r[2]||"")+'" data-a="op" data-v="'+r[0]+'">'+r[1]+"</button>").join("")+"</div>"+(i.pe||""),{meio:i.meio,preso:i.preso,aoFechar:r=>s(r==null||r===!1?null:r)}))}function zu(n){let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.key];if(!t||n.target&&/INPUT|TEXTAREA/.test(n.target.tagName)&&t[0])return!1;document.body.classList.add("setas");let e=Zt.el.hidden?document:Zt.el,i=ni('button:not(:disabled),input,[tabindex="0"]',e).filter(h=>{if(h.closest("[hidden]")||Zt.el.hidden&&Zt.el.contains(h))return!1;let u=(h.querySelector("span")&&h.classList.contains("placa")?h.querySelector("span"):h).getBoundingClientRect();return u.width>0&&u.bottom>0&&u.top<innerHeight+400}),s=h=>{let u=(h.classList.contains("placa")?h.querySelector("span"):h).getBoundingClientRect();return[u.left+u.width/2,u.top+u.height/2,u]},r=i.includes(document.activeElement)?document.activeElement:null;if(!r){let h=i.find(u=>u.matches(".btn,.placa.pode"))||i[0];return h&&h.focus(),!0}let[a,o]=s(r),l=null,c=1e9;for(let h of i){if(h===r)continue;let[u,f]=s(h),p=u-a,g=f-o,v=p*t[0]+g*t[1],m=Math.abs(p*t[1])+Math.abs(g*t[0]);if(v<6)continue;let d=v+m*2.2;d<c&&(c=d,l=h)}return l&&(l.focus(),l.scrollIntoView({block:"nearest",behavior:"smooth"})),!0}var Yt=window.CasoSom,Ft=Yt.Som,fc={apagao:["Apagão","A cidade ficou no escuro. Todo mundo anda metade dos passos, mas quem vasculhar acha provas em dobro.",zt.breu,"#8f9ab8"],telefonema:["Telefonema anônimo","Uma voz abafada jura: essa carta não está no envelope.",zt.fone,"#5fe3ff"],vulto:["Um vulto na rua","Ele fugiu e deixou cair duas pistas. Passe por cima delas para pegar.",zt.vulto,"#ff5f6b"],temporal:["Temporal","Bueiros alagados e um passo a menos para todo mundo.",zt.raio,"#6fb0ff"],troca:["Troca de favores","Cada um mostra uma carta para o próximo da mesa.",zt.troca,"#7be88b"],ronda:["Ronda policial","A polícia fechou um lugar por uma rodada.",zt.sirene,"#ff9a5a"],amanhece:["Amanheceu","Acabou o tempo. Cada um entrega a sua acusação final.",zt.sol,"#ffc22e"]},Kg={lupa:["Lupa","você ganha uma prova","ganha uma prova",zt.lupa],cafe:["Café","3 passos a mais","3 passos a mais",zt.cafe],taxi:["Táxi","vá para onde quiser","vai para onde quiser",zt.taxi],sirene:["Sirene","feche um lugar","vai fechar um lugar",zt.sirene],lua:["Lua","noite calma","noite calma",zt.lua]},jg={4:["Ô meu filho, eu acho que foi {s}, com {a}, {l}.","Me contaram na feira: {s}, com {a}, {l}!"],2:["Pensando com calma: {s}, com {a}, {l}.","A lógica aponta para {s}, com {a}, {l}."],1:["Ai, gente! Foi {s}! Com {a}, {l}!","Tô tremendo, mas foi {s}, com {a}, {l}!"],7:["Aposto meu boné: {s}, com {a}, {l}.","Plot twist: {s}, com {a}, {l}."],5:["Foi {s}, com {a}, {l}. E quero ver negar.","Me expliquem: por que não seria {s}, com {a}, {l}?"],6:["Reparem bem: {s}, com {a}, {l}.","Os indícios sugerem {s}, com {a}, {l}."],3:["Então, tipo, sei lá, {s}? Com {a}, {l}?","Peraí, já sei! {s}, com {a}, {l}!"],8:["Foi {s}. Com {a}. {L}.","Foi {s}, com {a}, {l}. Quem desmente?"]},Qg=new Proxy(function(){},{get:(n,t)=>t==="then"?void 0:t==="nada"?!0:()=>Promise.resolve()}),Mr=class{constructor(t){Object.assign(this,{raiz:t.raiz,papel:t.papel||"mesa",eu:t.eu,m:t.mesa||Qg,sala:t.sala,solo:!!t.solo,aoSair:t.aoSair,aoDeNovo:t.aoDeNovo,comando:t.comando!==!1}),this.vivo=!0,this.vel=1,this.pressa=0,this.S=null,this.notas={},this.hist=[],this.aba="mapa",this.m.nada||(this.m.toca=e=>this.tocouMesa(e))}morrer(){this.vivo=!1,clearInterval(this.tq),Mi(),Yt.calar()}ritmo(){let t=this.vel*(this.pressa>5?9:1)*(this.corre?5:1);return this.m.nada||(this.m.ritmo=t),t}espera(t){return this.vivo?new Promise(e=>{let i=()=>{clearTimeout(s),this.adianta=null,this.vivo&&e()},s=setTimeout(i,t/this.ritmo());this.adianta=i}):new Promise(()=>{})}fala(t,e){return J(this,null,function*(){let i=Date.now(),s=!1;yield new Promise(r=>{let a=()=>{clearInterval(o),this.adianta=null,this.vivo&&r()},o=setInterval(()=>{let l=(Date.now()-i)*this.ritmo();(l>e||l>t&&!Yt.falando())&&a()},70);this.adianta=()=>{s=!0,a()}}),s&&Yt.calar()})}acelerar(){this.adianta&&this.adianta(),this.corre=!0,this.ritmo(),clearTimeout(this.tc),this.tc=setTimeout(()=>{this.corre=!1,this.ritmo()},1100)}J(t){return this.S.J[t]}nome(t){return t===this.eu?"Você":yi(this.J(t).nome)}b(t){return'<b style="color:'+ki[t]+'">'+this.nome(t)+"</b>"}montar(){let t=this.papel,e=this.eu>=0;this.raiz.innerHTML='<div class="hud p-'+t+(this.sala?" sala":"")+'"><div class="meio" id="meio"></div><div class="lado"><header class="topo"><button type="button" class="ic" data-a="sair" aria-label="Sair do caso">'+zt.sair+'</button><div class="noite" id="noite"></div><button type="button" class="ic" data-a="som" aria-label="Som e ritmo" id="bsom"></button>'+(e&&t!=="controle"?'<button type="button" class="ic" data-a="bloco" aria-label="Bloco de anotações">'+zt.bloco+"</button>":"")+'</header><div class="turma" id="turma"></div><div class="vao"></div><footer class="painel"><div class="provas" id="provas"></div><button type="button" class="fala" data-a="adiantar" id="fala" aria-live="polite"></button><div class="acoes" id="acoes"></div>'+(e?'<div class="mao" id="mao"></div>':"")+(t==="tv"&&this.sala?'<div class="codigo"><span>Sala</span><b>'+this.sala+"</b></div>":"")+"</footer></div></div>",this.relogio(),this.turma(),this.mao(),this.bsom(),this.medir(),t==="controle"&&this.painelMeio(),clearInterval(this.tq),this.tq=setInterval(()=>this.tique(),250)}medir(){let t=Tt(".hud",this.raiz);if(!t)return;let e=t.getBoundingClientRect(),i=e.width>e.height*1.15,s=Tt(".lado",t),r=Tt("#provas"),a=Tt(".topo",t).offsetHeight+Tt("#turma").offsetHeight,o=Tt(".painel",t).offsetHeight-(r.offsetHeight?r.offsetHeight:0)+(Tt("#acoes").childElementCount?0:.9*parseFloat(getComputedStyle(document.documentElement).fontSize)*3.6);t.classList.toggle("deitado",i),this.area=i?{t:8,r:s.offsetWidth,b:8,l:8}:{t:a,r:0,b:Math.round(o),l:0};for(let l in this.area)t.style.setProperty("--a"+l,this.area[l]+"px");this.m.nada||(this.m.extra=i?{t:0,b:Math.round(e.height*.24)}:{t:0,b:Math.round(Math.min(150,e.width*.34))},this.m.tamanho(this.area))}relogio(){let t=this.S,e=Tt("#noite");if(!t||!e)return;let i=t.horas,s=t.apagao?"apagao":t.temporal?"temporal":null;e.innerHTML='<div class="tempo"><b>'+Rr(t.hora,i)+"</b><span>"+(s?fc[s][0]:t.hora>=i?"Amanheceu":t.hora===i-1?"Última rodada":i-t.hora+" rodadas")+'</span></div><div class="trilho" aria-hidden="true">'+Array.from({length:i},(r,a)=>'<i class="'+(a<t.hora?"foi":a===t.hora?"agora":"")+'"></i>').join("")+zt.sol+"</div>"}turma(){let t=this.S,e=Tt("#turma");!t||!e||(e.innerHTML=t.J.map(i=>'<button type="button" class="pess'+(t.vez===i.id&&!t.fim?" vez":"")+(i.fora?" fora":"")+'" data-a="pessoa" data-v="'+i.id+'" style="--jog:'+ki[i.id]+'" aria-label="'+this.nome(i.id)+", "+i.n+" cartas"+(i.np?", "+i.np+" provas":"")+(i.fora?", fora do caso":"")+'">'+cn(i.av)+"<span>"+this.nome(i.id)+"</span><i>"+i.n+"</i>"+(i.np?"<u>"+i.np+"</u>":"")+"</button>").join(""))}mao(){let t=Tt("#mao");!t||!this.eu_||(t.innerHTML=this.eu_.mao.map(e=>We(e,'data-a="cutucar" data-v="'+e+'"')).join(""),this.provas())}provas(t){let e=Tt("#provas");if(!e||!this.eu_)return;let i=this.eu_.provas;e.innerHTML=i.map(s=>{let r=ri[s].fase;return'<button type="button" class="ficha'+(t&&(r==="sempre"||r===t)?" pode":"")+'" data-a="prova" data-v="'+s+'">'+Ls[s]+"<span>"+ri[s].nome+"</span></button>"}).join(""),this.faseP=t||null}bsom(){let t=Tt("#bsom");t&&(t.innerHTML=Yt.pref.som||Yt.pref.musica||Yt.pref.narra?zt.som:zt.mudo)}dizer(t,e,i){let s=Tt("#fala");s&&(s.innerHTML=(t==null||t<0?"":cn(this.J(t).av,i))+"<div>"+e+"</div>",s.style.setProperty("--jog",t==null||t<0?"#0b0a17":ki[t]),Yn(s,"nova"))}acoes(t){let e=Tt("#acoes");if(e&&(e.innerHTML=t||""),t&&document.body.classList.contains("setas")){let i=Tt(".btn",e);i&&i.focus()}}palco(t,e){let i=Tt("#meio");if(i){if(this.papel==="controle"){let s=Tt("#meio>.cena");s||(s=document.createElement("div"),s.className="cena",i.appendChild(s)),s.className="cena "+(e||""),s.innerHTML=t||"",s.hidden=!t;return}i.innerHTML=t?'<div class="cena '+(e||"")+'">'+t+"</div>":""}}faixa(t,e,i){return J(this,null,function*(){let s=document.createElement("div");s.className="faixa "+(i||""),s.innerHTML=t;let r=Tt("#meio");r&&(ni(".faixa",r).forEach(a=>a.remove()),r.appendChild(s),yield this.espera(e),s.classList.add("vai"),setTimeout(()=>s.remove(),260))})}reage(t,e){let i=ni(".pess")[t];if(!i)return;ni("em",i).forEach(r=>r.remove());let s=document.createElement("em");s.textContent=e,s.className=e==="✕"?"n":"s",i.appendChild(s),Yn(i,"pula"),setTimeout(()=>s.remove(),2600/this.ritmo())}voar(t,e){let i=ni(".pess");if(!i[t]||!i[e]||!i[t].animate)return;let s=i[t].getBoundingClientRect(),r=i[e].getBoundingClientRect(),a=document.createElement("img"),o=r.left-s.left,l=r.top-s.top;a.src="assets/carta_verso.jpg",a.alt="",a.className="voa",a.style.left=s.left+8+"px",a.style.top=s.top+14+"px",document.body.appendChild(a);let c=this.area&&this.area.r?[-90,0]:[0,80];a.animate([{transform:"scale(.5)"},{transform:"translate("+(o/2+c[0])+"px,"+(l/2+c[1])+"px) scale(1.7) rotate(180deg)",offset:.5},{transform:"translate("+o+"px,"+l+"px) scale(.5) rotate(360deg)"}],{duration:1100/this.ritmo(),easing:"ease-in-out"}).onfinish=()=>a.remove()}tocar(t,e){return J(this,null,function*(){if(!this.vivo)return new Promise(()=>{});if(e=e||{},this.ritmo(),this.ate=0,this.procura&&t.t!=="cheio"){let s=this.procura;this.procura=null,s.fim(t.t==="ganha"),yield s.pr}this.emCena&&!["passa","mostra","disfarce","silencio"].includes(t.t)&&(yield this.sairCena());let i=this["ev_"+t.t];i&&(yield i.call(this,t,e)),e.f&&(this.anotar(e.f),this.atualizarMeio())})}anotar(t){for(let[e,i,s]of t)this.eu_.fatos[e+"|"+i]=s}receberFoto(t){this.eu_={mao:t.mao.slice(),provas:t.provas.slice(),fatos:{}},this.anotar(t.fatos)}estado(t){this.S={J:t.J.map(e=>Ut({},e)),vez:t.vez,hora:t.hora,horas:t.horas,fechados:t.fechados,revirados:t.revirados,pistas:t.pistas,apagao:t.apagao,temporal:t.temporal,limpas:t.limpas||[]},this.hist=(t.hist||[]).slice(),this.mapa=new Tn(t.deitada)}porMesa(){let t=this.S,e=this.m;e.jogadores(t.J.map(i=>({id:i.id,av:i.av,pos:i.pos,eu:i.id===this.eu}))),e.hora(t.hora,t.horas,!0),e.pistas(t.pistas,!0),e.estados(t.fechados,t.revirados),e.nada||(e.apagao(t.apagao,!0),e.temporal(t.temporal),e.vez(t.vez),t.J.forEach(i=>i.fora&&e.foraDoCaso(i.id)),e.sairVitrine(),e.geral(!0))}retomar(t,e){this.estado(t),e&&this.receberFoto(e),this.montar(),this.porMesa(),Yt.trilha("noir"),this.dizer(null,"A investigação continua.")}ev_inicio(t,e){return J(this,null,function*(){this.estado(t),e.foto&&(this.receberFoto(e.foto),delete e.f),this.notas={},this.montar(),this.porMesa(),Yt.trilha("noir"),Yt.preparar(["vez1","vez2"].concat(mi,["silencio","lanterna1","achou1","nada"],Object.keys(fc).map(s=>"ev_"+s),["h23","h0","h1","h2","h3","h4","h5"].slice(this.S.horas>7?0:1),["taxi","sirene","viatura","disfarce","escuta","fofoca","pericia","suborno","ficha","cafe","chave","bueiro","ultima","acusa","erro","finais","quem","como","onde","venceu","perdeu","arquivo","juntos","lanterna2","achou2"])),this.dizer(null,"O dono do jornal está morto. A verdade está neste envelope.");let i="<i></i>";this.palco(Na("guarda",i+i+i),"noitinha"),[500,800,1100].forEach(s=>setTimeout(Ft.carta,s)),setTimeout(Ft.carimbo,2620),setTimeout(()=>this.vivo&&Yt.narrar((this.eu<0?["tv"]:[]).concat("intro"+wn([1,2,3]))),250),yield this.fala(3400,this.eu<0?13500:9500),this.palco(""),Yt.calar(),this.eu>=0?(this.dizer(null,"Suas cartas estão aqui embaixo. Nenhuma delas está no envelope."),Yn(Tt("#mao"),"chegando"),Ft.carta()):this.dizer(null,"As cartas foram distribuídas. Olhem as suas no celular."),yield this.espera(1700)})}ev_vez(t){return J(this,null,function*(){let e=this.S,i=t.j,s=i===this.eu;e.vez=i,e.fechados=t.fechados,e.revirados=t.revirados,this.turma(),this.m.estados(t.fechados,t.revirados),this.m.vez(i),this.m.geral(),this.atualizarMeio(),s?(Ft.vez(),fi(40),Yt.narrar(wn(["vez1","vez2"]),!0),this.dizer(i,"Sua vez, detetive."),this.faixa("<b>Sua vez</b>",900),yield this.espera(650)):(this.dizer(i,"Vez de "+this.b(i)+"."),yield this.espera(620))})}ev_preso(t){return J(this,null,function*(){this.J(t.j).preso=!1,this.dizer(t.j,t.j===this.eu?"Você está prestando depoimento na delegacia: não anda nesta vez.":this.b(t.j)+" está prestando depoimento e não anda nesta vez.","medo"),yield this.espera(1500)})}ev_dados(t){return J(this,null,function*(){let e=t.j===this.eu,i=Kg[t.face];this.provas(),this.acoes(""),this.m.nada?(Ft.dado(),yield this.espera(500)):yield this.m.rolar(t.d),Ft.toque(),fi(25),(e||this.eu<0)&&["taxi","sirene"].includes(t.face)&&Yt.narrar(t.face,!0),this.dizer(t.j,e?"Você tem <b>"+t.n+" passos</b>."+(t.bonus?" O café ajudou.":""):this.b(t.j)+" tem <b>"+t.n+" passos</b>."),this.faixa("<b>"+t.n+"</b><span>"+(t.n===1?"passo":"passos")+'</span><em class="face f-'+t.face+'">'+i[3]+"<span><strong>"+i[0]+"</strong>"+i[e?1:2]+"</span></em>",1500,"dadinho"),yield this.espera(1050)})}ev_anda(t){return J(this,null,function*(){let e=this.J(t.j),i=t.casas[t.casas.length-1],s=t.pega||[];t.j!==this.eu&&this.dizer(t.j,this.b(t.j)+(X[i]?" foi "+X[i].ao+".":" está a caminho.")),yield this.m.andar(t.j,t.casas,{aoPisar:r=>{s.includes(r)&&(this.S.pistas=this.S.pistas.filter(a=>a!==r),this.m.pistas(this.S.pistas),Ft.achou(),fi([20,30,20]))}}),this.S.pistas=this.S.pistas.filter(r=>!s.includes(r)),e.pos=i,this.atualizarMeio(),this.m.nada&&(yield this.espera(700)),yield this.espera(X[i]?420:260)})}ev_direto(t){return J(this,null,function*(){let e=this.J(t.j);if(this.dizer(t.j,this.b(t.j)+(t.como==="taxi"?" pegou um táxi ":" usou a chave-mestra e entrou ")+(t.como==="taxi"?X[t.para].ao:X[t.para].em)+"."),t.como==="taxi")yield this.m.carro("taxi",t.j,t.para);else{let i=this.mapa.rota(t.de,t.para);yield this.m.andar(t.j,i,{ms:Math.max(70,Math.min(150,1900/i.length))})}e.pos=t.para,this.atualizarMeio(),this.m.nada&&(yield this.espera(800)),yield this.espera(300)})}ev_bueiro(t){return J(this,null,function*(){this.dizer(t.j,this.b(t.j)+" entrou no bueiro "+X[t.de].em.replace(/^n/,"d")+"..."),Yt.narrar("bueiro",!0),yield this.m.bueiro(t.j,t.para),this.J(t.j).pos=t.para,this.dizer(t.j,"... e saiu "+X[t.para].em+"."),this.atualizarMeio(),yield this.espera(this.m.nada?1200:500)})}ev_ganha(t,e){return J(this,null,function*(){let i=this.J(t.j);i.np=t.np;let s={dado:"A lupa rendeu",pista:"A pista rendeu",busca:"A busca rendeu",dobro:"O apagão rendeu mais"}[t.como];t.j===this.eu?(this.eu_.provas.push(e.prova),Ft.achou(),t.como==="busca"&&Yt.narrar("achou"+wn([1,2]),!0),fi([20,40,60]),this.palco('<div class="achado"><strong>'+s+" uma prova!</strong>"+Ua(e.prova,null,"grandona")+"</div>","noitinha"),this.dizer(t.j,"Você ganhou <b>"+ri[e.prova].nome+"</b>."),yield this.espera(2600),this.palco(""),this.provas(),this.turma()):(this.eu<0&&t.como==="busca"&&Yt.narrar("achou"+wn([1,2]),!0),this.turma(),this.reage(t.j,"+1"),this.dizer(t.j,this.b(t.j)+" ganhou uma prova."),Ft.carta(),yield this.espera(1050))})}ev_cheio(t){return J(this,null,function*(){this.dizer(t.j,t.j===this.eu?"Você já tem 3 provas: use uma para poder pegar outra.":this.b(t.j)+" já está com as mãos cheias."),yield this.espera(1300)})}ev_fecha(t){return J(this,null,function*(){this.dizer(t.j,(t.j===this.eu?"Você mandou":this.b(t.j)+" mandou")+" a polícia fechar <b>"+X[t.l].nome+"</b> por uma rodada."),this.S.fechados.includes(t.l)||(this.S.fechados=this.S.fechados.concat([t.l])),yield this.m.fechar(t.l),this.atualizarMeio(),yield this.espera(this.m.nada?1500:500),this.m.geral()})}ev_busca(t){return J(this,null,function*(){if(t.j===this.eu)return;if(this.eu<0&&Yt.narrar("lanterna"+wn([1,2]),!0),this.dizer(t.j,this.b(t.j)+" está vasculhando "+X[t.l].em+"..."),this.m.nada||!this.m.buscar){yield this.espera(1e3);return}let e,i=new Promise(o=>e=o),s={l:t.l,semente:t.semente,det:"b"+this.J(t.j).av,espera:6e4,ate:i,achou:!1},r=Date.now(),a=this.m.buscar(s).catch(()=>this.m.iris(!1));this.procura={pr:a,fim:o=>{s.achou=o,setTimeout(e,Math.max(0,1900-(Date.now()-r))/this.ritmo())}}})}ev_nada(t){return J(this,null,function*(){(t.j===this.eu||this.eu<0)&&Yt.narrar("nada",!0),this.dizer(t.j,t.j===this.eu?"A lanterna apagou e você saiu de mãos vazias.":this.b(t.j)+" não achou nada.","medo"),yield this.espera(1300)})}frase(t,e,i,s){let r=a=>X[a].nome+(this.eu>=0&&X[a].av===this.J(this.eu).av?" (você)":"");return wn(jg[this.J(t).av]).replace("{s}","<b>"+r(e)+"</b>").replace("{a}","<b>"+X[i].com+"</b>").replace("{l}","<b>"+X[s].em+"</b>").replace("{L}","<b>"+Ou(X[s].em)+"</b>").replace(/(\. |^)<b>([a-z])/g,(a,o,l)=>o+"<b>"+l.toUpperCase())}ev_palpite(t){return J(this,null,function*(){let{j:e,s:i,a:s,l:r}=t,a=[i,s,r];this.hist.push({de:e,s:i,a:s,l:r,passou:[],quem:null}),t.trazido!=null&&(this.J(t.trazido).pos=r,this.m.porPeao(t.trazido,r)),Ft.arma(s),Yt.narrar(a),this.dizer(e,e===this.eu?"Foi <b>"+X[i].nome+"</b>, com <b>"+X[s].com+"</b>, <b>"+X[r].em+"</b>.":this.frase(e,i,s,r),e===this.eu?"":"desconfiado"),this.emCena=!0;try{yield this.m.cena(r,"b"+X[i].av,s,"b"+this.J(e).av)}catch(o){this.m.iris&&this.m.iris(!1)}this.palco('<div class="trio">'+a.map(o=>We(o)).join("")+"</div>","base"),[0,280,560].forEach(o=>setTimeout(Ft.carta,o)),yield this.fala(e===this.eu?1700:2700,5200),t.trazido===this.eu&&this.eu>=0&&(this.dizer(e,"E te levaram "+X[r].ao+" também."),yield this.espera(1100))})}ult(){return this.hist[this.hist.length-1]}ev_passa(t){return J(this,null,function*(){this.ult().passou.push(t.j),this.dizer(t.j,t.j===this.eu?"Você não tem nenhuma dessas cartas.":this.b(t.j)+" não tem nenhuma dessas cartas."),this.reage(t.j,"✕"),Ft.toque(),yield this.espera(1050)})}ev_mostra(t,e){return J(this,null,function*(){let i=this.ult();i.quem=t.de,i.carta=e.c,Ft.carta(),this.voar(t.de,t.para),this.reage(t.de,"✓"),this.m.reacao(!0),t.para===this.eu?(this.dizer(t.de,this.b(t.de)+" tem uma dessas cartas..."),yield this.espera(1050),yield this.revelar(e.c,this.nome(t.de)+" te mostrou"),this.dizer(t.de,"<b>"+X[e.c].nome+"</b> está com "+this.b(t.de)+". Já marquei no seu bloco."),yield this.espera(900)):e.escuta?(this.dizer(t.de,"A escuta funcionou!"),yield this.espera(900),yield this.revelar(e.c,"Sua escuta captou: "+this.nome(t.de)+" mostrou")):t.de===this.eu?(this.dizer(t.para,"Você mostrou <b>"+X[e.c].nome+"</b> para "+this.b(t.para)+"."),yield this.espera(1500)):(this.dizer(t.de,this.b(t.de)+" mostrou uma carta para "+this.b(t.para)+"."),yield this.espera(1700)),yield this.sairCena()})}revelar(t,e){return J(this,null,function*(){this.palco('<div class="achado"><strong>'+e+'</strong><div class="vira"><img src="assets/carta_verso.jpg" alt="">'+We(t)+"</div></div>","noitinha"),yield this.espera(420);let i=Tt(".vira");i&&i.classList.add("ok"),X[t].tipo==="a"?Ft.arma(t):Ft.carta(),fi(30),yield this.espera(1900),this.palco("")})}ev_disfarce(t){return J(this,null,function*(){let e=this.ult();e.quem=t.j,e.disfarce=!0,this.J(t.j).np--,t.j===this.eu&&this.tirar("d3"),this.turma(),Ft.vulto(),Yt.narrar("disfarce"),this.m.reacao(!1),this.dizer(t.j,t.j===this.eu?"Você usou o disfarce: não mostrou nada, mas a mesa sabe que você tem uma das três.":this.b(t.j)+" usou um <b>Disfarce</b>: tem alguma das três, mas não vai mostrar."),yield this.espera(2500),yield this.sairCena()})}ev_silencio(t){return J(this,null,function*(){this.dizer(t.j,"Ninguém mostrou nada. <b>Silêncio na mesa...</b>","medo"),Yt.narrar("silencio"),this.m.tremer(.05),yield this.fala(2200,4500),yield this.sairCena()})}sairCena(){return J(this,null,function*(){this.emCena&&(this.emCena=!1,this.palco(""),yield this.m.sair(),this.m.geral())})}tirar(t){let e=this.eu_&&this.eu_.provas,i=e?e.indexOf(t):-1;i>=0&&e.splice(i,1),this.provas()}ev_prova(t,e){return J(this,null,function*(){let i=t.id,s=t.j===this.eu,r=this.b(t.j),a="<b>"+ri[i].nome+"</b>";if(this.J(t.j).np=t.np,s&&this.tirar(i),this.turma(),Ft.carta(),Yt.narrar({d1:"cafe",d2:"chave",d5:"suborno",d7:"ficha",p:"fofoca",cli:"pericia",d8:"escuta",pol:"viatura"}[i]),s||(this.palco('<div class="achado"><strong>'+r+" usou</strong>"+Ua(i,null,"grandona")+"</div>","noitinha"),this.dizer(t.j,r+" usou "+a+"."),yield this.espera(1500),this.palco("")),i==="d1"&&(this.dizer(t.j,(s?"Você tomou":r+" tomou")+" um café forte: 4 passos a mais."),Ft.achou(),yield this.espera(900)),i==="d8"&&(this.dizer(t.j,s?"Escuta instalada. A próxima carta mostrada entre dois rivais aparece para você.":r+" instalou uma escuta. Cuidado com o que mostrar."),yield this.espera(1600)),i==="d7"&&(s?e.c?(yield this.revelar(e.c,"O arquivo inocenta"),this.dizer(t.j,"<b>"+X[e.c].nome+"</b> não está no envelope.")):this.dizer(t.j,"O arquivo não tinha nada que você já não soubesse."):this.dizer(t.j,r+" achou uma ficha no arquivo."),yield this.espera(1200)),i==="cli"&&(s?(yield this.revelar(e.c,e.sim?"Deu positivo!":"Deu negativo"),this.dizer(t.j,"<b>"+X[e.c].nome+"</b> "+(e.sim?"está no envelope. É a arma do crime!":"não é a arma do crime.")),e.sim&&(Ft.bom(),fi([40,40,120]))):this.dizer(t.j,r+" mandou uma arma para a perícia."),yield this.espera(1500)),i==="p"&&(this.palco('<div class="achado"><strong>Quem tem?</strong>'+We(t.c)+"</div>","noitinha"),this.dizer(t.j,"A fofoca correu: quem está com <b>"+X[t.c].nome+"</b>?"),yield this.espera(1700),t.quem!=null?(this.reage(t.quem,"✓"),this.dizer(t.quem,t.quem===this.eu?"Você confessou para a mesa: <b>"+X[t.c].nome+"</b> está com você.":this.b(t.quem)+" confessou: tem <b>"+X[t.c].nome+"</b>.")):(this.dizer(t.j,s&&!this.eu_.mao.includes(t.c)?"Ninguém tem. <b>"+X[t.c].nome+"</b> está no envelope!":"Ninguém mais tem <b>"+X[t.c].nome+"</b>.","pavor"),Ft.trovao()),yield this.espera(2100),this.palco("")),i==="d5"){let o={s:"suspeito",a:"arma",l:"lugar"}[t.tipo];s?e.c?(yield this.revelar(e.c,this.nome(t.alvo)+" vendeu a informação"),this.dizer(t.j,"<b>"+X[e.c].nome+"</b> está com "+this.b(t.alvo)+".")):this.dizer(t.j,this.b(t.alvo)+" não tem nenhuma carta de "+o+"."):t.alvo===this.eu?this.dizer(t.j,r+" subornou você"+(e.c?" e viu <b>"+X[e.c].nome+"</b>.":", mas você não tem carta de "+o+".")):this.dizer(t.j,r+" subornou "+this.b(t.alvo)+"."),yield this.espera(1700)}i==="pol"&&(this.J(t.alvo).pos="pol",this.J(t.alvo).preso=!0,this.dizer(t.alvo,t.alvo===this.eu?"A viatura veio buscar você!":"A viatura foi buscar "+this.b(t.alvo)+".","pavor"),t.alvo===this.eu&&fi([60,40,60]),yield this.m.carro("policia",t.alvo,"pol","pol"),this.atualizarMeio(),yield this.espera(this.m.nada?1600:400),this.m.geral())})}ev_acusa(t){return J(this,null,function*(){this.acusou=t;let e=[t.s,t.a,t.l];Yt.trilha("tensao"),Yt.narrar("acusa"),this.m.geral(),this.dizer(t.j,(t.j===this.eu?"Você acusa":this.b(t.j)+" acusa")+": <b>"+X[t.s].nome+"</b>, com <b>"+X[t.a].com+"</b>, <b>"+X[t.l].em+"</b>!",t.j===this.eu?"":"desconfiado"),this.palco('<div class="trio">'+e.map(i=>We(i)).join("")+"</div>"+Na("tensao"),"noitinha coluna"),yield this.fala(3e3,5200)})}ev_erro(t,e){return J(this,null,function*(){this.J(t.j).fora=!0,this.palco(""),Yt.trilha("noir"),Yt.narrar("erro"),this.m.tremer(.3),this.m.foraDoCaso(t.j),Yn(Tt(".hud"),"treme"),fi([80,50,120]),Ft.mau(),this.turma();let i=[this.acusou.s,this.acusou.a,this.acusou.l];if(this.erros=(this.erros||[]).concat([i]),t.j!==this.eu){this.dizer(t.j,this.b(t.j)+" abriu o envelope e <b>errou</b>. Está fora do caso.","pavor"),yield this.espera(2700);return}this.eu_.env=e.env,this.dizer(t.j,"Você errou e está fora do caso. Continua só mostrando cartas.","pavor"),this.palco('<div class="achado"><strong>No envelope tinha</strong><div class="trio">'+[e.env.s,e.env.a,e.env.l].map(s=>We(s)).join("")+"</div><p>Guarde segredo: os outros continuam a investigação.</p></div>","noitinha"),yield this.espera(4200),this.palco("")})}ev_hora(t,e){return J(this,null,function*(){let i=this.S,s=this.m,r=fc[t.ev];i.hora=t.h,i.apagao=i.temporal=!1,t.era.temporal&&s.temporal(!1),t.era.apagao&&s.apagao(!1),s.geral(),s.vez(null),Ft.sino(),this.relogio(),s.hora(t.h,i.horas);let a=t.ev==="amanhece";a&&Yt.trilha("tensao"),setTimeout(()=>this.vivo&&Yt.narrar(a?["ev_amanhece"]:[t.h===i.horas-1?"ultima":"h"+(30-i.horas+t.h)%24,"ev_"+t.ev]),500),this.dizer(null,"<b>"+Rr(t.h,i.horas)+"</b>. "+r[1]),this.faixa('<div class="hora" style="--c:'+r[3]+'"><small>'+Rr(t.h,i.horas)+"</small><i>"+r[2]+"</i><b>"+r[0]+"</b><span>"+r[1]+"</span></div>",3e3,"grande"),yield this.espera(1500),t.ev==="apagao"&&(i.apagao=!0,this.relogio(),yield s.apagao(!0)),t.ev==="temporal"&&(i.temporal=!0,this.relogio(),Ft.trovao(),s.temporal(!0)),t.ev==="telefonema"&&(Ft.fone(),fi([60,60,60,60])),yield this.fala(1500,7e3),t.ev==="telefonema"&&(i.limpas.push(t.c),this.palco('<div class="achado"><strong>Essa não está no envelope</strong>'+We(t.c)+"</div>","noitinha"),this.dizer(null,"A voz no telefone inocentou <b>"+X[t.c].nome+"</b>."),Yt.narrar(t.c),yield this.espera(2600),this.palco("")),t.ev==="vulto"&&(i.pistas=t.pistas,yield s.vulto(t.pistas),this.atualizarMeio()),t.ev==="ronda"&&(i.fechados=i.fechados.concat([t.l]),this.dizer(null,"Fechado por uma rodada: <b>"+X[t.l].nome+"</b>."),yield s.fechar(t.l),this.atualizarMeio(),yield this.espera(s.nada?1200:400))})}ev_trocou(t,e){return J(this,null,function*(){for(let[i,s]of t.pares)this.voar(i,s);if(Ft.carta(),this.eu>=0){for(let[i,s]of e.vi||[])yield this.revelar(s,this.nome(i)+" te mostrou");if(e.dei){let i=t.pares.find(s=>s[0]===this.eu);this.dizer(i[1],"Você mostrou <b>"+X[e.dei].nome+"</b> para "+this.b(i[1])+"."),yield this.espera(1300)}}else this.dizer(null,"As cartas trocaram de mão. Vejam no celular o que apareceu."),yield this.espera(2400)})}ev_finais(t){return J(this,null,function*(){this.palco('<div class="finais">'+t.lista.map((e,i)=>'<div style="--k:'+i+";--jog:"+ki[e.j]+'">'+cn(this.J(e.j).av)+"<b>"+this.nome(e.j)+"</b>"+[e.s,e.a,e.l].map(s=>We(s)).join("")+"</div>").join("")+"</div>","noitinha"),this.dizer(null,"As acusações estão na mesa. Agora é com o envelope."),Yt.narrar("finais"),t.lista.forEach((e,i)=>setTimeout(Ft.carta,300*i)),yield this.espera(1600+t.lista.length*900),this.palco("")})}ev_fim(t){return J(this,null,function*(){let e=this.S,i=t.env,s=[i.s,i.a,i.l],r=t.venceu,a=r.includes(this.eu),o=Yt.pref.narra&&!Yt.quieto()?2300:1250;e.fim=!0,this.turma(),this.m.vez(null),this.m.geral(),this.acoes(""),this.provas(),Yt.trilha("tensao"),this.dizer(null,"O envelope vai ser aberto..."),this.palco(Na("abre",s.map(p=>We(p)).join("")),"noitinha revela");let l=Tt(".env");l&&l.style.setProperty("--ps",o+"ms"),yield this.espera(420),fi([30,40,60]),Ft.lacre(),yield this.espera(500);let c=[["quem","Quem?"],["como","Com que arma?"],["onde","E onde?"]];for(let p=0;p<3;p++)this.dizer(null,"<b>"+c[p][1]+"</b>"),Yt.narrar([c[p][0],s[p]]),yield this.espera(o*.5),X[s[p]].tipo==="a"?Ft.arma(s[p]):Ft.carta(),fi(30),this.dizer(null,c[p][1]+" <b>"+X[s[p]].nome+"</b>."),yield this.espera(o*.5);yield this.espera(1400),this.palco(""),Yt.trilha("noir");let h=r.map(p=>this.nome(p)),u=h.length>1?h.slice(0,-1).join(", ")+" e "+h[h.length-1]:h[0];this.dizer(r.length?r[0]:null,a?"Caso encerrado. Você resolveu!":r.length?"<b>"+u+"</b> "+(r.length>1?"resolveram":"resolveu")+" o caso.":"O caso foi arquivado."),a||this.eu<0&&r.length?Ft.bom():Ft.mau(),r.forEach(p=>this.m.gesto(p,"emote-yes")),setTimeout(()=>this.vivo&&Yt.narrar(r.length>1&&(a||this.eu<0)?"juntos":a||this.eu<0&&r.length?"venceu":r.length?"perdeu":"arquivo"),900);let f=this.eu>=0&&X[i.s].av===this.J(this.eu).av;this.fimHtml=(r.length?'<video src="assets/preso.mp4" poster="assets/preso_poster.jpg" autoplay muted playsinline></video>':"")+"<h2>"+(a?r.length>1?"Vocês resolveram juntos!":"Você resolveu o caso!":r.length?u+(r.length>1?" resolveram o caso":" resolveu o caso"):t.como==="desistiu"?"O que tinha no envelope":"O culpado escapou")+'</h2><div class="sol">'+s.map(p=>We(p)).join("")+"</div><p>Foi <b>"+X[i.s].nome+"</b>, com <b>"+X[i.a].com+"</b>, <b>"+X[i.l].em+"</b>."+(f?" Sim, era você.":"")+"</p>",this.acoes(this.comando?qt("denovo","Novo caso","forte")+qt("sair","Sair","sec"):qt("sair","Sair","sec")),this.telaFim()})}telaFim(){Ui(this.fimHtml+(this.comando?qt("denovo","Novo caso"):'<p class="mini">Quem criou a sala pode abrir outro caso.</p>')+(this.eu>=0?qt("bloco","Conferir meu bloco","sec"):"")+qt("sair",this.sala?"Sair da sala":"Voltar ao início","sec"),{meio:!0,preso:!0,cls:"fim"})}clicou(){return new Promise(t=>this.resp=t)}responder(t){return J(this,null,function*(){if(!this.vivo)return new Promise(()=>{});this.emCena&&t.tipo!=="mostrar"&&(yield this.sairCena()),this.corre=!1,this.ritmo(),this.tipo=t.tipo,t.prazo&&(this.ate=Date.now()+t.prazo*1e3,this.total=t.prazo*1e3);let e=yield Promise.race([this["ped_"+t.tipo](t),new Promise(i=>this.cancela=i)]);return this.cancela=null,this.tipo="",this.ate=0,this.tique(),this.resp=null,this.alvo=null,this.acoes(""),this.provas(),!Zt.el.hidden&&Zt.preso&&Mi(),this.emAlcance&&(this.emAlcance=!1,this.m.alcance(this.eu,null)),this.atualizarMeio(),e})}esperando(t,e,i){if(t===this.eu||!this.S)return;let s={acao:"está decidindo o que fazer",destino:"está escolhendo o caminho",sirene:"está escolhendo o que fechar",lugar:"está pensando",busca:"está com a lanterna na mão",mostrar:"está escolhendo a carta",troca:"está escolhendo a carta",final:"está fechando a acusação"}[e];e==="troca"||e==="final"?this.dizer(null,"Olhem no celular: é hora de escolher."):e!=="busca"&&this.dizer(t,this.b(t)+" "+s+"."),e==="destino"&&!this.m.nada&&this.m.geral(),e==="lugar"&&this.m.focoPeao(t,16),this.ate=Date.now()+i*1e3,this.total=i*1e3}tique(){let t=Tt("#fala");if(!t)return;let e=this.ate>Date.now(),i=e?(this.ate-Date.now())/this.total:0;t.classList.toggle("prazo",e),e&&(t.style.setProperty("--k",i.toFixed(3)),t.classList.toggle("corra",this.ate-Date.now()<1e4))}eliminada(t){let e=this.eu_.fatos,i=this.notas;return e[t+"|x"]===0||this.S.J.some(s=>e[t+"|"+s.id]===1||i[t+"|"+s.id]==="tem"&&e[t+"|"+s.id]==null)}pedirPalpite(t){return J(this,null,function*(){let e=yield Fa({titulo:"Seu palpite",tipos:["s","a"],fixo:{l:t},rotulo:"Dar o palpite",fora:i=>this.eliminada(i)});return e&&{a:"palpite",s:e.s,arma:e.a}})}pedirAcusa(t){return J(this,null,function*(){let e=yield Fa({titulo:t?"Acusação final":"A acusação",texto:t?"O sol nasceu. Quem foi, com que arma e onde?":"Se errar, você sai do caso. Quais são as três cartas do envelope?",tipos:["s","a","l"],rotulo:t?"Entregar":"Acusar",cor:"mau",preso:t,fora:i=>this.eliminada(i)});return e&&{a:"acusar",s:e.s,arma:e.a,l:e.l}})}pedirProva(t){return J(this,null,function*(){let e=ri[t].fase,i=this.faseP&&(e==="sempre"||e===this.faseP),s=i?"":e==="andar"?"Dá para usar no começo da sua vez, antes dos dados.":e==="resposta"?"O jogo oferece na hora em que alguém te pedir uma carta.":"Dá para usar na sua vez.";if((yield new Promise(c=>Ui(hn("Sua prova")+Ua(t,null,"grandona")+(s?"<p>"+s+"</p>":"")+(i?qt("op","Usar agora","",' data-v="usar"'):"")+qt("fechar",i?"Guardar":"Entendi",i?"sec":""),{meio:!0,aoFechar:c})))!=="usar")return null;let a={a:"prova",id:t},o=this.S.J.filter(c=>c.id!==this.eu),l=c=>[c.id,cn(c.av)+"<span>"+yi(c.nome)+"</span>"];if(t==="d5"){let c=yield Hi("Subornar quem?","",o.map(l),{cls:"gente"});if(c==null)return null;let h=yield Hi("Comprar que tipo de carta?",this.nome(+c)+" vai te mostrar uma, se tiver.",[["s","Suspeito"],["a","Arma"],["l","Lugar"]]);return h==null?null:fe(Ut({},a),{alvo:+c,tipo:h})}if(t==="pol"){let c=o.filter(u=>!u.fora&&!u.preso);if(!c.length)return null;let h=yield Hi("Mandar a viatura atrás de quem?","Vai para a delegacia e não anda na próxima vez.",c.map(l),{cls:"gente"});return h==null?null:fe(Ut({},a),{alvo:+h})}if(t==="cli"){let c=yield Fa({titulo:"Perícia",texto:"Qual arma vai para o laboratório?",tipos:["a"],rotulo:"Testar",fora:h=>this.eliminada(h)});return c&&fe(Ut({},a),{c:c.a})}if(t==="p"){let c=yield Hi("Fofoca","Pergunte por uma carta. A resposta é para a mesa toda.",mi.map(h=>[h,We(h),this.eliminada(h)?"gasta":""]),{cls:"cartas"});return c&&fe(Ut({},a),{c})}return a})}ped_acao(t){return J(this,null,function*(){for(;;){let e=this.J(this.eu),i=t.tunel;this.provas("andar"),this.dizer(this.eu,t.bonus?"Café tomado: 4 passos a mais. Jogue os dados!":t.aqui?"Um palpite te trouxe "+X[e.pos].ao+". Dá para palpitar daqui mesmo.":"Sua vez. "+(i?"O bueiro daqui leva direto "+X[i].ao+".":"Jogue os dados.")),this.acoes(qt("dados",zt.dado+"Jogar dados","forte")+(t.aqui?qt("palpite","Palpite","sec"):"")+(i?qt("bueiro","Bueiro","sec"):"")+qt("acusar","Acusar","mau"));let[s,r]=yield this.clicou();if(s==="dados"||s==="bueiro")return{a:s};let a=s==="palpite"?yield this.pedirPalpite(e.pos):s==="acusar"?yield this.pedirAcusa():s==="prova"?yield this.pedirProva(r):null;if(a)return a}})}ped_lugar(t){return J(this,null,function*(){for(;;){let e=t.l,i=t.pode;this.provas("sempre"),e&&!this.m.nada&&this.m.focoPeao(this.eu,16),this.dizer(this.eu,e?i.palpite?"Você está "+X[e].em+". "+(i.busca?"Dê um palpite ou procure provas.":"Qual é o seu palpite?"):i.busca?"Quer vasculhar "+X[e].em.replace(/^n/,"")+" antes de ir?":"Anote o que descobriu. Já tem certeza?":"Você parou no meio da rua. Na próxima você chega."),this.acoes((i.palpite?qt("palpite","Palpite","forte"):"")+(i.busca?qt("busca",zt.lupa+"Vasculhar","verde"):"")+qt("passar",i.palpite||i.busca?"Passar":"Encerrar a vez",i.palpite||i.busca?"sec":"forte")+qt("acusar","Acusar","mau"));let[s,r]=yield this.clicou();if(s==="passar"||s==="busca")return{a:s};let a=s==="palpite"?yield this.pedirPalpite(e):s==="acusar"?yield this.pedirAcusa():s==="prova"?yield this.pedirProva(r):null;if(a)return a}})}ped_destino(t){return J(this,null,function*(){let e=t.como!=="pe",i=this.J(this.eu).pos;this.emAlcance=!0,this.m.geral(),this.m.alcance(this.eu,e?{tudo:!0}:{n:t.n},ki[this.eu]),this.alvo={n:e?99:t.n,tudo:e},this.atualizarMeio(!0);let s=Ae.some(a=>{let o=this.mapa.dist(i,a);return o>0&&o<=t.n&&!this.S.fechados.includes(a)});this.dizer(this.eu,t.como==="taxi"?"O táxi chegou. Para onde?":t.como==="chave"?"A chave abre qualquer porta. Onde você quer entrar?":"Você tem <b>"+t.n+(t.n===1?" passo":" passos")+"</b>. "+(s?"Toque num lugar aceso.":"Nenhum lugar ao alcance: toque em um para chegar mais perto."));let r=null;for(;;){let[a,o]=yield this.clicou();if(a==="ir"&&r)return{c:r};if(a!=="lugar"&&a!=="casa")continue;if(o===i){this.aviso("Você já está aí.");continue}if(X[o]&&this.S.fechados.includes(o)){this.aviso(X[o].nome+": fechado pela polícia."),Ft.apaga();continue}if(e){if(X[o])return Ft.toque(),{c:o};continue}let l=this.mapa.dist(i,o);if(l<=t.n||r===o)return Ft.toque(),{c:o};r=o,this.dizer(this.eu,X[o]?"<b>"+X[o].nome+"</b> está a "+l+" passos. Vai na direção de lá?":"Fica a "+l+" passos. Vai na direção de lá?"),this.acoes(qt("ir","Ir até onde der","forte"))}})}ped_sirene(){return J(this,null,function*(){for(this.emAlcance=!0,this.m.geral(),this.m.alcance(this.eu,{tudo:!0},"#ff5f6b"),this.alvo={n:99,tudo:!0,sirene:!0},this.atualizarMeio(!0),this.dizer(this.eu,"A sirene tocou: qual lugar a polícia fecha por uma rodada?");;){let[t,e]=yield this.clicou();if(t==="lugar"&&!this.S.fechados.includes(e))return Ft.toque(),{c:e}}})}ped_busca(t){return J(this,null,function*(){let i=this.lanterna||(this.m.nada?null:this.m);if(!i)return{achou:yield this.buscarLeve(t)};Tt(".hud").classList.add("procurando"),this.lanterna&&i.tamanho({t:90,r:0,b:40,l:0}),this.palco('<div class="busca"><div class="barra"><i></i></div><strong>Arraste a lanterna e ilumine a pista</strong></div>',"alto"),this.dizer(this.eu,"Tem alguma coisa escondida aqui. Rápido!"),Yt.narrar("lanterna"+wn([1,2]),!0);let s=null,r=null;try{r=yield i.buscar({l:t.l,semente:t.semente,tempo:12,interativo:!0,aoTempo:o=>{s=s||Tt(".busca .barra i"),s&&(s.style.transform="scaleX("+Math.max(0,o).toFixed(3)+")",s.classList.toggle("corra",o<.3))}})}catch(o){i.iris(!1),this.palco(""),r=yield this.buscarLeve(t)}r&&fi([30,30,60]);let a=Tt(".hud");return a&&a.classList.remove("procurando"),this.palco(""),{achou:r}})}buscarLeve(t){let e=t.semente%9,i=4;return new Promise(s=>{let r=o=>hn("Vasculhar "+X[t.l].em.replace(/^n/,""),!0)+"<p>Onde está a pista? Você tem <b>"+i+"</b> "+(i===1?"chance":"chances")+'. Laranja é perto, azul é longe.</p><div class="gavetas">'+Array.from({length:9},(l,c)=>{let h=o[c];return'<button type="button" data-a="gaveta" data-v="'+c+'" class="'+(h==null?"":h===0?"achou":h<2?"quente":"frio")+'"'+(h==null?"":" disabled")+">"+(h===0?zt.lupa:"")+"</button>"}).join("")+"</div>",a={};Zt.gaveta=o=>{let l=Math.max(Math.abs(o%3-e%3),Math.abs((o/3|0)-(e/3|0)));a[o]=l,i--,Ft.porta(),Ui(r(a),{meio:!0,preso:!0,fica:!0}),(l===0||!i)&&(Zt.gaveta=null,l===0&&Ft.achou(),setTimeout(()=>{Mi(),s(l===0)},900))},Ui(r(a),{meio:!0,preso:!0})})}ped_mostrar(t){return J(this,null,function*(){this.dizer(t.para,"Você tem "+(t.ops.length>1?"cartas":"carta")+" desse palpite.");let e=yield Hi("Mostrar para "+this.nome(t.para),"O palpite foi "+X[t.tr[0]].nome+", com "+X[t.tr[1]].com+", "+X[t.tr[2]].em+". Só "+this.nome(t.para)+" vai ver.",t.ops.map(i=>[i,We(i)]).concat(t.disfarce?[["_d","<i>"+Ls.d3+"</i><span><b>Usar o disfarce</b>Não mostra nada, mas a mesa fica sabendo que você tem uma das três.</span>","larga"]]:[]),{meio:!0,preso:!0,cls:"cartas"});return e==="_d"?{disfarce:!0}:{c:e}})}ped_troca(t){return J(this,null,function*(){return{c:yield Hi("Troca de favores","Escolha a carta que "+this.nome(t.para)+" vai ver.",t.ops.map(i=>[i,We(i)]),{meio:!0,preso:!0,cls:"cartas"})}})}ped_final(){return J(this,null,function*(){return this.pedirAcusa(!0)})}aviso(t){let e=Tt("#meio");if(!e)return;ni(".aviso",e).forEach(s=>s.remove());let i=document.createElement("div");i.className="aviso",i.innerHTML=t,e.appendChild(i),setTimeout(()=>i.remove(),2600)}espiar(t){Ft.toque();let e=this.eu_?this.eu_.fatos:{},i=this.S.J.find(a=>e[t+"|"+a.id]===1),s=this.S.J.filter(a=>a.pos===t).map(a=>this.nome(a.id)),r=Gs[t];this.aviso("<b>"+X[t].nome+"</b>"+(this.eu<0?"":i?"A carta está com "+(i.id===this.eu?"você":this.nome(i.id))+": não foi aqui.":e[t+"|x"]===0?"Não está no envelope: não foi aqui.":e[t+"|x"]===1?"Foi aqui!":"Ainda pode ser o lugar do crime.")+"<br>Prova daqui: "+ri[t].nome+"."+(r?"<br>Bueiro para "+X[r].nome+".":"")+(s.length?"<br>Aqui agora: "+s.join(", ")+".":""))}tocouMesa(t){if(!(!this.S||this.S.fim)){if(this.resp&&this.alvo)return this.solta(t.lugar?"lugar":"casa",t.lugar||t.casa);t.lugar&&this.espiar(t.lugar)}}solta(t,e){let i=this.resp;i&&(this.resp=null,i([t,e]))}listaMapa(){let t=this.S,e=this.alvo,i=this.eu>=0?this.J(this.eu).pos:null,s=this.mapa.p.lotes;return'<div class="mapinha c'+this.mapa.p.col+'">'+Object.keys(s).sort((a,o)=>s[a].l-s[o].l||s[a].c-s[o].c).map(a=>{if(!X[a])return'<span class="lote vazio"></span>';let o=i?this.mapa.dist(i,a):0,l=t.fechados.includes(a);return'<button type="button" class="lote'+(e&&!l&&o>0&&o<=e.n?" pode":e?" longe":"")+(l?" fechado":"")+'" data-a="lugar" data-v="'+a+'"><img src="assets/det/lug_'+a+'.webp" alt=""><b>'+X[a].nome+"</b>"+(l?"<i>"+zt.cadeado+"</i>":i&&o>0&&!(e&&e.tudo)?"<i>"+o+"</i>":"")+'<span class="qm">'+t.J.filter(h=>h.pos===a).map(h=>'<img src="assets/avatar_'+h.av+'.jpg" alt="'+yi(h.nome)+'" style="border-color:'+ki[h.id]+'">').join("")+"</span></button>"}).join("")+"</div>"}painelMeio(){let t=Tt("#meio");t&&(t.classList.add("cheio"),this.eu<0&&(this.aba="mapa"),t.innerHTML=(this.eu>=0?'<div class="abas">'+[["mapa","Mapa"],["bloco","Bloco"],["hist","Palpites"]].map(e=>'<button type="button" class="seg" data-a="aba" data-v="'+e[0]+'" aria-pressed="'+(this.aba===e[0])+'">'+e[1]+"</button>").join("")+"</div>":"")+'<div class="rola">'+(this.aba==="mapa"?this.listaMapa():this.aba==="bloco"?this.tabela():this.historico())+"</div>")}atualizarMeio(t){if(this.papel==="controle"&&this.S&&Tt("#meio")){t&&(this.aba="mapa");let e=Tt("#meio>.cena"),i=Tt("#meio .rola"),s=i?i.scrollTop:0;this.painelMeio(),e&&Tt("#meio").appendChild(e);let r=Tt("#meio .rola");r&&!t&&(r.scrollTop=s)}else!Zt.el.hidden&&Zt.bloco&&this.bloco()}tabela(){let t={tem:"✓",nao:"✕",tal:"?"},e={tem:"tem",nao:"não tem",tal:"talvez","":"vazio"},i=this.eu_.fatos;return'<table class="bloco"><thead><tr><th></th>'+this.S.J.map(s=>'<th style="--jog:'+ki[s.id]+'">'+cn(s.av)+(s.id===this.eu?"Você":yi(s.nome.split(" ").pop()))+"</th>").join("")+"</tr></thead><tbody>"+[["s","Suspeitos"],["a","Armas"],["l","Lugares"]].map(s=>'<tr class="secao"><td colspan="'+(this.S.J.length+1)+'">'+s[1]+"</td></tr>"+je(s[0]).map(r=>{let a=i[r+"|x"];return'<tr class="'+(a===1?"certa":this.eliminada(r)?"fora":"")+'"><td>'+X[r].nome+(a===1?"<small>no envelope</small>":"")+"</td>"+this.S.J.map(o=>{let l=r+"|"+o.id,c=i[l],h=c===1?"tem":c===0?"nao":this.notas[l]||"";return'<td><button type="button" class="'+h+(c!=null?" fato":"")+'" data-a="nota" data-v="'+l+'" aria-label="'+X[r].nome+", "+this.nome(o.id)+": "+e[h]+'"'+(c!=null?" disabled":"")+">"+(t[h]||"")+"</button></td>"}).join("")+"</tr>"}).join("")).join("")+'</tbody></table><p class="mini">Fundo claro é certeza, marcada sozinha. Toque nos outros para anotar.</p>'}historico(){return'<div class="hist">'+(this.hist.length?this.hist.slice().reverse().map(t=>"<div>"+this.b(t.de)+": "+X[t.s].nome+", "+X[t.a].nome+", "+X[t.l].nome+"<br><span>"+(t.passou.length?"Sem carta: "+t.passou.map(e=>this.nome(e)).join(", ")+". ":"")+(t.quem==null?"Ninguém mostrou.":t.disfarce?(t.quem===this.eu?"Você usou":this.nome(t.quem)+" usou")+" o disfarce.":(t.quem===this.eu?"Você mostrou":this.nome(t.quem)+" mostrou")+(t.carta?" <b>"+X[t.carta].nome+"</b>.":" uma carta."))+"</span></div>").join(""):"<p>Nenhum palpite ainda.</p>")+"</div>"}bloco(){let t=hn("Bloco")+'<div class="abas"><button type="button" class="seg" data-a="aba" data-v="bloco" aria-pressed="'+(this.aba!=="hist")+'">Cartas</button><button type="button" class="seg" data-a="aba" data-v="hist" aria-pressed="'+(this.aba==="hist")+'">Palpites</button></div>'+(this.aba==="hist"?this.historico():this.tabela()),e=!Zt.el.hidden&&Zt.bloco;Ui(t,e?{fica:!0}:{aoFechar:()=>{Zt.bloco=!1,this.S&&this.S.fim&&this.fimHtml&&this.vivo&&this.telaFim()}}),Zt.bloco=!0}clique(t,e,i){if(t==="adiantar")return this.acelerar(),!0;if(t==="cutucar")return Yn(i,"mexe"),X[e].tipo==="a"?Ft.arma(e):Ft.toque(),!0;if(t==="bloco")return this.bloco(),!0;if(t==="aba")return this.aba=e,Ft.toque(),this.papel==="controle"?this.painelMeio():this.bloco(),!0;if(t==="nota"){let s=this.notas[e]||"";return this.notas[e]={"":"nao",nao:"tem",tem:"tal",tal:""}[s],Ft.toque(),this.papel==="controle"?this.atualizarMeio():this.bloco(),!0}if(t==="pessoa"){let s=this.J(+e);return this.aviso('<b style="color:'+ki[s.id]+'">'+this.nome(s.id)+"</b>"+s.n+" cartas"+(s.np?" e "+s.np+(s.np>1?" provas":" prova"):"")+".<br>"+(s.fora?"Fora do caso.":"Está "+(X[s.pos]?X[s.pos].em:"na rua")+".")),!0}return t==="lugar"?(this.tocouMesa({lugar:e}),!0):t==="prova"&&!(this.resp&&this.faseP)?(this.pedirProva(e),!0):this.resp&&!this.alvo&&["dados","bueiro","palpite","acusar","prova","passar","busca"].includes(t)?(Ft.toque(),this.solta(t,e),!0):t==="ir"?(this.solta(t,e),!0):t==="denovo"?(Mi(),this.aoDeNovo&&this.aoDeNovo(),!0):!1}};var Bu="https://br-gentle-cell-bcimgw5n-sala.compute.c-16.us-east-1.aws.neon.tech/";try{let n=new URLSearchParams(location.search).get("srv");n&&(Bu=n)}catch(n){}function br(n,t){let e=window.AbortController?new AbortController:null,i=setTimeout(()=>e&&e.abort(),t||15e3);return fetch(Bu,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(n),signal:e?e.signal:void 0}).then(s=>{if(clearTimeout(i),!s.ok)throw new Error("http "+s.status);return s.json()},s=>{throw clearTimeout(i),s})}var ku=()=>"c"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),tv=()=>{let n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",t="";for(let e=0;e<4;e++)t+=n[Math.floor(Math.random()*n.length)];return t},dc=n=>String(n||"").replace(/[<>&"]/g,"").replace(/\s+/g," ").trim().slice(0,12),Oa=class{constructor(t,e,i,s,r){Object.assign(this,{sala:t,eu:e,ultimo:i||0,aoReceber:s,aoEstado:r,vivo:!0,fila:[],enviando:!1,falhas:0}),this.laco()}laco(){return J(this,null,function*(){for(;this.vivo;)try{let t=yield br({acao:"rec",sala:this.sala,para:this.eu,depois:this.ultimo,espera:8e3},2e4);if(!this.vivo)return;this.falhas=0,this.aoEstado&&this.aoEstado(!0,t.hostIdade);for(let e of t.msgs||[]){if(e.id<=this.ultimo)continue;this.ultimo=e.id;let i;try{i=JSON.parse(e.corpo)}catch(s){continue}try{this.aoReceber(e.de,i)}catch(s){console.error(s)}}t.ultimo>this.ultimo&&(this.ultimo=t.ultimo),yield new Promise(e=>setTimeout(e,0))}catch(t){if(!this.vivo)return;this.falhas++,this.aoEstado&&this.aoEstado(!1,null),yield new Promise(e=>setTimeout(e,Math.min(5e3,800*this.falhas)))}})}enviar(t,e){this.vivo&&(this.fila.push({para:t,corpo:JSON.stringify(e)}),this.enviando||setTimeout(()=>this.descarregar(),0))}descarregar(){if(this.enviando||!this.fila.length||!this.vivo)return;this.enviando=!0;let t=[],e=0;for(;this.fila.length&&t.length<20&&e<9e4;){let i=this.fila.shift();e+=i.corpo.length,t.push(i)}br({acao:"env",sala:this.sala,de:this.eu,itens:t}).then(()=>{this.enviando=!1,this.fila.length&&this.descarregar()},()=>{this.enviando=!1,this.fila=t.concat(this.fila),this.vivo&&setTimeout(()=>this.descarregar(),1500)})}fechar(){this.vivo=!1,this.fila=[]}},Sr=class n{static criar(t){return J(this,null,function*(){for(let e=0;e<5;e++){let i=tv();if((yield br({acao:"criar",sala:i})).ok)return new n(i,t,0)}throw new Error("sala")})}static reabrir(t,e,i,s){return J(this,null,function*(){yield br({acao:"criar",sala:t,retomar:!0});let r=new n(t,s,e);return r.vagas=i.map(a=>fe(Ut({},a),{on:a.id==="eu",visto:0})),r.ord=1+Math.max(0,...i.map(a=>a.ord||0)),r})}constructor(t,e,i){this.cod=t,this.o=e,this.vagas=[],this.perg={},this.np=0,this.ord=0,this.max=6,this.fechada=!1,this.canal=new Oa(t,"host",i,(s,r)=>this.recebe(s,r),s=>e.aoRede&&e.aoRede(s)),this.bat=setInterval(()=>{let s=Date.now(),r=!1;for(let a of this.vagas)a.id!=="eu"&&a.on&&s-a.visto>3e4&&(a.on=!1,r=!0,this.soltar(a),!this.fechada&&s-a.visto>6e4&&this.vagas.splice(this.vagas.indexOf(a),1));r&&e.aoMudar()},4e3)}livre(t,e){let i=this.vagas.filter(s=>s!==e).map(s=>s.av);return t&&!i.includes(t)?t:[1,2,3,4,5,6,7,8].filter(s=>!i.includes(s))[Math.floor(Math.random()*(8-i.length))]}nomeLivre(t,e){let i=t,s=2;for(;this.vagas.some(r=>r!==e&&r.nome.toLowerCase()===t.toLowerCase());)t=i.slice(0,10)+" "+s++;return t}euEntro(t,e){this.vagas.unshift({id:"eu",nome:t,av:e,on:!0,visto:0,ord:this.ord++})}recebe(t,e){if(!/^c[a-z0-9]+$/.test(t)||!e)return;let i=this.vagas.find(s=>s.id===t);if(i&&(i.visto=Date.now(),i.on||(i.on=!0,this.o.aoVoltar(i),this.o.aoMudar())),e.t==="entrar"||e.t==="entra"){if(e.t==="entrar"||e.jogo!=="detetive"){this.canal.enviar(t,{t:"erro",msg:"Essa sala é do jogo de detetive. Volte e escolha O Caso da Cidade."});return}let s=e.ficha&&this.vagas.find(a=>a.ficha===e.ficha);if(s){s.id=t,s.on=!0,s.visto=Date.now(),this.canal.enviar(t,{t:"dentro",ficha:s.ficha}),this.o.aoVoltar(s),this.o.aoMudar();return}if(this.fechada){this.canal.enviar(t,{t:"erro",msg:"O caso dessa sala já começou."});return}if(this.vagas.length>=this.max){this.canal.enviar(t,{t:"erro",msg:"A sala está cheia."});return}let r={id:t,nome:this.nomeLivre(dc(e.nome)||"Detetive"),av:this.livre(+e.av),ficha:ku(),on:!0,visto:Date.now(),ord:this.ord++};this.vagas.push(r),this.canal.enviar(t,{t:"dentro",ficha:r.ficha}),this.o.aoMudar(r);return}if(!i){e.t!=="tchau"&&this.canal.enviar(t,{t:"erro",msg:"Você saiu dessa sala."});return}if(e.t==="tchau"){i.on=!1,this.soltar(i),this.fechada||this.vagas.splice(this.vagas.indexOf(i),1),this.o.aoMudar();return}if(e.t==="resp"){let s=this.perg[e.n];s&&s.id===t&&s.ok(e.r);return}if(e.t==="av"&&!this.fechada){let s=+e.av;s>=1&&s<=8&&this.livre(s,i)===s&&(i.av=s,this.o.aoMudar());return}this.o.aoPedido&&this.o.aoPedido(i,e)}capitao(){return this.vagas.filter(t=>t.on).sort((t,e)=>t.ord-e.ord)[0]||null}para(t,e){t.id!=="eu"&&this.canal.enviar(t.id,e)}perguntar(t,e,i){let s=++this.np;return new Promise(r=>{let a=o=>{this.perg[s]&&(clearTimeout(this.perg[s].tm),delete this.perg[s],o===null&&this.para(t,{t:"chega",n:s}),r(o))};this.perg[s]={id:t.id,v:t,ped:e,ok:a,tm:setTimeout(()=>a(null),i*1e3+2500),ate:Date.now()+i*1e3},this.para(t,{t:"pede",n:s,ped:fe(Ut({},e),{prazo:i})})})}soltar(t){setTimeout(()=>{if(!t.on)for(let e in this.perg)this.perg[e].v===t&&this.perg[e].ok(null)},this.fechada?9e3:0)}repetir(t){for(let e in this.perg){let i=this.perg[e];i.v===t&&(i.id=t.id,this.para(t,{t:"pede",n:+e,ped:fe(Ut({},i.ped),{prazo:Math.max(5,Math.round((i.ate-Date.now())/1e3))})}))}}fechar(){for(let t of this.vagas)this.para(t,{t:"fechou"});clearInterval(this.bat),setTimeout(()=>this.canal.fechar(),1200)}},za=class n{static entrar(t,e,i,s,r){return J(this,null,function*(){if(!(yield br({acao:"sala",sala:t})).existe)throw new Error("nao");return new n(t,e,i,s,r)})}constructor(t,e,i,s,r){this.cod=t,this.eu=ku(),this.ficha=s,this.canal=new Oa(t,this.eu,0,(a,o)=>{a==="host"&&(o.t==="dentro"&&(this.ficha=o.ficha,clearTimeout(this.esp)),r.aoReceber(o))},(a,o)=>r.aoRede&&r.aoRede(a,o)),this.canal.enviar("host",{t:"entra",jogo:"detetive",nome:e,av:i,ficha:s}),this.bat=setInterval(()=>this.canal.enviar("host",{t:"oi"}),8e3),this.esp=setTimeout(()=>r.aoReceber({t:"erro",msg:"Quem criou a sala não respondeu. Confira se o jogo está aberto lá."}),16e3)}enviar(t){this.canal.enviar("host",t)}fechar(t){clearTimeout(this.esp),clearInterval(this.bat),t&&this.enviar({t:"tchau"}),setTimeout(()=>this.canal.fechar(),t?900:0)}};var bi=window.CasoSom,Gi=bi.Som,Wu="3d-1",Ni=new URLSearchParams(location.search),$n=Tt("#app"),qu=Tt("#palco"),Wi=Tt("#tela");Zt.el=Tt("#folha");var wr=()=>innerWidth>innerHeight*1.15,Va=/\bTV\b|SmartTV|SMART-TV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z]|GoogleTV|Android TV|CrKey|HbbTV|NetCast|VIDAA|Roku|PlayStation|Xbox/i.test(navigator.userAgent)||Ni.has("tv")||Ni.has("criar"),Vu=()=>Va||wr()&&innerWidth>=900,Xu=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,Ee={av:+Vi("av",6),n:+Vi("n",4),nivel:+Vi("nivel",2),nome:Vi("nome","")};try{Ee.nome=Ee.nome||localStorage.getItem("cd_nome")||""}catch(n){}var Ne=null,Ds=null,Us=null,pt=null,Jn=null,et=null,Qt=null;var Ie="inicio",$e=0,ev={passo:()=>Gi.passo(),dado:n=>Gi.batida(n)},Yu=(n,t)=>{let e=ev[n]||Gi[n];e&&e(t)};function iv(){if(Ni.has("leve"))return!1;try{let n=document.createElement("canvas"),t=n.getContext("webgl2",Ni.has("gl")?{}:{failIfMajorPerformanceCaveat:!0});if(!t)return!1;let e=t.getExtension("WEBGL_lose_context");return e&&e.loseContext(),!0}catch(n){return!1}}var Ju=iv();function yc(n){return J(this,null,function*(){if(!Ju)return null;if(Ne&&Us===n)return Ne;if(Ds&&Us===n)return Ds;Ne&&(Ne.destruir(),Ne=null),Us=n;let t=Ds=J(null,null,function*(){return document.fonts&&document.fonts.load&&(yield Promise.race([document.fonts.load('40px "Lilita One"'),new Promise(e=>setTimeout(e,1500))])),yr.criar(qu,{deitada:n,som:Yu,calmo:Xu,gl:Ni.has("gl"),dpr:Va?Math.min(devicePixelRatio||1,1):0})});try{let e=yield t;return Ds!==t?(e.destruir(),Ne):(Ne=e,Ds=null,e)}catch(e){return console.error(e),Ds=null,Us=null,null}})}function nv(){return J(this,null,function*(){Ne&&(Ne.destruir(),Ne=null),Us="so";try{return Ne=yield yr.criar(qu,{soSala:!0,som:Yu,calmo:Xu,gl:Ni.has("gl")})}catch(n){return Ne=null,Us=null,null}})}function Ns(){return J(this,null,function*(){$n.classList.add("carregando");let n=yield yc(wr());$n.classList.remove("carregando"),n&&Ie!=="jogo"&&n.s&&(n.toca=null,n.jogadores([]),n.alcance(0,null),n.pistas([],!0),n.estados([],[]),n.hora(0,7,!0),n.temporal(!1),n.vez(null),n.apagado&&n.apagao(!1,!0),Mc(),n.vitrine())})}function Mc(){if(!Ne||Ie==="jogo")return;let n=Tt(".frente",Wi),t=n&&n.getBoundingClientRect();Ne.extra=null,Ne.tamanho(n?wr()?{t:0,r:innerWidth-t.left,b:0,l:0}:{t:0,r:0,b:Math.min(innerHeight*.62,innerHeight-t.top),l:0}:{t:0,r:0,b:0,l:0})}window.addEventListener("resize",()=>{Ie==="jogo"?pt&&pt.medir():Mc()});function Kn(n,t){if(Mi(),Wi.innerHTML='<div class="frente '+(t||"")+'">'+n+"</div>",$n.dataset.onde=Ie,document.body.classList.contains("setas")||Va){let e=Tt(".btn",Wi);e&&e.focus()}Ne&&(Ne.vitrine(),Mc())}var Zu='<div class="marca"><small>Modo detetive</small><h1>O Caso da Cidade</h1></div>';function Fs(){$e++,Ie="inicio",bi.calmo(!1),pt&&(pt.morrer(),pt=null),Jn=null,bi.trilha("");let n=ju(),t=Vi("visita","");Ha(),Kn(Zu+"<p>O dono do jornal foi encontrado sem vida. Descubra <b>quem foi</b>, <b>com que arma</b> e <b>onde</b>, antes dos outros detetives e antes do amanhecer.</p>"+(n?qt("continuar","Continuar o caso"+(n.cod?" da sala "+n.cod:"")):t?qt("revisitar","Voltar para a sala "+t.split("|")[0]):"")+(Vu()?qt("criartv",zt.tv+"Criar sala nesta tela",n||t?"sec":"")+qt("solo","Jogar só com esta tela","sec"):qt("solo",zt.um+"Jogar sozinho",n||t?"sec":"")+qt("amigos",zt.gente+"Jogar com amigos","sec"))+'<div class="lin">'+(Vu()?qt("amigos","Entrar com código","fino"):"")+qt("regras","Como jogar","fino")+qt("voltar","Outros jogos","fino")+"</div>"),Ns()}var bc=(n,t)=>'<div class="quem">'+Ws.map(e=>'<button type="button" data-a="av" data-v="'+e.av+'" aria-pressed="'+(n===e.av)+'"'+(t&&t.includes(e.av)&&n!==e.av?" disabled":"")+">"+cn(e.av)+e.nome+"</button>").join("")+"</div>",jn=(n,t,e)=>'<div class="lin">'+e.map(([i,s])=>'<button type="button" class="seg" data-a="'+n+'" data-v="'+i+'" aria-pressed="'+(t===i)+'">'+s+"</button>").join("")+"</div>",Sc=[[1,"Fácil"],[2,"Normal"],[3,"Difícil"]];function $u(){Ie="solo",Kn('<div class="cab"><button type="button" class="ic" data-a="inicio" aria-label="Voltar">'+zt.sair+'</button><h2>Sozinho contra a IA</h2></div><div><div class="rot">Quem é você?</div>'+bc(Ee.av)+'</div><div><div class="rot">Detetives na mesa</div>'+jn("n",Ee.n,[[3,"3"],[4,"4"],[5,"5"],[6,"6"]])+'</div><div><div class="rot">Dificuldade</div>'+jn("nivel",Ee.nivel,Sc)+"</div>"+qt("abrircaso","Abrir o caso"),"alta")}function Zn(n){Ie="amigos",Kn('<div class="cab"><button type="button" class="ic" data-a="inicio" aria-label="Voltar">'+zt.sair+"</button><h2>Jogar com amigos</h2></div>"+(n?'<p class="alerta">'+yi(n)+"</p>":"")+'<label class="campo"><span class="rot">Seu nome</span><input id="nome" maxlength="12" autocomplete="nickname" value="'+yi(Ee.nome)+'" placeholder="Como te chamam"></label><div class="lin junto"><label class="campo"><span class="rot">Código da sala</span><input id="cod" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ABCD" value="'+yi((Ni.get("sala")||"").toUpperCase().slice(0,4))+'"></label>'+qt("entrar","Entrar")+'</div><div class="ou"><span>ou</span></div>'+qt("criar","Criar sala neste aparelho","sec")+'<p class="mini">Tem TV? Abra o jogo no navegador dela e escolha <b>Criar sala nesta tela</b>. O tabuleiro fica na TV e cada celular vira o seu controle.</p>',"alta")}function wc(n){Ie="espera",Kn('<div class="aguarde"><i></i><h2>'+n+"</h2></div>"+qt("inicio","Cancelar","sec"))}var ka=!1;bi.aoFalar=n=>{ka=!!n&&/^regra/.test(n),ni(".item",Zt.el).forEach(i=>i.classList.toggle("fala",!!n&&i.dataset.r===n));let t=Tt("[data-a=ouvir]",Zt.el),e=Tt(".item.fala",Zt.el);t&&(t.innerHTML=ka?zt.mudo+"Parar":zt.som+"Ouvir as regras"),e&&e.scrollIntoView({block:"center",behavior:"smooth"})};function sv(){let n=(t,e,i,s)=>'<div class="item" data-r="'+(s||"")+'"><i>'+t+"</i><p><b>"+e+"</b> "+i+"</p></div>";Ui(hn("Como jogar")+qt("ouvir",zt.som+"Ouvir as regras","sec")+n(zt.cadeado,"O segredo.","Um suspeito, uma arma e um lugar estão no envelope. As outras 20 cartas foram repartidas: se você viu uma carta, ela não está lá.","regra1")+n(zt.dado,"Sua vez.","Dois dados dão os passos. O dado da noite dá um extra: lupa (uma prova), café (3 passos), táxi (vá para onde quiser), sirene (feche um lugar) ou lua (nada). Hotel e delegacia, teatro e restaurante são ligados por bueiros.","regra2")+n(zt.gente,"Palpite.","Dentro de um lugar, diga quem foi e com que arma. O primeiro detetive da ordem que tiver uma dessas cartas mostra uma, só para você.","regra3")+n(zt.lupa,"Vasculhar.","Ache a pista no escuro com a lanterna, antes de o tempo acabar. Cada lugar rende uma prova diferente, e dá para guardar até 3.","regra4")+n(zt.lua,"O relógio.","A noite dura 7 rodadas (8 com três detetives). A cada hora acontece alguma coisa na cidade. Às 6h, quem ainda está no caso entrega a acusação final.")+n(zt.bloco,"Acusação.","Tem certeza? Acuse na sua vez. Se acertar, vence. Se errar, sai do caso.","regra5")+'<h3>As provas</h3><div class="lprovas">'+Ae.map(t=>"<div><i>"+Ls[t]+"</i><p><b>"+ri[t].nome+"</b> <small>"+X[t].nome+"</small><br>"+ri[t].faz+"</p></div>").join("")+'</div><p class="mini">Modelos 3D: Kenney e Kay Lousberg.</p>',{aoFechar:()=>{ka&&bi.calar()}})}var Ku=n=>bi.pref[n]&&!(bi.quieto()&&n!=="som");function pc(){let n=pt?pt.vel:1;Ui(hn("Som e ritmo")+[["musica","Trilha e chuva","Jazz noir de fundo"],["narra","Narrador","Fala os palpites e a solução"],["som","Efeitos","Dados, passos, armas e trovões"]].map(t=>'<button type="button" class="chave" role="switch" aria-checked="'+Ku(t[0])+'" data-a="liga" data-v="'+t[0]+'"><span><b>'+t[1]+"</b><small>"+t[2]+"</small></span><i></i></button>").join("")+(pt&&pt.solo?'<div><div class="rot">Ritmo da partida</div>'+jn("vel",n,[[1,"Normal"],[1.7,"Rápido"]])+"</div>":""),{fica:!Zt.el.hidden})}var rv=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function ju(){try{let n=JSON.parse(Vi("partida","")||"null");return n&&n.v===Wu&&Date.now()-n.ts<4*36e5?n:null}catch(n){return null}}var qe=null,Ba=()=>{qe&&(qe.ts=Date.now(),et&&(qe.ultimo=et.canal.ultimo,qe.vagas=et.vagas.map(n=>({id:n.id,nome:n.nome,av:n.av,ficha:n.ficha,lugar:n.lugar,ord:n.ord}))),Ze("partida",JSON.stringify(qe)))};window.addEventListener("pagehide",Ba);function Ec(n){return J(this,null,function*(){bi.calmo(!1);let t=++$e;Ie="jogo",$n.dataset.onde="jogo",qe={v:Wu,ts:0,jog:n.jog,eu:n.eu,papel:n.papel,nivel:n.nivel,deitada:n.deitada,semente:n.semente,resp:n.resp||{},cod:et?et.cod:null,cfg:et?et.cfg:null},Ba(),Ga(),Wi.innerHTML='<div class="frente"><div class="aguarde"><i></i><h2>Montando a cidade</h2></div></div>';let e=yield yc(n.deitada);if(t!==$e)return;e&&(e.sairVitrine(),setTimeout(()=>e.preparar(),2500)),Wi.innerHTML="";let i=pt=new Mr({raiz:Wi,papel:e?n.papel:(n.papel==="tv","controle"),eu:n.eu,mesa:e,sala:et?et.cod:null,solo:!et,aoDeNovo:tf});i.vel=et?1:+Vi("vel",1);let s=0,r=!Object.keys(qe.resp).length,a=r,o=p=>et?et.vagas.find(g=>g.lugar===p):null,l=p=>JSON.parse(JSON.stringify(p)),c=()=>{if(a)return;a=r=!0;let p=l(f.publico());i.retomar(p,n.eu>=0?l(f.foto(n.eu)):null),et&&et.vagas.forEach(g=>g.id!=="eu"&&g.on&&g.lugar!=null&&et.para(g,{t:"retoma",eu:g.lugar,pub:l(f.publico()),foto:l(f.foto(g.lugar)),tv:n.papel==="tv"}))},h={emitir:(p,g)=>J(null,null,function*(){if(t!==$e)return new Promise(()=>{});r&&(p=l(p),et&&et.vagas.forEach(v=>{v.id!=="eu"&&v.on&&v.lugar!=null&&et.para(v,{t:"ev",ev:p,pv:g[v.lugar],eu:v.lugar,tv:n.papel==="tv"})}),yield i.tocar(p,n.eu>=0&&g[n.eu]?l(g[n.eu]):{}),p.t==="fim"&&(qe=null,Ze("partida",null)))}),pedir:(p,g)=>J(null,null,function*(){let v=s++;if(v in qe.resp)return qe.resp[v];if(c(),t!==$e)return new Promise(()=>{});let m=qe,d=null;if(g=l(g),p===n.eu)if(et){let w=g.tipo==="final"?120:75;u(p,g.tipo,w);let b=setTimeout(()=>i.cancela&&i.cancela(null),w*1e3);d=yield i.responder(fe(Ut({},g),{prazo:w})),clearTimeout(b)}else d=yield i.responder(g);else{let w=o(p);if(w&&w.on){let b=g.tipo==="final"?120:g.tipo==="busca"?25:75;i.esperando(p,g.tipo,b),u(p,g.tipo,b),d=yield et.perguntar(w,g,b)}}return t!==$e?new Promise(()=>{}):(m.resp[v]=d,Ba(),d)}),sozinhos:()=>J(null,null,function*(){let p=s++;if(p in qe.resp)return qe.resp[p];c();let g=!0;return et||(g=(yield Hi("Você está fora do caso","Os outros detetives continuam a investigação.",[["ver","Ver quem resolve"],["sol","Encerrar agora"]],{meio:!0,preso:!0}))==="sol"),qe.resp[p]=g,Ba(),g})},u=(p,g,v)=>{et&&et.vagas.forEach(m=>{m.id!=="eu"&&m.on&&m.lugar!==p&&et.para(m,{t:"espera",i:p,tipo:g,prazo:v})})},f=Jn=new Cr({jog:n.jog,deitada:n.deitada,nivel:n.nivel,rnd:rv(n.semente),io:h});yield f.rodar()})}function Qu(){let n=An(Ws.filter(t=>t.av!==Ee.av),Math.random).slice(0,Ee.n-1);Ha(),Ec({jog:[{av:Ee.av,humano:!0}].concat(n.map(t=>({av:t.av}))),eu:0,papel:"mesa",nivel:Ee.nivel,deitada:wr(),semente:Math.floor(Math.random()*1e9)})}function tf(){if(et){et.fechada=!1,Bs();return}if(Qt){Qt.enviar({t:"denovo"});return}pt&&pt.morrer(),Qu()}function av(){return J(this,null,function*(){let n=ju();if(!n)return Fs();if(n.cod){wc("Reabrindo a sala "+n.cod);try{et=yield Sr.reabrir(n.cod,n.ultimo,n.vagas,ef())}catch(t){return Zn("O servidor de salas não respondeu. Tente de novo.")}et.cfg=n.cfg||{n:4,nivel:2},et.tv=n.papel==="tv",et.fechada=!0}Ec({jog:n.jog,eu:n.eu,papel:n.papel,nivel:n.nivel,deitada:n.deitada,semente:n.semente,resp:n.resp})})}var ef=()=>({aoMudar:n=>{Ie==="sala"?Bs():pt&&pt.S&&et&&et.vagas.forEach(t=>{let e=ni(".pess",Wi)[t.lugar];e&&e.classList.toggle("longe",!t.on)}),n&&n.id&&Gi.vez(),gc()},aoVoltar:n=>{Ie==="jogo"&&Jn&&n.lugar!=null&&pt&&pt.S&&(et.para(n,{t:"retoma",eu:n.lugar,pub:JSON.parse(JSON.stringify(Jn.publico())),foto:Jn.foto(n.lugar),tv:et.tv}),et.repetir(n))},aoPedido:(n,t)=>{et.tv&&n===et.capitao()&&(t.t==="cfg"&&!et.fechada&&([3,4,5,6].includes(t.n)&&(et.cfg.n=t.n),[1,2,3].includes(t.nivel)&&(et.cfg.nivel=t.nivel),Ie==="sala"&&Bs(),gc()),t.t==="comecar"&&!et.fechada&&nf(),t.t==="denovo"&&pt&&pt.S&&pt.S.fim&&tf())},aoRede:n=>$n.classList.toggle("semrede",!n)});function gc(){if(!et||Ie==="jogo")return;let n=et.capitao();et.vagas.forEach((t,e)=>et.para(t,{t:"lobby",eu:e,vagas:et.vagas.map(i=>({nome:i.nome,av:i.av,on:i.on})),cap:et.tv?et.vagas.indexOf(n):0,cfg:et.cfg,tv:et.tv}))}function vc(n){return J(this,null,function*(){if(!n&&!sf())return;Ha(),wc("Criando a sala");let t=$e;try{let e=yield Sr.criar(ef());if(t!==$e){e.fechar();return}et=e}catch(e){return n?(Fs(),zs("Não deu para criar a sala. Confira a internet.")):Zn("Não deu para criar a sala. Confira a internet.")}et.tv=n,et.cfg={n:n?4:Ee.n,nivel:Ee.nivel},n||et.euEntro(Ee.nome,Ee.av),Bs(),Ga()})}var Os=()=>location.href.split(/[?#]/)[0]+"?sala="+et.cod;function Hu(){try{let n=window.qrcode(0,"M");n.addData(Os()),n.make();let t=n.getModuleCount(),e="";for(let i=0;i<t;i++)for(let s=0;s<t;s++)n.isDark(i,s)&&(e+="M"+s+" "+i+"h1v1h-1z");return'<svg class="qr" viewBox="-1 -1 '+(t+2)+" "+(t+2)+'" shape-rendering="crispEdges" role="img" aria-label="QR code da sala"><path fill="#fff" d="M-1 -1h'+(t+2)+"v"+(t+2)+"h-"+(t+2)+'z"/><path d="'+e+'"/></svg>'}catch(n){return""}}function xc(n,t,e,i){return'<div class="vagasala">'+n.map((s,r)=>'<div class="'+(s.on?"":"longe")+'">'+cn(s.av)+"<b>"+yi(s.nome)+"</b><small>"+(r===t?"você":s.on?r===e?"comanda":"na sala":"sem sinal")+"</small></div>").join("")+Array.from({length:Math.max(0,i-n.length)},()=>'<div class="ia"><span>IA</span><b>Agente</b><small>completa</small></div>').join("")+"</div>"}function Bs(){Ie="sala",pt&&(pt.morrer(),pt=null,$e++),Jn=null;let n=Math.max(et.cfg.n,et.vagas.length,3),t=et.vagas.some(i=>i.on),e=et.vagas.map(i=>i.av);et.tv?Kn('<div class="salatv"><div class="conv">'+Hu()+'<div><p>Aponte a câmera do celular ou abra o link e digite</p><strong class="cod">'+et.cod+"</strong><small>"+Os().replace(/^https?:\/\//,"").replace(/\?.*/,"")+"</small></div></div>"+Zu+xc(et.vagas,-1,et.vagas.indexOf(et.capitao()),n)+'<p class="mini">'+(t?"<b>"+yi(et.capitao().nome)+"</b> comanda pelo celular. Também dá para começar por aqui.":"O primeiro celular a entrar comanda a sala.")+'</p><div class="lin">'+qt("comecarsala","Começar","",t?"":" disabled")+qt("inicio","Sair","sec")+"</div></div>","telatv"):Kn('<div class="cab"><button type="button" class="ic" data-a="inicio" aria-label="Fechar a sala">'+zt.sair+'</button><h2>Sala <span class="cod">'+et.cod+'</span></h2></div><div class="lin junto convite">'+Hu()+"<div>"+qt("zap","Convidar")+qt("copiar",zt.copiar+"Copiar link","fino")+"</div></div>"+xc(et.vagas,0,0,n)+'<details class="mais"><summary>Trocar de rosto</summary>'+bc(et.vagas[0].av,e)+'</details><div><div class="rot">Detetives na mesa (a IA completa)</div>'+jn("n",et.cfg.n,[[3,"3"],[4,"4"],[5,"5"],[6,"6"]])+'</div><div><div class="rot">Nível da IA</div>'+jn("nivel",et.cfg.nivel,Sc)+"</div>"+qt("comecarsala","Começar o caso"),"alta"),Ns(),gc()}function nf(){if(et.vagas=et.vagas.filter(a=>a.on||a.id==="eu"),!et.vagas.length)return;let n=Math.max(3,et.cfg.n,et.vagas.length),t=et.vagas.map(a=>a.av),e=An(Ws.filter(a=>!t.includes(a.av)),Math.random).slice(0,n-et.vagas.length);et.fechada=!0;let i=An(et.vagas.map(a=>({v:a})).concat(e.map(a=>({s:a}))),Math.random),s=i.map((a,o)=>a.v?(a.v.lugar=o,{av:a.v.av,nome:a.v.nome,humano:!0}):{av:a.s.av}),r=et.tv?-1:et.vagas.find(a=>a.id==="eu").lugar;Va&&document.documentElement.requestFullscreen&&!document.fullscreenElement&&(!navigator.userActivation||navigator.userActivation.isActive)&&document.documentElement.requestFullscreen().catch(()=>{}),Ec({jog:s,eu:r,papel:et.tv?"tv":"mesa",nivel:et.cfg.nivel,deitada:wr(),semente:Math.floor(Math.random()*1e9)})}function sf(){let n=Tt("#nome");return n&&(Ee.nome=dc(n.value)),Ee.nome?(Ze("nome",Ee.nome),!0):(zs("Digite o seu nome."),n&&n.focus(),!1)}function _c(n,t){return J(this,null,function*(){if(n=String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,""),n.length!==4)return zs("O código tem 4 letras ou números.");Ha(),wc("Entrando na sala "+n);let e=$e,i=Promise.resolve(),s=0,r={},a=c=>{s++,pt&&(pt.pressa=s),i=i.then(()=>J(null,null,function*(){if(e===$e){try{yield c()}catch(h){console.error(h)}s--,pt&&(pt.pressa=s)}}))},o=(c,h,u)=>J(null,null,function*(){if(pt&&pt.eu===c&&pt.papel===(h?"controle":pt.papel))return;Ie="jogo",$n.dataset.onde="jogo",Ga();let f=null;h?Ju&&(f=yield nv()):(Wi.innerHTML='<div class="frente"><div class="aguarde"><i></i><h2>Montando a cidade</h2></div></div>',f=yield yc(!!u),f&&f.sairVitrine()),f&&setTimeout(()=>f.preparar(),2500),pt&&pt.morrer(),bi.calmo(!0),Wi.innerHTML="",pt=new Mr({raiz:Wi,papel:h||!f?"controle":"mesa",eu:c,mesa:h?null:f,sala:Qt.cod,comando:!1,aoDeNovo:()=>Qt.enviar({t:"denovo"})}),h&&f&&(pt.lanterna=f)}),l=c=>Qt.deitada=c.deitada!=null?c.deitada:Qt.deitada;try{Qt=yield za.entrar(n,Ee.nome||"Detetive",Ee.av,t,{aoRede:(c,h)=>$n.classList.toggle("semrede",!c||h>4e4),aoReceber:c=>{if(e===$e){if(c.t==="dentro"){Ze("visita",n+"|"+c.ficha);return}if(c.t==="erro"){Ze("visita",null),Qt.fechar(),Qt=null,$e++,Zn(c.msg);return}if(c.t==="fechou"){Ze("visita",null),Qt&&Qt.fechar(),Qt=null,$e++,pt&&(pt.morrer(),pt=null),Zn("A sala foi encerrada.");return}if(c.t==="chega"){r[c.n]=1,pt&&pt.pedN===c.n&&pt.cancela&&pt.cancela(null);return}if(c.t==="lobby"){a(()=>J(null,null,function*(){Qt.lobby=c,pt&&(pt.morrer(),pt=null),ov()}));return}if(c.t==="retoma"){i=Promise.resolve(),s=0,a(()=>J(null,null,function*(){pt&&(pt.morrer(),pt=null),yield o(c.eu,c.tv,l(c.pub)),pt.retomar(c.pub,c.foto)}));return}if(c.t==="ev"){a(()=>J(null,null,function*(){if(yield o(c.eu,c.tv,l(c.ev)),yield pt.tocar(c.ev,c.pv),c.ev.t==="fim"&&Qt.lobby&&Qt.lobby.tv&&Qt.lobby.cap>=0){let h=Qt.lobby.vagas[Qt.lobby.cap];h&&h.nome===pt.J(pt.eu).nome&&(pt.comando=!0,pt.telaFim())}}));return}if(c.t==="espera"){a(()=>J(null,null,function*(){pt&&pt.esperando(c.i,c.tipo,c.prazo)}));return}c.t==="pede"&&a(()=>J(null,null,function*(){if(r[c.n]||!pt)return;pt.pedN=c.n;let h=yield pt.responder(c.ped);r[c.n]||Qt.enviar({t:"resp",n:c.n,r:h})}))}}})}catch(c){if(e!==$e)return;Ze("visita",null),Zn(c.message==="nao"?"Não achei a sala "+n+". Confira o código.":"O servidor de salas não respondeu. Tente de novo.")}})}function ov(){let n=Qt.lobby,t=n.vagas[n.eu],e=n.tv&&n.cap===n.eu,i=Math.max(n.cfg.n,n.vagas.length,3);Ie="sala",t&&(Ee.av=t.av,Kn('<div class="cab"><button type="button" class="ic" data-a="inicio" aria-label="Sair da sala">'+zt.sair+'</button><h2>Sala <span class="cod">'+Qt.cod+"</span></h2></div>"+xc(n.vagas,n.eu,n.cap,i)+'<div><div class="rot">Seu rosto</div>'+bc(t.av,n.vagas.map(s=>s.av))+"</div>"+(e?'<div><div class="rot">Detetives na mesa (a IA completa)</div>'+jn("n",n.cfg.n,[[3,"3"],[4,"4"],[5,"5"],[6,"6"]])+'</div><div><div class="rot">Nível da IA</div>'+jn("nivel",n.cfg.nivel,Sc)+"</div>"+qt("comecarsala","Começar o caso"):'<p class="aguardando">Esperando <b>'+yi((n.vagas[n.cap]||{nome:"quem criou a sala"}).nome)+"</b> começar."+(n.tv?" Deixe a TV à vista: o tabuleiro fica lá.":"")+"</p>"),"alta"),Ns())}function Ha(){et&&(et.fechar(),et=null),Qt&&(Qt.fechar(!0),Qt=null)}var mc=null;function Ga(){try{navigator.wakeLock&&!mc&&navigator.wakeLock.request("screen").then(n=>{mc=n,n.addEventListener("release",()=>mc=null)}).catch(()=>{})}catch(n){}}document.addEventListener("visibilitychange",()=>{!document.hidden&&Ie!=="inicio"&&Ga()});function zs(n){ni(".torrada").forEach(e=>e.remove());let t=document.createElement("div");t.className="torrada",t.textContent=n,document.body.appendChild(t),setTimeout(()=>t.remove(),2800)}var Gu=()=>"Bora resolver um caso? Entra na sala "+et.cod+" do O Caso da Cidade: "+Os();document.addEventListener("click",n=>{if(n.target===Zt.el&&!Zt.preso){Mi(!1);return}let t=n.target.closest("[data-a]");if(!t||t.disabled)return;let e=t.dataset.a,i=t.dataset.v;if(e==="fechar")return Mi(!1);if(e==="marcar")return X[i].tipo==="a"?Gi.arma(i):Gi.toque(),Zt.marcar(i,t);if(e==="confirmar")return Mi(!0);if(e==="op")return Gi.toque(),Mi(i);if(e==="gaveta"){Zt.gaveta&&Zt.gaveta(+i);return}if(e==="som")return pc();if(e==="ouvir"){ka?bi.calar():bi.narrar(["regra1","regra2","regra3","regra4","regra5"],!1,!0);return}if(e==="liga"){bi.ligar(i,!Ku(i)),Gi.toque(),pc(),pt&&pt.bsom();return}if(e==="vel")return pt.vel=+i,Ze("vel",i),Gi.toque(),pc();if(e==="regras")return sv();if(e==="voltar"){location.href="./";return}if(e==="sair"){if(pt&&pt.S&&!pt.S.fim){Hi("Sair do caso?",et?"A sala fecha para todo mundo.":Qt?"A IA assume o seu lugar. Dá para voltar pelo mesmo link.":"Dá para continuar depois, neste aparelho.",[["nao","Continuar jogando"],["sim","Sair"]],{meio:!0}).then(s=>{s==="sim"&&(et&&(qe=null,Ze("partida",null)),Fs())});return}return Qt&&Ze("visita",null),qe=null,Ze("partida",null),Fs()}if(pt&&Ie==="jogo"){pt.clique(e,i,t);return}if(Gi.toque(),e==="inicio")return Qt&&Ie==="sala"&&Ze("visita",null),Fs();if(e==="solo")return $u();if(e==="amigos")return Zn();if(e==="abrircaso")return Qu();if(e==="continuar")return av();if(e==="revisitar"){let s=Vi("visita","").split("|");return _c(s[0],s[1])}if(e==="criar")return vc(!1);if(e==="criartv")return vc(!0);if(e==="entrar"){sf()&&_c(Tt("#cod").value);return}if(e==="av"){if(Qt){Qt.enviar({t:"av",av:+i});return}if(Ee.av=+i,Ze("av",i),et){et.vagas[0].av=+i,Bs();return}ni("[data-a=av]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.v===i));return}if(e==="n"||e==="nivel"){if(Qt){Qt.enviar({t:"cfg",[e]:+i});return}if(Ee[e]=+i,Ze(e,i),et){et.cfg[e]=+i,Bs();return}ni("[data-a="+e+"]").forEach(s=>s.setAttribute("aria-pressed",s.dataset.v===i));return}if(e==="comecarsala"){Qt?Qt.enviar({t:"comecar"}):nf();return}if(e==="copiar"){let s=()=>zs("Link copiado.");navigator.clipboard?navigator.clipboard.writeText(Os()).then(s,()=>zs(Os())):zs(Os());return}e==="zap"&&(navigator.share?navigator.share({text:Gu()}).catch(()=>{}):window.open("https://wa.me/?text="+encodeURIComponent(Gu()),"_blank","noopener"))});document.addEventListener("keydown",n=>{if(n.key==="Enter"&&n.target.id==="cod"){Tt("[data-a=entrar]").click();return}if(n.key==="Enter"&&n.target.id==="nome"){Tt("#cod").focus();return}if((n.key==="Escape"||n.key==="GoBack"||n.key==="XF86Back")&&!Zt.el.hidden&&!Zt.preso){n.preventDefault(),Mi(!1);return}zu(n)&&n.preventDefault()});document.addEventListener("input",n=>{n.target.id==="cod"&&(n.target.value=n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,""))});document.addEventListener("pointerdown",()=>document.body.classList.remove("setas"),!0);window.CasoDaCidade={get mesa(){return Ne},get jogo(){return pt},get partida(){return Jn},get sala(){return et},get visita(){return Qt},U:It};if(Ni.get("sala")){Ie="amigos";let n=Vi("visita","").split("|");n[0]===Ni.get("sala").toUpperCase()&&n[1]?_c(n[0],n[1]):Zn(),Ns()}else Ni.has("criar")?(vc(!0),Ns()):Ni.has("solo")?($u(),Ns()):Fs();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
