import sys,json,numpy as np,soundfile as sf;from kokoro_onnx import Kokoro
from script import *
k=Kokoro('k.onnx','voices-v1.0.bin');out=[]
for sc,b,t in S:
    s=say(t);ph=k.tokenizer.phonemize(s,'en-us');ph=ph.replace('fˈaɪv ˈaɪ','fˈaɪv ˈeɪ').replace('ˈɛn ˈaɪ dˈiː','ˈɛn ˈeɪ dˈiː').replace('pˈuːlɑːdˌiː','pəlˈɑːdi');a,sr=k.create(ph,voice='af_heart',speed=1.0,is_phonemes=True)
    nz=np.where(np.abs(a)>.006)[0];a=a[max(0,nz[0]-600):nz[-1]+1800];a=a*(.09/np.sqrt((a**2).mean()))
    sf.write(f'v_{sc}_{b}.wav',a,sr);out.append(dict(sc=sc,b=b,t=t,d=len(a)/sr));print(sc,b,round(len(a)/sr,2),ph[:230])
json.dump(out,open('beats.json','w'));print(sum(o['d'] for o in out)/60)
