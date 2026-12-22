# fotos dos momentos da partida em 3D: t3.py w h dpr saida escala passo...
import sys; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
w,h,d,o,esc=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4],float(sys.argv[5]); er=[]; ar=[]
P={'acao':"",
 'dest':"J.S.fechados=['d3'];J.m.estados(['d3'],['d1']);J.ped_destino({como:'pe',n:8}); await W(1500);",
 'dado':"J.ev_dados({j:J.eu,d:[4,3,1],face:'cafe',n:10,bonus:0}); await W(3000);",
 'lugar':"J.alvo=null;J.m.alcance(J.eu,null);J.palco('');J.J(J.eu).pos='d8';J.m.porPeao(J.eu,'d8');J.eu_.provas=['d8','p','d1'];J.ped_lugar({l:'d8',pode:{palpite:true,busca:true}}); await W(2200);",
 'folha':"J.pedirPalpite('d8'); await W(500); document.querySelectorAll('#folha .g.s .carta')[2].click(); await W(400);",
 'cena':"document.querySelector('[data-a=fechar]')?.click(); J.ev_palpite({j:J.eu,s:'s3',a:'veneno',l:'d8',trazido:null}); await W(4200);",
 'cenab':"J.hist.push({passou:[]}); J.ev_palpite({j:(J.eu+1)%4,s:'s2',a:'faca',l:'d3',trazido:null}); await W(4600);",
 'revela':"await J.sairCena(); J.revelar('martelo','Rafa te mostrou'); await W(1900);",
 'hora':"J.palco(''); J.ev_hora({h:3,ev:'temporal',era:{}}); await W(1300);",
 'breu':"J.palco(''); J.ev_hora({h:3,ev:'apagao',era:{}}); await W(6500);",
 'bloco':"J.bloco(); await W(500);",
 'busca':"document.querySelector('#folha [data-a=fechar]')?.click(); J.ped_busca({l:'d2',semente:3}); while(!(J.m.sala&&J.m.sala.mira)) await W(100); await W(500); J.m.sala.mira([J.m.w*.52,J.m.h*.42]); await W(700);",
 'ganha':"J.ev_ganha({j:J.eu,como:'busca',np:1},{prova:'d7'}); await W(700);",
 'acusa':"J.ev_acusa({j:J.eu,s:'s3',a:'veneno',l:'d8'}); await W(1500);",
 'fim':"J.ev_fim({venceu:[J.eu],env:{s:'s3',a:'veneno',l:'d8'},como:'acusou'}); await W(7600);",
 'fim2':"await W(4500);", 'regras':"document.querySelector('#folha [data-a=fechar]')?.click();"}
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG); c=ctx(b,w,h,d,has_touch=w<700); g=nova(c,er); g.add_init_script("localStorage.setItem('cd_det_narra','0')")
    g.goto(B+'cidade-dorme-/detetive.html?gl=1&solo=1'+('&tv=1' if w>1200 else '')); g.click('[data-a=abrircaso]'); g.wait_for_function('CasoDaCidade.jogo&&CasoDaCidade.jogo.S',timeout=90000)
    g.evaluate("window._t=setInterval(()=>{const J=CasoDaCidade.jogo;if(J.tipo){clearInterval(window._t);J.vel=1;}else J.vel=12;},30)"); 
    while not g.evaluate("CasoDaCidade.jogo.tipo==='acao'"): 
        g.evaluate("(()=>{const J=CasoDaCidade.jogo;if(J.tipo&&J.tipo!=='acao'){const o=document.querySelector('#folha .op');if(o)o.click();}})()"); g.wait_for_timeout(200)
    for i,k in enumerate(sys.argv[6:]):
        r=g.evaluate("async()=>{const J=CasoDaCidade.jogo,W=(t)=>new Promise(o=>setTimeout(o,t));"+P[k]+"}"); 
        if i==0: g.wait_for_timeout(900)
        a='/tmp/_t%d.png'%i; g.screenshot(path=a); ar.append(a)
    b.close()
juntar(ar,o,esc/d); print('erros',len(er))
