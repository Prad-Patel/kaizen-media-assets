# Sound mix for the "what have I missed" tax film. All times are film seconds; run beside b.mp3, music.mp3 and the effects.
import subprocess,numpy as np
from scipy.signal import butter,sosfilt
SR=48000;D=46.0;N=int(D*SR)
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
# voice, 1.04x faster than recorded
K=1.04
SEG=[(.07,2.03,.10),(2.32,3.64,2.45),(4.49,6.95,4.10),(7.16,9.90,6.55),(10.06,10.77,9.28),(10.97,12.32,10.06),(13.26,14.06,11.65),(14.61,15.47,12.55),(15.82,17.27,13.52),(18.55,19.80,16.30),(19.82,21.06,19.75),(22.02,23.61,21.30),(24.34,25.17,23.50),(26.03,27.57,25.50),(28.38,30.39,27.50),(31.34,33.95,30.10),(34.80,35.40,32.95),(35.94,37.96,33.65),(39.01,41.03,36.00),(41.47,42.51,38.05),(43.30,45.73,39.35),(46.65,47.41,42.20),(47.62,48.66,43.03)]
subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-i','b.mp3','-af',f'atempo={K}','-c:a','pcm_f32le','v.wav'],check=True);v=load('v.wav');voice=np.zeros((N,2))
for a,b,t in SEG:put(voice,fade(v[int(a/K*SR):int(b/K*SR)],.006,.03),t)
voice=filt(voice,'high',85);voice=voice+.35*filt(voice,'high',3200,1)
box=lambda x,s:np.convolve(x,np.ones(int(s*SR))/int(s*SR),'same')
lev=20*np.log10(np.sqrt(box(voice.mean(1)**2,.02)+1e-12));act=lev>lev.max()-30;ref=np.sqrt((voice[act]**2).mean());voice*=db(-17)/ref;lev=lev-20*np.log10(ref)-17
g=box(np.where(lev>-17,-(lev+17)*.45,0),.03);voice*=db(g)[:,None]*db(2)
# music: its own build and drop land on 16.03. The hook borrows four seconds from the full section, two bars that also lead back into the loop
m=load('music.mp3');m=m-.4*filt(m,'low',170);m=m+.5*filt(m,'high',2500,1);mus=np.zeros((N,2));c=lambda a,b:m[int(a*SR):int(b*SR)]
put(mus,fade(c(38.03,42.03),.002,.03),0);put(mus,fade(c(4.03,46.03),.01,.004),4.0);mus*=db(ramp([(0,0),(3.99,0),(4.0,8),(15.95,9.5),(16.0,0),(46,0)]))[:,None]
w=ramp([(0,0),(35.9,0),(36.05,1),(39.9,1),(40.02,0),(46,0)])[:,None];mus=mus*(1-w)+filt(filt(mus,'low',300),'low',300)*w*.8
duck=np.clip(box((lev>-34).astype(float),.18)*1.6,0,1);rms=np.sqrt((mus[int(18*SR):int(19*SR)]**2).mean());mus*=(db(-19.5)/rms)*db(-9*duck)[:,None]
# effects
fx=np.zeros((N,2));S={}
for n in 'flutter whoosh riser boom type click pop car print till slot slam tiles'.split():
    x=load(n+'.mp3');S[n]=x/np.abs(x).max()
def s(n,a=0,b=None,r=1,hp=0):
    x=rate(S[n][int(a*SR):None if b is None else int(b*SR)],r);return fade(filt(x,'high',hp) if hp else x)
put(fx,s('flutter',.2,.55),45.65,-8);put(fx,s('flutter',.55,4.2),0,-10)
for i in range(3):put(fx,s('tiles',.02,.5,.8+.1*i),2.42+i*.07,-7,-.3+.3*i)
put(fx,s('whoosh'),3.85-.86,-9);put(fx,s('slam',1.97,3.0,.8),4.45,-10);put(fx,s('whoosh',0,None,1.2),6.95-.72,-14)
for i,t in enumerate([7.8,8.8,9.62,10.6]):put(fx,s('whoosh',.2,1.2,1.35),t-.55,-15,[-.5,.5,-.5,.5][i]);put(fx,s('slot',.05,.6,.92+.07*i),t-.02,-2);put(fx,s('pop',0,None,.85+.12*i),t+.03,-9)
put(fx,s('flutter',.4,1.6,1.3),7.75,-9)
put(fx,s('whoosh',.25,1.5,1.2),11.2-.5,-15);put(fx,s('type',.2,3.2),11.5,-13);put(fx,s('click',8.0,8.35),15.29,-3)
put(fx,s('riser',0,2.75),16.03-2.62,-11);put(fx,s('whoosh',0,None,1.1),15.72-.78,-7);put(fx,s('boom'),16.03-.47,-2)
for i in range(16):put(fx,s('tiles',[.9,1.81,2.76][i%3],[1.2,2.1,3.05][i%3],1.1+.04*i),16.02+i*.055,-10+(i%2)*-2,-.7+i*.09)
put(fx,s('whoosh'),17.35-.86,-7);put(fx,s('boom',.3,None,1.3),17.2-.15,-12)
put(fx,s('car',.6,2.9,1.05),18.75-1.0,-3);put(fx,s('whoosh',0,None,1.05),19.4-.82,-6)
put(fx,s('print',.05,2.6,1.6),19.75,-9);put(fx,s('slam',1.97,3.0,1.0),20.62,-10)
for i,t in enumerate([21.3,23.45,25.45,27.45]):put(fx,s('print',.1,.75,1.25),t-.32,-13);put(fx,s('pop',0,None,.8+.1*i),t+.16,-6);put(fx,s('till',.2,1.4,1.0+.04*i),t+.28,-15);put(fx,s('tiles',.02,.4,1.0),t+.6,-10)
put(fx,s('print',.1,.9,1.2),29.75,-12);put(fx,s('till'),30.2-.3,-4);put(fx,s('boom',.3,None,1.1),30.2-.15,-8)
put(fx,s('print',.1,.9,1.2),32.65,-12);put(fx,s('tiles',.02,.4,.8),33.7,-9)
put(fx,s('boom'),38.1-.47,-1);put(fx,s('slam',1.97,3.6,.85),38.09,-1)
put(fx,s('whoosh'),40.0-.86,-6)
for i in range(4):put(fx,s('tiles',.02,.4,.95+.08*i),40.22+i*.08,-8,-.3+.2*i)
put(fx,s('whoosh',0,None,.95),41.95-.9,-6);put(fx,s('boom',.3,None,1.2),42.35-.15,-10);put(fx,s('pop'),42.1,-8);put(fx,s('type',.5,.95),42.35,-13);put(fx,s('click',10.0,10.3),44.6,-7)
put(fx,s('whoosh',0,None,1.15),45.5-.75,-7)
fx*=db(1-2.5*duck)[:,None];x=voice+mus+fx
def out(f,y):subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',f],stdin=subprocess.PIPE).communicate(y.astype(np.float32).tobytes())
out('pre.wav',x);r=lambda y:[round(20*np.log10(np.sqrt((y[int(a*SR):int((a+1)*SR)]**2).mean())+1e-6)) for a in range(int(D))]
for n,y in(('voice',voice),('music',mus),('fx',fx)):print(n,r(y))
