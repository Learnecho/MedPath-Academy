# ipa.py EP: words of the script that other episodes gave an IPA to, and are missing here
import re,sys,glob,ast
A='/home/claude/medpath-academy/dev/video/anime/episodes/';ep=sys.argv[1];al={}
def d(p):
    m=re.search(r'^IPA=(\{.*?\})\s*$',open(p).read(),re.M|re.S)
    try:return ast.literal_eval(m[1]) if m else {}
    except Exception:return {}
for p in glob.glob(A+'*/script.py'):
    if '/'+ep+'/' not in p:
        for k,v in d(p).items():al.setdefault(k.lower(),v)
me={k.lower() for k in d(A+ep+'/script.py')};ns={};exec(open(A+ep+'/script.py').read(),ns)
W=set(re.findall(r"[a-z][a-z'\-]+",' '.join(x[2] for x in ns['S']).lower()))
print({w:al[w] for w in sorted(W) if w in al and w not in me});print(sum(len(x[2]) for x in ns['S']),'chars')
if len(sys.argv)>2:
    p=A+ep+'/script.py';s=open(p).read();q={**d(p),**{w:al[w] for w in sorted(W) if w in al and w not in me}}
    s=re.sub(r'^IPA=\{.*?\}\s*$',lambda m:'IPA='+repr(q).replace("': '",'":"').replace("', '",'","').replace("{'",'{"').replace("'}",'"}')+'',s,flags=re.M|re.S) if 0 else re.sub(r'^IPA=\{.*?\}[ \t]*$',lambda m:'IPA='+repr(q),s,flags=re.M|re.S);open(p,'w').write(s)
