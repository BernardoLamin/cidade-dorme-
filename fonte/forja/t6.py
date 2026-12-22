import sys,time; sys.path.insert(0,'/home/claude/forja'); from nav import *; from playwright.sync_api import sync_playwright
er=[]; U=B+'cidade-dorme-/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(args=ARG); f=[]
    for k,(w,h,d) in enumerate([(390,844,1.5),(320,568,1.5),(1280,720,1)]):
        c=ctx(b,w,h,d); g=nova(c,er); g.goto(U); g.wait_for_timeout(1200); g.screenshot(path='/tmp/e%d.png'%k); f.append('/tmp/e%d.png'%k)
        if k==0: g.click('.ctvbt'); g.wait_for_timeout(300); g.screenshot(path='/tmp/e9.png'); g.click('.ctv .btn'); g.click('.c-detetive .ctoque'); g.wait_for_url('**/detetive.html'); g.go_back(); g.wait_for_timeout(500); g.click('.c-dorme .cbt'); g.wait_for_timeout(700); print('menu',g.evaluate("CD.S.tela"))
        if k==2:
            for t in ['ArrowDown','ArrowRight','ArrowLeft']: g.keyboard.press(t); print(t,g.evaluate("document.activeElement.textContent+' '+(document.activeElement.dataset.v||'')"))
        c.close()
    b.close()
juntar(['/tmp/e0.png','/tmp/e9.png','/tmp/e1.png'],'/tmp/ea.png',1/1.5); print('erros',len(er))
from PIL import Image
a=Image.open('/tmp/ea.png'); q=Image.open('/tmp/e2.png').convert('RGB'); n=Image.new('RGB',(a.width,a.height+int(q.height*a.width/q.width))); n.paste(a,(0,0)); n.paste(q.resize((a.width,int(q.height*a.width/q.width))),(0,a.height)); n.save('/tmp/m.png')
