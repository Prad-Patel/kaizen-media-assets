"""Writes index.html (the 9:16 video) and cover.html (the 4:5 still) from the same artwork."""
import random
random.seed(24)
R, GOLD, TEAL, BLUE = '#E5383B', '#FFC857', '#34D3A6', '#2E7CF6'
FONT = '''@font-face{font-family:"Space Grotesk";font-weight:700;src:url("assets/fonts/space-grotesk-latin-700-normal.woff2") format("woff2")}
@font-face{font-family:"Kaizen Inter";font-weight:600;src:url("assets/fonts/inter-latin-600-normal.woff2") format("woff2")}'''
HAT = f'''<svg class="hat" viewBox="0 0 300 220"><path d="M40 165C60 60 130 10 205 22c40 8 62 42 66 92-26-26-44-32-60-28 22 26 36 50 40 79z" fill="{R}"/><path d="M150 150c4-50 24-82 58-66 22 26 38 52 43 81z" fill="#B3262B" opacity=".55"/><rect x="22" y="146" width="250" height="52" rx="26" fill="#fff"/><path d="M40 184q110 18 214 0" stroke="#D5E0F2" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="270" cy="124" r="27" fill="#fff"/><path d="M256 140q14 10 28-2" stroke="#D5E0F2" stroke-width="6" fill="none" stroke-linecap="round"/></svg>'''
# hat position per pose, as a fraction of the 900px pose image: centre x, brim y, tilt
POSE = {'idle': (.50, .205, -7), 'present': (.425, .20, -12), 'shrug': (.495, .21, -7), 'celebrate': (.495, .275, -7)}

def kai(p, size, extra='', id=None):
    x, y, r = POSE[p]
    return f'<div class="kai" id="kai-{id or p}" style="width:{size}px;height:{size}px;{extra}"><img src="assets/kai-{p}.png" alt=""><div class="hatbox" style="left:{x*100-21.5:.1f}%;top:{y*100-26.5:.1f}%;transform:rotate({r}deg)">{HAT}</div></div>'

def lights(w, y, n=11, sag=46):
    seg = w / (n - 1); d = f'M0 {y}'; bulbs = ''
    for i in range(n - 1):
        d += f' Q{(i+.5)*seg:.0f} {y+sag} {(i+1)*seg:.0f} {y}'
    for i in range(n - 1):
        c = [R, GOLD, TEAL, BLUE][i % 4]; x = (i + .5) * seg; yy = y + sag / 2
        bulbs += f'<g class="bulb b{i%2}"><circle cx="{x:.0f}" cy="{yy+27:.0f}" r="36" fill="{c}" opacity=".22"/><rect x="{x-8:.0f}" y="{yy-4:.0f}" width="16" height="14" rx="3" fill="#53698F"/><ellipse cx="{x:.0f}" cy="{yy+27:.0f}" rx="15" ry="21" fill="{c}"/></g>'
    return f'<path d="{d}" stroke="#53698F" stroke-width="5" fill="none"/>{bulbs}'

