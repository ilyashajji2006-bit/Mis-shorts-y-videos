"""guion.py -> voz.wav + tl.json, con el tiempo de cada palabra (reparto por silabas dentro de cada tramo sin pausa)."""
from kokoro_onnx import Kokoro
import soundfile as sf,subprocess,numpy as np,json,re
from guion import G
k=Kokoro('k/kokoro-v1.0.onnx','k/voices-v1.0.bin');SR=44100;V=dict(N=('em_santa',1.0),G=('em_santa',1.0),F=('em_santa',1.0));EX=dict(N='',G=',bass=g=11:f=170:w=0.7,lowpass=f=5200',F=',highpass=f=420,highpass=f=420,equalizer=f=2600:t=q:w=1:g=7')
t=.12;P=[];out=[]
def silabas(w): return max(1,len(re.findall(r'[aeiouáéíóúü]+',w.lower())))+.12*len(w)
for q,text,sp,gap in G:
    v,p=V[q];a,sr=k.create(text,voice=v,speed=sp/p**.5,lang='es');z=np.where(abs(a)>.012)[0];sf.write('/tmp/a.wav',a[max(0,z[0]-200):z[-1]+900],sr)
    subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/a.wav','-af',f'asetrate={int(sr*p)},aresample={SR},highpass=90,acompressor=threshold=-22dB:ratio=4:attack=4:release=80:makeup=3,equalizer=f=3200:t=q:w=1:g=3'+EX[q],'/tmp/b.wav'],check=True)
    b,_=sf.read('/tmp/b.wav');b=b/abs(b).max()*.85;L=len(b)/SR
    # pausas internas -> tramos; cada tramo termina en signo de puntuacion
    e=np.sqrt(np.convolve(b**2,np.ones(1200)/1200,'same'));q0=e<.02;tr=[[]]
    for w in text.split():
        tr[-1].append(w)
        if w[-1] in ',.!?:' : tr.append([])
    tr=[x for x in tr if x];si=[];i=0
    while i<len(q0):
        if q0[i]:
            j=i
            while j<len(q0) and q0[j]: j+=1
            if j-i>.06*SR and i>.1*SR and j<len(q0)-.1*SR: si.append((j-i,i/SR,j/SR))
            i=j
        else: i+=1
    tot=sum(silabas(w) for x in tr for w in x);cuts=[];ac=0
    for x in tr[:-1]:   # la pausa real mas cercana al corte previsto
        ac+=sum(map(silabas,x));g=ac/tot*L;c=[s for s in si if abs((s[1]+s[2])/2-g)<.45 and s not in cuts and (not cuts or s[1]>cuts[-1][2])];cuts.append(min(c,key=lambda s:abs((s[1]+s[2])/2-g)) if c else (0,g,g))
    ws=[];s0=0
    for x,c in zip(tr,cuts+[(0,L-.03,L)]):
        n=sum(map(silabas,x));y=s0
        for w in x: d=silabas(w)/n*(c[1]-s0);ws.append([w,round(t+y,3),round(t+y+d,3)]);y+=d
        s0=c[2]
    P.append((t,b));out.append(dict(q=q,text=text,s=round(t,3),e=round(t+L,3),w=ws));t+=L+gap
D=round(t*30)/30;N=int(D*SR);v=np.zeros(N+SR*3)
for s,b in P: i=int(s*SR);v[i:i+len(b)]+=b
v=v[:N];sf.write('voz.wav',v,SR)
# envolvente para mover la boca, a 30 fps
env=[float(np.sqrt((v[int(i*SR/30):int((i+1)*SR/30)]**2).mean())) for i in range(round(D*30))];m=np.percentile(env,95);env=[round(min(1,x/m),3) for x in env]
json.dump(dict(dur=D,lines=out,env=env),open('tl.json','w'),ensure_ascii=False)
for i,o in enumerate(out): print(i,o['s'],o['e'],o['text'])
print('duracion',D)
