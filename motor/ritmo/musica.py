# Episodio 2: electro-funk en re menor, 144 BPM; el nivel 4 sube a mi menor y la7 devuelve al principio
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
from notas import N,B
SR=44100;T=64*B;n=round(T*SR);L=np.zeros(n);R=np.zeros(n);rg=np.random.default_rng(22)
def add(x,at,g=1,pan=0):
    i=int(round(at*SR));k=np.arange(i,i+len(x))%n   # las colas vuelven al principio: bucle sin corte
    np.add.at(L,k,x*g*np.sqrt((1-pan)/2)*1.41);np.add.at(R,k,x*g*np.sqrt((1+pan)/2)*1.41)
def flt(x,f,k,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
u=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def saw(f,t,det=0): 
    y=0
    for h in range(1,24):
        if f*h<14000: y=y+np.sin(2*np.pi*f*h*(1+det)*t)/h
    return y*.6
def sq(f,t): 
    y=0
    for h in range(1,30,2):
        if f*h<12000: y=y+np.sin(2*np.pi*f*h*t)/h
    return y
def kick(at,g=.9): t=u(.32);add(np.sin(2*np.pi*(47*t+(1-np.exp(-t*38))*3.1))*np.exp(-t*11)+flt(rg.standard_normal(len(t)),3000,'highpass')*np.exp(-t*300)*.2,at,g)
def clap(at,g=.4): 
    t=u(.3);x=flt(rg.standard_normal(len(t)),[900,5200],'bandpass');e=sum(np.where(t>=d,np.exp(-(t-d)*(170 if d<.02 else 19)),0)for d in(0,.01,.021));add(x*e,at,g)
def hat(at,g=.1,d=45): t=u(.15);add(flt(rg.standard_normal(len(t)),7500,'highpass')*np.exp(-t*d),at,g,.25)
def tom(at,f,g=.4): t=u(.3);add(np.sin(2*np.pi*(f*t+(1-np.exp(-t*30))*f/70))*np.exp(-t*13),at,g)
def snare(at,g=.4): t=u(.24);add(flt(rg.standard_normal(len(t)),[1400,9000],'bandpass')*np.exp(-t*20)+.7*np.sin(2*np.pi*(185*t+(1-np.exp(-t*60))*1.2))*np.exp(-t*24),at,g,.05)
def ohat(at,g=.1): t=u(.2);add(flt(rg.standard_normal(len(t)),6800,'highpass')*np.minimum(1,t/.002)*np.exp(-t*15),at,g,-.3)
def bajo(at,m,d,g=.4):
    t=u(d);f=hz(m);x=saw(f,t)+.5*sq(f,t);e=np.minimum(1,t/.003)*np.clip((d-t)/.02,0,1)
    add((flt(x,380,'lowpass')*1.1+flt(x,2200,'lowpass')*np.exp(-t*26)*.7+np.sin(2*np.pi*f*t)*.5)*e*np.exp(-t*4),at,g)
def organo(at,c,d,g):
    t=u(d);e=np.minimum(1,t/.004)*np.clip((d-t)/.03,0,1)*np.exp(-t*7)
    for j,m in enumerate(c):
        f=hz(m);add((np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t)+.35*np.sin(6*np.pi*f*t)+.2*np.sin(8*np.pi*f*t))*e,at,g,(-.6,0,.6)[j%3])
def campana(at,m,g,pan,dec=16): t=u(.3);f=hz(m);add(np.sin(2*np.pi*f*t+1.6*np.exp(-t*30)*np.sin(2*np.pi*3.01*f*t))*np.exp(-t*dec)*np.minimum(1,t/.0015),at,g,pan)
Dm,Gm,Bb,A,F,C,Am,Em,G=(38,[62,65,69]),(43,[62,67,70]),(34,[62,65,70]),(33,[61,64,69]),(41,[60,65,69]),(36,[60,64,67]),(33,[60,64,69]),(40,[59,64,67]),(31,[59,62,67])
ch=[Dm,Gm,Bb,A, Dm,F,Gm,A, Bb,C,Am,Dm, Em,C,G,A]
KI=[[0,1.5,2.5],[0,1,2,3],[0,.75,2.5,3.25],[0,1,2,3]]                 # bombo de cada nivel
BA=[[(0,0,.3),(1.5,0,.18),(2.5,12,.16),(3,7,.18)],
    [(0,0,.2),(.5,12,.12),(1.25,0,.1),(1.5,12,.12),(2,0,.2),(2.75,10,.1),(3,12,.16),(3.5,7,.14)],
    [(0,0,.28),(.75,0,.12),(1.5,12,.14),(2.25,0,.1),(2.5,7,.16),(3.25,10,.12),(3.5,12,.14)],
    [(0,0,.1),(.25,0,.08),(.5,12,.12),(1,0,.1),(1.25,0,.08),(1.5,12,.12),(2,0,.1),(2.25,0,.08),(2.5,12,.12),(3,0,.1),(3.25,7,.08),(3.5,12,.12)]]
