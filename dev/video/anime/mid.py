import subprocess,base64,json,time,sys
from playwright.sync_api import sync_playwright as P
import numpy as np,cv2
tl={s['id']:s for s in json.load(open('timeline.json'))};F=[]
s=subprocess.Popen([sys.executable,'-m','http.server','8153'],stdout=-3,stderr=-3);time.sleep(.8);assert s.poll() is None,'port is busy: an old http.server still runs and would show ANOTHER lesson, kill it'
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.goto('http://localhost:8153/film.html');g.evaluate('init()')
    for a in sys.argv[1:]:
        i,b,f=a.split(':');q=tl[i];t=q['start']+q['b'][b]['s']+q['b'][b]['d']*float(f)
        d=g.evaluate(f"(()=>{{draw({t});return cv.toDataURL('image/jpeg',.9)}})()");im=cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(d[23:]),np.uint8),1),(640,360),interpolation=3);cv2.putText(im,a,(6,352),0,.5,(0,255,0),1);F.append(im)
    w.close()
s.kill()
while len(F)%3:F.append(F[0]*0)
cv2.imwrite('/tmp/mid.jpg',np.vstack([np.hstack(F[i:i+3]) for i in range(0,len(F),3)]))
