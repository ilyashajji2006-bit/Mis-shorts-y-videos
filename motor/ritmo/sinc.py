import numpy as np,json,subprocess,sys
# compara el instante de cada golpe en el audio final con la nota
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],*'-f f32le -ac 1 -ar 44100 -'.split()],capture_output=True).stdout,np.float32)
h=256;e=np.array([np.abs(np.fft.rfft(a[i:i+1024]*np.hanning(1024)))for i in range(0,len(a)-1024,h)]);f=np.maximum(0,np.diff(np.log1p(20*e),axis=0)).sum(1);d=[]
for n in json.load(open('notas.json')):
    c=int(n['t']*44100/h);w=f[c-8:c+9];d.append((np.argmax(w)-8+1)*h/44.1+11.6)
print('desfase medio ms',round(float(np.median(d)),1),'max',round(float(np.max(np.abs(d))),1))
