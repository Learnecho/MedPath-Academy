# ext.py EP name... : prints one-line definitions of another episode
import sys
L=open(f'/home/claude/medpath-academy/dev/video/anime/episodes/{sys.argv[1]}/scenes.js').read().split('\n')
for n in sys.argv[2:]:
    for i,l in enumerate(L):
        if l.startswith(f'const {n}=') or l.startswith(f'function {n}('):
            print(l);j=i+1
            while j<len(L) and L[j].startswith(' '):print(L[j]);j+=1
            break
    else:sys.stderr.write('missing '+n+'\n')
