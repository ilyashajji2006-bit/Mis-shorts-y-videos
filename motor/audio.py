import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt
SR=44100;D=json.load(open('tl.json'));N=int(D['dur']*SR);L=D['lines'];t=np.arange(N)/SR;rg=np.random.default_rng(3)
m=np.zeros(N)
def filt(x,f,k): return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def add(x,at,g=1):
    i=int(at*SR);x=x[:max(0,N-i)];m[i:i+len(x)]+=x*g
def env(n,a,d): u=np.arange(n)/SR;return np.minimum(1,u/a)*np.exp(-u/d)
def ns(d): return rg.standard_normal(int(d*SR))
def tone(f,d,a=.005,dc=.3): u=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*f*u)*env(len(u),a,dc)
def hit(at,g=.8):
    u=np.arange(int(1.6*SR))/SR;add(np.sin(2*np.pi*(38*u+30*(1-np.exp(-u*9))/9))*env(len(u),.003,.45),at,g);add(filt(ns(.5),900,'lowpass')*env(int(.5*SR),.002,.08),at,g*.4)
def heart(a,b,bp,g=.4):
    while a<b: add(tone(52,.25,.008,.07),a,g);add(tone(46,.25,.008,.08),a+.17,g*.7);a+=60/bp
def step(at,g=.2): add(filt(ns(.12),[150,1100],'bandpass')*env(int(.12*SR),.002,.03),at,g);add(tone(75,.1,.002,.03),at,g)
def riser(a,d,g=.2): u=np.linspace(0,1,int(d*SR));add(filt(ns(d)[:len(u)],[500,3500],'bandpass')*u**3,a,g);p=np.cumsum(180+520*u**2)/SR;add(np.sin(2*np.pi*p)*u**3,a,g*.5)
def sting(at,g=.22):
    u=np.arange(int(1.8*SR))/SR;x=sum(np.sign(np.sin(2*np.pi*f*u*(1+.004*np.sin(37*u))))for f in[311,330,466,494,698,740])/6;add(filt(x,3500,'lowpass')*env(len(u),.004,.5),at,g);hit(at,.8)
