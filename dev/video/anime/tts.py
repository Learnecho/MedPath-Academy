# script.py S rows -> v_<scene>_<beat>.wav (only changed lines), beats.json, timeline.json
import sys;sys.path.insert(0,".")
import json,os,hashlib,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from script import S,SAY
import script;from say import phon,RX
MD=getattr(script,'MED',0)
M=os.environ.get('KOKORO','/home/claude/w');k=None;out=[]
def say(t):
    for a,b in SAY:t=t.replace(a,b)
    return t
os.makedirs('.v',exist_ok=True)
for sc,b,t in S:
    s=say(t);ph=MD and RX.search(s);h='.v/'+hashlib.md5((s+('|ipa'+MD*'1' if ph else '')).encode()).hexdigest()+'.wav'
    if not os.path.exists(h):
        k=k or Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin');a,sr=k.create(phon(k.tokenizer,s) if ph else s,voice='af_heart',speed=1.0,lang='en-us',is_phonemes=bool(ph))
        nz=np.where(np.abs(a)>.006)[0];a=a[max(0,nz[0]-600):nz[-1]+1800];sf.write(h,a*(.09/np.sqrt((a**2).mean())),sr)
    a,sr=sf.read(h);sf.write(f'v_{sc}_{b}.wav',a,sr);out.append(dict(sc=sc,b=b,t=t,d=len(a)/sr))
json.dump(out,open('beats.json','w'))
Z=lambda i:i[:2]=='ck' or i[:4]=='case'
sc=[];T=0
for x in out:
    if not sc or sc[-1]['id']!=x['sc']: sc.append(dict(id=x['sc'],start=0,b={},end=0))
    sc[-1]['b'][x['b']]=dict(d=x['d'],t=x['t'])
for s in sc:
    s['start']=T;t=.45
    for q,v in s['b'].items():v['s']=round(t,3);t+=v['d']+(5.0 if q=='a' and Z(s['id']) else .5)
    t+={'end':2.4}.get(s['id'],.2)+(1 if Z(s['id']) else 0);s['end']=T+t;T+=t
json.dump(sc,open('timeline.json','w'));print(round(T/60,2),'min',[(s['id'],round(s['start'],1)) for s in sc])
