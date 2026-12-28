#!/usr/bin/env python3
"""revoice.py scene:beat ... : in a build folder with a finished film. Speaks these lines again (after a change in SAY, IPA or say.py) with EXACTLY the old length, so the pictures stay right, then makes the sound again and puts it into out.mp4. No new render."""
import sys,json,re,subprocess as sp,numpy as np,soundfile as sf;sys.path.insert(0,'.')
from kokoro_onnx import Kokoro
from script import S,SAY
from say import phon
M='/home/claude/w';k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin');tl={s['id']:s for s in json.load(open('timeline.json'))}
def cut(a):nz=np.where(np.abs(a)>.006)[0];return a[max(0,nz[0]-600):nz[-1]+1800]
for q in sys.argv[1:]:
    sc,b=q.split(':');t=next(x[2] for x in S if x[0]==sc and x[1]==b);want=tl[sc]['b'][b]['d']
    for x,y in SAY:t=t.replace(x,y)
    p=phon(k.tokenizer,t);v=1.0
    for _ in range(4):
        a,sr=k.create(p,voice='af_heart',speed=v,lang='en-us',is_phonemes=True);a=cut(a);r=len(a)/sr/want
        if .985<r<=1.0:break
        v*=r*1.004
    a*=.09/np.sqrt((a**2).mean());n=int(want*sr);a=np.pad(a,(0,max(0,n-len(a))))[:n];sf.write(f'v_{sc}_{b}.wav',a,sr);print(q,'speed',round(v,3),'length',round(r,3))
sp.check_call([sys.executable,'audio.py']);sp.check_call('ffmpeg -v error -y -i out.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart o2.mp4 && mv o2.mp4 out.mp4',shell=True)
