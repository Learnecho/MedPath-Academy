# python3 render.py OUT.mp4   renders timeline.json with 2 workers, adds mix.wav
import sys,subprocess,base64,json,time,os
from playwright.sync_api import sync_playwright as P
if len(sys.argv)==2:
    N=int(json.load(open('timeline.json'))[-1]['end']*30);W=os.cpu_count();e=[N*i//W for i in range(W+1)]
    R=[subprocess.Popen([sys.executable,__file__,str(e[i]),str(e[i+1]),f'p{i}',str(8160+i)]) for i in range(W)];assert not any([r.wait() for r in R])
    open('l.txt','w').write(''.join(f"file p{i}.mp4\n" for i in range(W)))
    subprocess.check_call(f"ffmpeg -v error -y -f concat -i l.txt -i mix.wav -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart {sys.argv[1]}",shell=True);sys.exit()
a,b,name,port=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
s=subprocess.Popen([sys.executable,'-m','http.server',port],stdout=-3,stderr=-3);time.sleep(.8);assert s.poll() is None,'port is busy: an old http.server still runs and would show ANOTHER lesson, kill it'
ff=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 25 -preset fast -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 {name}.mp4',shell=True,stdin=-1)
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page(viewport={'width':1280,'height':720});g.goto(f'http://localhost:{port}/film.html');g.evaluate('init()')
    for i in range(a,b,6):
        for d in g.evaluate(f"(()=>{{const o=[];for(let i={i};i<{min(b,i+6)};i++){{draw(i/30);o.push(cv.toDataURL('image/jpeg',.93))}}return o}})()"): ff.stdin.write(base64.b64decode(d[23:]))
    w.close()
ff.stdin.close();s.kill();sys.exit(ff.wait())
