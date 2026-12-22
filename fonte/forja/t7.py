# Cidade Dorme: a TV cria a sala; o primeiro celular comanda; recarrega a TV e troca de comando no meio
import sys,time; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; U=B+'cidade-dorme-/index.html?srv=http://127.0.0.1:8799/'
R="""()=>{const S=CD.S,q=s=>[...document.querySelectorAll('#app .corpo '+s)].filter(b=>!b.disabled&&b.offsetWidth); const nao=['sair','regras','copiar','addBot','rmBot','som','legenda','rpAbrir','iaTestar','iaApagar','mic','testarVoz','recado','trocar','denovo'];
 const sel=q('[data-act=sel],[data-act=selJ]'); if(sel.length&&S.sel===undefined){ sel[Math.floor(Math.random()*sel.length)].click(); return S.tela+':sel'; }
 const c=document.querySelector('#app [data-act=virar]'); if(c&&!S.virada&&S.tela==='carta'){ c.click(); return S.tela+':virar'; }
 const vr=document.querySelector('#app [data-act=virarRev]'); if(vr&&!vr.disabled&&!S.virada&&S.lider){ vr.click(); return S.tela+':virarRev'; }
 const b=q('.btn[data-act]').filter(x=>!nao.includes(x.dataset.act)); if(b.length){ const x=b[Math.floor(Math.random()*b.length)]; const a=x.dataset.act; x.click(); return S.tela+':'+a; } return S.tela; }"""
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG); tv=nova(ctx(b,1280,720),er,'TV '); tv.goto(U); tv.click('.c-dorme [data-act=naTela]'); tv.wait_for_function("CD.S.tela==='lobby'",timeout=15000); tv.wait_for_timeout(500); tv.screenshot(path='/tmp/w0.png'); cod=tv.evaluate("CD.S.codigo"); print('sala',cod,tv.evaluate("document.querySelector('.tvbts').innerText.replace(/\\n+/g,' | ')"))
    cs=[]
    for nm in ['Ana','Beto','Caio']:
        g=nova(ctx(b,390,844,1.5),er,nm+' '); g.goto(U+'&sala='+cod); g.fill('[data-campo=nomeOnline]',nm); g.click('[data-act=entrarSala]'); g.wait_for_function("CD.S.tela==='lobby'",timeout=15000); cs.append((nm,g))
    a=cs[0][1]; a.wait_for_timeout(700); print('Ana comanda?',a.evaluate("CD.S.lider"),'Beto?',cs[1][1].evaluate("CD.S.lider")); [ (a.click('[data-act=addBot]'),a.wait_for_timeout(500)) for _ in range(3)]
    a.screenshot(path='/tmp/w1.png'); tv.wait_for_timeout(400); tv.screenshot(path='/tmp/w2.png'); print('mesa',tv.evaluate("CD.S.lobby.map(x=>x.nome)")); a.click('[data-act=comecar]'); t0=time.time(); H={}; vis=[]; rec=0; cai=0
    while time.time()-t0<200:
        for nm,g in cs:
            if g.is_closed(): continue
            r=g.evaluate(R); H[nm+' '+r]=H.get(nm+' '+r,0)+1
        t=tv.evaluate("CD.S.tela+'/'+(CD.S.aguardeMsg||'')+'/'+(CD.S.g?CD.S.g.noite+'.'+CD.S.g.dia:'')"); 
        if not vis or vis[-1]!=t: vis.append(t); 
        if len(vis)==6: tv.screenshot(path='/tmp/w3.png')
        if t.startswith('debate') and not rec: rec=1; tv.reload(); tv.wait_for_timeout(700); print('TV voltou:',tv.evaluate("CD.S.tela")); tv.click('[data-act=retomarHost]'); tv.wait_for_timeout(900); print(' ->',tv.evaluate("CD.S.tela+' modo '+CD.S.modo+' host '+CD.S.souHost"))
        if rec and not cai and '/2.' in t: cai=1; a.close(); print('Ana fechou o celular em',t)
        if t.startswith("debate") and len(vis)>12: tv.evaluate("document.querySelector('[data-act=irVotar]')?.click()")
        if t.startswith('fim'): break
        tv.wait_for_timeout(250)
    print('%.0fs'%(time.time()-t0),vis); print({k:v for k,v in H.items() if ':' in k}); tv.wait_for_timeout(800); tv.screenshot(path='/tmp/w4.png'); print('Beto comanda agora?',cs[1][1].evaluate("CD.S.lider")); b.close()
print('erros',len(er)); juntar(['/tmp/w0.png','/tmp/w2.png'],'/tmp/wa.png',.7); juntar(['/tmp/w3.png','/tmp/w4.png'],'/tmp/wb.png',.7)
from PIL import Image
A=[Image.open('/tmp/wa.png'),Image.open('/tmp/wb.png')]; n=Image.new('RGB',(A[0].width+420,A[0].height*2)); n.paste(A[0],(0,0)); n.paste(A[1],(0,A[0].height)); q=Image.open('/tmp/w1.png').convert('RGB'); q=q.resize((420,int(q.height*420/q.width))); n.paste(q,(A[0].width,0)); n.save('/tmp/m.png')
