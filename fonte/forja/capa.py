# capas do detetive para a tela de escolha: a cidade de noite, em pe e deitada
import sys,io; sys.path.insert(0,'/home/claude/forja'); from PIL import Image; from playwright.sync_api import sync_playwright
OUT='/home/claude/cidade-dorme-/assets/det/'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for nome,w,h,dpr,cam in [('capa',430,470,2,'{x:4.0,y:.8,z:7.0,d:19.5,el:.58,az:.4}')]:
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=dpr); g.goto('http://localhost:8790/forja/pg.html'); g.wait_for_function('window.mesa',timeout=60000)
        g.evaluate("""async(c)=>{const m=mesa; m.rot.hidden=true; m.ims.visible=false; const G=Object.keys(m.pl.casas); m.jogadores([{id:1,av:2,pos:'i12'},{id:2,av:3,pos:'h131'},{id:0,av:1,pos:'v212'},{id:4,av:6,pos:'p'}]); for(const i in m.pe){m.pe[i].b.tocar(['walk','idle','walk','emote-yes'][i%4]);} for(const i in m.pe) m.pe[i].b.g.traverse(o=>{ if(o.renderOrder===1) o.visible=false; }); m.pistas([]); m.modo='foco'; const C=eval('('+c+')'); if(m.pl.deitada){} m.cam.cortar(C); await m.espera(900); m.modo='foco'; m.cam.cortar(C); await m.espera(200);}""",cam)
        im=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); im.save(OUT+nome+'.webp',quality=82,method=6); print(nome,im.size,len(open(OUT+nome+'.webp','rb').read())//1024,'KB'); im.resize((im.width//2,im.height//2)).save('/tmp/'+nome+'.png'); g.close()
    b.close()
