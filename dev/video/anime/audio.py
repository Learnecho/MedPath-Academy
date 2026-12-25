import sys;sys.path.insert(0,".")
import json,numpy as np,soundfile as sf
R=48000;tl=json.load(open('timeline.json'));N=int((tl[-1]['end'])*R);v=np.zeros(N);srt=[];n=1
def ts(x):h=int(x//3600);m=int(x%3600//60);return f"{h:02d}:{m:02d}:{x%60:06.3f}".replace('.',',')
import re
for s in tl:
    for k,b in s['b'].items():
        a,sr=sf.read(f"v_{s['id']}_{k}.wav");x=np.interp(np.arange(int(len(a)*R/sr))*sr/R,np.arange(len(a)),a);t=s['start']+b['s'];i=int(t*R);v[i:i+len(x)]+=x[:N-i]
        # captions: split into <=2-line chunks
        w=b['t'].split();ch=[];c=''
        for z in w:
            if len(c)+len(z)>74 or (len(c)>38 and re.search(r'[.?!:]$',c)): ch.append(c);c=''
            c=(c+' '+z).strip()
        ch.append(c);L=sum(map(len,ch));u=t
        for c in ch:
            d=b['d']*len(c)/L;srt.append(f"{n}\n{ts(u)} --> {ts(u+d)}\n{c}\n");n+=1;u+=d
open('cap.srt','w').write('\n'.join(srt))
# music: soft plucked pad, original
import script as _s
rng=np.random.default_rng(3);m=np.zeros((N,2));bpm=getattr(_s,'BPM',84);KEY=getattr(_s,'KEY',0);bt=60/bpm;pr=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]];hz=lambda q:440*2**((q-69)/12)
def add(buf,t,x,pan=.5):
    i=int(t*R);x=x[:max(0,N-i)];buf[i:i+len(x),0]+=x*(1-pan);buf[i:i+len(x),1]+=x*pan
bar=0;t=0
while t<N/R:
    c=pr[bar%4];n1=int(bt*4.6*R);q=np.arange(n1)/R;env=np.minimum(1,q/.9)*np.minimum(1,(q[-1]-q)/.9)
    c=[z+KEY for z in c]
    for z in c:add(m,t,sum(np.sin(2*np.pi*hz(z)*d*q) for d in(1,1.003,.997))*env*.02,.5)
    add(m,t,np.sin(2*np.pi*hz(c[0]-12)*q)*env*.05)
    for j in range(8):
        z=c[[0,2,1,3,2,1,3,2][j]]+12;q2=np.arange(int(.9*R))/R;add(m,t+j*bt/2,(np.sin(2*np.pi*hz(z)*q2)+.3*np.sin(4*np.pi*hz(z)*q2))*np.exp(-q2*5)*np.minimum(1,q2/.004)*.035,.3+.4*rng.random())
    t+=bt*4;bar+=1
fx=np.zeros((N,2));q=np.arange(int(.22*R))/R;popS=np.sin(2*np.pi*(420*q+900*q*q))*np.exp(-q*22)*.16
q3=np.arange(int(.5*R))/R;wh=np.convolve(rng.standard_normal(len(q3)),np.ones(24)/24,'same')*np.sin(np.pi*q3/.5)**2*.35
for s in tl[1:]:add(fx,s['start']-.1,wh)
S={s['id']:s for s in tl};at=lambda i,b,f=0:S[i]['start']+S[i]['b'][b]['s']+S[i]['b'][b]['d']*f
import script
for a in getattr(script,'POPS',[]):add(fx,at(*a),popS)
for a in getattr(script,'HITS',[]):add(fx,at(*a),np.sin(2*np.pi*90*q)*np.exp(-q*20)*.6)
for Z in [x['id'] for x in tl if x['id'][:2]=='ck' or x['id'][:4]=='case']:
    qe=at(Z,'a',1)
    for i in range(5):add(fx,qe+i,np.sin(2*np.pi*1100*q)*np.exp(-q*60)*.12)
    a0=at(Z,'b')-.05
    for i,z in enumerate((72,76,79)):add(fx,a0+i*.09,np.sin(2*np.pi*hz(z)*q3)*np.exp(-q3*8)*.14)
# duck music under voice
e=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.clip(e/.03,0,1)
mix=v[:,None]*1.0+m*duck[:,None]*.75+fx*.7;f=np.ones(N);f[-int(1.2*R):]=np.linspace(1,0,int(1.2*R));mix*=f[:,None];sf.write('mix.wav',mix/max(1,np.abs(mix).max()/.95),R)