for bar in range(16):
    lv=bar//4;r,c=ch[bar];b0=bar*4;fin=bar%4==3
    for q in KI[lv]: kick((b0+q)*B,.72+.05*lv)
    for q in(1,3): snare((b0+q)*B,.3)
    if lv==2: snare((b0+1.75)*B,.12);snare((b0+2.25)*B,.12)
    for k in range(8 if lv==0 else 16): st=k*(.5 if lv==0 else .25);hat((b0+st)*B,.085 if st%.5==0 else .05,50)
    for q in range(4):
        if lv: ohat((b0+q+.5)*B,.085)
        organo((b0+q+.5)*B,c,.2,.085 if lv!=2 else .05)     # acordes a contratiempo
    for s,o,d in BA[lv]: bajo((b0+s)*B,r+o,d*2*B+.05,.36)
    if lv>=2:                                               # colchon abierto
        d=4*B;t=u(d);e=np.minimum(1,t/.08)*np.clip((d-t)/.05,0,1)*(.6+.4*np.cos(2*np.pi*t/B+np.pi))
        for j,m in enumerate(c): add(flt(saw(hz(m),t+j*.017,.003),1300+500*(lv-2),'lowpass')*e,b0*B,.05,(-.7,.0,.7)[j])
    if lv>=1:
        ar=[c[0],c[1],c[2],c[0]+12,c[1]+12]
        for k in range(16):
            if lv==1 and k%4==1: continue
            campana((b0+k/4)*B,ar[[0,3,1,4,2,3,0,4,1,3,2,4,0,2,3,1][k]]+12,.045+.01*lv,.7*np.cos(k*.9))
    if fin:
        d=2*B;t=u(d);v=t/d;x=rg.standard_normal(len(t));add(flt(x,[900,8000],'bandpass')*v**2.5,(b0+2)*B,.13)
        for k in range(4): snare((b0+3+k/4)*B,.12+.05*k)
        t=u(1.8);add(flt(rg.standard_normal(len(t)),4600,'highpass')*np.exp(-t*2.8),((b0+4)%64)*B,.1);t=u(.9);add(np.sin(2*np.pi*(38*t+(1-np.exp(-t*9))*5))*np.exp(-t*4),((b0+4)%64)*B,.25)
k=np.arange(n)/SR;du=np.ones(n)                              # el acompanamiento se aparta en cada golpe para que se oiga
for b,*_ in N: q=(k-b*B)%(64*B);du=np.minimum(du,1-.45*np.exp(-q*9))
L*=du;R*=du
for b,s,m,d in N:                                           # cada golpe del juego
    at=b*B;pn=dict(L=-.45,R=.45,B=0)[s];f=hz(m)
    if d:
        D=d*B+.1;t=u(D);vb=t+.0011*np.sin(2*np.pi*6*t)*np.clip(t/.3,0,1);x=saw(f,vb,.003)+saw(f,vb,-.003)+.5*sq(f/2,vb)
        w=.5+.5*np.cos(4*np.pi*t/B);e=np.minimum(1,t/.004)*np.clip((D-t)/.1,0,1);add((flt(x,1200,'lowpass')*.8+flt(x,4800,'lowpass')*(.25+.6*w))*e,at,.2,pn);campana(at,m+12,.3,pn,10)
    else:
        t=u(.45)
        for k,g in((0,1),(1,.3),(2,.12)):
            y=np.sin(2*np.pi*f*t+2.6*np.exp(-t*18)*np.sin(4*np.pi*f*t))+.55*flt(saw(f,t),4200,'lowpass')*np.exp(-t*10)
            add(y*np.exp(-t*(7+3*k))*np.minimum(1,t/.0015),at+k*.75*B,g*.32,pn*(1 if k%2==0 else -1))
    if s=='B': clap(at,.4);tom(at,95,.5);tom(at,180,.22);   # pisoton con los dos pies
    if s=='B':[campana(at,j+12,.1,p,9) for j,p in zip(ch[int(b//4)][1],(-.6,0,.6))]
    else: tom(at,125 if s=='L' else 180,.32)
M=np.stack([L,R],1);M=np.tanh(M*1.05/np.percentile(np.abs(M),99.7)*.8);sf.write('mix.wav',M*.92,SR);print(len(M)/SR,np.abs(M).max(),np.sqrt((M**2).mean()))
