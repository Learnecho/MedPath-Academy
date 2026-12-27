"""sweep.py [step seconds, 0.8]: run in a build or pre folder. Draws the whole film every STEP seconds and lists text/pill overlaps and text off the edge that stills.py (55% and 97% of a beat only) misses. No pictures; takes about 20 s."""
import subprocess,json,time,sys
from playwright.sync_api import sync_playwright as P
st=float(sys.argv[1]) if len(sys.argv)>1 else .8;tl=json.load(open('timeline.json'));end=tl[-1]['end'];seen={}
s=subprocess.Popen([sys.executable,'-m','http.server','8154'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8);assert s.poll() is None,'port 8154 is busy'
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8154/film.html');g.evaluate('init()');t=.5
    while t<end:
        sc=[x for x in tl if x['start']<=t][-1]
        if t-sc['start']>.4:
            q=t-sc['start'];b=[k for k,v in sc['b'].items() if v['s']<=q] or ['a'];b=b[-1];f=(q-sc['b'][b]['s'])/sc['b'][b]['d']
            try:L=g.evaluate(f"(()=>{{window.LINT=[];draw({t});return LINT}})()")
            except Exception as e:print('ERR',sc['id'],b,round(f,2),str(e)[:150]);t+=st;continue
            for i,a in enumerate(L):
                if a[1]<8 or a[3]>1912 or a[2]<4 or a[4]>1076:seen.setdefault((sc['id'],b,'EDGE',a[0],''),round(f,2))
                for c in L[i+1:]:
                    if a[0].strip()!=c[0].strip() and min(a[3],c[3])-max(a[1],c[1])>4 and min(a[4],c[4])-max(a[2],c[2])>4:seen.setdefault((sc['id'],b,'OVERLAP',a[0],c[0]),round(f,2))
        t+=st
    w.close()
for k,v in seen.items():print(*k[:2],v,*k[2:],sep=' | ')
print('sweep done',len(seen))
