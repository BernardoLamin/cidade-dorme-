# retrato de cada lugar, tirado da propria cidade 3D
import io
from PIL import Image
from playwright.sync_api import sync_playwright
OUT='/home/claude/cidade-dorme-/assets/det/'; ims=[]
A={'d1':(1.25,9.2),'d2':(1.2,9.6),'d3':(1.4,9.8),'d5':(1.05,9.0),'d7':(1.2,9.2),'p':(.6,8.2),'cli':(1.2,9.4),'d8':(1.1,9.8),'pol':(1.15,9.4)}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':240,'height':300},device_scale_factor=2)
    g.goto('http://localhost:8790/forja/pg.html'); g.wait_for_function('window.mesa',timeout=60000)
    for l,(y,d) in A.items():
        g.evaluate('''async([l,y,d])=>{const m=mesa,q=m.pl.lotes[l]; m.rot.hidden=true; m.ims.visible=false; m.chuva.visible=false; for(let k=1;k<13;k++) U.zona.value[k]=-1; U.zona.value[['','d1','d2','d3','d5','d7','p','cli','d8','pol'].indexOf(l)]=1.35; const cr=getComputedStyle(m.placas[l]).getPropertyValue('--c'); U.fundo.value.set(cr).multiplyScalar(.42); m.r.setClearColor(U.fundo.value,1); U.nevoa.value.set(q.x,q.z,2.2,3.4); m.s.children.forEach(o=>{ if(o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===1.62) o.visible=false; }); m.ceuB&&U.ceu.value.setRGB(1.25,1.25,1.45); m.modo='foco'; m.cam.cortar({x:q.x,y:y,z:q.z+.25,d:d,el:.5,az:.32}); await m.espera(160);}''',[l,y,d])
        im=Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((240,300),Image.LANCZOS); im.save(OUT+'lug_'+l+'.webp',quality=84,method=6); ims.append(im)
    b.close()
n=Image.new('RGB',(240*9,300)); [n.paste(i,(k*240,0)) for k,i in enumerate(ims)]; n.save('/tmp/cart.png')
