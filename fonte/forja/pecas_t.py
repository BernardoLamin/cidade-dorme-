import sys,json,time
from playwright.sync_api import sync_playwright
# uso: pecas_t.py w h dpr saida.png "js async" [saida2 "js2" ...]
w,h,d=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); pares=sys.argv[4:]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=d)
    g.on('console',lambda m: None if 'GL Driver' in m.text or 'GPU stall' in m.text else print('c:',m.text[:300])); g.on('pageerror',lambda e: print('ERRO',str(e)[:600]))
    g.goto('http://localhost:8790/forja/pg.html'); g.wait_for_function('window.mesa',timeout=60000)
    for i in range(0,len(pares),2):
        r=g.evaluate('async()=>{const m=window.mesa;'+pares[i+1]+'}'); 
        if r is not None: print(r)
        g.screenshot(path=pares[i])
    b.close()
