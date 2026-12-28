"""dense.py [scene ...]: run in a build or pre folder. /tmp/d0.jpg, d1.jpg ...: every beat that is not a quiz at 6 moments (.06 .24 .42 .60 .78 .97) plus lint. Shows the first half of long beats that stills.py misses."""
import subprocess,base64,json,time,sys,glob,os
from playwright.sync_api import sync_playwright as P
import numpy as np,cv2
for f in glob.glob('/tmp/d?.jpg'):os.remove(f)
tl=json.load(open('timeline.json'));A=sys.argv[1:];F=[]
T=[(f"{s['id']}.{k} {f}",s['start']+b['s']+b['d']*f) for s in tl for k,b in s['b'].items() if (s['id'] in A if A else s['id'][:2]!='ck' and s['id'][:4]!='case') for f in(.06,.24,.42,.6,.78,.97)]
s=subprocess.Popen([sys.executable,'-m','http.server','8156'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8);assert s.poll() is None,'port 8156 is busy'
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8156/film.html');g.evaluate('init()')
    for n,t in T:
        try:d=g.evaluate(f"(()=>{{draw({t});return cv.toDataURL('image/jpeg',.9)}})()")
        except Exception as e:print('ERR',n,str(e).split(chr(10))[0][:200]);continue
        im=cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(d[23:]),np.uint8),1),(480,270),interpolation=3);cv2.putText(im,n,(4,264),0,.45,(0,160,0),1);F.append(im)
    w.close()
while len(F)%4:F.append(F[0]*0)
R=[np.hstack(F[i:i+4]) for i in range(0,len(F),4)]
for j in range(0,len(R),8):cv2.imwrite(f'/tmp/d{j//8}.jpg',np.vstack(R[j:j+8]))
print(len(F),'frames')
