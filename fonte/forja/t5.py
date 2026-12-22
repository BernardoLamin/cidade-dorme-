# TV cria a sala, dois celulares entram e jogam; um deles recarrega no meio; no fim, a TV recarrega e continua
import sys,time,re; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; gl='gl=1' if 'gl' in sys.argv else 'leve=1'; U=B+'cidade-dorme-/detetive.html?'+gl+'&srv=http://127.0.0.1:8799/'; robo=open('/home/claude/forja/robo.js').read(); ACEL="window._t=setInterval(()=>{const J=CasoDaCidade.jogo;if(J)J.vel=%s;},50)"%('6' if 'gl' in sys.argv else '30')
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG); ct=ctx(b,1280,720); tv=nova(ct,er,'TV '); tv.goto(U+'&criar=1'); tv.wait_for_selector('.telatv .cod',timeout=60000); tv.wait_for_timeout(1500 if gl[0]=='g' else 300); cod=tv.inner_text('.telatv .cod').strip(); print('sala',cod); tv.screenshot(path='/tmp/v1.png')
    cs=[]; 
    for k,(nm,av) in enumerate([('Ana',3),('Beto',3)]):
        c=ctx(b,390,844,1.5,has_touch=True); g=nova(c,er,nm+' '); g.goto(U+'&sala='+cod); g.fill('#nome',nm); g.click('[data-a=entrar]'); g.wait_for_selector('.vagasala',timeout=20000); cs.append((g,c,nm)); g.wait_for_timeout(500)
    a=cs[0][0]; a.click('[data-a=n][data-v="4"]'); a.wait_for_timeout(700); a.screenshot(path='/tmp/v2.png'); tv.screenshot(path='/tmp/v3.png'); print('TV mostra',tv.eval_on_selector_all('.vagasala b','e=>e.map(x=>x.textContent)'))
    a.click('[data-a=comecarsala]'); 
    for x in [tv]+[q[0] for q in cs]: x.evaluate(robo); x.evaluate(ACEL)
    t0=time.time(); h={}; foto=0; rec=0; rtv=0; fim=False
    while time.time()-t0<240 and not fim:
        for i,(g,c,nm) in enumerate(cs):
            r=g.evaluate("robo({acusa:9})"); h[nm+' '+r]=h.get(nm+' '+r,0)+1
            if r in('destino','busca') and foto<2 and i==0: foto+=1; g.screenshot(path='/tmp/v%d.png'%(3+foto)); 
        s=tv.evaluate("(()=>{const J=CasoDaCidade.jogo;return J&&J.S?[J.S.hora,!!J.S.fim,J.S.vez]:null})()")
        if s and s[0]>=1 and not rec: rec=1; g=cs[1][0]; g.reload(); g.wait_for_timeout(400); g.evaluate(robo); g.evaluate(ACEL); print('Beto recarregou na hora',s[0]); foto=foto
        if s and s[0]>=3 and not rtv: rtv=1; tv.goto(U+'&tv=1'); tv.wait_for_selector('[data-a=continuar]',timeout=20000); tv.click('[data-a=continuar]'); tv.evaluate(robo); tv.evaluate(ACEL); print('TV recarregou na hora',s[0])
        if s and s[1]: fim=True
        tv.wait_for_timeout(40)
    print('fim',fim,'%.0fs'%(time.time()-t0),h); tv.wait_for_timeout(2500); tv.screenshot(path='/tmp/v6.png'); a.screenshot(path='/tmp/v7.png'); print([g.evaluate("document.querySelector('#folha h2')?.innerText") for g,_,_ in cs], tv.evaluate("document.querySelector('#folha h2')?.innerText"))
    P=tv.evaluate("(()=>{const P=CasoDaCidade.partida;return JSON.stringify(P.J.map(j=>[j.nome,j.humano,j.mao.join()]))})()"); print(P)
    if a.query_selector('#folha [data-a=denovo]'): a.click('#folha [data-a=denovo]'); a.wait_for_timeout(1500); print('de novo:',tv.evaluate("document.querySelector('.telatv')?'sala':'?'"),a.evaluate("document.querySelector('.vagasala')?'sala':'?'"))
    b.close()
juntar(['/tmp/v2.png','/tmp/v4.png','/tmp/v5.png','/tmp/v7.png'],'/tmp/va.png',1/1.5); juntar(['/tmp/v1.png','/tmp/v3.png','/tmp/v6.png'],'/tmp/vb.png',.6); print('erros',len(er))
