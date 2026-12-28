"""allframes.py: run in a build or pre folder before the render. Draws EVERY frame (no pictures) and reports drawing errors that would stop render.py (about 1-2 minutes)."""
import subprocess,json,time,sys
from playwright.sync_api import sync_playwright as P
tl=json.load(open('timeline.json'));N=int(tl[-1]['end']*30)
s=subprocess.Popen([sys.executable,'-m','http.server','8155'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8);assert s.poll() is None,'port 8155 is busy'
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.goto('http://localhost:8155/film.html');g.evaluate('init()');E={}
    for a in range(0,N,300):
        for t,e in g.evaluate(f"(()=>{{const o=[];for(let i={a};i<{min(N,a+300)};i++){{try{{draw(i/30)}}catch(e){{o.push([i/30,String(e)])}}}}return o}})()"):E.setdefault(e,t)
    w.close()
print(E or 'all frames ok',N)
