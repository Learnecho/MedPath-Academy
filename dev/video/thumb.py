import subprocess,time,base64
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8150'],stdout=-3,stderr=-3);time.sleep(.8)
with P() as p:
    w=p.chromium.launch();g=w.new_page();g.goto('http://localhost:8150/film.html');g.evaluate('init()')
    d=g.evaluate("""(()=>{lumen(1.2,1300,300,{n:26,clear:0});g.fillStyle='rgba(50,8,22,.45)';g.fillRect(0,0,W,H);
    neut(1455,560,425,1.1,{brow:1,mood:.9,look:[-1,.6]});circ(1455+165,560+190,128,'#ffd6e2',C.red,10);bug(1620,750,58,1,{dead:1,rot:.25});bug(860,820,105,1,{rot:-.3,lx:1});
    txt('IT MAKES',90,250,170,C.cream,{al:'left'});txt('BLEACH',90,435,215,C.yel,{al:'left'});pill('neutrophils in 4 minutes',430,640,58,C.cream,C.ink,1);return cv.toDataURL('image/jpeg',.92)})()""")
    open('thumb.jpg','wb').write(base64.b64decode(d[23:]));w.close()
s.kill()
