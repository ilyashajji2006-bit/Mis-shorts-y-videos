"""Musica y efectos sintetizados, originales, colocados con los tiempos de la voz (tl.json) -> mix.wav"""
import numpy as np,soundfile as sf,json
from scipy.signal import butter,sosfilt
tl=json.load(open('tl.json'));LN=tl['lines'];s=lambda i:LN[i]['s'];e=lambda i:LN[i]['e'];w=lambda i,k:LN[i]['w'][k][1]
SR=44100;D=tl['dur'];n=int(round(D*SR));rg=np.random.default_rng(8);M=np.zeros((n+SR*4,2));X=np.zeros((n+SR*4,2))
def add(b,x,at,g=1,pan=0):
    i=int(at*SR)
    if i<0: x=x[-i:];i=0
    x=x[:max(0,len(b)-i)];b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.41;b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.41
u=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
flt=lambda x,f,k,o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
no=lambda d:rg.standard_normal(int(d*SR))
sw=lambda f:np.sin(2*np.pi*np.cumsum(f)/SR)
# ---- instrumentos
def bajo(at,m,d=.2,g=.3): t=u(d);f=hz(m);add(M,flt(sum(np.sin(2*np.pi*f*h*t)/h for h in range(1,7)),900,'lowpass')*np.minimum(1,t/.006)*np.clip((d-t)/.04,0,1),at,g)
def stab(at,ms,d=.14,g=.09):
    t=u(d)
    for j,m in enumerate(ms): f=hz(m);add(M,flt(sum(np.sin(2*np.pi*f*h*t+j)/h for h in range(1,10)),3600,'lowpass')*np.exp(-t*14)*np.minimum(1,t/.004),at,g,(j%3-1)*.55)
def campanita(at,m,g=.09,pan=.2): t=u(.7);f=hz(m);add(M,(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*6),at,g,pan)
def uke(at,m,g=.13,pan=0): t=u(.55);f=hz(m);add(M,sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(6+3.2*h))/h for h in range(1,8))*np.minimum(1,t/.002),at,g,pan)
def bombo(at,g=.45): t=u(.24);add(M,np.sin(2*np.pi*(50*t+(1-np.exp(-t*42))*2.1))*np.exp(-t*13),at,g)
def palma(at,g=.13): t=u(.14);add(M,flt(no(.14),[1100,6500],'bandpass')*np.exp(-t*30),at,g,.1)
def hat(at,g=.04): t=u(.05);add(M,flt(no(.05),7500,'highpass')*np.exp(-t*80),at,g,-.2)
B=60/126
# fiesta: bajo saltarin, acordes a contratiempo y campanitas
def fiesta(a,b,mel=1,tr=0,k0=0):
    ch=[(40,[64,68,71]),(37,[64,68,73]),(45,[64,69,73]),(47,[63,66,71])];me=[[(0,83),(.75,80),(1.5,83),(2.5,88)],[(0,85),(.75,83),(1.5,80),(3,76)],[(0,81),(.75,85),(1.5,88),(2.5,85)],[(0,83),(1,87),(2,90),(3,87)]];k=0
    while a+k*4*B<b-.05:
        r,c=ch[(k+k0)%4]
        for q in range(8):
            at=a+(k*4+q/2)*B
            if at>=b-.06: break
            bajo(at,r+tr+(12 if q%2 else 0),.18,.2);hat(at+B/4)
            if q%2==0: bombo(at)
            else: stab(at,[m+tr for m in c])
            if q in(2,6): palma(at)
        if mel:
            for o,m in me[(k+k0)%4]:
                if a+(k*4+o)*B<b-.05: campanita(a+(k*4+o)*B,m+tr,.06)
        k+=1
