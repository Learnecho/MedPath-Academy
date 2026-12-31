"""contrast.py: run in a build folder. Finds big titles (y < 170) that are hard to read on their background (contrast below 2)."""
import subprocess,json,time,sys
from playwright.sync_api import sync_playwright as P
tl=json.load(open('timeline.json'));s=subprocess.Popen([sys.executable,'-m','http.server','8157'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8);seen={}
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.goto('http://localhost:8157/film.html');g.evaluate('init()')
    g.evaluate("""()=>{window._TI=[];const o=gFit;gFit=function(s,x,y,sz,c,mw,q){if(y<170&&x>900&&x<1020&&(!q||(q.a??1)>=1)&&mw>=1700&&g===cv.getContext('2d')){const d=g.getImageData(14*KS,y*KS,1,1).data;_TI.push([s,c,[...d].slice(0,3)])}return o.apply(this,arguments)}}""")
    t=.6
    while t<tl[-1]['end']:
        sc=[x for x in tl if x['start']<=t][-1]
        if t-sc['start']>.5 and not sc['id'].startswith(('ck','case')):
            for a,c,b in g.evaluate(f"(()=>{{window._TI=[];draw({t});return _TI}})()"):seen.setdefault((sc['id'],a,c),(b,round(t,1)))
        t+=.7
    w.close()
def L(r):
    f=lambda v:(v/255/12.92 if v/255<=.03928 else ((v/255+.055)/1.055)**2.4);return .2126*f(r[0])+.7152*f(r[1])+.0722*f(r[2])
n=0
for (i,a,c),(b,t) in seen.items():
    if len(c)!=7:continue
    x,y=L([int(c[j:j+2],16) for j in(1,3,5)]),L(b);k=(max(x,y)+.05)/(min(x,y)+.05)
    if k<2:n+=1;print(i,t,a,c,b,round(k,2))
print(len(seen),'titles,',n,'hard to read')
