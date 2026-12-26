# draws THUMB() from scenes.js -> thumb.jpg (1280x720)
import subprocess,base64,time,sys
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen([sys.executable,'-m','http.server','8152'],stdout=-3,stderr=-3);__import__('atexit').register(s.kill);time.sleep(.8);assert s.poll() is None,'port is busy: an old http.server still runs and would show ANOTHER lesson, kill it'
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page();g.goto('http://localhost:8152/film.html')
    d=g.evaluate("(async()=>{await init();g.setTransform(KS,0,0,KS,0,0);THUMB();return cv.toDataURL('image/jpeg',.9)})()");open('thumb.jpg','wb').write(base64.b64decode(d[23:]));w.close()
s.kill()