def playa(a,b):
    ch=[[60,64,67,72],[57,60,64,69],[65,69,72,77],[67,71,74,79]];st=.17;k=0
    while a+k*st<b-.04:
        c=ch[(k//8)%4];p=k%8
        if p in(0,3,4,6,7): [uke(a+k*st+j*.012,m,.085,(j-1.5)*.3) for j,m in enumerate(c)]
        if p%4==0: bajo(a+k*st,c[0]-24,.25,.22);bombo(a+k*st,.25)
        if p in(2,6): palma(a+k*st,.07)
        if p in(0,3,6): campanita(a+k*st,c[(k//3)%4]+12,.05)
        k+=1
def puntas(a,b,ms,st=.26,g=.18):
    k=0
    while a+k*st<b: uke(a+k*st,ms[k%len(ms)],g,.4*(-1)**k);k+=1
c0=w(0,5)-.12;pf=w(0,6);cs=w(4,3)-.06;c7=w(6,6)-.02;c9=w(9,2)-.05;PL=s(11)-.06
fiesta(s(1)-.05,cs-.42);fiesta(cs+.45,s(6)-.06,0,-4,1);fiesta(s(6)-.05,c7-.02,1,3)
# persecucion
a=s(7)-.05;k=0
while a+k*.112<s(8)-.1:
    m=[52,55,59,55,53,56,60,56][k%8];bajo(a+k*.112,m-12,.09,.22);uke(a+k*.112,m+12,.12,(-1)**k*.4)
    if k%2==0: bombo(a+k*.112,.42)
    else: hat(a+k*.112,.07)
    if k%8==0: stab(a+k*.112,[64,67,71,76],.3,.09)
    k+=1
puntas(s(8),c9-.1,[52,55,58,55]);puntas(c9,c9+.9,[64,65,66,67,68,69,70,71],.11,.13)
puntas(s(10),e(10)-.1,[50,53,56,59],.3,.15)
playa(PL,s(12)-.08);fiesta(s(12)-.05,s(13)-.1)
d=s(14)-s(13);t=u(d);v=t/d;[add(M,flt(sum(np.sin(2*np.pi*hz(m)*h*t)/h for h in range(1,7)),700,'lowpass')*np.clip(t/.1,0,1)*np.clip((d-t)/.08,0,1)*(.4+.6*v),s(13)-.05,.13) for m in(28,34,40)]
puntas(s(14)-.05,e(14)+.05,[64,68,71,68],B/2,.13)
# ---- efectos
def zas(at,g=.25,d=.3): t=u(d);v=t/d;add(X,flt(no(d),[500,5000],'bandpass')*np.sin(np.pi*v)**2,at,g)
def pop_(at,f=420,g=.35): t=u(.12);add(X,sw(f+900*t/.12)*np.exp(-t*30),at,g)
def golpe(at,g=.7): t=u(.35);add(X,np.sin(2*np.pi*(60*t+(1-np.exp(-t*35))*3.5))*np.exp(-t*10)+flt(no(.35),[300,3500],'bandpass')*np.exp(-t*24)*.5,at,g)
def boing(at,g=.3,f=170,d=.5): t=u(d);add(X,sw(f*(1+.9*np.exp(-t*4))*(1+.16*np.sin(2*np.pi*(16-12*t)*t)))*np.exp(-t*5),at,g)
def cae(at,d,g=.12,f=1500): t=u(d);add(X,sw(f*np.exp(-t/d*1.5))*np.minimum(1,t/.02)*np.clip((d-t)/.03,0,1),at,g)
def campana(at,g=.2,f=392): t=u(2.2);add(X,sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*(1.6+j*.9))*q for j,(r,q) in enumerate([(.5,.5),(1,1),(1.19,.5),(1.5,.35),(2,.4),(2.74,.2)])),at,g)
def bip(at,ms,g=.1,st=.08):
    for i,m in enumerate(ms): t=u(.09);add(X,(np.sin(2*np.pi*hz(m)*t)+.25*np.sign(np.sin(2*np.pi*hz(m)*t)))*np.clip((.09-t)/.03,0,1)*np.minimum(1,t/.004),at+i*st,g)
def motor(a,b,g=.05): d=b-a;t=u(d);add(X,(flt(no(d),[300,1800],'bandpass')+.5*np.sin(2*np.pi*190*t))*np.minimum(1,np.minimum(t/.1,(d-t)/.08)),a,g)
def petardo(at,g=.06): t=u(.7);add(X,flt(no(.7),[200,2600],'bandpass')*np.exp(-t*9),at,g,rg.random()-.5)
def olas(a,b,g=.05): d=b-a;t=u(d);add(X,flt(no(d),[300,3000],'bandpass')*(.5+.5*np.sin(2*np.pi*.45*t))*np.minimum(1,np.minimum(t/.1,(d-t)/.1)),a,g)
campana(.0,.28);cae(.1,c0-.15,.10);golpe(c0-.06,.5)
t=u(pf+.12-c0);add(X,flt(np.sign(np.sin(2*np.pi*26*t)),2500,'lowpass')*.5*(t/t[-1]),c0,.12);pop_(pf+.12,300,.55);zas(pf+.1,.3)
for i in range(12): pop_(s(1)-.03+i*.09,380+i*55,.16)
[petardo(q,.07) for q in(.4,1.1,s(2)+.2,s(2)+.8,s(12)+.2,s(12)+.8,s(12)+1.4)]
k4=w(2,3)-.1;t=u(.9);add(X,flt(no(.9),[150,700],'bandpass')*(.5+.5*np.abs(np.sin(2*np.pi*4*t)))*np.clip((.9-t)/.2,0,1),k4,.16);bip(k4+.75,[84,88,91],.07)
[boing(s(3)+.05+i*.37,.1,260,.3) for i in range(6)]
# timbre de clase, con corte seco
t=u(.5);add(X,sw(400+2600*(t/.5)**2)*(t/.5)**2,cs-.5,.12);t=u(.85);add(X,(np.sin(2*np.pi*2100*t)+np.sin(2*np.pi*2730*t))*(np.sin(2*np.pi*22*t)>0)*np.clip((.85-t)/.1,0,1),cs,.06);golpe(cs,.5)
t=u(1.4);add(X,flt(no(1.4),[1800,6000],'bandpass')*np.clip(t/.1,0,1)*np.clip((1.4-t)/.4,0,1)*(1+.4*np.sin(2*np.pi*13*t)),s(5),.05)   # flotador que se desinfla
zas(w(5,4)-.12,.25);golpe(w(5,4)+.08,.8)
pop_(c7,260,.55);zas(c7,.28);[boing(c7+.3,.12,150,.5)]
for i in range(14): t=u(.08);add(X,flt(no(.08),[120,900],'bandpass')*np.exp(-t*40),s(7)-.03+i*.157,.4,(-1)**i*.3)
[zas(s(8)+i*.75,.07,.35) for i in range(3)]
motor(c9,s(10)-.1,.06);t=u(.2);add(X,sw(300+1700*t/.2)*np.clip((.2-t)/.03,0,1),c9+.75,.22);pop_(c9+1.13,200,.4);bip(c9+1.25,[79,84,88],.09)
bip(s(10)+.95,[60,55],.07,.14)
olas(PL,s(12),.07);zas(PL-.12,.25);campana(PL,.05,1046);[zas(w(11,2)-.05+i*.5,.12,.6) for i in range(2)]
motor(s(13)-.05,s(14)-.1,.045);bip(s(13)+.05,[45,51],.12,.22)
bip(s(14)+.1,[84,88],.05);cae(e(14)+.12,.5,.14);bip(e(14)+.5,[88,91,96],.08)
# ---- mezcla
v,_=sf.read('voz.wav');v=np.pad(v,(0,9))[:n];env=np.sqrt(np.maximum(0,sosfilt(butter(1,6,'lowpass',fs=SR,output='sos'),v**2)));duck=1-.55*np.clip(env/.09,0,1)
m=M[:n]*duck[:,None]*.8;f=X[:n]*(1-.3*np.clip(env/.09,0,1))[:,None]
y=m+f+v[:,None]*1.35;y=np.tanh(y*1.1)/1.1;k=np.minimum(1,(n-np.arange(n))/(.03*SR));y*=k[:,None];sf.write('mix.wav',y*.9,SR)
r=lambda q:20*np.log10(np.sqrt((q**2).mean())+1e-9);q=env>.05
print('voz',round(r(v[q]*1.35),1),'musica',round(r(m[q]),1),'efectos',round(r(f[q]),1),'pico',abs(y).max().round(2))
