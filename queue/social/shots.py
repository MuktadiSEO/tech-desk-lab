import sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
d=os.path.abspath(sys.argv[1]);w,h=map(int,sys.argv[2].split('x'));ts=[float(x) for x in sys.argv[3:]]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':w,'height':h})
    g.on('pageerror',lambda e:print('ERR',e));g.goto(f'file://{d}/v.html');g.wait_for_function('window.READY===true',timeout=20000);ims=[]
    for t in ts:
        g.evaluate(f'render({t})');g.screenshot(path='/tmp/s.jpg',type='jpeg',quality=85);ims.append(Image.open('/tmp/s.jpg').resize((400,711) if h>w else (640,360)))
    b.close()
n=4 if h>w else 3;W0,H0=ims[0].size;W=Image.new('RGB',((W0+6)*n,(H0+6)*((len(ims)+n-1)//n)),'#888')
for i,m in enumerate(ims):W.paste(m,((i%n)*(W0+6),(i//n)*(H0+6)))
W.save('/tmp/sheet.jpg',quality=88)
