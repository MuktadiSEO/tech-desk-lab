import sys
f,out,*cuts=sys.argv[1:]
t=' '.join(open(f).read().split());pos=[0]
for c in cuts: pos.append(t.index(c,pos[-1]))
pos.append(len(t));S=[];x=0
for a,b in zip(pos,pos[1:]):S.append(round(x,2));x+=(b-a)/15.6+.3
open(out,'w').write(f'// ESTIMATE: replace with real starts once the voice is ready\nconst S={S};const END={round(x+.8,2)};\n');print(S,round(x+.8,2))
B=S+[round(x+.8,2)];open('/tmp/ts','w').write(' '.join(f'{v:.2f}' for v in [0]+[b-.45 for b in B[1:]]))
