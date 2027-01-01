import subprocess,json,time,sys
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen([sys.executable,'-m','http.server','8166'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8)
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();pe=[];g.on('pageerror',lambda e:pe.append(str(e)[:200]));g.goto('http://localhost:8166/film.html');g.wait_for_timeout(300)
    if pe:print('PAGE',pe[0]);sys.exit(1)
    E=g.evaluate("async()=>{const e=await init();const o={};for(let t=0;t<e;t+=.2){try{draw(t)}catch(x){const s=SC.find(q=>t<q.end);const k=s.id+': '+x.message+' '+(x.stack.split('\\n')[1]||'').trim().slice(0,90);o[k]=(o[k]||0)+1;g=cv.getContext('2d');g.reset&&g.reset()}}return o}")
    for k,v in E.items():print('ERR',v,k)
    w.close();sys.exit(1 if E else 0)
