#!/usr/bin/env python3
"""Several runs a day make lessons, so a lesson is claimed first and two runs never make the same one.
claim.py next [K]      -> pulls, then prints the next K (5) pathology slugs that are neither published nor claimed in the last 5 hours, and how many are left
claim.py take SLUG...  -> writes and pushes the claim
claim.py next [K] --bioc -> the same for biochemistry: ids from dev/biochem/syllabus.json that have no anime film yet
claim.py next [K] --pharm -> the same for pharmacology (dev/pharm/syllabus.json)
claim.py free SLUG...  -> removes the claim (after publishing, or when a lesson is given up)"""
import sys,os,json,time,subprocess as sp
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));os.chdir(R);F='dev/video/anime/claims.json'
sp.call(['git','pull','-q','--rebase','--autostash']);C=json.load(open(F)) if os.path.exists(F) else {};now=time.time();C={k:v for k,v in C.items() if now-v<5*3600}
CO=next((d for f,d in(('--bioc','biochem'),('--pharm','pharm')) if f in sys.argv),None)
sys.argv=[x for x in sys.argv if x not in('--bioc','--pharm')]
a=sys.argv[1]
if a=='next':
    J=json.loads(sp.check_output(['node','-e','''const fs=require("fs");global.window=global;global.MP={vids:[]};eval(fs.readFileSync("content/rvx.js","utf8"));eval(fs.readFileSync("content/ran.js","utf8"));
    const d=new Set([...MP.vids.filter(v=>v.series==="Anime lessons"&&!/^an\\d+-short/.test(v.id)).map(v=>v.slug),"acute-inflammation-2"]);console.log(JSON.stringify(MP.anims.filter(a=>a.course==="Pathology"&&!d.has(a.slug)).map(a=>a.slug)))''']))
    if CO:
        X=open('content/rvx.js').read();J=[x['id'] for x in json.load(open(f'dev/{CO}/syllabus.json')) if f'"slug": "{x["id"]}"' not in X]
    K=int(sys.argv[2]) if len(sys.argv)>2 else 5;print('left',len(J),'claimed',sorted(C));print(*[s for s in J if s not in C][:K])
else:
    for s in sys.argv[2:]:
        if a=='take':C[s]=int(now)
        else:C.pop(s,None)
    json.dump(C,open(F,'w'),indent=0);sp.check_call(['git','add',F]);sp.check_call(['git','commit','-qm',f'Anime lessons: {a} {" ".join(sys.argv[2:])}','--',F]);sp.check_call(['git','pull','-q','--rebase','--autostash']);sp.check_call(['git','push','-q','origin','HEAD:main']);print(a,'ok',C)
