"""Musica y efectos sintetizados, originales, colocados con los tiempos de la voz (tl.json) -> mix.wav"""
import numpy as np,soundfile as sf,json
from scipy.signal import butter,sosfilt
tl=json.load(open('tl.json'));LN=tl['lines'];s=lambda i:LN[i]['s'];e=lambda i:LN[i]['e'];w=lambda i,k:LN[i]['w'][k][1]
SR=44100;D=tl['dur'];n=int(round(D*SR));rg=np.random.default_rng(5);M=np.zeros((n+SR*4,2));X=np.zeros((n+SR*4,2))
def add(b,x,at,g=1,pan=0):
    i=int(at*SR)
    if i<0: x=x[-i:];i=0
    x=x[:len(b)-i];b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.41;b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.41
u=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
flt=lambda x,f,k,o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
no=lambda d:rg.standard_normal(int(d*SR))
sw=lambda f:np.sin(2*np.pi*np.cumsum(f)/SR)
def pizz(at,m,g=.2,pan=0): t=u(.5);f=hz(m);add(M,sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(9+4*h))/h**1.1 for h in range(1,8))*np.minimum(1,t/.002),at,g,pan)
def tuba(at,m,d=.28,g=.3): t=u(d);f=hz(m);add(M,sum(np.sin(2*np.pi*f*h*t)*[1,.7,.4,.25,.12][h-1] for h in range(1,6))*np.minimum(1,t/.015)*np.clip((d-t)/.06,0,1)*np.exp(-t*3),at,g)
def clar(at,m,d,g=.12,pan=.2): t=u(d);f=hz(m)*(1+.004*np.sin(2*np.pi*5.5*t)*np.clip(t/.2,0,1));p=2*np.pi*np.cumsum(f)/SR;add(M,sum(np.sin(p*h)/h for h in(1,3,5,7))*np.minimum(1,t/.015)*np.clip((d-t)/.04,0,1),at,g,pan)
def caja(at,g=.1): t=u(.12);add(M,flt(no(.12),[1800,9000],'bandpass')*np.exp(-t*38),at,g,.1)
def bombo(at,g=.4): t=u(.25);add(M,np.sin(2*np.pi*(52*t+(1-np.exp(-t*40))*2))*np.exp(-t*13),at,g)
def metal(at,ms,d,g=.12):
    t=u(d)
    for j,m in enumerate(ms):
        f=hz(m);y=sum(np.sin(2*np.pi*f*h*t+j)/h**.9 for h in range(1,12));add(M,flt(y,4200,'lowpass')*np.minimum(1,t/.02)*np.clip((d-t)/.12,0,1)*(.65+.35*np.exp(-t*6)),at,g,(j%3-1)*.5)
# ---- musica: marcha comica de pizzicato y clarinete
B=60/138
def marcha(a,b,alt=0,full=1,tr=0):
    ch=[(41,[65,69,72]),(38,[65,69,74]),(43,[65,70,74]),(36,[64,67,72])]
    mel=[[(0,77),(.5,76),(1,77),(2,81),(3,77)],[(0,74),(1,77),(1.5,76),(2,74),(3,69)],[(0,70),(.5,74),(1,79),(2,77),(2.5,76),(3,74)],[(0,72),(1,76),(2,79),(2.5,76),(3,72)]]
    k=0
    while a+k*4*B<b-.05:
        r,c=ch[k%4];t0=a+k*4*B
        for q in range(4):
            at=t0+q*B
            if at>=b-.05: break
            if q%2==0: tuba(at,r+tr+(7 if q==2 else 0)-(0 if r<43 else 0));bombo(at,.28*full)
            else:
                for j,m in enumerate(c): pizz(at,m+tr,.12,(j-1)*.5)
                caja(at,.09*full)
            if at+B/2<b: 
                for j,m in enumerate(c[:2]): pizz(at+B/2,m+tr,.05,(j-.5));
                caja(at+B/2,.035*full)
        for o,m in mel[(k+alt)%4]:
            if t0+o*B<b-.05:
                if k%8<4 or not full: pizz(t0+o*B,m+tr,.16,.25)
                else: clar(t0+o*B,m+tr-12,B*.42,.07)
        k+=1
marcha(0,e(12)+.05)
# intentos: de puntillas
def punt(a,b,ms,st=.34):
    k=0
    while a+k*st<b: pizz(a+k*st,ms[k%len(ms)],.2,.4*(-1)**k);k+=1
