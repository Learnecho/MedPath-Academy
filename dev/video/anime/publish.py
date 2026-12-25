#!/usr/bin/env python3
"""After add.py: publish.py VERSION info.json  -> puts the video at the top of upload/list.js, bumps the version, tests in a browser.
info: {"id":"an3-cellular-injury","ep":"cellular-injury","kind":"Lesson","name":..,"save":"MedPath - ....mp4","title":..,"intro":..,"tags":"#Pathology ...","chapters":[["scene","label"],...],"lesson":"p-injury"}
ep = build folder in /home/claude/w. Run from anywhere; commits nothing."""
import sys,json,os,re,subprocess as sp,time,urllib.parse as up
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));os.chdir(R);v=sys.argv[1];I=json.load(open(sys.argv[2]));vid=I['id'];name='mp-'+vid
assert len(I['title'])<=100,len(I['title'])
d=float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f"/home/claude/w/{I['ep']}/out.mp4"]));ch=''
if I.get('chapters'):
    tl={s['id']:s['start'] for s in json.load(open(f"/home/claude/w/{I['ep']}/timeline.json"))};ch='\n'.join('%d:%02d %s'%(*divmod(int(tl[a]),60),b) for a,b in I['chapters'])+'\n\n'
desc=I['intro']+'\n\n'+ch+f"Quiz: https://learnecho.github.io/MedPath-Academy/#vid-{vid}\nFor exam preparation. Not medical advice.\n\n"+I['tags']
j=lambda s:json.dumps(s,ensure_ascii=False)
row=f"""{{id:{j(vid)},kind:{j(I['kind'])},name:{j(I['name'])},len:"{f'{int(d//60)} min {int(d%60)} sec' if d>=60 else f'{int(d)} seconds'}",file:"https://medpath-videos.sanaullahsafi.workers.dev/v/{name}.mp4?dl={up.quote(I['save'])}",save:{j(I['save'])},poster:"../videos/{name}.jpg",thumb:"../videos/{name}.jpg",
 title:{j(I['title'])},
 desc:{j(desc)}}},"""
s=open('upload/list.js').read()
if f'id:"{vid}"' not in s:s=s.replace('const LIST=[\n','const LIST=[\n'+row+'\n',1);open('upload/list.js','w').write(s)
sp.check_call(['python3','dev/tags.py',v],stdout=-3)
a=open('anim/index.html').read();open('anim/index.html','w').write(re.sub(r'\?v=\d{4}\.\d\d\.\d\d\w*"',f'?v={v}"',a))
from playwright.sync_api import sync_playwright as P
srv=sp.Popen([sys.executable,'-m','http.server','8170'],stdout=-3,stderr=-3);time.sleep(.8);B='http://localhost:8170/'
with P() as p:
    w=p.chromium.launch(channel='chrome');g=w.new_page(viewport={'width':1000,'height':1400});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
    g.goto(B+'#vid-'+vid);g.wait_for_timeout(2500);print('video page:',g.evaluate("(()=>{const v=document.querySelector('video');return [!!v,v&&(v.currentSrc||v.src||v.querySelector('source')?.src),document.body.innerText.slice(0,0)]})()"));g.screenshot(path='/tmp/p1.png')
    if I.get('lesson'):
        g.goto('about:blank');g.goto(B+'#'+I['lesson']);g.wait_for_timeout(1500);print('button on',I['lesson'],':',g.evaluate(f"[...document.querySelectorAll('a.animcard')].map(a=>a.getAttribute('href')).join(' ')"));g.screenshot(path='/tmp/p2.png')
    g.goto(B+'upload/');g.wait_for_timeout(1200);print('upload page has it:',g.evaluate(f"document.body.innerText.includes({j(I['name'])})"));g.screenshot(path='/tmp/p3.png');print('errors',er);w.close()
srv.kill()
