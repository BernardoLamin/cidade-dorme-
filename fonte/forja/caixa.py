# caixa de mensagens de mentira, com o mesmo protocolo do servidor de salas (porta 8799)
import json,threading,time
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
S={}; L=threading.Condition(); N=[0]
class H(BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(self,*a): pass
    def cab(self,n): self.send_response(200); self.send_header('Access-Control-Allow-Origin','*'); self.send_header('Access-Control-Allow-Headers','*'); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(n)); self.end_headers()
    def do_OPTIONS(self): self.cab(0)
    def do_POST(self):
        d=json.loads(self.rfile.read(int(self.headers['Content-Length']))); r={'ok':True}; a=d['acao']
        with L:
            s=S.get(d['sala'])
            if a=='criar':
                if s and not d.get('retomar'): r={'ok':False}
                else:
                    if not s: S[d['sala']]=[]
                    r={'ok':True,'ultimo':N[0]}
            elif a=='sala': r={'existe':s is not None}
            elif a=='env':
                for i in d['itens']: N[0]+=1; s.append((N[0],d['de'],i['para'],i['corpo']))
                L.notify_all()
            elif a=='rec':
                f=time.time()+min(8,d['espera']/1000)
                while True:
                    m=[x for x in (s or []) if x[0]>d['depois'] and x[2]==d['para']]
                    if m or time.time()>f: break
                    L.wait(max(.05,f-time.time()))
                r={'msgs':[{'id':x[0],'de':x[1],'corpo':x[3]} for x in m],'ultimo':m[-1][0] if m else d['depois'],'hostIdade':0}
        b=json.dumps(r).encode()
        try: self.cab(len(b)); self.wfile.write(b)
        except Exception: pass
class V(ThreadingHTTPServer): daemon_threads=True; request_queue_size=64
V(('127.0.0.1',8799),H).serve_forever()
