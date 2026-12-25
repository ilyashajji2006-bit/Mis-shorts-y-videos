"""historia.json -> voz.wav + tl.json (tiempos de cada frase). Narrador: em_santa. Personaje: em_alex mas grave."""
from kokoro_onnx import Kokoro
import soundfile as sf,subprocess,numpy as np,json
k=Kokoro('k/kokoro-v1.0.onnx','k/voices-v1.0.bin');SR=44100
H=json.load(open('historia.json'));t=.25;P=[];out=[]
for l in H['lineas']:
    nv=l.get('personaje',False);p=.88 if nv else 1
    a,sr=k.create(l['text'],voice='em_alex' if nv else 'em_santa',speed=l.get('speed',1),lang='es')
    z=np.where(abs(a)>.012)[0];sf.write('/tmp/a.wav',a[max(0,z[0]-250):z[-1]+1300],sr)
    ex=',aecho=.8:.6:60|110:.25|.15' if nv else ''
    subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/a.wav','-af',f'asetrate={int(sr*p)},aresample={SR},highpass=65,acompressor=threshold=-20dB:ratio=3:makeup=2{ex}','/tmp/b.wav'],check=True)
    b,_=sf.read('/tmp/b.wav');b=b/abs(b).max()*.85;P.append((t,b));e=t+len(b)/SR
    out.append(dict(text=l['text'],personaje=nv,s=round(t,3),e=round(e,3)));t=e+l.get('gap',.3)
D=round(t*30)/30;N=int(D*SR);v=np.zeros(N+SR*5)
for s,b in P: i=int(s*SR);v[i:i+len(b)]+=b
sf.write('voz.wav',v[:N],SR);json.dump(dict(dur=D,lines=out,rojas=H['rojas']),open('tl.json','w'),ensure_ascii=False)
for o in out: print(o)
print('duracion',D)
