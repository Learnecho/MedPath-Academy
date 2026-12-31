"""dup.py: run in a build or pre folder. Lists phrases given to at()/K()/SQ() that occur more than once in the caption (the FIRST one is used: is that right?) and SQ rows whose time runs backwards."""
import subprocess,json,time,sys
from playwright.sync_api import sync_playwright as P
tl=json.load(open('timeline.json'));s=subprocess.Popen([sys.executable,'-m','http.server','8157'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8)
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.goto('http://localhost:8157/film.html');g.evaluate('init()')
    g.evaluate("""()=>{window.DUP=new Set();const a0=at;at=(b,ph)=>{const q=cur.b[b];if(ph){const i=q.t.indexOf(ph);if(i<0)DUP.add(cur.id+' MISSING '+ph);else if(q.t.indexOf(ph,i+1)>=0)DUP.add(cur.id+'.'+b+' twice: '+ph)}return a0(b,ph)}}""")
    for x in tl:
        for k,b in x['b'].items():
            for i in range(60):
                try:g.evaluate(f"draw({x['start']+b['s']+b['d']*i/60})")
                except Exception as e:print('ERR',x['id'],i,str(e).split(chr(10))[0][:160]);break
    print('\n'.join(sorted(g.evaluate("[...DUP]"))));w.close()
A=open('scenes.js').read();import re
cur=None
for m in re.finditer(r"\nD\.(\w+)=|SQ\('(\w)',t,(\[\[.*?\]\])\)",A,re.S):
    if m[1]:cur=m[1];continue
    b=next((x['b'].get(m[2]) for x in tl if x['id']==cur),None)
    if not b:continue
    last=-1
    for q in re.finditer(r"\['\w+',(?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\"|0),",m[3]):
        ph=(q[1] or q[2] or '').replace("\\'","'")
        if ph:
            i=b['t'].find(ph)
            if i<=last:print('ORDER',cur,m[2],ph)
            last=i
