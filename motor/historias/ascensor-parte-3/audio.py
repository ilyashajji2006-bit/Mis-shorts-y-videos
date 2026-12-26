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
S=lambda i:L[i]['s'];E=lambda i:L[i]['e']
bell=lambda f,d=1.1:sum(tone(f*k,3,.003,d/j)*(.8/j) for j,k in enumerate([1,2.76,5.4],1))
def bp(d,a,b): return filt(ns(d),[a,b],'bandpass')
def glitch(at,d=.16,g=.13):
    x=bp(d,900,5200)*np.sign(np.sin(2*np.pi*31*np.arange(int(d*SR))/SR));add(x,at,g)
def door(at,g=.12): u=np.linspace(0,1,int(.7*SR));add(bp(.7,250,1600)[:len(u)]*np.sin(np.pi*u)**.6,at,g);hit(at+.62,.18)
def ding(at,g=.16): add(bell(1046.5,.7),at,g);add(bell(784,.9),at+.16,g)
def clatter(at,g=.5):
    for d,k in((0,1),(.3,.5),(.42,.25)): add(bp(.09,900,6000)*env(int(.09*SR),.001,.018),at+d,g*k);add(tone(310,.1,.001,.02),at+d,g*k*.7)
def pop(a,b,g):
    q=.2336;n=0
    while a<b-.05:
        if n%2==0: u=np.arange(int(.3*SR))/SR;add(np.sin(2*np.pi*(48*u+14*(1-np.exp(-u*30))))*env(len(u),.002,.11),a,g*1.5)
        else: add(filt(ns(.05),6500,'highpass')*env(int(.05*SR),.001,.02),a,g*.5)
        if n%4==2: add(bp(.14,1200,5000)*env(int(.14*SR),.001,.045),a,g*.7)
        f=[220,261.6,329.6,440,392,329.6,261.6,293.7][n%8];u=np.arange(int(.2*SR))/SR;add(filt(np.sign(np.sin(2*np.pi*f*u)),2600,'lowpass')*env(len(u),.004,.08),a,g*.3)
        a+=q;n+=1
def lampoff(at,g=.6): add(bp(.12,700,5000)*env(int(.12*SR),.001,.02),at,g*.8);hit(at,g)
def hum(g): 
    global m
    m+=g*(.07*np.sin(2*np.pi*98*t)+.04*np.sin(2*np.pi*147.3*t)+.035*filt(rg.standard_normal(N),[90,420],'bandpass'))
def golpes(a,b): 
    while a<b: add(tone(95,.12,.001,.03)+.4*bp(.12,300,2000)[:int(.12*SR)]*env(int(.12*SR),.001,.02),a,.4);a+=.143
def corta(at,k=.02):
    c=int(at*SR);m[c:]*=np.exp(-np.arange(N-c)/SR/k)
def crujido(at,d=.7,g=.2):
    u=np.linspace(0,1,int(d*SR));f=np.cumsum(140+90*np.sin(u*9)+60*u)/SR;add(filt(np.sign(np.sin(2*np.pi*f))*(rg.random(len(u))>.4),[300,1800],'bandpass')*np.sin(np.pi*u),at,g)
hum(np.interp(t,[0,S(6)+.5,S(6)+1.15,S(7)+.8,S(9)-.25,S(9)-.2,D['dur']],[.8,.8,0,.1,.12,0,0]))
hit(.02,.7);crujido(.1,.7,.13);heart(.6,S(1)-.2,66,.35)
glitch(S(1)-.12);clatter(S(1)-.12+.45+.48,.16);clatter(S(1)+1.4+.1+.42,.7)
glitch(S(2)-.12);pop(S(2)-.12,S(2)+1.0,.14);pop(S(2)+1.02,S(3)-.18,.3)
heart(S(3),S(3)+1.5,80,.3);hit(S(3)+1.6,.7);glitch(S(3)+1.6);riser(S(4)-.6,.95,.13)
glitch(S(4)+.3,.17,.18);sting(S(4)+.42,.18);heart(S(4)+1.5,S(5)+.5,100,.4);riser(S(5)+.3,S(6)-S(5)-.2,.22)
g0=S(6)+.52;add(bp(.3,500,2500)*np.sin(np.pi*np.linspace(0,1,int(.3*SR))),g0-.3,.25)
hit(g0,1.0)
for i in range(16): add(tone(1800+rg.random()*4200,.3,.001,.05+.05*rg.random()),g0+rg.random()**2*.4,.1)
add(filt(ns(.4),2500,'highpass')*env(int(.4*SR),.001,.07),g0,.4)
for a in(.1,.25,.45): add(bp(.08,1500,7000),g0+a,.13)
x=np.arange(int(.55*SR))/SR;add(np.sin(2*np.pi*np.cumsum(400*np.exp(-x*5)+30)/SR)*np.exp(-x*3),g0+.3,.2)
door(S(7)+.72,.17);ding(S(7)+.7,.2)
for k,f in enumerate((392,493.9,587.3,784)): add(bell(f,.8),S(8)-.05+k*.17,.075)
for k,f in enumerate((261.6,329.6,392)): add(tone(f,2.4,.3,1.2),S(8),.045);add(tone(f*.75,1.6,.2,.9),S(9)-.1,.05)
add(tone(1900,.05,.001,.01),S(9)+.72,.15);add(bp(.18,1500,7000)*env(int(.18*SR),.002,.08),S(9)+.75,.18)
F=S(10)-.15;glitch(F,.15,.17);hit(F,.8);riser(F+.4,1.7,.15)
for k in range(4): step(F+.1+k*.39,.14)
for k in range(8): step(S(11)-.1+k*.449/1.0,.45);add(tone(60,.2,.002,.08),S(11)-.1+k*.449,.4)
sting(S(11)+.95,.16);riser(S(11)+1.2,D['dur']-.5-S(11)-1.2,.32)
corta(D['dur']-.5);add(bell(1046.5,.5),D['dur']-.42,.13)
v,_=sf.read('voz.wav');v=v[:N]
e=np.abs(v);w=int(.12*SR);e=np.convolve(e,np.ones(w)/w,'same');m*=1-.5*np.clip(e/.08,0,1)
dl=lambda x,s:np.concatenate([np.zeros(int(s*SR)),x])[:N]
rv=lambda x,o:sum(dl(x,(.031+.043*i)*o)*.5**i for i in range(5))*.16
st=np.stack([m+rv(m,1)+v*.95+rv(v,.8)*.35,m+rv(m,1.13)+v*.95+rv(v,.93)*.35],1);sf.write('mix.wav',np.tanh(st*1.05)*.95,SR)
