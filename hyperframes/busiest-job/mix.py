# Sound mix for the busiest job film. All times are film seconds; run beside a.mp3, music.mp3 and the effects.
import json,subprocess,numpy as np
from scipy.signal import butter,sosfilt
SR=48000;D=48.0;N=int(D*SR)
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-nostdin','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).astype(np.float64)
db=lambda x:10**(x/20)
def fade(x,a=.004,b=.02):
    x=x.copy();a=max(1,int(a*SR));b=max(1,int(b*SR));x[:a]*=np.linspace(0,1,a)[:,None];x[-b:]*=np.linspace(1,0,b)[:,None];return x
def filt(x,kind,f,o=2):return sosfilt(butter(o,f,kind,fs=SR,output='sos'),x,axis=0)
def rate(x,r):return x if r==1 else np.stack([np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x[:,c]) for c in(0,1)],1)
def put(bus,x,t,g=0,pan=0):
    x=x*db(g)*np.array([min(1,1-pan),min(1,1+pan)]);i=int(round(t*SR));s=max(0,-i);e=min(len(x),N-i)
    if e>s:bus[i+s:i+e]+=x[s:e]
def ramp(pts):return np.interp(np.arange(N)/SR,[p[0] for p in pts],[p[1] for p in pts])
# voice, sped up 1.04x, cut list from timing.py
J=json.load(open('timing.json'));K,SEG=J['k'],J['seg']
subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-i','a.mp3','-af',f'atempo={K}','-c:a','pcm_f32le','v.wav'],check=True);v=load('v.wav');voice=np.zeros((N,2))
for a,b,t in SEG:put(voice,fade(v[int(a/K*SR):int(b/K*SR)],.006,.03),t)
voice=filt(voice,'high',85);voice=voice+.35*filt(voice,'high',3200,1)
box=lambda x,s:np.convolve(x,np.ones(int(s*SR))/int(s*SR),'same')
lev=20*np.log10(np.sqrt(box(voice.mean(1)**2,.02)+1e-12));act=lev>lev.max()-30;ref=np.sqrt((voice[act]**2).mean());voice*=db(-17)/ref;lev=lev-20*np.log10(ref)-17
g=box(np.where(lev>-17,-(lev+17)*.45,0),.03);voice*=db(g)[:,None]*db(2)
# music: 120 bpm, its drop is at 16.0. Start two seconds in so it lands on the first coins at 14.0, then two spare seconds to fill the end and lead back into the loop
m=load('music.mp3');m=m-.4*filt(m,'low',170);m=m+.5*filt(m,'high',2500,1);mus=np.zeros((N,2));c=lambda a,b:m[int(a*SR):int(b*SR)]
put(mus,fade(c(2.0,46.0),.004,.01),0);put(mus,fade(c(28.0,32.0),.01,.004),44.0)
w=ramp([(0,0),(20.5,0),(20.62,1),(21.7,1),(21.78,0),(39.55,0),(39.7,.7),(41.6,.7),(41.75,0),(48,0)])[:,None];mus=mus*(1-w)+filt(filt(mus,'low',300),'low',300)*w*.8
duck=np.clip(box((lev>-34).astype(float),.18)*1.6,0,1);rms=np.sqrt((mus[int(18*SR):int(19*SR)]**2).mean());mus*=(db(-19.5)/rms)*db(-9*duck)[:,None]
# effects
fx=np.zeros((N,2));S={};rng=np.random.default_rng(3)
for n in 'whoosh riser boom trim leaves van coins till wood'.split():
    x=load(n+'.wav');a=np.abs(x).max(1);h=np.nonzero(a>a.max()*.02)[0];x=x[h[0]:h[-1]];S[n]=x/np.abs(x).max()
tt=np.arange(int(.09*SR))/SR;S['pop']=np.repeat((np.sin(2*np.pi*(420*tt+2600*tt**2))*np.exp(-tt*45))[:,None],2,1)
tt=np.arange(int(.03*SR))/SR;S['click']=np.repeat((rng.normal(size=len(tt))*np.exp(-tt*320)+.5*np.sin(2*np.pi*1900*tt)*np.exp(-tt*200))[:,None],2,1);S['click']/=np.abs(S['click']).max()
def s(n,a=0,b=None,r=1,hp=0):
    x=rate(S[n][int(a*SR):None if b is None else int(b*SR)],r);return fade(filt(x,'high',hp) if hp else x,.004,min(.12,len(x)/SR/3))
