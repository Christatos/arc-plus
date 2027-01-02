import sys,time,json,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
ORD=os.environ.get('ORD','/home/claude/arc-plus');PORT=int(os.environ.get('PORT','8123'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def server():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),functools.partial(H,directory=ORD));threading.Thread(target=s.serve_forever,daemon=True).start();return s
class Spiel:
    def __init__(s,berg='welt',w=1280,h=720,grafik='1',touch=False,lager={},warte=400):
        s.srv=server();s.pw=sync_playwright().start();s.b=s.pw.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--mute-audio'])
        c=s.b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,device_scale_factor=1);s.p=c.new_page();s.log=[]
        s.p.on('console',lambda m:s.log.append(m.type+': '+m.text[:600]));s.p.on('pageerror',lambda e:s.log.append('FEHLER '+str(e)[:900]))
        js=open('/home/claude/t/three.min.js','rb').read();c.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='application/javascript'));c.route(lambda u:'127.0.0.1' not in u,lambda r:r.fulfill(body=js,content_type='application/javascript') if 'three' in r.request.url else r.abort())
        la={'falllinie-berg':json.dumps(berg),'falllinie-sicher':'true','falllinie-grafik':grafik,**lager};c.add_init_script('for(const[k,v]of Object.entries(%s))if(localStorage.getItem(k)==null)localStorage.setItem(k,v);'%json.dumps(la))
        os.environ.get('SAMEN')and c.add_init_script('let s_=7;Math.random=()=>{s_=(s_*48271)%2147483647;return s_/2147483647}');t=time.time();s.p.goto(f'http://127.0.0.1:{PORT}/index.html');
        try:
            s.p.wait_for_function('typeof SP!="undefined"&&(SP.bereit&&!LADER.an&&!!SP.F||/nochmals/.test(document.getElementById("los").textContent))',timeout=warte*1000,polling=500)
            if s.ev('/nochmals/.test(document.getElementById("los").textContent)'):raise Exception('Ladefehler')
        except Exception as e:print('NICHT BEREIT',s.ev('typeof LADER!="undefined"?[LADER.p,LADER.schritt,SP.berg]:0'));print('\n'.join(s.log[-25:]));raise
        s.lade=time.time()-t
    def ev(s,x,*a):return s.p.evaluate(x,*a)
    def bild(s,f):s.p.screenshot(path=f,timeout=180000)
    def zu(s):s.b.close();s.pw.stop();s.srv.shutdown();s.srv.server_close()
