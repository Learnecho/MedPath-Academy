# fake timeline preview: pre.sh EP -> folder /home/claude/w/pre/EP
A=/home/claude/medpath-academy/dev/video/anime; P=/home/claude/w/pre/$1; mkdir -p $P; for f in $A/*.py $A/kit.js $A/film.html $A/episodes/$1/scenes.js $A/episodes/$1/script.py; do ln -sf $f $P/; done; ln -sfn /home/claude/w/node_modules $P/node_modules; cd $P
python3 - <<'P2'
import json,sys;sys.path.insert(0,'.')
from script import S
sc=[]
for a,b,t in S:
    if not sc or sc[-1]['id']!=a:sc.append(dict(id=a,start=0,b={},end=0))
    sc[-1]['b'][b]=dict(d=len(t)/14.5,t=t)
Z=lambda i:i[:2]=='ck' or i[:4]=='case';T=0
for s in sc:
    s['start']=T;t=.45
    for q,v in s['b'].items():v['s']=t;t+=v['d']+(5.0 if q=='a' and Z(s['id']) else .5)
    t+={'end':2.4}.get(s['id'],.2)+(1 if Z(s['id']) else 0);s['end']=T+t;T+=t
json.dump(sc,open('timeline.json','w'))
P2
