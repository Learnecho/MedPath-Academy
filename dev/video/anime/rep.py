# rep.py EP : reads pairs from stdin separated by lines "===>" and "----"
import sys
p=f'/home/claude/medpath-academy/dev/video/anime/episodes/{sys.argv[1]}/'+(sys.argv[2] if len(sys.argv)>2 else 'scenes.js')
s=open(p).read()
for q in sys.stdin.read().split('\n----\n'):
    if not q.strip():continue
    a,b=q.strip('\n').split('\n===>\n') if '\n===>\n' in q else (q.strip('\n').split('===>')[0],q.strip('\n').split('===>')[1])
    n=s.count(a)
    if n!=1:print('COUNT',n,a[:90]);continue
    s=s.replace(a,b)
open(p,'w').write(s)