def peak(n,r=1):return np.argmax(np.convolve(np.abs(S[n]).max(1),np.ones(2400),'same'))/SR/r
def hit(n,t,g,r=1,pan=0):put(fx,s(n,0,None,r),t-peak(n,r),g,pan)
print({n:(round(len(x)/SR,2),round(peak(n),2)) for n,x in S.items()})
put(fx,s('trim',3,5.75,1.0),0,-11);put(fx,s('trim',2.5,3.0),47.5,-13);put(fx,s('leaves',0,2.5),.2,-10)
for t in(2.72,22.98,36.05,44.95,47.52):hit('whoosh',t,-7);put(fx,s('leaves',.2,1.1,1.25),t-.3,-6)
hit('boom',1.8,-7,1.2)
for i in range(26):put(fx,s('wood',0,None,.8+.5*rng.random()),3.5+i*.055,-11-3*rng.random(),rng.uniform(-.6,.6))
hit('boom',4.98,-8,1.3);put(fx,s('pop'),3.02,-12);put(fx,s('pop',0,None,.85),3.35,-12)
for i in range(12):put(fx,s('pop',0,None,.8+.05*i),6.42+i*.035,-15,-.5+i*.09)
hit('boom',6.65,-9,1.4);hit('whoosh',8.5,-13,1.2)
for i in range(44):put(fx,s('click',0,None,.75+.3*rng.random()),9.0+i*.076+rng.uniform(-.015,.015),-22)
put(fx,s('click'),13.05,-8);hit('whoosh',13.45,-8,1.1);q=S['riser'];put(fx,s('riser',max(0,peak('riser')-2.6),peak('riser')),14.0-2.6,-15)
for c,(t,d) in enumerate([(14.55,.75),(17.0,.75),(18.75,.75),(19.9,.5),(21.5,.45)]):
    put(fx,s('coins',0,d+.35,1.15-.05*c),t,-5)
    for i in range(int(d/.05)):put(fx,s('click',0,None,1.5+.03*i),t+.05*i,-19)
for i,t in enumerate([15.05,17.5,19.2,20.15]):put(fx,s('pop',0,None,.8+.08*i),t,-9);put(fx,s('till',0,None,1),t,-14)
hit('boom',21.82,-1);hit('boom',21.82,-6,.7)
v0=peak('van');put(fx,s('van',max(0,v0-3.2),v0+2.0),23.1,-10)
for t in(24.75,25.9,26.95):hit('wood',t,-9,.7);put(fx,s('pop',0,None,.7),t,-11)
hit('whoosh',28.4,-7);hit('boom',30.55,-3);hit('wood',30.55,-6,.6);hit('whoosh',32.7,-9);hit('boom',34.45,-3,1.15);put(fx,s('till'),34.5,-7)
put(fx,s('pop',0,None,.8),36.25,-9);hit('whoosh',37.7,-10,1.3);put(fx,s('till'),37.75,-6);hit('whoosh',39.7,-7)
for i in range(8):put(fx,s('leaves',.3,.9,1.1+.05*i),40.15+i*.07,-9,rng.uniform(-.6,.6));put(fx,s('pop',0,None,.7+.06*i),40.15+i*.07,-13)
hit('boom',41.9,-6,1.2);put(fx,s('till'),41.8,-9);hit('boom',43.42,-5,1.3);put(fx,s('pop'),43.7,-11)
hit('boom',45.35,-9,1.3)
for i in range(4):put(fx,s('click'),45.65+i*.1,-15)
fx*=db(1-2.5*duck)[:,None];x=voice+mus+fx
def out(f,y):subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',f],stdin=subprocess.PIPE).communicate(y.astype(np.float32).tobytes())
out('pre.wav',x);r=lambda y:[round(20*np.log10(np.sqrt((y[int(a*SR):int((a+1)*SR)]**2).mean())+1e-6)) for a in range(int(D))]
for n,y in(('voice',voice),('music',mus),('fx',fx)):print(n,r(y))
