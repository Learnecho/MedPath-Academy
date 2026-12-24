import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from quiz_data import Q
k=Kokoro('k.onnx','voices-v1.0.bin');R=48000;L=int(R*.25);q=np.arange(L)/R
def say(t):
    a,sr=k.create(t,voice='af_heart',speed=1.06,lang='en-us');nz=np.where(np.abs(a)>.006)[0];a=a[max(0,nz[0]-300):nz[-1]+1200];a=a*(.09/np.sqrt((a**2).mean()));return np.interp(np.arange(int(len(a)*R/sr))*sr/R,np.arange(len(a)),a)
end=say("More free lessons on MedPath Academy.");J=[]
ch=[(220,262,330,440),(175,220,262,349),(262,330,392,523),(196,247,294,392)]
for x in Q:
    a,b=say(x[6]),say(x[8]);t1=.5;d1=len(a)/R;tc=t1+d1+.5;ta=tc+5;d2=len(b)/R;te=ta+.15+d2+.35;T=te+len(end)/R+.9;N=int(T*R);v=np.zeros(N)
    for s,y in((t1,a),(ta+.15,b),(te,end)):i=int(s*R);v[i:i+len(y)]+=y[:N-i]
    m=np.zeros(N);st=60/126/2
    for i in range(int((T-.3)/st)):
        f=ch[(i//16)%4][[0,2,1,3][i%4]];z=(.03*np.sin(2*np.pi*f*q)+.012*np.sin(4*np.pi*f*q))*np.exp(-q*13);j=int(i*st*R)
        if i%4==0:z=z+.09*np.sin(2*np.pi*(50*q+5*(1-np.exp(-q*30))))*np.exp(-q*17)
        m[j:j+L]+=z[:N-j]
    for i in range(5):j=int((tc+i)*R);m[j:j+L]+=np.sin(2*np.pi*1100*q)*np.exp(-q*60)*.13
    for i,f in enumerate((880,1320,1760)):j=int(ta*R)+i*4000;m[j:j+L]+=np.sin(2*np.pi*f*q)*np.exp(-q*8)*.1
    y=v+m*.8;sf.write(f'q_{x[0]}.wav',y/max(1,np.abs(y).max()/.95),R)
    J.append(dict(id=x[0],look=x[1],topic=x[2],q=x[3],o=x[4],a=x[5],why=x[7],t1=t1,d1=d1,tc=tc,ta=ta,te=te,T=T))
json.dump(J,open('quiz.json','w'));print([round(j['T'],1) for j in J])
