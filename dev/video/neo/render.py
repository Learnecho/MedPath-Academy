import sys,subprocess,base64,json,time,os
from playwright.sync_api import sync_playwright as P
a,b,name,port=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
s=subprocess.Popen(['python3','-m','http.server',port],stdout=-3,stderr=-3);time.sleep(.8)
ff=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 23 -preset veryfast -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 t_{name}.mp4',shell=True,stdin=-1)
with P() as p:
    w=p.chromium.launch();g=w.new_page(viewport={'width':1920,'height':1080});g.goto(f'http://localhost:{port}/film.html');g.evaluate('init()')
    for i in range(a,b,6):
        for d in g.evaluate(f"(()=>{{const o=[];for(let i={i};i<{min(b,i+6)};i++){{draw(i/30);o.push(cv.toDataURL('image/jpeg',.93))}}return o}})()"): ff.stdin.write(base64.b64decode(d[23:]))
    w.close()
ff.stdin.close()
if ff.wait()==0: os.rename(f't_{name}.mp4',f'{name}.mp4')
s.kill()
