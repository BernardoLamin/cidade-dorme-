# partidas inteiras em 3D, com recarga no meio (continuar o caso)
import sys,time; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; robo=open('/home/claude/forja/robo.js').read(); N=int(sys.argv[1]); V=sys.argv[2] if len(sys.argv)>2 else '10'
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG)
    for k in range(N):
        w,h=[(330,600),(700,400)][k%2]; c=ctx(b,w,h,1,has_touch=True); g=nova(c,er,'j%d '%k); g.add_init_script("localStorage.setItem('cd_det_n','%d');localStorage.setItem('cd_det_nivel','%d');localStorage.setItem('cd_det_narra','0');"%([4,5,3,6][k%4],1+k%3))
        g.goto(B+'cidade-dorme-/detetive.html?gl=1&solo=1'); g.click('[data-a=abrircaso]'); g.evaluate(robo); AC="window._t=setInterval(()=>{const J=CasoDaCidade.jogo;if(J)J.vel=%s;},40)"%V; g.evaluate(AC); t0=time.time(); H={}; rec=0; ev={}; ult=0
        OUV="(()=>{const J=CasoDaCidade.jogo;if(J&&!J._o){J._o=1;const t=J.tocar.bind(J);window._ev=window._ev||{};J.tocar=(e,p)=>{const n=e.t+(e.ev?':'+e.ev:'')+(e.id&&e.t==='prova'?':'+e.id:'')+(e.como?':'+e.como:'');_ev[n]=(_ev[n]||0)+1;return t(e,p);};}})()"
        while time.time()-t0<170:
            g.evaluate(OUV); r=g.evaluate("robo({acusa:9,prova:.8})"); H[r]=H.get(r,0)+1
            if r=='fim': break
            if r=='busca' and g.evaluate("!!(CasoDaCidade.mesa.sala&&CasoDaCidade.mesa.sala.mira)"):
                g.evaluate("(()=>{const m=CasoDaCidade.mesa,s=m.sala;if(!s||!s.mira)return;const o=s.s.children[s.s.children.length-1].position.clone();o.y+=.1;o.project(m.camS.c);s.mira([(o.x*.5+.5)*m.w,(.5-o.y*.5)*m.h]);})()")
            hr=g.evaluate("CasoDaCidade.jogo&&CasoDaCidade.jogo.S?CasoDaCidade.jogo.S.hora:-1")
            if hr>=2 and not rec and k%2==0 and g.evaluate('!!(CasoDaCidade.jogo.tipo&&CasoDaCidade.jogo.resp)'):
                rec=1; e0=g.evaluate("window._ev"); a=g.evaluate("JSON.stringify([CasoDaCidade.partida.hora,CasoDaCidade.partida.vez,CasoDaCidade.partida.J.map(j=>[j.pos,j.mao.join(),j.provas.join()])])"); g.goto(B+'cidade-dorme-/detetive.html?gl=1'); g.wait_for_selector('[data-a=continuar]',timeout=30000); g.click('[data-a=continuar]'); g.evaluate(robo); g.evaluate(AC); g.wait_for_function('CasoDaCidade.jogo&&CasoDaCidade.jogo.S',timeout=60000); d=g.evaluate("JSON.stringify([CasoDaCidade.partida.hora,CasoDaCidade.partida.vez,CasoDaCidade.partida.J.map(j=>[j.pos,j.mao.join(),j.provas.join()])])"); print('  recarga igual:',a==d); ev=dict(e0 or {}); 
                if a!=d: print(a);print(d)
            g.wait_for_timeout(30)
        else: print('NAO ACABOU',g.evaluate("JSON.stringify([CasoDaCidade.jogo.tipo,!!CasoDaCidade.jogo.resp,CasoDaCidade.jogo.S.hora,document.querySelector('#fala').innerText])")); g.screenshot(path='/tmp/trava%d.png'%k)
        for q,v in (g.evaluate("window._ev") or {}).items(): ev[q]=ev.get(q,0)+v
        print(k,'%.0fs'%(time.time()-t0),g.evaluate("document.querySelector('#folha h2')?.innerText"),'info',g.evaluate("(()=>{const m=CasoDaCidade.mesa,i=m.r.info;return JSON.stringify([i.render.calls,i.render.triangles,i.memory.geometries,i.memory.textures,m.q,m.s.children.length])})()")); print('  ',ev); c.close()
    b.close()
print('erros',len(er))
