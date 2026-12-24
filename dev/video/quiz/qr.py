import subprocess,base64,json,time,sys,numpy as np,cv2
from playwright.sync_api import sync_playwright as P
port=sys.argv[2];J=json.load(open('quiz.json'));s=subprocess.Popen(['python3','-m','http.server',port],stdout=-3,stderr=-3);time.sleep(.8)
with P() as p:
    w=p.chromium.launch();g=w.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://localhost:{port}/quiz.html');g.evaluate('initQ()')
    im=lambda n,t:base64.b64decode(g.evaluate(f"drawQ({n},{t});O.toDataURL('image/jpeg',.92)")[23:])
    if sys.argv[1]=='st':
        F=[cv2.resize(cv2.imdecode(np.frombuffer(im(n,t),np.uint8),1),(300,533),interpolation=3) for k in(0,1) for n,q in enumerate(J) for t in((q['tc']+2.4),(q['ta']+1.6))[k:k+1]]
        cv2.imwrite('/tmp/s.jpg',np.vstack([np.hstack(F[i:i+5]) for i in range(0,20,5)]))
    else:
        for n in map(int,sys.argv[1].split(',')):
            q=J[n];ff=subprocess.Popen(f"ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -i q_{q['id']}.wav -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 23 -preset veryfast -c:a aac -b:a 128k -shortest -movflags +faststart q_{q['id']}.mp4",shell=True,stdin=-1)
            for i in range(int(q['T']*30)):ff.stdin.write(im(n,i/30))
            ff.stdin.close();ff.wait();open(f"q_{q['id']}.jpg",'wb').write(im(n,1.6))
    w.close()
s.kill()
