import subprocess,base64,json,time,sys,numpy as np,cv2
from playwright.sync_api import sync_playwright as P
s=subprocess.Popen(['python3','-m','http.server','8190'],stdout=-3,stderr=-3);time.sleep(.8);J=json.load(open('short.json'))
with P() as p:
    w=p.chromium.launch();g=w.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8190/short.html');g.evaluate('initS()')
    im=lambda t:base64.b64decode(g.evaluate(f"drawS({t});out2.toDataURL('image/jpeg',.93)")[23:])
    if sys.argv[1]=='st':
        F=[cv2.resize(cv2.imdecode(np.frombuffer(im(b['s']+b['d']*.6),np.uint8),1),(324,576),interpolation=3) for b in J['b']];cv2.imwrite('/tmp/s.jpg',np.vstack([np.hstack(F[:5]),np.hstack(F[5:])]))
    else:
        ff=subprocess.Popen('ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -i short.wav -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 21 -preset veryfast -c:a aac -b:a 160k -shortest -movflags +faststart short.mp4',shell=True,stdin=-1)
        for i in range(int(J['end']*30)):ff.stdin.write(im(i/30))
        ff.stdin.close();ff.wait()
        d=g.evaluate("""(()=>{g=gf;pill=pill0;g.setTransform(1,0,0,1,0,0);dusk(1.2,'#4a0f3d','#b03a48');speed(1.1,1400,560,470,.3);neut(1400,570,400,1.1,{brow:1,mood:.6,look:[-.8,.3]});bug(1010,900,95,1,{rot:-.3});txt('IT MAKES',80,270,175,C.cream,{al:'left',st:C.ink,lw:28});txt('BLEACH',80,470,235,C.yel,{al:'left',st:C.ink,lw:32});pill('Neutrophils made easy',440,720,64,C.cream,C.ink,1);const o=document.createElement('canvas');o.width=1280;o.height=720;o.getContext('2d').drawImage(cv,0,0,1280,720);return o.toDataURL('image/jpeg',.92)})()""")
        open('thumb.jpg','wb').write(base64.b64decode(d[23:]))
    w.close()
s.kill()
