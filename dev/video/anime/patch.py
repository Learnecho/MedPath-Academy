#!/usr/bin/env python3
"""patch.py START END : after a full render, draws only the seconds START..END again (from the current scenes.js) and puts them into out.mp4. Run in the build folder. Timing must not have changed."""
import sys,json,subprocess as sp,os
s,e=float(sys.argv[1]),float(sys.argv[2]);sh=lambda c:sp.check_call(c,shell=True);parts=[l.split()[1] for l in open('l.txt')];out=[];off=0
assert abs(json.load(open('timeline.json'))[-1]['end']-float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','out.mp4'])))<.2,'timing changed: render everything'
for n,p in enumerate(parts):
    F=[l.split(',') for l in sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','packet=flags','-of','csv=p=0',p],text=True).split()];K=[i for i,f in enumerate(F) if 'K' in f[0]]+[len(F)];a,b=int(s*30)-off,int(e*30)-off
    if b<=0 or a>=len(F):out.append(p);off+=len(F);continue
    i=max(k for k in K if k<=max(a,0));j=min(k for k in K if k>=min(b,len(F)));cut=[k for k in(i,j) if 0<k<len(F)];base=p[:-4]+f'_{os.getpid()}'
    if cut:sh(f"ffmpeg -v error -y -i {p} -c copy -f segment -segment_frames {','.join(map(str,cut))} -reset_timestamps 1 {base}s%d.mp4")
    sp.check_call([sys.executable,'render.py',str(off+i),str(off+j),base+'n',str(8164+n)])
    q=0
    if i>0:out.append(f'{base}s0.mp4');q=1
    out.append(base+'n.mp4')
    if j<len(F):out.append(f'{base}s{q+1}.mp4')
    off+=len(F)
open('l.txt','w').write(''.join(f'file {x}\n' for x in out));sh('ffmpeg -v error -y -f concat -i l.txt -i mix.wav -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart out.mp4');print(out,sp.check_output(['ffprobe','-v','error','-show_entries','stream=duration,nb_frames','-of','csv=p=0','out.mp4'],text=True).split())
