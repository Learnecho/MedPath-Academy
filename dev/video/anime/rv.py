# rv.py EP word... : forget the voice of every line with this word, so the queue speaks it again
import sys,os,hashlib,re
sys.path.insert(0,'/home/claude/w/'+sys.argv[1]);os.chdir('/home/claude/w/'+sys.argv[1])
from script import S,SAY
import script;from say import RX
n=0
for a,b,t in S:
    if any(w.lower() in t.lower() for w in sys.argv[2:]):
        s=t
        for x,y in SAY:s=s.replace(x,y)
        for q in('','|ipa1'):
            h='.v/'+hashlib.md5((s+q).encode()).hexdigest()+'.wav'
            if os.path.exists(h):os.remove(h);n+=1
if os.path.exists('voiced'):os.remove('voiced')
print(n,'lines')
