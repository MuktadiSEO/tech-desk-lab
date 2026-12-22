"""Publish queued guides: python3 publish.py YYYY-MM-DD slug [slug...]"""
import sys,re,shutil,os,subprocess,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import links
d,sl=sys.argv[1],sys.argv[2:];R='/home/claude/tech-desk-lab';Q=os.path.dirname(os.path.abspath(__file__))
for s in sl:
    t=open(f'{Q}/{s}.md').read()
    t=re.sub(r'^published: .*$',f'published: {d}',t,1,re.M);t=re.sub(r'^updated: .*$',f'updated: {d}',t,1,re.M)
    for p in set(re.findall(r'photo: "([\w-]+)"|picks/([\w-]+)\.jpg',t)):
        n=p[0] or p[1];o=f'{R}/src/assets/picks/{n}.jpg'
        if not os.path.exists(o):
            c=f'{Q}/{n}.jpg'
            shutil.copy(c if os.path.exists(c) else f'{Q}/images/{n}.jpg',o)
    for g in re.findall(r'\(/guides/([\w-]+)\)',t)+re.findall(r'^  - ([a-z0-9-]+)$',t.split('related:')[1].split('---')[0],re.M):
        if not os.path.exists(f'{R}/src/content/guides/{g}.md') and g not in sl: print('MISSING LINK',s,g)
    open(f'{R}/src/content/guides/{s}.md','w').write(t);print('ok',s);links.add(R,s)