punt(s(13),s(14)-.05,[53,57,60,57])
t=u(e(14)-s(14)+.35);[add(M,(np.sin(2*np.pi*hz(m)*t*(1+0)+.3*np.sin(2*np.pi*5.8*t))+.4*np.sin(4*np.pi*hz(m)*t))*np.minimum(1,t/.25)*np.clip((t[-1]-t)/.2,0,1),s(14),.055,p) for m,p in((62,-.4),(65,0),(69,.4),(77,.2))]   # violin triste
marcha(s(16),s(18)-.02,2,1,3)
punt(s(18),e(18)+.1,[60,59,58,57],.26)
# descubrimiento
d=e(20)+.08-s(20);t=u(d);v=t/d
for m,p in((53,-.5),(60,.5),(65,0),(69,.3)): add(M,flt(sum(np.sin(2*np.pi*hz(m)*h*t)/h for h in range(1,9)),2600,'lowpass')*v**1.6*(.7+.3*np.sin(2*np.pi*(5+7*v)*t)),s(20),.09,p)
T=e(20)+.08;metal(T,[53,60,65,69,72,77],.62,.075);bombo(T,.8)
for i,m in enumerate([77,81,84,89]): metal(T+.0+i*.07,[m],.3,.04)
marcha(s(21),e(22)+.55,0,1,5)
for q in(s(21),w(21,4)): metal(q,[58,62,65,70],.9,.05)
# tension y tormenta final
d=e(23)-s(23)+.7;t=u(d);v=t/d;add(M,flt(sum(np.sin(2*np.pi*hz(m)*t)*g for m,g in((29,1),(41,.6),(44,.35),(47,.35*1))),900,'lowpass')*np.clip(t/.3,0,1)*(.25+.75*v),s(23),.3)
a=s(24)-.05;k=0
while a+k*.11<D-.02:
    m=[45,46,47,48,49,50,51,52][k%8]+(k//8)*1;[pizz(a+k*.11,m+o,.13,(-1)**k*.4) for o in(0,12)]
    if k%2==0: bombo(a+k*.11,.4)
    if k%8==0: metal(a+k*.11,[41+k//8,47+k//8,53+k//8],.6,.08)
    k+=1
# ---- efectos
def zas(at,g=.25,d=.3,up=1): t=u(d);v=t/d;y=flt(no(d),[500,5000],'bandpass')*np.sin(np.pi*v)**2;add(X,y,at,g,(v[-1]-.5)*.6*up)
def pop_(at,f=420,g=.35): t=u(.12);add(X,sw(f+900*t/.12)*np.exp(-t*30),at,g)
def trueno(at,g=.6,d=1.4): t=u(d);x=no(d);add(X,flt(x,[60,900],'bandpass')*np.exp(-t*3.2)*(1+.6*np.sin(2*np.pi*9*t))*1.4+flt(x,2500,'highpass')*np.exp(-t*28)*.9,at,g)
def viento(a,b,g=.2,f0=350,f1=900):
    d=b-a;t=u(d);v=t/d;x=no(d);lo=flt(x,[f0*.6,f0*1.6],'bandpass');hi=flt(x,[f1*.7,f1*1.5],'bandpass');k=.5+.5*np.sin(2*np.pi*1.7*t);add(X,(lo*(1-k)+hi*k)*np.minimum(1,np.minimum(t/.12,(d-t)/.08)),a,g)
def lluvia(a,b,g=.07):
    d=b-a;t=u(d);add(X,flt(no(d),2200,'highpass')*np.minimum(1,np.minimum(t/.1,(d-t)/.1)),a,g)
    for i in range(int(d*14)): q=a+rg.random()*d*.95;y=u(.05);add(X,sw(1300+1800*rg.random()+3000*y)*np.exp(-y*70),q,.05,rg.random()*1.4-.7)
def boing(at,g=.3,f=170,d=.55): t=u(d);add(X,sw(f*(1+.9*np.exp(-t*4))*(1+.16*np.sin(2*np.pi*(16-12*t)*t)))*np.exp(-t*5),at,g)
def golpe(at,g=.8): t=u(.35);add(X,np.sin(2*np.pi*(60*t+(1-np.exp(-t*35))*3.5))*np.exp(-t*10)+flt(no(.35),[300,3500],'bandpass')*np.exp(-t*24)*.6,at,g)
def brillo(at,g=.1,ms=(84,88,91,96,100)):
    for i,m in enumerate(ms): t=u(.6);add(X,np.sin(2*np.pi*hz(m)*t)*np.exp(-t*7),at+i*.05,g,(i%3-1)*.5)
def aah(at,d,f0,g=.1,pan=0,vib=6,sl=0):
    t=u(d);f=f0*(1+sl*t/d+.03*np.sin(2*np.pi*vib*t));p=2*np.pi*np.cumsum(f)/SR;y=sum(np.sin(p*h)/h for h in range(1,26) if f0*h<9000);y=flt(y,[650,1100],'bandpass')*1.6+flt(y,[1100,1700],'bandpass')*.9+flt(y,[2500,3300],'bandpass')*.4;add(X,y*np.minimum(1,np.minimum(t/.04,(d-t)/.08)),at,g,pan)
def gavio(at,g=.2,k=3):
    for i in range(k): d=.17;t=u(d);v=t/d;f=1150+650*np.sin(np.pi*v**.6)-250*v;p=2*np.pi*np.cumsum(f)/SR;add(X,flt(np.sign(np.sin(p))*.4+np.sin(p)+.5*np.sin(2*p),[800,6000],'bandpass')*np.sin(np.pi*v)**.6,at+i*.2,g,.4)
lluvia(s(1),s(2),.07);lluvia(s(2),s(4),.055)
t=u(.4);[add(X,sw(300+260*np.sin(2*np.pi*2.4*t)**2)*np.sin(np.pi*t/.4)*.8,s(2)+.15+i*.75,.05,.3) for i in range(2)]   # sollozo
pop_(s(3)+.05,250,.3);[add(X,sw(500-1600*u(.13))*np.exp(-u(.13)*14),s(3)+.12+i*.16,.22,.2*i) for i in range(3)]   # chapoteo
for i in range(16): t=u(.05);add(X,flt(no(.05),[2500,7000],'bandpass')*np.sin(np.pi*t/.05),s(4)+.1+i*.125,.07,.2)   # boli
trueno(e(4)+.02,.75);trueno(e(4)-.5,.2,.6)
t=u(.95);add(X,sw(500+1500*np.sin(np.pi*t/.95))*np.sin(np.pi*t/.95)**.5,s(5)+.05,.07);golpe(s(5)+1.0,1.0);trueno(s(5)+1.02,.25,.6)
brillo(s(6)+.5,.09);pop_(s(6)+.55,500,.25);pop_(s(6)+.95,650,.18)
t=u(.6);[add(X,np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*np.sin(np.pi*t/.6),s(7)+.5+i*.7,.025,-.4) for i in range(2)];boing(w(7,5)-.03,.13,120,.4)
zas(s(8)+.3,.12);pop_(s(8)+1.0,300,.5);pop_(s(8)+1.05,700,.3)
aah(e(8)-.03,.5,520,.3,0,9,.15);viento(e(8)-.05,s(9)+1.6,.3,400,1100);golpe(s(9)+.05,.35)
gavio(s(9)+1.1,.05,2);brillo(s(10)+.05,.07,(88,92,95,100));
d=s(12)-s(11);t=u(d);add(X,flt(no(d),3800,'highpass')*(.6+.4*np.abs(flt(no(d),30,'lowpass'))*8)*np.clip((d-t)/.1,0,1),s(11),.055);pop_(s(11)+.1,300,.25)
trueno(s(12)+.45,.14,.5);zas(w(12,5)-.12,.25);boing(w(12,5),.12,260,.3)
zas(s(13)-.1,.18);pop_(e(15)+.02,220,.1);[add(X,sw(2300+900*np.sin(2*np.pi*22*u(.12)))*np.sin(np.pi*u(.12)/.12),e(15)-.2+i*.2,.06,.5) for i in range(2)]   # pajaro
golpe(s(16)-.02,.35);t=u(.3);[add(X,np.sign(np.sin(2*np.pi*180*u(.09)))*.5,w(16,3)+.1+i*.13,.09,-.3) for i in range(2)]   # error del wifi
golpe(s(17)+.1,.9);[boing(s(17)+.45+i*.35,.17,190+i*25,.32) for i in range(4)];zas(s(18)-.08,.22)
t=u(.9);add(X,np.sin(2*np.pi*hz(88)*t)*np.exp(-t*5)+.5*np.sin(2*np.pi*hz(95)*t)*np.exp(-t*7),s(19)-.02,.2);brillo(T,.1,(77,81,84,89,93,96))
zas(s(21)-.1,.25);[aah(w(21,4)+.1+i*.03,1.0,220*2**(i*3/12),.05,(i%3-1)*.6,5,.1) for i in range(5)]
t=u(.18);add(X,flt(no(.18),[900,3000],'bandpass')*np.exp(-t*16),s(22)-.05,.2)
g0=e(22)+.03;gavio(g0+.12,.16,2);zas(g0+.38,.4,.35);pop_(g0+.62,260,.5);gavio(g0+.85,.07,2)
t=u(.22);add(X,sw(330-700*t)*np.exp(-t*9),g0+1.16,.45);pop_(g0+1.34,170,.3)   # trago
viento(s(23),e(23)+.75,.13,200,420);trueno(e(23)+.33,.55);viento(s(24)-.1,D,.4,380,1000)
[aah(s(24)+.0+rg.random()*.15+i*.28,1.0,230*2**((i*5%12)/12),.085,rg.random()*1.4-.7,7,.25) for i in range(7)]
trueno(e(24)+.18,.6);trueno(e(24)+1.12,.55,.7);gavio(e(24)+.7,.1,3)
# ---- mezcla: la musica baja cuando alguien habla
v,_=sf.read('voz.wav');v=v[:n];env=np.sqrt(np.maximum(0,sosfilt(butter(1,6,'lowpass',fs=SR,output='sos'),v**2)));duck=1-.55*np.clip(env/.09,0,1)
m=M[:n]*duck[:,None]*.95;f=X[:n]*(1-.25*np.clip(env/.09,0,1))[:,None]
y=m+f+v[:,None]*1.35;y=np.tanh(y*1.1)/1.1;k=np.minimum(1,(n-np.arange(n))/(.03*SR));y*=k[:,None];sf.write('mix.wav',y*.9,SR)
r=lambda q:20*np.log10(np.sqrt((q**2).mean())+1e-9)
q=env>.05;print('voz',round(r(v[q]*1.35),1),'musica',round(r(m[q]),1),'efectos',round(r(f[q]),1),'pico',abs(y).max().round(2))
