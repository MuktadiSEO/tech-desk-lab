import sys,subprocess,os
from playwright.sync_api import sync_playwright
d,W,H,a,b,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6]
os.chdir(d)
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','19','-threads','1',out+'.tmp.mp4'],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(args=['--allow-file-access-from-files']);g=br.new_page(viewport={'width':W,'height':H})
    g.goto('file://'+os.getcwd()+'/v.html');g.wait_for_function('window.READY===true',timeout=30000)
    for f in range(a,b):
        g.evaluate(f'render({f/30})');ff.stdin.write(g.screenshot(type='jpeg',quality=92))
        if f%300==0:print(f,flush=True)
    br.close()
ff.stdin.close()
if ff.wait()==0:os.rename(out+'.tmp.mp4',out);print('OK',out)
