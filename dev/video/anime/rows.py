"""rows.py [scene ...]: run in a build or pre folder. /tmp/r0.jpg ...: one picture just before every phrase change of every scene that is not a quiz (so every picture of an SQ table is seen once, complete). Better than dense.py for scenes with many short pictures."""
import subprocess,base64,json,time,sys,glob,os
from playwright.sync_api import sync_playwright as P
import numpy as np,cv2
for f in glob.glob('/tmp/r?.jpg'):os.remove(f)
tl=json.load(open('timeline.json'));A=sys.argv[1:];F=[]
s=subprocess.Popen([sys.executable,'-m','http.server','8158'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8);assert s.poll() is None,'port 8158 is busy'
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8158/film.html');g.evaluate('init()')
    g.evaluate("()=>{window.TS={};const a0=at;at=(b,ph)=>{const v=a0(b,ph);if(ph)(TS[cur.id+'.'+b]=TS[cur.id+'.'+b]||new Set()).add(v);return v}}")
    for x in tl:
        if (x['id'] not in A) if A else (x['id'][:2]=='ck' or x['id'][:4]=='case'):continue
        for k,b in x['b'].items():
            for i in range(50):
                try:g.evaluate(f"draw({x['start']+b['s']+b['d']*(i+.5)/50})")
                except Exception as e:print('ERR',x['id'],k,round(i/50,2),str(e).split(chr(10))[0][:200])
            T=sorted(g.evaluate(f"[...(TS['{x['id']}.{k}']||[])]"));E=b['s']+b['d']+.3;T=[q-.12 for q in T if q>b['s']+.6]+[E];U=[];B=-9
            for q in T:
                if U and q-B<1.15:U[-1]=q
                else:U.append(q);B=q
            for q in U:
                try:d=g.evaluate(f"(()=>{{draw({x['start']+q});return cv.toDataURL('image/jpeg',.9)}})()")
                except Exception as e:print('ERR',x['id'],q,str(e).split(chr(10))[0][:200]);continue
                im=cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(d[23:]),np.uint8),1),(384,216),interpolation=3);cv2.putText(im,f"{x['id']}.{k} {(q-b['s'])/b['d']:.2f}",(4,211),0,.42,(0,150,0),1);F.append(im)
    w.close()
while len(F)%5:F.append(F[0]*0)
R=[np.hstack(F[i:i+5]) for i in range(0,len(F),5)]
for j in range(0,len(R),9):cv2.imwrite(f'/tmp/r{j//9}.jpg',np.vstack(R[j:j+9]))
print(len(F),'pictures')
