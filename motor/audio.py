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
dr=sum(np.sin(2*np.pi*f*t+i)*(.6+.4*np.sin(2*np.pi*.07*(i+1)*t)) for i,f in enumerate([55,55.4,82.4,87.3,110.6]))/5
m+=.16*dr+.05*filt(rg.standard_normal(N),[200,700],'bandpass')*(.6+.4*np.sin(2*np.pi*.13*t))
bell=lambda f:sum(tone(f*k,3.5,.004,1.1/j)*(.8/j) for j,k in enumerate([1,2.76,5.4],1))
for a,f in[(.1,440),(1.62,466.2),(6.35,440),(11.15,622.3),(20.5,440),(27,466.2)]: add(bell(f),a,.07)
def hit(at,g=.8):
    u=np.arange(int(1.6*SR))/SR;add(np.sin(2*np.pi*(38*u+30*(1-np.exp(-u*9))/9))*env(len(u),.003,.45),at,g);add(filt(ns(.5),900,'lowpass')*env(int(.5*SR),.002,.08),at,g*.4)
def heart(a,b,bp,g=.4):
    while a<b: add(tone(52,.25,.008,.07),a,g);add(tone(46,.25,.008,.08),a+.17,g*.7);a+=60/bp
def step(at,g=.2): add(filt(ns(.12),[150,1100],'bandpass')*env(int(.12*SR),.002,.03),at,g);add(tone(75,.1,.002,.03),at,g)
def riser(a,d,g=.2): u=np.linspace(0,1,int(d*SR));add(filt(ns(d)[:len(u)],[500,3500],'bandpass')*u**3,a,g);p=np.cumsum(180+520*u**2)/SR;add(np.sin(2*np.pi*p)*u**3,a,g*.5)
def sting(at,g=.22):
    u=np.arange(int(1.8*SR))/SR;x=sum(np.sign(np.sin(2*np.pi*f*u*(1+.004*np.sin(37*u))))for f in[311,330,466,494,698,740])/6;add(filt(x,3500,'lowpass')*env(len(u),.004,.5),at,g);hit(at,.8)
for k in range(3): 
    a=L[1]['s']-.12+.2+k/1.05
    add(filt(ns(.3),[1200,5000],'bandpass')*env(int(.3*SR),.02,.09),a,.16);add(filt(ns(.4),[200,1500],'bandpass')*env(int(.4*SR),.05,.1),a+.45,.14)
for a in np.arange(6.35,8.2,.39): step(a,.17)
heart(8.2,13.2,75);hit(L[4]['s']-.15,.5)
for a in(13.55,13.7,13.85,14.0): add(filt(ns(.06),2500,'highpass')*env(int(.06*SR),.001,.015),a,.18)
hit(14.15,.7);heart(14.2,15.1,95,.35);sting(15.23)
riser(16.1,.7,.25)
for a in np.arange(16.85,19.25,.21): step(a,.28)
for a in np.arange(16.85,19.25,60/170): add(tone(60,.2,.002,.08),a,.5);add(filt(ns(.05),6000,'highpass')*env(int(.05*SR),.001,.015),a+60/340,.08)
hit(19.5,1.0);add(filt(ns(.3),1800,'lowpass')*env(int(.3*SR),.001,.06),19.5,.6);heart(20,27,82,.32)
hit(L[9]['s'],.4);hit(L[9]['e']-.75,.55)
K=L[10]['s']-.3;riser(K+.35,1.4,.16);sting(K+1.75,.26);riser(K+2.7,1.35,.3);heart(K+2,K+4,120,.4)
c=int((K+4.05)*SR);m[c:]*=np.exp(-np.arange(N-c)/SR/.03)
v,_=sf.read('voz.wav');v=v[:N]
e=np.abs(v);w=int(.12*SR);e=np.convolve(e,np.ones(w)/w,'same');m*=1-.5*np.clip(e/.08,0,1)
dl=lambda x,s:np.concatenate([np.zeros(int(s*SR)),x])[:N]
rv=lambda x,o:sum(dl(x,(.031+.043*i)*o)*.5**i for i in range(5))*.16
st=np.stack([m+rv(m,1)+v*.95+rv(v,.8)*.35,m+rv(m,1.13)+v*.95+rv(v,.93)*.35],1);sf.write('mix.wav',np.tanh(st*1.05)*.95,SR)
