import json,re
B='http://localhost:8790/'
CSS="@font-face{font-family:'Lilita One';src:url(%sfontes/node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2)}@font-face{font-family:Nunito;font-weight:600 800;src:url(%sfontes/node_modules/@fontsource/nunito/files/nunito-latin-800-normal.woff2)}"%(B,B)
ARG=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
_V={}
def diz(e,t):
    e.append(t); _V[t]=_V.get(t,0)+1
    if _V[t]<3: print('!',t[:400])
def nova(ctx,erros,nome=''):
    g=ctx.new_page()
    g.route(re.compile(r'fonts\.googleapis\.com'),lambda r:r.fulfill(status=200,content_type='text/css',body=CSS,headers={'Access-Control-Allow-Origin':'*'}))
    g.route(re.compile(r'narra\.compute'),lambda r:r.fulfill(status=404,body='',headers={'Access-Control-Allow-Origin':'*'}))
    g.on('console',lambda m: None if any(x in m.text for x in ['GL Driver','GPU stall','404','ERR_','AudioContext']) else diz(erros,nome+m.text[:400]))
    g.on('pageerror',lambda e:diz(erros,nome+str(e)[:600]))
    return g
def ctx(b,w,h,d=1,**k): return b.new_context(viewport={'width':w,'height':h},device_scale_factor=d,service_workers='block',**k)
def juntar(arqs,o,esc=1.0):
    from PIL import Image
    I=[Image.open(a).convert('RGB') for a in arqs]; I=[i.resize((int(i.width*esc),int(i.height*esc)),Image.LANCZOS) for i in I]; n=Image.new('RGB',(sum(i.width for i in I),max(i.height for i in I))); x=0
    for i in I: n.paste(i,(x,0)); x+=i.width
    n.save(o)
