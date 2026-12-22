# partidas inteiras pela tela, no modo leve (sem 3D), para achar erro de regra e de tela
import sys,time; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; N=int(sys.argv[1]) if len(sys.argv)>1 else 3
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG)
    for k in range(N):
        c=ctx(b,*[(390,844),(320,568),(1280,720)][k%3]); g=nova(c,er,'j%d '%k); n=[3,4,6,5][k%4]
        g.add_init_script("localStorage.setItem('cd_det_n','%d');localStorage.setItem('cd_det_nivel','%d');"%(n,1+k%3))
        g.goto(B+'cidade-dorme-/detetive.html?leve=1&solo=1'); g.evaluate(open('/home/claude/forja/robo.js').read()); g.click('[data-a=abrircaso]'); t0=time.time(); hist={}; par=0; ult=''
        g.evaluate("window._t=setInterval(()=>{const J=CasoDaCidade.jogo;if(J){J.vel=30;}},50)")
        while time.time()-t0<100:
            r=g.evaluate("robo({acusa:4})"); hist[r]=hist.get(r,0)+1
            if r=='fim': break
            if r in('folha?','nada'): print('?',r,g.evaluate("document.querySelector('#folha').innerText.slice(0,200)"))
            g.wait_for_timeout(25)
        else: print('NAO ACABOU',g.evaluate("JSON.stringify([CasoDaCidade.jogo.tipo,!!CasoDaCidade.jogo.resp,CasoDaCidade.jogo.S.hora,document.querySelector('#fala').innerText])")); g.screenshot(path='/tmp/trava%d.png'%k)
        print(k,n,'%.0fs'%(time.time()-t0),hist,g.evaluate("document.querySelector('#folha h2')?.innerText")); g.screenshot(path='/tmp/f%d.png'%k); c.close()
    b.close()
print('erros',len(er))
