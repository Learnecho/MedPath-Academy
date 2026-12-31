# cl.py EP scene:beat ... : what speech recognition hears
import sys,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
m=WhisperModel('base.en',device='cpu',compute_type='int8')
for q in sys.argv[2:]:
    a,sr=sf.read(f"/home/claude/w/{sys.argv[1]}/v_{q.replace(':','_')}.wav");n=int(len(a)*16000/sr);b=np.interp(np.arange(n)*sr/16000,np.arange(len(a)),a).astype('float32');print(q,' '.join(s.text for s in m.transcribe(b,beam_size=1)[0]))
