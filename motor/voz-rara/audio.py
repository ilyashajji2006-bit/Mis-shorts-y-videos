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
B=60/112
# ritmo ligero (bateria y acordes). El bajo solo suena cuando la voz va por dentro de la cabeza.
CH=[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65]]
def ritmo(a,b,g=1,ac=1):
    k=0
    while a+k*B/2<b-.05:
        at=a+k*B/2;c=CH[(k//8)%4]
        if k%4==0: bombo(at,.42*g)
        if k%4==2: palma(at,.13*g)
        hat(at,.045*g);hat(at+B/4,.025*g)
        if ac and k%8 in(1,4,7): stab(at,c,.16,.07*g)
        if ac and k%8 in(0,3,6): campanita(at,c[(k//3)%4]+12,.045*g)
        k+=1
def slap(at,m,d=.2,g=.3):
    t=u(d);f=hz(m);y=sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(3+1.6*h))/h**.8 for h in range(1,14));add(M,y*np.minimum(1,t/.002)*np.clip((d-t)/.03,0,1),at,g);tt=u(.02);add(M,flt(no(.02),2000,'highpass')*np.exp(-tt*200),at,g*.25)
def funk(a,b,g=.3):
    pat=[(0,0,.2),(.75,12,.1),(1,0,.14),(1.5,10,.12),(1.75,12,.1),(2.25,7,.14),(2.75,0,.1),(3,3,.14),(3.25,5,.14),(3.5,7,.2)];r=[36,33,38,31];k=0
    while a+k*4*B<b-.05:
        for o,m,d in pat:
            at=a+(k*4+o)*B
            if at<b-.06: slap(at,r[k%4]+m+(12 if r[k%4]<33 and m==0 else 0),d*1.3,g)
        k+=1
I=s(4)-.05;F=s(7)-.1;SB=s(8)-.06;T=s(9)-.08;Y=s(10)-.06
ritmo(s(1)-.05,I-.05,.8);ritmo(I,F,1,0);funk(I,F,.34)
ritmo(F,SB,.7);ritmo(T,Y,.9,0);funk(T,Y,.4);ritmo(s(11)-.1,e(12)+.1,.75);funk(s(12)-.06,e(12)+.1,.2)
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

def audio_raro(at,d,g=.12):   # balbuceo metalico de altavoz de movil
    t=u(d);f=330+120*np.sin(2*np.pi*3.1*t)+60*np.sin(2*np.pi*7.7*t);p=2*np.pi*np.cumsum(f)/SR;y=sum(np.sin(p*h)/h for h in range(1,12))*(.5+.5*np.sin(2*np.pi*5.2*t))**1.5;add(X,flt(flt(y,[900,3200],'bandpass'),800,'highpass')*np.clip(t/.02,0,1)*np.clip((d-t)/.05,0,1),at,g)
audio_raro(0,s(1)-.1,.10);golpe(0,.45);bip(s(1)-.02,[76,69],.07,.1)
for i in range(3): zas(s(2)+i*.95,.07,.6)
for i in range(18): bip(s(2)+.1+i*.15,[72+(i*5)%12],.022)
t=u(3.0);add(X,flt(sum(np.sin(2*np.pi*55*h*t)/h for h in(1,2,3)),400,'lowpass')*(.6+.4*np.sin(2*np.pi*5*t))*(t/3)**.7*np.clip((3.0-t)/.1,0,1),s(3)-.05,.2);zas(I-.35,.3,.45);golpe(I,.5)
zas(s(5)-.1,.2);pop_(s(5)+.25,300,.3);bip(F,[81,86],.07,.09)
pop_(SB,240,.5);[golpe(SB+.12+i*.21,.3) for i in range(3)];cae(SB+.85,.45,.1,500)
golpe(T,.6);zas(T-.1,.2);pop_(Y,700,.5);audio_raro(Y+.02,s(11)-Y-.3,.022)
[boing(s(11)+.02,.10,240,.35)];pop_(w(11,2)-.05,420,.3);pop_(w(11,2)+.1,480,.3)
bip(s(12)-.03,[84],.07);bip(e(12)+.1,[79,86],.08);audio_raro(e(12)+.2,D-e(12)-.22,.11)
# ---- mezcla
v,_=sf.read('voz.wav');v=np.pad(v,(0,9))[:n];env=np.sqrt(np.maximum(0,sosfilt(butter(1,6,'lowpass',fs=SR,output='sos'),v**2)));duck=1-.55*np.clip(env/.09,0,1)
m=M[:n]*duck[:,None]*.8;f=X[:n]*(1-.3*np.clip(env/.09,0,1))[:,None]
y=m+f+v[:,None]*1.35;y=np.tanh(y*1.1)/1.1;k=np.minimum(1,(n-np.arange(n))/(.03*SR));y*=k[:,None];sf.write('mix.wav',y*.9,SR)
r=lambda q:20*np.log10(np.sqrt((q**2).mean())+1e-9);q=env>.05
print('voz',round(r(v[q]*1.35),1),'musica',round(r(m[q]),1),'efectos',round(r(f[q]),1),'pico',abs(y).max().round(2))
