# jeito antigo continua: celular cria a sala, outro entra, a TV só assiste. E sala trocada entre os dois jogos.
import sys,time; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; S='srv=http://127.0.0.1:8799/'; U=B+'cidade-dorme-/index.html?'+S; D=B+'cidade-dorme-/detetive.html?leve=1&'+S
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG); a=nova(ctx(b,390,844),er,'Ana '); a.goto(U); a.click('.c-dorme .cbt'); a.wait_for_timeout(700); a.fill('[data-campo=nomeOnline]','Ana'); a.click('[data-act=criarSala]'); a.wait_for_function("CD.S.tela==='lobby'"); cod=a.evaluate("CD.S.codigo")
    c=nova(ctx(b,390,844),er,'Beto '); c.goto(U+'&sala='+cod); c.fill('[data-campo=nomeOnline]','Beto'); c.click('[data-act=entrarSala]'); c.wait_for_function("CD.S.tela==='lobby'")
    t=nova(ctx(b,1280,720),er,'TV '); t.goto(U+'&sala='+cod); t.wait_for_timeout(400); t.click('[data-act=entrarTV]'); t.wait_for_function("CD.S.tela==='lobby'"); t.wait_for_timeout(400)
    for _ in range(3): a.click('[data-act=addBot]'); a.wait_for_timeout(300)
    c.wait_for_timeout(500); print('Beto manda?',c.evaluate("CD.S.lider"),'botões do Beto',c.evaluate("[...document.querySelectorAll('#app .corpo .btn')].map(x=>x.dataset.act).join()"),'| TV',t.evaluate("[...document.querySelectorAll('#app .corpo .btn')].length"),t.evaluate("document.querySelector('.corpo>p:last-of-type').innerText")); print('etiquetas',a.evaluate("[...document.querySelectorAll('.tag')].map(x=>x.innerText).join()"))
    a.click('[data-act=comecar]'); a.wait_for_function("CD.S.tela==='carta'"); t.wait_for_timeout(700); print('telas',a.evaluate("CD.S.tela"),c.evaluate("CD.S.tela"),t.evaluate("CD.S.tela"))
    # detetive entrando em sala do Cidade Dorme, e o contrário
    d=nova(ctx(b,390,844),er,'Det '); d.goto(D+'&sala='+cod); d.fill('#nome','Duda'); d.click('[data-a=entrar]'); d.wait_for_selector('.alerta',timeout=20000); print('troca 1:',d.inner_text('.alerta'))
    e=nova(ctx(b,390,844),er,'Host '); e.goto(D); e.click('[data-a=amigos]'); e.fill('#nome','Edu'); e.click('[data-a=criar]'); e.wait_for_selector('.vagasala'); cd=e.evaluate("CasoDaCidade.sala.cod"); f=nova(ctx(b,390,844),er,'Fla '); f.goto(U+'&sala='+cd); f.fill('[data-campo=nomeOnline]','Fla'); f.click('[data-act=entrarSala]'); f.wait_for_selector('.erro',timeout=20000); print('troca 2:',f.inner_text('.erro'))
    # celular dono da sala + visita no detetive, com tabuleiro nos dois
    robo=open('/home/claude/forja/robo.js').read(); g=nova(ctx(b,390,844),er,'Gui '); g.goto(D+'&sala='+cd); g.fill('#nome','Gui'); g.click('[data-a=entrar]'); g.wait_for_selector('.vagasala'); e.wait_for_timeout(600); e.screenshot(path='/tmp/h1.png'); e.click('[data-a=comecarsala]')
    for x in (e,g): x.evaluate(robo); x.evaluate("setInterval(()=>{const J=CasoDaCidade.jogo;if(J)J.vel=30;},50)")
    t0=time.time(); fim=False
    while time.time()-t0<120 and not fim:
        for x in (e,g): x.evaluate("robo({acusa:9})")
        fim=e.evaluate("!!(CasoDaCidade.jogo&&CasoDaCidade.jogo.S&&CasoDaCidade.jogo.S.fim)"); e.wait_for_timeout(40)
    e.wait_for_timeout(1500); print('detetive entre celulares: fim',fim,'%.0fs'%(time.time()-t0),'|',e.evaluate("document.querySelector('#folha h2')?.innerText"),'|',g.evaluate("document.querySelector('#folha h2')?.innerText")); b.close()
print('erros',len(er))