def street(w, base):
    """Row of snowy shops whose floor sits at y=base."""
    s, x, i = '', -20, 0
    while x < w:
        bw, bh = [250, 215, 280, 230, 260][i % 5], [330, 410, 290, 370, 320][i % 5]
        col = ['#1B3158', '#223C6B', '#182C50'][i % 3]; aw = [R, TEAL, BLUE, GOLD][i % 4]; y = base - bh
        s += f'<rect x="{x}" y="{y}" width="{bw}" height="{bh}" fill="{col}"/><path d="M{x-10} {y+16}q0-34 34-34h{bw-48}q34 0 34 34q-18 20-36 4q-20 22-44 2q-26 20-50 0q-22 18-{bw-170} -2q-14 10-26-4z" fill="#EAF0F9"/>'
        for r in range(max(1, (bh - 210) // 80)):
            for c in range(3):
                s += f'<rect class="win w{(i+r+c)%3}" x="{x+30+c*(bw-60)/3+6:.0f}" y="{y+48+r*80}" width="{(bw-60)/3-14:.0f}" height="50" rx="5" fill="{GOLD}"/>'
        s += f'<rect class="win w{i%3}" x="{x+22}" y="{base-128}" width="{bw-112}" height="100" rx="6" fill="#FFE0A0"/><rect x="{x+bw-76}" y="{base-128}" width="52" height="128" rx="6" fill="#0E1D38"/><circle cx="{x+bw-50}" cy="{base-88}" r="15" fill="none" stroke="{TEAL}" stroke-width="8"/>'
        n = 6; sw = (bw - 20) / n
        for k in range(n):
            s += f'<path d="M{x+10+k*sw:.1f} {base-162}h{sw:.1f}v26a{sw/2:.1f} {sw/2:.1f} 0 0 1-{sw:.1f} 0z" fill="{aw if k%2==0 else "#fff"}"/>'
        x += bw + 6; i += 1
    return s

def ground(w, y, h):
    return f'<path d="M0 {y+26}Q{w*.25:.0f} {y-26} {w*.55:.0f} {y+14}T{w} {y+4}V{h}H0z" fill="#EAF0F9"/><path d="M0 {y+110}Q{w*.35:.0f} {y+50} {w*.7:.0f} {y+104}T{w} {y+80}V{h}H0z" fill="#D3DFF1"/>'

def tree(x, y, k=1):
    t = f'<g transform="translate({x} {y}) scale({k})"><rect x="-22" y="-40" width="44" height="60" fill="#5B4636"/>'
    for j, (hw, top, bot) in enumerate([(170, -230, -30), (138, -340, -150), (100, -435, -260)]):
        t += f'<path d="M0 {top}L{hw} {bot}Q{hw*.5:.0f} {bot+26} 0 {bot+12}Q-{hw*.5:.0f} {bot+26} -{hw} {bot}z" fill="{["#0E8F6B","#13A57C","#1DBB8E"][j]}"/>'
    for i, (a, b) in enumerate([(-90, -62), (-20, -50), (62, -66), (-58, -168), (30, -160), (80, -176), (-32, -276), (34, -282), (0, -350), (0, -110)]):
        t += f'<circle class="bulb b{i%2}" cx="{a}" cy="{b}" r="13" fill="{[R,GOLD,BLUE,"#fff"][i%4]}"/>'
    return t + f'<image href="assets/kaizen-k.png" x="-52" y="-530" width="104" height="104"/></g>'

def gift(x, y, w, h, c, rib):
    return f'<g><rect x="{x}" y="{y-h}" width="{w}" height="{h}" rx="8" fill="{c}"/><rect x="{x-8}" y="{y-h-8}" width="{w+16}" height="34" rx="7" fill="{c}"/><rect x="{x+w/2-12}" y="{y-h-8}" width="24" height="{h+8}" fill="{rib}"/><path d="M{x+w/2} {y-h-8}c-60-54-74 6 0 0c74 6 60-54 0 0" fill="none" stroke="{rib}" stroke-width="13"/></g>'

def stars(w, h, n):
    return ''.join(f'<circle class="star s{i%3}" cx="{random.uniform(0,w):.0f}" cy="{random.uniform(0,h):.0f}" r="{random.uniform(1.6,3.8):.1f}" fill="#fff" opacity=".7"/>' for i in range(n))

SKY = 'background:radial-gradient(90% 55% at 78% 8%,#234a86 0,transparent 65%),linear-gradient(#0A1628 0,#132B52 62%,#234478 100%)'
CSS = f'''{FONT}
*{{margin:0;padding:0;box-sizing:border-box}} html,body{{overflow:hidden;background:#0A1628;font-family:"Kaizen Inter",sans-serif;color:#fff}}
.abs,svg.abs{{position:absolute;left:0;top:0}} .kai{{position:absolute}} .kai img{{width:100%;height:100%;display:block}} .hatbox{{position:absolute;width:43%;transform-origin:50% 90%}} .hat{{width:100%;display:block;overflow:visible}}
.big{{font-family:"Space Grotesk",sans-serif;font-weight:700;letter-spacing:-.025em;line-height:1.06}}'''

# ---------- video ----------
ST = [0.6, 8.61, 14.82, 22.25, 29.67]; TOTAL = 39.0
HALF = [3.54, 3.44, 3.60, 4.09, 2.76]
END = [8.35, 14.56, 21.99, 29.41, TOTAL]
LINES = [("'Twas the day before Christmas, and all through the land,", "the <i>out-of-office replies</i> were switched on, as planned."),
         ("The invoices, finally, were all <i>on their way</i>,", "and nobody <i>“circled back”</i> once the whole day."),
         ("The printer was jammed, but <i>nobody cared</i>.", "There was chocolate to eat, and some to be shared!"),
         ("So shut down that laptop. Go on, <i>close the lid</i>.", "Be proud of this year, and of all that you did."),]
props = {
 0: f'<div class="card" id="ooo" style="left:60px;top:915px;width:470px"><b>Out of office</b><span>Gone to find the mince pies. Back in January!</span></div>',
 1: ''.join(f'<svg class="env abs" id="env{i}" style="left:{90+i*88}px;top:{1180-i%2*60}px" width="170" height="120" viewBox="0 0 170 120"><path d="M30 40q-34-34-30 8q6 26 34 22zM140 40q34-34 30 8q-6 26-34 22z" fill="#fff" opacity=".85"/><rect x="26" y="22" width="118" height="80" rx="9" fill="#fff"/><path d="M30 28l55 40 55-40" fill="none" stroke="{BLUE}" stroke-width="7"/><circle cx="85" cy="78" r="20" fill="{TEAL}"/><text x="85" y="87" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="28" fill="#0A1628">£</text></svg>' for i in range(5))
    + '<div class="card" id="inbox" style="left:80px;top:915px;width:400px"><b>Inbox: 0</b><span>Nobody is circling back.</span></div>',
 2: f'''<svg class="abs" id="printer" style="left:40px;top:900px" width="420" height="400" viewBox="0 0 420 400"><g id="paper"><path d="M120 150l14-110 38 22 34-34 40 30 44-18 10 110z" fill="#fff"/><path d="M150 96l40 14 34-20 40 18" stroke="#9FB6DC" stroke-width="7" fill="none"/></g><rect x="40" y="140" width="340" height="170" rx="26" fill="#DCE6F5"/><rect x="40" y="140" width="340" height="60" rx="26" fill="#fff"/><rect x="92" y="236" width="236" height="22" rx="11" fill="#0A1628"/><circle id="led" cx="340" cy="172" r="13" fill="{R}"/><path d="M104 258h212l22 96H82z" fill="#B9C9E2"/></svg>
    <svg class="abs" id="choc" style="left:90px;top:1000px" width="380" height="250" viewBox="0 0 380 250"><rect x="14" y="70" width="352" height="160" rx="22" fill="{R}"/><rect x="34" y="90" width="312" height="120" rx="12" fill="#7E1A1E"/>''' + ''.join(f'<g class="ch"><rect x="{50+c*74}" y="{100+r*54}" width="56" height="42" rx="{[21,8,14,21][(c+r)%4]}" fill="{["#5B3420","#8A5230","#3E2113","#F3E3CF"][(c*2+r)%4]}"/></g>' for r in range(2) for c in range(4)) + f'<path d="M190 70c-70-66-96 8 0 0c96 8 70-66 0 0" fill="none" stroke="{GOLD}" stroke-width="13"/></svg>',
 3: f'''<div class="abs" id="lap" style="left:70px;top:930px;width:440px;height:350px"><div id="lid"><div id="scr"><span>48 tabs open</span></div></div><div id="base"></div></div><div class="big" id="zzz" style="position:absolute;left:220px;top:1010px;font-size:92px;color:{TEAL}"><span>z</span> <span>z</span> <span>z</span></div>''',
}
poem = ''
for i, (a, b) in enumerate(LINES):
    for k, l in enumerate((a, b)):
        poem += f'<div class="big poem" id="p{i}{k}">{l}</div>'
snow = ''.join(f'<i class="fl" id="f{i}" style="left:{random.uniform(-20,1090):.0f}px;width:{(s:=random.choice([8,10,13,17,22]))}px;height:{s}px;opacity:{random.uniform(.45,.95):.2f}"></i>' for i in range(80))
K = 'left:372px;top:775px'
# id, pose, start, end; the glum shrug turns happy when the chocolate arrives
KAIS = [('k0','idle',0,END[0]),('k1','present',ST[1]-.2,END[1]),('k2','shrug',ST[2]-.2,ST[2]+3.4),('k3','idle',ST[2]+3.4,END[2]),('k4','idle',ST[3]-.2,END[3]),('celebrate','celebrate',ST[4]-.2,TOTAL)]
kais = ''.join(kai(pose, 690, 'left:90px;top:850px', id) if id == 'celebrate' else kai(pose, 740, K, id) for id, pose, _, _ in KAIS)
js = f'''const tl=gsap.timeline({{paused:true}});const T={TOTAL};
// every tween is finite so the render can seek anywhere
document.querySelectorAll(".fl").forEach((el,i)=>{{const d=6+(i*37%50)/10,off=(i*61%100)/100*d,n=Math.ceil(T/d)+1;
 tl.fromTo(el,{{y:-60}},{{y:1990,duration:d,ease:"none",repeat:n}},0).fromTo(el,{{x:-18}},{{x:26+(i%4)*8,duration:1.6+(i%5)*.3,ease:"sine.inOut",yoyo:true,repeat:Math.ceil(T/1.6)}},0);
 el.style.top=(-off/d*2050)+"px";el.dataset.o=off;}});
tl.fromTo(".b0",{{opacity:1}},{{opacity:.35,duration:.6,ease:"sine.inOut",yoyo:true,repeat:{int(TOTAL/.6)}}},0);
tl.fromTo(".b1",{{opacity:.35}},{{opacity:1,duration:.6,ease:"sine.inOut",yoyo:true,repeat:{int(TOTAL/.6)}}},0);
tl.fromTo(".s0",{{opacity:.9}},{{opacity:.2,duration:1.3,yoyo:true,repeat:{int(TOTAL/1.3)}}},0);
const ST={ST},HALF={HALF},END={END},KAIS={[[k[0],k[2],k[3]] for k in KAIS]};
KAIS.forEach(([id,t,e],i)=>{{const k="#kai-"+id;
 if(i)tl.set(k,{{opacity:0}},0).set(k,{{opacity:1}},t).fromTo(k,{{scale:.72,rotation:i%2?-9:9}},{{scale:1,rotation:0,duration:.6,ease:"back.out(2.2)"}},t);
 if(e<T)tl.set(k,{{opacity:0}},e);
 tl.fromTo(k+" img, "+k+" .hatbox",{{y:0}},{{y:-22,duration:.8,ease:"sine.inOut",yoyo:true,repeat:Math.ceil((e-t)/.8)}},t);
 tl.fromTo(k+" .hat",{{rotation:-3}},{{rotation:4,duration:.4,transformOrigin:"50% 90%",ease:"sine.inOut",yoyo:true,repeat:Math.ceil((e-t)/.4)}},t);}});
for(let i=0;i<4;i++){{const a="#p"+i+"0",b="#p"+i+"1";
 if(i)tl.fromTo(a,{{opacity:0,y:36}},{{opacity:1,y:0,duration:.4,ease:"back.out(1.6)"}},ST[i]-.1);
 tl.fromTo(b,{{opacity:0,y:36}},{{opacity:1,y:0,duration:.4,ease:"back.out(1.6)"}},ST[i]+HALF[i]-.1);
 tl.to([a,b],{{opacity:0,y:-24,duration:.22,ease:"power2.in"}},END[i]-.22);}}
const pop=(e,t,o)=>tl.fromTo(e,{{opacity:0,scale:.4,rotation:-8}},{{opacity:1,scale:1,rotation:0,duration:.5,ease:"back.out(2)"}},t).to(e,{{opacity:0,duration:.2}},o);
pop("#ooo",ST[0]+HALF[0]+.1,END[0]-.2);
for(let i=0;i<5;i++)tl.fromTo("#env"+i,{{opacity:0,y:60,scale:.6}},{{opacity:1,y:0,scale:1,duration:.35,ease:"back.out(2)"}},ST[1]+i*.13).to("#env"+i,{{y:-1300,x:(i-2)*90,rotation:(i-2)*9,duration:1.5,ease:"power2.in"}},ST[1]+1.3+i*.16).set("#env"+i,{{opacity:0}},ST[1]+3.5);
pop("#inbox",ST[1]+HALF[1],END[1]-.2);
pop("#printer",ST[2],ST[2]+3.35);tl.fromTo("#printer",{{x:-5}},{{x:5,duration:.06,yoyo:true,repeat:33,ease:"none"}},ST[2]+.7).fromTo("#paper",{{y:70}},{{y:0,duration:.5,ease:"elastic.out(1,.5)"}},ST[2]+.6);
pop("#choc",ST[2]+3.5,END[2]-.2);[1,6,3].forEach((n,i)=>tl.to("#choc .ch:nth-of-type("+(n+1)+")",{{y:-120,opacity:0,duration:.4,ease:"power2.in"}},ST[2]+5.0+i*.45));
tl.fromTo("#lap",{{opacity:0,y:60}},{{opacity:1,y:0,duration:.4,ease:"back.out(1.6)"}},ST[3]-.05).fromTo("#lid",{{scaleY:1}},{{scaleY:.05,duration:.45,ease:"bounce.out"}},ST[3]+2.7).to("#scr",{{opacity:0,duration:.1}},ST[3]+2.75).to("#lap",{{opacity:0,duration:.2}},END[3]-.2);
document.querySelectorAll("#zzz span").forEach((e,i)=>tl.fromTo(e,{{opacity:0,y:70}},{{opacity:1,y:-i*46,duration:.6,ease:"back.out(2)"}},ST[3]+3.6+i*.4).to(e,{{opacity:0,duration:.2}},END[3]-.2));
const F=ST[4];
tl.fromTo("#fin1",{{opacity:0,y:30}},{{opacity:1,y:0,duration:.4,ease:"power3.out"}},F-.1).fromTo(["#fin2","#fin3"],{{opacity:0,scale:.3}},{{opacity:1,scale:1,duration:.7,stagger:.14,ease:"elastic.out(1,.55)"}},F+HALF[4]-.12)
 .fromTo("#fin4",{{opacity:0,y:20}},{{opacity:1,y:0,duration:.4}},F+4.1).fromTo("#finale",{{y:1000}},{{y:0,duration:.8,ease:"back.out(1.3)"}},F-.1)
 .fromTo("#brand",{{opacity:0}},{{opacity:1,duration:.4}},F+.5).to("#kai-celebrate",{{y:-54,duration:.22,ease:"power2.out",yoyo:true,repeat:5}},F+HALF[4]);
document.querySelectorAll(".cf").forEach((e,i)=>{{const a=i*2.399,r=260+(i*53%420);tl.fromTo(e,{{opacity:0,x:0,y:0,scale:.4}},{{opacity:1,scale:1,x:Math.cos(a)*r,y:Math.sin(a)*r*.8-120,rotation:i*70,duration:.7,ease:"power3.out"}},F+HALF[4]).to(e,{{y:"+=520",rotation:"+=240",opacity:0,duration:2.6,ease:"power1.in"}},F+HALF[4]+.7);}});
window.__timelines=window.__timelines||{{}};window.__timelines["main"]=tl;'''
conf = ''.join(f'<i class="cf" style="background:{[R,GOLD,TEAL,BLUE,"#fff"][i%5]};width:{[14,20,12][i%3]}px;height:{[24,14,12][i%3]}px;border-radius:{[3,3,6][i%3]}px"></i>' for i in range(46))
html = f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>{CSS}
html,body{{width:1080px;height:1920px}} #root{{position:relative;width:1080px;height:1920px;overflow:hidden;{SKY}}}
.poem{{position:absolute;left:80px;width:850px;font-size:74px;text-wrap:balance}} .poem[id$="0"]{{top:300px}} .poem[id$="1"]{{top:560px}} .poem i,#fin1 i{{font-style:normal;color:{TEAL}}}
.fl{{position:absolute;border-radius:50%;background:#fff}} .cf{{position:absolute;left:450px;top:900px;opacity:0}}
.card{{position:absolute;background:#fff;color:#0A1628;border-radius:26px;padding:26px 32px;font-size:34px;line-height:1.35;opacity:0}} .card b{{display:block;font-family:"Space Grotesk";font-size:44px;color:#1F63D6}} .card span{{display:block}}
.env,#printer,#choc,#lap,#zzz span{{opacity:0}} #zzz span{{display:inline-block}}
#lid{{position:absolute;left:40px;bottom:36px;width:360px;height:250px;background:#C9D6EA;border-radius:18px 18px 0 0;transform-origin:50% 100%}} #scr{{position:absolute;inset:14px;background:#0A1628;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:38px;color:#fff}} #base{{position:absolute;left:0;bottom:8px;width:440px;height:30px;border-radius:6px 6px 18px 18px;background:#EAF0F9}}
#fin1,#fin2,#fin3,#fin4{{position:absolute;left:80px;width:850px;opacity:0;transform-origin:0 50%}} #fin1{{top:290px;font-size:58px}} #fin2{{top:425px;font-size:158px;color:#fff}} #fin3{{top:580px;font-size:158px;color:{GOLD}}} #fin4{{top:760px;font-size:42px;color:#CFDCF2}}
#brand{{position:absolute;left:80px;top:1690px;display:flex;align-items:center;gap:22px;font-size:38px;color:#0A1628;opacity:0}} #brand img{{height:76px}}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
<svg class="abs" width="1080" height="1920">{stars(1080,1100,70)}<circle cx="880" cy="235" r="66" fill="#FFF3D1"/><circle cx="852" cy="220" r="58" fill="#1f4179"/>{street(1080,1560)}{ground(1080,1545,1920)}</svg>
<svg class="abs" width="1080" height="260">{lights(1080,70)}</svg>
<svg class="abs" id="finale" width="1080" height="1920">{tree(850,1600,1.12)}{gift(560,1640,130,110,BLUE,'#fff')}{gift(690,1660,100,86,R,GOLD)}{gift(930,1670,110,96,TEAL,'#0A1628')}</svg>
{snow}{poem}{''.join(props.values())}{kais}
<div class="big" id="fin1">And from all of us here<br>at <i>Kaizen AI</i>...</div><div class="big" id="fin2">Merry</div><div class="big" id="fin3">Christmas!</div><div id="fin4">Now go and eat that last mince pie.</div>
{conf}
<div id="brand"><img src="assets/kaizen-k.png" alt="Kaizen"><span>kaizenaiconsulting.com</span></div>
<!-- Narration: Archer Conversational, eleven_v3 (n8n 56336 to 56340); bed from make_audio.py -->
<audio id="vo" class="clip" src="assets/voice/mix.mp3" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-volume="1"></audio>
</div><script>window.__timelines=window.__timelines||{{}};{js}</script></body></html>'''
open('index.html', 'w').write(html)

random.seed(7)
flakes = ''.join(f'<circle cx="{random.uniform(0,1080):.0f}" cy="{random.uniform(150,1300):.0f}" r="{random.uniform(3,10):.1f}" fill="#fff" opacity="{random.uniform(.4,.9):.2f}"/>' for _ in range(70))
cover = f'''<!doctype html><html><head><meta charset="UTF-8"><style>{CSS} body{{width:1080px;height:1350px;position:relative;{SKY}}}</style></head><body>
<svg class="abs" width="1080" height="1350">{stars(1080,800,60)}{street(1080,1110)}{ground(1080,1095,1350)}{lights(1080,40)}{tree(860,1170,1.15)}{gift(560,1190,130,110,BLUE,'#fff')}{gift(690,1215,100,86,R,GOLD)}{gift(935,1225,110,96,TEAL,'#0A1628')}</svg>
<svg class="abs" width="1080" height="1350">{flakes}</svg>{kai('celebrate',640,'left:20px;top:575px')}
<div class="big" style="position:absolute;left:64px;top:170px;font-size:150px">Merry<br><span style="color:{GOLD}">Christmas!</span></div>
<div style="position:absolute;left:68px;top:508px;font-size:40px;color:#DCE7F8">from all of us at Kaizen</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:86px;background:#0A1628;display:flex;align-items:center;justify-content:space-between;padding:0 58px;font-size:30px;color:#CFDCF2"><img src="assets/kaizen-k.png" style="height:44px"><span>kaizenaiconsulting.com</span></div></body></html>'''
open('cover.html', 'w').write(cover)
