# narracao: pede as falas certas, abre o audio leve, e no celular-controle fica quieta
import sys,time,re; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; U=B+'cidade-dorme-/detetive.html?leve=1&srv=http://127.0.0.1:8799/'; robo=open('/home/claude/forja/robo.js').read(); F=open('/tmp/fala.adp','rb').read(); ped={}
def som(g,n):
    ped[n]=[]
    g.route(re.compile(r'narra\.compute'),lambda r:(ped[n].append(re.search(r'a=det_(\w+)(.*)',r.request.url).groups()),r.fulfill(status=200,body=F,headers={'Access-Control-Allow-Origin':'*'})))
OU="(()=>{const S=CasoSom,n=S.narrar;window._n=[];S.aoFalar0=S.aoFalar;S.aoFalar=(id)=>{if(id)_n.push(id);S.aoFalar0&&S.aoFalar0(id);};})()"
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG); g=nova(ctx(b,390,844),er,'solo '); som(g,'solo'); g.goto(U); g.evaluate(OU); g.click('[data-a=regras]'); g.wait_for_timeout(400); g.click('[data-a=ouvir]'); g.wait_for_timeout(1700); print('regras:',g.evaluate("[_n.join(),document.querySelector('.item.fala b')?.innerText,document.querySelector('[data-a=ouvir]').innerText].join(' | ')")); g.screenshot(path='/tmp/n1.png'); g.click('[data-a=ouvir]'); g.wait_for_timeout(200); print('parou:',g.evaluate("document.querySelector('[data-a=ouvir]').innerText"),g.evaluate("CasoSom.falando()")); g.click('#folha [data-a=fechar]')
    g.click('[data-a=solo]'); g.click('[data-a=abrircaso]'); g.evaluate(robo); g.evaluate("window._n=[]; setInterval(()=>{const J=CasoDaCidade.jogo;if(J)J.vel=4;},50)"); t0=time.time()
    while time.time()-t0<150:
        if g.evaluate("robo({acusa:9,prova:1})")=='fim': break
        g.wait_for_timeout(60)
    N=g.evaluate("_n"); print('falou',len(N),'vezes:',' '.join(N)); print('formato leve em todas:',all('f=leve' in x[1] for x in ped['solo'])); g.context.close()
    tv=nova(ctx(b,1280,720),er,'TV '); som(tv,'tv'); tv.goto(U+'&criar=1'); tv.wait_for_selector('.telatv .cod'); tv.mouse.click(300,300); tv.evaluate(OU); cod=tv.inner_text('.telatv .cod').strip(); c=nova(ctx(b,390,844),er,'cel '); som(c,'cel'); c.goto(U+'&sala='+cod); c.fill('#nome','Ana'); c.click('[data-a=entrar]'); c.wait_for_selector('.vagasala'); c.evaluate(OU); c.evaluate(robo); c.click('[data-a=comecarsala]'); t0=time.time()
    while time.time()-t0<30: c.evaluate("robo({acusa:9})"); c.wait_for_timeout(100)
    print('TV falou:',' '.join(tv.evaluate("_n"))); print('celular falou:',c.evaluate("_n"),'baixou',len(ped['cel']),'| quieto',c.evaluate("CasoSom.quieto()")); c.click('[data-a=som]'); c.wait_for_timeout(200); print('chaves no celular:',c.eval_on_selector_all('.chave','e=>e.map(x=>x.getAttribute("aria-checked")).join()')); c.click('.chave[data-v=narra]'); c.wait_for_timeout(200); print('depois de ligar o narrador:',c.eval_on_selector_all('.chave','e=>e.map(x=>x.getAttribute("aria-checked")).join()'),c.evaluate("CasoSom.quieto()")); b.close()
print('erros',len(er))
