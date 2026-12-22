# busca com lanterna no celular-controle, com o dedo de verdade
import sys,time; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; U=B+'cidade-dorme-/detetive.html?gl=1&srv=http://127.0.0.1:8799/'
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG); tv=nova(ctx(b,960,540),er,'TV '); tv.goto(U.replace('gl=1','leve=1')+'&criar=1'); tv.wait_for_selector('.telatv .cod'); cod=tv.inner_text('.telatv .cod').strip()
    g=nova(ctx(b,390,844,1.5,has_touch=True),er,'Ana '); g.goto(U+'&sala='+cod); g.fill('#nome','Ana'); g.click('[data-a=entrar]'); g.wait_for_selector('.vagasala'); g.click('[data-a=comecarsala]'); tv.evaluate("setInterval(()=>{const J=CasoDaCidade.jogo;if(J)J.vel=20;},50)"); g.wait_for_function('CasoDaCidade.jogo&&CasoDaCidade.jogo.lanterna&&CasoDaCidade.jogo.S',timeout=60000)
    g.evaluate("(()=>{const m=CasoDaCidade.jogo.lanterna,f=m.buscar.bind(m);m.buscar=(o)=>f({...o,tempo:900});window._r=null;CasoDaCidade.jogo.ped_busca({l:'d7',semente:21}).then(r=>window._r=r)})()"); g.wait_for_function("!!(CasoDaCidade.jogo.lanterna.sala&&CasoDaCidade.jogo.lanterna.sala.mira)",timeout=30000)
    q=g.evaluate("(()=>{const m=CasoDaCidade.jogo.lanterna,s=m.sala,o=s.s.children[s.s.children.length-1].position.clone();o.y+=.1;o.project(m.camS.c);return [(o.x*.5+.5)*m.w,(.5-o.y*.5)*m.h]})()"); print('pista em',q,'elemento no ponto:',g.evaluate("([x,y])=>document.elementFromPoint(x,y).className",q))
    g.mouse.move(60,300); g.mouse.down(); 
    for i in range(1,9): g.mouse.move(60+(q[0]-60)*i/8,300+(q[1]-300)*i/8); g.wait_for_timeout(40)
    g.wait_for_timeout(120); g.screenshot(path='/tmp/k1.png'); g.wait_for_function('window._r',timeout=15000); print('resultado',g.evaluate('JSON.stringify(_r)')); g.wait_for_timeout(300); g.screenshot(path='/tmp/k2.png'); b.close()
juntar(['/tmp/k1.png','/tmp/k2.png'],'/tmp/m.png',.6); print('erros',len(er))
