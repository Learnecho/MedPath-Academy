import re,glob,os,sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));t=open('index.html').read()
v=sys.argv[1]
t=re.sub(r'<script src="content/[pdhbgar][^"]*"></script>\n','',t)
ps=sorted(os.path.basename(f) for g in 'pdhbgar' for f in glob.glob(f'content/{g}*.js'))
ps.remove('p0.js');ps.insert(0,'p0.js')
tags=''.join(f'<script src="content/{p}?v={v}"></script>\n' for p in ps)
k=t.index('<script src="content/s9.js');k=t.index('\n',k)+1
t=t[:k]+tags+t[k:]
t=re.sub(r'\?v=\d{4}\.\d\d\.\d\d\w*"',f'?v={v}"',t)
t=re.sub(r'const V="[^"]*"',f'const V="{v}"',t)
open('index.html','w').write(t);open('version.json','w').write('{"v":"%s"}'%v)
print(ps)
