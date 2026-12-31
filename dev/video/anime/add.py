#!/usr/bin/env python3
"""Put a finished anime lesson into MedPath.
add.py N SLUG VIDEO.mp4 THUMB.jpg CAP.srt "Title" "Subtitle" "p-les1,p-les2" [--short] [--quiz=FILE.json]   (quiz file only when a lesson is split into parts)
Small files that must load fast (thumb, captions) stay on GitHub in videos/. The video goes to Cloudflare R2 through the
'video-inbox' branch (see dev/cloud/README.md); if R2 is not live yet it goes to videos/, but only while the site stays under 930 MB."""
import sys,os,json,subprocess as sp,shutil,time,urllib.request as U,re
A=[a for a in sys.argv[1:] if a!='--short'];short='--short' in sys.argv;QF=[a[7:] for a in A if a.startswith('--quiz=')];A=[a for a in A if not a.startswith('--quiz=')];N,slug,mp4,jpg,srt,title,sub,les=A
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));os.chdir(R)
BASE='https://medpath-videos.sanaullahsafi.workers.dev';name=f"mp-an{N}-{'short-' if short else ''}{slug}";vid=f"an{N}-{'short-' if short else ''}{slug}";size=os.path.getsize(mp4)
def get(p):
    try:return json.load(U.urlopen(U.Request(BASE+p,headers={'user-agent':'medpath'}),timeout=100))
    except Exception as e:return None
dur=float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp4]))
shutil.copy(jpg,f'videos/{name}.jpg')
if os.path.exists(srt):shutil.copy(srt,f'videos/{name}.srt')
if get('/have?f=x') is not None:
    # one-commit orphan branch: replaced every time, so the repository does not grow
    T='/tmp/inbox';shutil.rmtree(T,ignore_errors=True);os.makedirs(T);shutil.copy(mp4,f'{T}/{name}.mp4');json.dump([{'n':name+'.mp4','size':size}],open(T+'/manifest.json','w'))
    url=sp.check_output(['git','remote','get-url','origin'],text=True).strip();g=lambda *a:sp.check_call(['git','-C',T,'-c','user.name=Claude','-c','user.email=noreply@anthropic.com',*a])
    g('init','-q','-b','video-inbox');g('add','-A');g('commit','-qm','Video on its way to R2');g('push','-qf',url,'video-inbox')
    sha=lambda:sp.check_output(['git','-C',T,'rev-parse','HEAD'],text=True).strip()
    for i in range(60):
        r=get('/pull');h=get(f'/have?f={name}.mp4')
        if h and h['size']==size:break
        # another run may have replaced our inbox before the worker saw it: wait until its video is stored, then push ours again
        if r and r[0][0]!=name+'.mp4' and r[0][1]=='have' and sha() not in sp.run(['git','ls-remote',url,'video-inbox'],capture_output=True,text=True).stdout:g('push','-qf',url,'video-inbox');print('inbox was replaced by',r[0][0],'- pushed again',flush=True)
        time.sleep(15)
    else:sys.exit('NOT in R2 after 15 minutes. Nothing was added to the app.')
    file=f'{BASE}/v/{name}.mp4'
else:
    tot=sum(os.path.getsize(f) for f in sp.check_output(['git','ls-files','-z'],text=True).split('\0') if f and os.path.exists(f))
    if tot+size>930e6:sys.exit(f'GitHub site would be {(tot+size)/1e6:.0f} MB (limit 1,000) and R2 is not live. Not added.')
    file=f'videos/{name}.mp4';shutil.copy(mp4,file)
quiz=json.load(open(QF[0])) if QF else json.loads(sp.check_output(['node',os.path.join(R,'dev/video/anime/quiz.js'),slug]))
if short:quiz=quiz[:5]
row=dict(id=vid,slug=slug,series='Anime lessons',title=('Short: ' if short else '')+title,sub=sub,file=file,poster=f'videos/{name}.jpg',mins=round(dur/60,1),quiz=quiz)
row['les']=[] if short else les.split(',')
if not short:row['wide']=1
L=[l for l in open('content/rvx.js').read().splitlines() if f'"id":"{vid}"' not in l.replace('": "','":"')]
L.append('MP.vids.push('+json.dumps(row,ensure_ascii=False)+');');open('content/rvx.js','w').write('\n'.join(L)+'\n');print(vid,file,round(dur),'s',round(size/1e6,1),'MB',len(quiz),'questions')
