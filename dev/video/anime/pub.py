"""pub.py EP info.json : info has slug,title(app),sub,les,quiz(optional), and the publish.py fields without id. Does add, publish, commit, push, live check."""
import sys,json,re,subprocess as sp,time,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));os.chdir(R);ep=sys.argv[1];I=json.load(open(sys.argv[2]));W=f'/home/claude/w/{ep}';run=lambda *a,**k:sp.run(a,check=True,**k)
assert len(I['title'])<=100
GEN=['content/rvx.js','upload/list.js','index.html','version.json','anim/index.html','dev/video/anime/claims.json'] # files this tool writes; several runs publish at the same time, so they are always made again from the newest main
def fresh():
    run('git','checkout','--',*GEN);run('git','pull','-q','--rebase','--autostash')
fresh()
ids=[int(x) for f in('content/rv.js','content/rvx.js') for x in re.findall(r'"?id"?:\s*"an(\d+)-',open(f).read())];N=I.get('n') or max(ids)+4 # a gap, because other runs take max+1 while our video is on its way
c=['python3','dev/video/anime/add.py',str(N),I['slug'],W+'/out.mp4',W+'/thumb.jpg',W+'/cap.srt',I['apptitle'],I['sub'],I['les']]
if I.get('quiz'):c.append('--quiz='+I['quiz'])
run(*c);vid=f"an{N}-{I['slug']}";row=[l for l in open('content/rvx.js') if f'"{vid}"' in l][-1];I['id']=vid;I['ep']=ep;I['kind']='Lesson';json.dump(I,open('/tmp/info.json','w'))
msg=lambda v:f"Anime lesson: {I['commit']} (v{v})\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"+(os.environ.get("SESSION") and "\nClaude-Session: "+os.environ["SESSION"] or "")
for k in range(6):
    for i in range(60):
        q=sp.check_output(['gh','api','repos/Learnecho/MedPath-Academy/actions/runs?per_page=5','-q','[.workflow_runs[]|select(.status!="completed")]|length'],text=True).strip()
        if q=='0':break
        time.sleep(15)
    fresh();d=time.strftime('%Y.%m.%d');v=json.load(open('version.json'))['v'];v=(v+'a' if v[-1]=='z' else v[:-1]+chr(ord(v[-1])+1)) if v.startswith(d) or v>d else d+'a'
    open('content/rvx.js','a').write(row);run('python3','dev/video/anime/publish.py',v,'/tmp/info.json')
    if I.get('free',1):
        f='dev/video/anime/claims.json';C=json.load(open(f));C.pop(I['slug'],None);json.dump(C,open(f,'w'),indent=0)
    run('git','add','-A');run('git','commit','-qm',msg(v))
    if sp.call(['git','push','-q','origin','HEAD:main'])==0:break
    run('git','reset','-q','--soft','HEAD~1');run('git','reset','-q');print('main moved, trying again',flush=True) # our own files stay, GEN is made again
else:sys.exit('could not push')
print(vid,v,'pushed');sys.stdout.flush()
run('bash','dev/video/anime/live.sh',vid,v)
