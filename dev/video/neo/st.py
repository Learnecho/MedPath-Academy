import subprocess,base64,json,time,sys
from playwright.sync_api import sync_playwright as P
import numpy as np,cv2
tl=json.load(open('timeline.json'));T=[]
for s in tl:
    for k,b in s['b'].items():
        if len(sys.argv)<2 or s['id'] in sys.argv[1:]: T+=[s['start']+b['s']+b['d']*f for f in ((.97,) if len(sys.argv)<2 else (.35,.65,.97))]
s=subprocess.Popen(['python3','-m','http.server','8151'],stdout=-3,stderr=-3);time.sleep(.8);F=[]
with P() as p:
    w=p.chromium.launch();g=w.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8151/film.html');g.evaluate('init()')
    t0=time.time()
    for t in T:
        d=g.evaluate(f"draw({t});cv.toDataURL('image/jpeg',.9)");F.append(cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(d[23:]),np.uint8),1),(480,270),interpolation=3))
    print(len(T),(time.time()-t0)/len(T));w.close()
s.kill()
while len(F)%4:F.append(F[0]*0)
cv2.imwrite('/tmp/s.jpg',np.vstack([np.hstack(F[i:i+4]) for i in range(0,len(F),4)]))