S=lambda i:L[i]['s'];E=lambda i:L[i]['e'];A=S(6)-.2;DO=S(9)-.38;FIN=E(13)+.1
bell=lambda f,d=1.1:sum(tone(f*k,3,.003,d/j)*(.8/j) for j,k in enumerate([1,2.76,5.4],1))
def bp(d,a,b): return filt(ns(d),[a,b],'bandpass')
# zumbido del ascensor (se corta al abrirse la puerta)
g=np.interp(t,[0,.3,DO-.15,DO+.05,S(12)-.15,S(12),S(13)-.3,S(13),D['dur']],[0,1,1,.12,.12,.9,.9,.25,.25])
m+=g*(.07*np.sin(2*np.pi*98*t)+.04*np.sin(2*np.pi*147.3*t)+.035*filt(rg.standard_normal(N),[90,420],'bandpass'))
# pulso de bajo con ritmo durante la parte ligera
b=.25;n=0
while b<A-.1:
    if not S(5)-.15<=b<A:
        f=[55,55,65.4,49][n//4%4];add(tone(f*2,.3,.004,.12)+.5*tone(f*4,.3,.003,.06),b,.15);add(filt(ns(.04),7000,'highpass')*env(int(.04*SR),.001,.012),b+.234,.06)
    b+=.468;n+=1
def glitch(at,d=.16,g=.13):
    x=bp(d,900,5200)*np.sign(np.sin(2*np.pi*31*np.arange(int(d*SR))/SR));add(x,at,g)
hit(.02,.5);add(bell(622),.05,.1)
for a in(S(0)+1.4,S(1)-.1,S(2)+1.0,S(4)-.15,A+1.75,S(12)-.12): glitch(a)
def door(at,g=.12): u=np.linspace(0,1,int(.7*SR));add(bp(.7,250,1600)[:len(u)]*np.sin(np.pi*u)**.6,at,g);hit(at+.62,.18)
def ding(at,g=.16): add(bell(1046.5,.7),at,g);add(bell(784,.9),at+.16,g)
def clatter(at,g=.5):
    for d,k in((0,1),(.3,.5),(.42,.25)): add(bp(.09,900,6000)*env(int(.09*SR),.001,.018),at+d,g*k);add(tone(310,.1,.001,.02),at+d,g*k*.7)
door(S(2)-.15)
for k in range(3): step(S(2)-.05+k*.34,.2)
clatter(S(2)+1.0+.25+.52,.16)
F=S(3)+1.08;clatter(F+.12+.42,.75)
# baile: ritmo electronico propio
def pop(a,b,g):
    q=.2336;n=0
    while a<b-.05:
        if n%2==0: u=np.arange(int(.3*SR))/SR;add(np.sin(2*np.pi*(48*u+14*(1-np.exp(-u*30))))*env(len(u),.002,.11),a,g*1.5)
        else: add(filt(ns(.05),6500,'highpass')*env(int(.05*SR),.001,.02),a,g*.5)
        if n%4==2: add(bp(.14,1200,5000)*env(int(.14*SR),.001,.045),a,g*.7)
        f=[220,261.6,329.6,440,392,329.6,261.6,293.7][n%8];u=np.arange(int(.2*SR))/SR;add(filt(np.sign(np.sin(2*np.pi*f*u)),2600,'lowpass')*env(len(u),.004,.08),a,g*.3)
        a+=q;n+=1
pop(S(4)-.15,S(5)-.17,.13);pop(S(5)-.15,A,.3)
# ascensor vacio
c0=A+.75;add(filt(ns(.25),2500,'lowpass')*env(int(.25*SR),.001,.05),c0,.2);sting(A+1.75,.13);hit(S(7)-.1,.7)
heart(S(7)+.5,DO-.5,100,.45)
for k in range(12): add(tone(1400,.04,.001,.012),S(8)+.15+k*.17,.1)
for a in(.05,.3,.62,.85): add(bp(.08,1500,7000),S(8)+1.2+a,.09)
riser(DO-1.3,1.15,.2)
ding(DO-.05,.26);door(DO,.16)
for a,f in((0,523.3),(.12,659.3),(.24,784)): add(tone(f,.8,.004,.3),S(10)+.05+a,.07)
for k in range(5): step(S(11)-.05+k*.35,.22)
riser(S(12)-1.0,.9,.16)
# la pantalla: carrera y golpes
T0=S(12)-.12;sting(T0,.17)
for k in range(5): step(T0+.05+k*.19,.35)
for k in range(12): add(tone(95,.12,.001,.03)+.4*bp(.12,300,2000)[:int(.12*SR)]*env(int(.12*SR),.001,.02),T0+1.0+k*.143,.45)
glitch(T0+2.35,.42,.16)
hit(S(13)-.3,.8);heart(S(13),FIN+1.2,70,.45)
def lampoff(at,g=.6): add(bp(.12,700,5000)*env(int(.12*SR),.001,.02),at,g*.8);hit(at,g)
lampoff(S(13)+1.8,.4);lampoff(FIN+.3,.7);lampoff(FIN+.8,.85);lampoff(FIN+1.3,.75);sting(FIN+1.32,.17);riser(FIN+1.35,.66,.22)
m[int((FIN+1.29)*SR):]*=.45
c=int((FIN+2.02)*SR);m[c:]*=np.exp(-np.arange(N-c)/SR/.02);add(bell(1046.5,.5),FIN+2.1,.13)
v,_=sf.read('voz.wav');v=v[:N]
e=np.abs(v);w=int(.12*SR);e=np.convolve(e,np.ones(w)/w,'same');m*=1-.5*np.clip(e/.08,0,1)
dl=lambda x,s:np.concatenate([np.zeros(int(s*SR)),x])[:N]
rv=lambda x,o:sum(dl(x,(.031+.043*i)*o)*.5**i for i in range(5))*.16
st=np.stack([m+rv(m,1)+v*.95+rv(v,.8)*.35,m+rv(m,1.13)+v*.95+rv(v,.93)*.35],1);sf.write('mix.wav',np.tanh(st*1.05)*.95,SR)
