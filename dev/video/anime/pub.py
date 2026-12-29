"""pub.py EP info.json : info has slug,title(app),sub,les,quiz(optional), and the publish.py fields without id. Does add, publish, commit, push, live check."""
import sys,json,re,subprocess as sp,time,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));os.chdir(R);ep=sys.argv[1];I=json.load(open(sys.argv[2]));W=f'/home/claude/w/{ep}';run=lambda *a,**k:sp.run(a,check=True,**k)
assert len(I['title'])<=100
run('git','pull','-q','--rebase','--autostash')
if not I.get('part') and I['slug'] in open('content/rvx.js').read() and I['slug'] not in sp.check_output(['git','show','HEAD:content/rvx.js'],text=True):  # an earlier pub.py was cut off: undo it, or the film appears twice
    run('git','checkout','--','content/rvx.js','upload/list.js');[os.remove(f) for f in sp.check_output(['git','ls-files','-o','videos'],text=True).split() if I['slug'] in f]
ids=[int(x) for f in('content/rv.js','content/rvx.js') for x in re.findall(r'"?id"?:\s*"an(\d+)-',open(f).read())];N=max(ids)+1
v=json.load(open('version.json'))['v'];v=v+'a' if v[-1]=='z' else v[:-1]+chr(ord(v[-1])+1);
d=time.strftime('%Y.%m.%d');
if not v.startswith(d):v=d+'a'
c=['python3','dev/video/anime/add.py',str(N),I['slug'],W+'/out.mp4',W+'/thumb.jpg',W+'/cap.srt',I['apptitle'],I['sub'],I['les']]
if I.get('quiz'):c.append('--quiz='+I['quiz'])
run(*c);vid=f"an{N}-{I['slug']}";I['id']=vid;I['ep']=ep;I['kind']='Lesson';json.dump(I,open('/tmp/info.json','w'))
run('python3','dev/video/anime/publish.py',v,'/tmp/info.json')
if I.get('free',1):
    f='dev/video/anime/claims.json';C=json.load(open(f));C.pop(I['slug'],None);json.dump(C,open(f,'w'),indent=0)
run('git','add','-A');run('git','commit','-qm',f"Anime lesson: {I['commit']} (v{v})\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"+(os.environ.get("SESSION") and "\nClaude-Session: "+os.environ["SESSION"] or ""))
for i in range(60):
    q=sp.check_output(['gh','api','repos/Learnecho/MedPath-Academy/actions/runs?per_page=5','-q','[.workflow_runs[]|select(.status!="completed")]|length'],text=True).strip()
    if q=='0':break
    time.sleep(15)
run('git','pull','-q','--rebase','--autostash');run('git','push','-q','origin','HEAD:main');print(vid,v,'pushed');sys.stdout.flush()
run('bash','dev/video/anime/live.sh',vid,v)
