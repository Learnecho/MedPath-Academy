# python3 stills.py [scene ...]  -> /tmp/s0.jpg, s1.jpg ... contact sheets (all beats at 55% and 97%)
import subprocess,base64,json,time,sys,glob,os
from playwright.sync_api import sync_playwright as P
import numpy as np,cv2
for f in glob.glob('/tmp/s?.jpg'):os.remove(f)
tl=json.load(open('timeline.json'));A=sys.argv[1:];T=[(s['id']+'.'+k,s['start']+b['s']+b['d']*f) for s in tl for k,b in s['b'].items() if not A or s['id'] in A for f in(.55,.97)]
s=subprocess.Popen([sys.executable,'-m','http.server','8151'],stdout=-3,stderr=-3);time.sleep(.8);F=[]
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8151/film.html');g.evaluate('init()')
    for n,t in T:
        try:d=g.evaluate(f"draw({t});cv.toDataURL('image/jpeg',.9)")
        except Exception as e:print('ERR',n,str(e)[:300]);continue
        im=cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(d[23:]),np.uint8),1),(640,360),interpolation=3);cv2.putText(im,n,(6,352),0,.5,(0,255,0),1);F.append(im)
    w.close()
s.kill()
for j in range(0,len(F),18):
    G=F[j:j+18]
    while len(G)%3:G.append(G[0]*0)
    cv2.imwrite(f'/tmp/s{j//18}.jpg',np.vstack([np.hstack(G[i:i+3]) for i in range(0,len(G),3)]))
print(len(F),'stills')
