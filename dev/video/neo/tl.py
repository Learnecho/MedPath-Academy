import json
b=json.load(open('beats.json'));sc=[];T=0;order=[]
for x in b:
    if not sc or sc[-1]['id']!=x['sc']: sc.append(dict(id=x['sc'],start=0,b={},end=0))
    sc[-1]['b'][x['b']]=dict(d=x['d'],t=x['t'])
for s in sc:
    s['start']=T;t=.45
    for k,v in s['b'].items():
        v['s']=round(t,3);t+=v['d']+(5.0 if k=='a' and (s['id']=='quiz' or s['id'][:2]=='ck' or s['id'][:4]=='case') else .5)
    t+= {'map':.1,'end':2.4,'burst':.5}.get(s['id'],.15)
    s['end']=T+t;T+=t
json.dump(sc,open('timeline.json','w'));print(T,[(s['id'],round(s['start'],1)) for s in sc])
