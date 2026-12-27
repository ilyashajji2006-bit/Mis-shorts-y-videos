import sys,json,base64,subprocess,os,time
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg=b.new_page(viewport=dict(width=1080,height=1920));pg.on('console',lambda m:print(m.text[:300]) if m.type=='error' else 0);pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://127.0.0.1:8125/index.html');pg.wait_for_function('window.ready',timeout=60000)
    st=pg.evaluate('STARTS');D=pg.evaluate('DUR');N=round(D*30)
    g=lambda f:base64.b64decode(pg.evaluate("t=>{draw(t);return o.toDataURL('image/jpeg',.92).slice(23)}",f))
    if mode=='test':
        for t in map(float,sys.argv[2].split(',')):
            a=time.time();open(f'st/{t:06.2f}.jpg','wb').write(g(t));print(t,round(time.time()-a,2))
    else:
        fr=[__import__('math').ceil(x*30-1e-6) for x in st]+[N]
        for i in map(int,sys.argv[2].split(',')):
            f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,noise=alls=5:allf=t','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','15360',f'sc/{i:02d}.tmp.mp4'],stdin=subprocess.PIPE)
            for n in range(fr[i],fr[i+1]): f.stdin.write(g(n/30))
            f.stdin.close()
            if f.wait()==0: os.rename(f'sc/{i:02d}.tmp.mp4',f'sc/{i:02d}.mp4')
            print('plano',i,fr[i+1]-fr[i],flush=True)
    b.close()
