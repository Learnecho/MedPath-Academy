import json,numpy as np,soundfile as sf,re,difflib
from faster_whisper import WhisperModel
m=WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=2)
for x in json.load(open('beats.json')):
    a,sr=sf.read(f"v_{x['sc']}_{x['b']}.wav");n=int(len(a)*16000/sr);b=np.interp(np.arange(n)*sr/16000,np.arange(len(a)),a).astype('float32')
    h=' '.join(s.text for s in m.transcribe(b,beam_size=1)[0]);w=lambda s:re.findall(r"[a-z0-9']+",s.lower())
    A,B=w(x['t']),w(h);d=[(' '.join(A[i:j]),' '.join(B[k:l])) for o,i,j,k,l in difflib.SequenceMatcher(None,A,B).get_opcodes() if o!='equal']
    if d:print(x['sc'],x['b'],d)
