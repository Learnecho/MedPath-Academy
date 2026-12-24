import re,json,numpy as np,soundfile as sf
from script import say
from kokoro_onnx import Kokoro
B=[("bleach","Your blood is full of tiny assassins, and they make their own bleach."),("roll","This is Neo, a neutrophil. First, he rolls along the vessel wall."),("stick","Then he sticks."),("cross","He squeezes through the wall,"),("chase","chases a chemical trail,"),("eat","and swallows the bacteria whole."),("burst","Then he makes the bleach, and destroys them."),("q","Now you try. A baby's cord is still attached at five weeks. His infection has no pus, and his white cell count is very high. Which step is broken?"),("a","Sticking! It's leukocyte adhesion deficiency. His neutrophils roll, but they can't stop."),("end","See the full mission on MedPath Academy.")]
k=Kokoro('k.onnx','voices-v1.0.bin');R=48000;t=.25;tl=[];cl=[]
for i,(n,s) in enumerate(B):
    a,sr=k.create(say(s),voice='af_heart',speed=1.08,lang='en-us');nz=np.where(np.abs(a)>.006)[0];a=a[max(0,nz[0]-300):nz[-1]+1200];a=a*(.09/np.sqrt((a**2).mean()));x=np.interp(np.arange(int(len(a)*R/sr))*sr/R,np.arange(len(a)),a)
    d=len(x)/R;tl.append(dict(id=n,t=s,s=t,d=d));cl.append((t,x));t+=d+(3.0 if n=='q' else 1.3 if n=='end' else .16)
N=int(t*R);v=np.zeros(N)
for s,x in cl:i=int(s*R);v[i:i+len(x)]+=x[:N-i]
m,_=sf.read('mix.wav');rng=np.random.default_rng(1);mu=np.zeros(N);st=60/126/2
L=int(R*.25);q=np.arange(L)/R
for i in range(int((t-.3)/st)):
    f=[(220,262,330,440),(175,220,262,349),(262,330,392,523),(196,247,294,392)][(i//16)%4][[0,2,1,3][i%4]];j=int(i*st*R);z=(.03*np.sin(2*np.pi*f*q)+.012*np.sin(4*np.pi*f*q))*np.exp(-q*13)
    if i%4==0:z=z+.09*np.sin(2*np.pi*(50*q+5*(1-np.exp(-q*30))))*np.exp(-q*17)
    mu[j:j+L]+=z[:N-j]
g=[x for x in tl if x['id']=='q'][0]
for i in range(3):
    j=int((g['s']+g['d']+i)*R);mu[j:j+L]+=np.sin(2*np.pi*1100*q)*np.exp(-q*60)*.12
j=int([x for x in tl if x['id']=='a'][0]['s']*R)-2000
for i,f in enumerate((880,1320,1760)):mu[j+i*4000:j+i*4000+L]+=np.sin(2*np.pi*f*q)*np.exp(-q*8)*.1
mx=v+mu*.8;sf.write('short.wav',mx/max(1,np.abs(mx).max()/.95),R);json.dump(dict(b=tl,end=t),open('short.json','w'));print(t)
