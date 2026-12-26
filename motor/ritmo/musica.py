import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
from notas import N,B
SR=44100;T=30.0;n=int(T*SR);L=np.zeros(n);R=np.zeros(n);rg=np.random.default_rng(7)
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
ch=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])]
for bar in range(16):
    lv=bar//4;r,c=ch[bar%4];b0=bar*4
    for q in range(4):
        kick((b0+q)*B,.8 if lv else .65)
        hat((b0+q+.5)*B,.13,22 if lv else 45)
        if lv>=1:
            for s in(.25,.75): hat((b0+q+s)*B,.05)
        if q%2: clap((b0+q)*B,.26)
        # bajo a contratiempo
        for s,o in((.5,0),(.75,12))if lv else((.5,0),):
            t=u(.2);f=hz(r-12+o);add(flt(saw(f,t),700+250*lv,'lowpass')*np.minimum(1,t/.004)*np.exp(-t*9),(b0+q+s)*B,.42)
        # acorde con bombeo
        t=u(B);p=np.clip((t/B-.12)/.45,0,1)*np.minimum(1,(B-t)/.02)
        for j,m in enumerate(c):
            for d,pn in((-.004,-.7),(.004,.7)): add(flt(saw(hz(m),t+j*.013,d),900+500*lv,'lowpass')*p,(b0+q)*B,.05+.012*lv,pn)
    if lv>=1:
        ar=c+[c[0]+12,c[1]+12,c[2]+12]
        for k in range(16):
            t=u(.16);m=ar[[0,2,1,3,2,4,3,5,4,3,5,4,2,3,1,2][k]]+12;add(sq(hz(m),t)*np.exp(-t*22)*np.minimum(1,t/.002),(b0+k/4)*B,.035+.01*lv,.6*np.sin(k*1.3))
    if bar%4==3:   # subida hacia el nivel siguiente
        d=2*B;t=u(d);v=t/d;x=rg.standard_normal(len(t));add(flt(x,[700,6000],'bandpass')*v**2.2,(b0+2)*B,.16);add(np.sin(2*np.pi*np.cumsum(220+900*v**2)/SR)*v**2,(b0+2)*B,.07)
        for k in range(4): tom((b0+3+k/4)*B,170-22*k,.38)
        t=u(1.6);add(flt(rg.standard_normal(len(t)),4200,'highpass')*np.exp(-t*3),((b0+4)%64)*B,.17)
for b,s,m,d in N:
    at=b*B;pn=dict(L=-.45,R=.45,B=0)[s]
    if d:
        D=d*B+.12;t=u(D);vb=t+.0009*np.sin(2*np.pi*5.5*t)*np.clip(t/.3,0,1);e=np.minimum(1,t/.01)*np.clip((D-t)/.12,0,1);add(flt(saw(hz(m),vb,.002)+saw(hz(m),vb,-.002),3600,'lowpass')*e,at,.16,pn)
    else:
        t=u(.42)
        for k,g in((0,.2),(1,.07),(2,.03)):   # con eco
            add((sq(hz(m),t)*.6+np.sin(2*np.pi*hz(m)*2*t)*.5)*np.exp(-t*(9+3*k))*np.minimum(1,t/.002),at+k*.75*B,g*1.15,pn*(1 if k%2==0 else -1))
    if s=='B': clap(at,.62);[add(sq(hz(m-j),u(.3))*np.exp(-u(.3)*12),at,.06) for j in(5,9)]
    else: tom(at,120 if s=='L' else 165,.34)
M=np.stack([L,R],1);M=np.tanh(M*1.05/np.percentile(np.abs(M),99.7)*.8);sf.write('mix.wav',M*.92,SR);print(np.abs(M).max(),np.sqrt((M**2).mean()))
