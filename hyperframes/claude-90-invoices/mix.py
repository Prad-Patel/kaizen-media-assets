# Sound mix for the 90-invoices film. All times are film seconds; run beside a.mp3, music.mp3 and the effects.
import subprocess,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly
SR=48000;D=30.0;N=int(D*SR)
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
def k(t,a,b):return np.clip((t-a)/(b-a),0,1)
T=np.arange(N)/SR
# voice
SEG=[(0,2.667,.10),(3.632,6.06,2.95),(7.216,8.011,5.50),(9.111,9.749,6.40),(10.895,11.545,7.35),(11.92,13.014,8.10),(13.952,15.647,10.45),(16.443,17.12,12.45),(17.561,17.968,13.25),(18.41,18.942,13.80),(19.938,20.355,14.55),(21.152,22.605,15.10),(23.767,24.585,17.05),(25.427,27.111,18.15),(28.073,29.174,20.10),(29.79,30.243,21.42),(31.543,34.192,22.55),(34.999,37.72,25.75)]
v=load('a.mp3');voice=np.zeros((N,2))
for a,b,t in SEG:put(voice,fade(v[int(a*SR):int(b*SR)],.006,.03),t)
voice=filt(voice,'high',85);voice=voice+.35*filt(voice,'high',3200,1)
e=np.sqrt(np.convolve(voice.mean(1)**2,np.ones(int(.02*SR))/int(.02*SR),'same')+1e-12);lev=20*np.log10(e)
act=lev>lev.max()-30;ref=np.sqrt((voice[act]**2).mean());voice*=db(-17)/ref;lev=lev-20*np.log10(ref)-17
g=np.where(lev>-17,-(lev+17)*.45,0);g=np.convolve(g,np.ones(int(.03*SR))/int(.03*SR),'same');voice*=db(g)[:,None]*db(2)
# music: one track cut on its own bars. 0-10.02 from the top, one held breath, back in on the scanner, muffled for the hush, full again on 22.02, ends on a bar line so the loop is seamless
m=load('music.mp3');m=m-.44*filt(m,'low',170);m=m+.5*filt(m,'high',2500,1);mus=np.zeros((N,2))
c=lambda a,b:m[int(a*SR):int(b*SR)]
put(mus,fade(c(.0,10.02),.001,.05),0)
put(mus,fade(c(4.0,10.68),.002,.25),10.30)
put(mus,fade(c(15.98,24.0),.002,.004),22.0)
hush=np.zeros((N,2));put(hush,fade(filt(filt(m,'low',240),'low',240)[int(2.0*SR):int(6.4*SR)],.3,.25),16.95)
# muffled behind the chat screen, opening up as the message is typed
lo=filt(mus,'low',420);w=k(T,6.95,7.12)*(1-k(T,9.2,10.02));w=w[:,None];mus=mus*(1-w)+lo*w*1.25
duck=np.convolve((lev>-34).astype(float),np.ones(int(.18*SR))/int(.18*SR),'same');duck=np.clip(duck*1.6,0,1)
rms=np.sqrt((mus[:int(4*SR)]**2).mean());mus*=(db(-19)/rms)*db(-9*duck)[:,None];hush*=db(-27)/np.sqrt((hush[int(17.4*SR):int(20.5*SR)]**2).mean())
# effects
fx=np.zeros((N,2));S={}
for n in 'flutter flick slap whoosh riser boom click type pop fold'.split():
    x=load(n+'.mp3');S[n]=x/np.abs(x).max()
def s(n,a=0,b=None,r=1,hp=0):
    x=S[n][int(a*SR):None if b is None else int(b*SR)];x=rate(x,r);return fade(filt(x,'high',hp) if hp else x)
put(fx,s('flutter',.93,1.43),29.5,-9);put(fx,s('flutter',1.43,5.2),0,-9);put(fx,s('flick',0,1.6),.35,-16,.3)
put(fx,s('whoosh'),3.12-.89,-9)
slap=[.05,2.81,8.37];B=[4.72,5.46,6.12,6.34,6.5,6.62,6.73,6.83,6.92]
for i,t in enumerate(B):put(fx,s('slap',slap[i%3],slap[i%3]+(.7 if i<2 else .3),[1,.92,1.06,.98,1.1,.9,1.04,1.12,.86][i]),t-.01,[-4,-3,-6,-7,-7,-6,-6,-5,-3][i],[0,0,-.4,.4,-.3,.3,-.5,.5,0][i])
put(fx,s('whoosh',.25,1.5,1.2),7.05-.53,-13)
put(fx,s('type',.0,1.8),7.95,-13);put(fx,s('click',8.0,8.35),10.19,-4);put(fx,s('whoosh',0,None,1.1),10.36-.81,-6)
for i,t in enumerate(np.arange(10.6,12.0,.155)):put(fx,s('fold',0,None,1.15+.05*(i%4)),t,-19,[-.6,.5,-.2,.7][i%4])
for i,t in enumerate([12.45,13.22,13.78]):put(fx,s('pop',0,None,.9+.12*i),t,-8)
put(fx,s('whoosh',0,None,1.05),14.62-.85,-11)
for i in range(18):put(fx,s('fold',0,None,1+.02*i),14.75+i*.085,-17+i*.25,-.7+i*.08)
put(fx,s('slap',2.81,3.4,.8),16.72,-11)
put(fx,s('riser',.1,4.1),21.36-3.98,-10)
put(fx,s('boom'),21.46-.47,-1.5);put(fx,s('slap',.05,1.2,.75),21.45,-5)
put(fx,s('whoosh'),22.2-.89,-7);put(fx,s('boom',.3,None,1.15),22.0-.16,-8)
for i in range(12):put(fx,s('fold',0,None,.95+.05*i),23.6+i*.083,-15,.7-i*.12)
put(fx,s('pop',0,None,.8),24.63,-6);put(fx,s('whoosh',0,None,1.1),25.5-.81,-10)
put(fx,s('pop'),25.78,-8);put(fx,s('type',.3,.8),25.95,-14);put(fx,s('fold',0,None,.8),26.4,-10);put(fx,s('pop',0,None,.7),26.55,-9)
put(fx,s('whoosh',0,None,1.15),29.72-.77,-7)
fx*=db(1-2.5*duck)[:,None]
x=voice+mus+hush+fx
def w(f,y):
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',f],stdin=subprocess.PIPE);p.communicate(y.astype(np.float32).tobytes())
w('pre.wav',x)
for n,y in(('voice',voice),('music',mus+hush),('fx',fx)):w('st_'+n+'.wav',y);print(n,[round(20*np.log10(np.sqrt((y[int(a*SR):int((a+1)*SR)]**2).mean())+1e-6)) for a in range(30)])
