# Sound mix for the nobody filmed this film. All times are film seconds; run beside a.mp3, music.mp3 and the effects.
import json,subprocess,numpy as np
from scipy.signal import butter,sosfilt
ROOT=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/';SR=48000;D=50.5;N=int(D*SR)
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
J=json.load(open(ROOT+'timing.json'));K,SEG=J['k'],J['seg']
subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-i',ROOT+'assets/voice/a.mp3','-af',f'atempo={K}','-c:a','pcm_f32le','v.wav'],check=True);v=load('v.wav');voice=np.zeros((N,2))
for a,b,t in SEG:put(voice,fade(v[int(a/K*SR):int(b/K*SR)],.006,.03),t)
voice=filt(voice,'high',85);voice=voice+.35*filt(voice,'high',3200,1)
box=lambda x,s:np.convolve(x,np.ones(int(s*SR))/int(s*SR),'same')
lev=20*np.log10(np.sqrt(box(voice.mean(1)**2,.02)+1e-12));act=lev>lev.max()-30;ref=np.sqrt((voice[act]**2).mean());voice*=db(-17)/ref;lev=lev-20*np.log10(ref)-17
g=box(np.where(lev>-17,-(lev+17)*.45,0),.03);voice*=db(g)[:,None]*db(2)
# music: 120 bpm, its drop is at 16.0, where the photos burst out of the screen
m=load('music.wav');m=m-.4*filt(m,'low',170);m=m+.5*filt(m,'high',2500,1);mus=np.zeros((N,2));put(mus,fade(m[:N],.004,.05),0)
w=ramp([(0,0),(29.5,0),(29.6,1),(31.9,1),(32.05,0),(34.6,0),(34.75,.7),(37.7,.7),(37.85,0),(43.2,0),(43.35,.9),(46.1,.9),(46.2,0),(50.5,0)])[:,None];mus=mus*(1-w)+filt(filt(mus,'low',300),'low',300)*w*.8
duck=np.clip(box((lev>-34).astype(float),.18)*1.6,0,1);rms=np.sqrt((mus[int(18*SR):int(19*SR)]**2).mean());mus*=(db(-19.5)/rms)*db(-9*duck)[:,None]
# effects
fx=np.zeros((N,2));S={};rng=np.random.default_rng(3)
for n in 'whoosh riser boom shutter cards lamp scan projector'.split():
    x=load(n+'.wav');a=np.abs(x).max(1);h=np.nonzero(a>a.max()*.02)[0];x=x[h[0]:h[-1]];S[n]=x/np.abs(x).max()
tt=np.arange(int(.09*SR))/SR;S['pop']=np.repeat((np.sin(2*np.pi*(420*tt+2600*tt**2))*np.exp(-tt*45))[:,None],2,1)
tt=np.arange(int(.03*SR))/SR;S['click']=np.repeat((rng.normal(size=len(tt))*np.exp(-tt*320)+.5*np.sin(2*np.pi*1900*tt)*np.exp(-tt*200))[:,None],2,1);S['click']/=np.abs(S['click']).max()
def s(n,a=0,b=None,r=1,hp=0):
    x=rate(S[n][int(a*SR):None if b is None else int(b*SR)],r);return fade(filt(x,'high',hp) if hp else x,.004,min(.12,len(x)/SR/3))
def peak(n,r=1):return np.argmax(np.convolve(np.abs(S[n]).max(1),np.ones(2400),'same'))/SR/r
def hit(n,t,g,r=1,pan=0):put(fx,s(n,0,None,r),t-peak(n,r),g,pan)
print({n:(round(len(x)/SR,2),round(peak(n),2)) for n,x in S.items()})
def pop(t,g=-9,r=1):put(fx,s('pop',0,None,r),t,g)
hit('whoosh',.02,-9,1.2);hit('whoosh',1.85,-6)
for t,r in((2.3,1.2),(3.5,1.1),(5.45,1.3)):hit('boom',t+.05,-8,r);pop(t,-7,.8)
for t in(3.48,3.6):hit('lamp',t,-8,1.1)
hit('whoosh',7.2,-10,1.2);hit('boom',7.62,-9,1.4);hit('whoosh',9.8,-12,1.4);pop(10.05,-8)
put(fx,s('scan',0,.9),11.4,-9)
for t in(12.95,13.7,14.45):pop(t,-9,1.1);put(fx,s('click'),t+.05,-12)
q=peak('riser');put(fx,s('riser',max(0,q-2.0),q),13.9,-15);hit('shutter',15.9,-3);hit('boom',15.95,-4)
put(fx,s('cards',0,3.0),16.0,-8)
for i in range(34):put(fx,s('click',0,None,.8+.5*rng.random()),16.1+i*.072+rng.uniform(-.01,.01),-17,rng.uniform(-.6,.6))
hit('boom',18.55,-7,1.2);hit('whoosh',19.3,-6);hit('whoosh',21.2,-7);put(fx,s('projector',0,1.9),21.1,-9)
hit('whoosh',23.3,-10,1.2);pop(24.6,-10)
for a,b in((26.45,26.66),(28.5,28.68)):
    for i in range(4):put(fx,s('click',0,None,.8+.3*rng.random()),a+i*(b-a)/4,-12)
put(fx,s('scan',0,.6,1.2),26.72,-9);pop(27.0,-8);hit('whoosh',27.85,-9,1.2);put(fx,s('scan',0,.5,1.3),28.67,-10);pop(28.95,-8)
hit('whoosh',29.65,-6);hit('boom',29.95,-4);hit('whoosh',32.1,-6,1.1);hit('boom',32.5,-4,1.2)
hit('whoosh',34.65,-12,1.2)
for i in range(38):put(fx,s('click',0,None,.75+.3*rng.random()),34.97+i*.056+rng.uniform(-.012,.012),-21)
put(fx,s('click'),37.45,-8);hit('whoosh',37.9,-7);hit('boom',38.3,-8,1.3)
pop(40.2,-9);pop(40.32,-9,1.3);hit('whoosh',42.1,-7);hit('boom',42.42,-6,1.3);pop(42.45,-7)
hit('lamp',43.35,-9);pop(46.15,-10,1.2);hit('boom',47.35,-5,1.2)
for i in range(4):put(fx,s('click'),47.8+i*.1,-15)
hit('whoosh',50.25,-6)
fx*=db(1-2.5*duck)[:,None];x=voice+mus+fx
def out(f,y):subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',f],stdin=subprocess.PIPE).communicate(y.astype(np.float32).tobytes())
out('pre.wav',x);r=lambda y:[round(20*np.log10(np.sqrt((y[int(a*SR):int((a+1)*SR)]**2).mean())+1e-6)) for a in range(int(D))]
for n,y in(('voice',voice),('music',mus),('fx',fx)):print(n,r(y))
