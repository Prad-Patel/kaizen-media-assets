// A film that takes Monday's film apart. Screen, studio, a tower of its 1,380 real frames, then a bakery advert Claude made from one prompt.
// Everything is a pure function of t (seconds). Footage comes from seq/ (see ingredients.js), loaded by prepare(t) before each frame is drawn.
import * as T from './lib/three.module.min.js';
import TM from './timing.js';
const W = 1080, H = 1920, NAVY = '#0A1628', TEAL = '#34D3A6', RED = '#FF4D55', BLUE = '#2673F2', ORANGE = '#E8731A';
export const B = { pull: 1.5, noCam: 2.3, noStu: 3.2, noCar: 5.45, tag: 7.5, page: 9.9, wire: 11.45, city: 12.95, road: 13.7, plate: 14.45, burst: 15.9, tower: 17.2, dive: 19.0, play: 21.0, edit: 23.1, green: 26.75, price: 27.75, newp: 28.7, txt: 29.6, flip: 32.0, chat: 34.6, type0: 34.95, type1: 37.1, click: 37.45, open: 37.85, rec: 40.2, ad: 42.35, bars: 43.3, ai: 46.15, cta: 47.0, word: 47.75, lens: 50.08, end: 50.5 };
const N = 1380, CLIP = 130, PRE = 14;

export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const hash = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
export const E = { io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, out: k => 1 - (1 - k) ** 4, in: k => k * k * k, lin: k => k, sm: k => k * k * (3 - 2 * k), back: k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2 };
export const p = (t, a, b, e = E.io) => e(cl((t - a) / (b - a)));
const track = keys => t => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, va] = keys[i - 1], [b, vb, e] = keys[i], k = (e || E.io)((t - a) / (b - a)); return va.map((v, j) => mix(v, vb[j], k)); } return keys.at(-1)[1]; };
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, 'YXZ'));

const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = c => { const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 8; return x; };
const text = (x, s, px, py, f, col, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(s, px, py); };
const plate = (s, bg, fg, w = 1240, h = 290, px = 158) => cv(w, h, x => { x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, 44); x.fill(); text(x, s, w / 2, h / 2 + px * .36, `700 ${px}px SG`, fg, 'center'); });
const typ = (s, px, col, w, h) => cv(w, h, x => { x.textBaseline = 'middle'; text(x, s, w / 2, h / 2, `700 ${px}px SG`, col, 'center'); });
const lam = (c, o = {}) => new T.MeshLambertMaterial({ color: c, ...o }), bas = c => new T.MeshBasicMaterial({ color: c });
const box = (w, h, d, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; }, cyl = (r, h, m, r2 = r) => { const o = new T.Mesh(new T.CylinderGeometry(r, r2, h, 36), m); o.castShadow = true; return o; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
function slab(c, w, h, front, side, n = 16, d = .4) { const g = new T.Group(), map = tex(c); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, alphaTest: .5, color: i === n - 1 ? front : side })); m.position.z = i * d / n; g.add(m); } return g; }
const rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
const ex = (w, h, d, r, m) => { const g = new T.ExtrudeGeometry(rr(w, h, r), { depth: d, bevelSize: .03, bevelThickness: .04, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -d / 2); const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };

// ---------- footage ----------
const vsh = 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const glass = (w, h, r) => new T.Mesh(new T.PlaneGeometry(w, h), new T.ShaderMaterial({ vertexShader: vsh, uniforms: { a: { value: null }, b: { value: null }, s: { value: 0 }, r: { value: r }, sz: { value: new T.Vector2(w, h) }, fl: { value: 0 }, g: { value: 1 } }, fragmentShader: `varying vec2 v; uniform sampler2D a,b; uniform float s,r,fl,g; uniform vec2 sz;
  void main(){ vec2 q=abs(v-.5)*sz-sz*.5+r; if(length(max(q,0.))>r) discard; float y=1.-v.y, e=s*1.06-.03; vec3 c=mix(texture2D(a,v).rgb,texture2D(b,v).rgb*g,step(y,e)); if(s>0.&&s<1.) c+=vec3(.25,1.,.75)*exp(-abs(y-e)*90.)*1.6; gl_FragColor=vec4(c+fl,1.); }` }));
const cache = new Map(), pad = (n, k = 3) => String(n).padStart(k, '0');
async function img(u) { if (!cache.has(u)) { const i = new Image(); i.src = u; await i.decode(); const x = new T.Texture(i); x.colorSpace = T.SRGBColorSpace; x.generateMipmaps = true; x.minFilter = T.LinearMipmapLinearFilter; x.anisotropy = 4; x.needsUpdate = true; cache.set(u, x); if (cache.size > 14) { const k = cache.keys().next().value; cache.get(k).dispose(); cache.delete(k); } } return cache.get(u); }
const clip = t => Math.floor((t - (t >= B.lens - .05 ? B.end - PRE / 30 : -PRE / 30)) * 30 + .001) % CLIP;
export async function prepare(t) {
  const u = scr.glass.material.uniforms, i = pad(cl(clip(t), 0, CLIP - 1)); let a = `seq/chase/${i}.jpg`, b = `seq/wire/${i}.jpg`;
  if (t > B.play && t < B.edit - .35) a = `seq/film/${pad(1 + Math.floor(45.9 * p(t, B.play + .1, B.edit - .5, E.lin)), 2)}.jpg`;
  else if (t > B.edit - .4 && t < B.price) b = `seq/green/${i}.jpg`;
  else if (t >= B.price && t < B.chat) { const k = pad(140 + Math.floor((t - B.price) * 20)%50); a = `seq/ad/${k}.jpg`; b = `seq/ad2/${k}.jpg`; }
  u.a.value = await img(a); u.b.value = await img(b); if (t > B.chat) phone.glass.material.uniforms.a.value = phone.glass.material.uniforms.b.value = await img(`seq/ad/${pad(cl(Math.floor((t - B.open) * 30 * 1.5), 0, 269))}.jpg`);
}

// ---------- scene ----------
let R, S, C, ground, shade, key, hemi, acc, scr, phone, hook = [], cam3, lamps = [], carG, bits, tower, rowA = [], rowB = [], bars = [], logo, tagS, playS, HK;
const SY = 4.6;
export async function init(canvas) {
  await Promise.all(['700 40px SG', '600 40px IN', '800 40px IN'].map(f => document.fonts.load(f)));
  R = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true }); R.setSize(W, H, false); R.setPixelRatio(1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NoToneMapping;
  S = new T.Scene(); C = new T.PerspectiveCamera(40, W / H, .05, 900); S.background = new T.Color(NAVY); S.fog = new T.Fog(NAVY, 60, 160);
  hemi = new T.HemisphereLight('#ffffff', '#8fb0ee', 1.7); key = new T.DirectionalLight('#fff2df', 2.0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0008; key.shadow.normalBias = .03; key.shadow.radius = 4; S.add(hemi, key, key.target);
  ground = new T.Mesh(new T.PlaneGeometry(1600, 1600), bas(NAVY)); ground.rotation.x = -Math.PI / 2; ground.position.y = -.01; shade = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.ShadowMaterial({ color: '#01040C', opacity: .5 })); shade.rotation.x = -Math.PI / 2; shade.receiveShadow = true; S.add(ground, shade);
  HK = new T.Group(); S.add(HK); HK.matrixAutoUpdate = false;
  // the screen
  scr = new T.Group(); scr.glass = glass(4.5, 8, .16); scr.glass.position.z = .2; const body = ex(4.62, 8.12, .2, .2, lam('#1B2C4D')); scr.bar = new T.Group(); { const o = ex(4.62, .78, .2, .2, lam('#F2F5FA')), f = new T.Mesh(new T.PlaneGeometry(4.5, .7), new T.MeshBasicMaterial({ transparent: true, map: tex(cv(1350, 210, (x, w, h) => { ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(80 + i * 74, 105, 25, 0, 7); x.fill(); }); x.fillStyle = '#DDE4EE'; x.beginPath(); x.roundRect(300, 36, 990, 138, 69); x.fill(); text(x, 'mondays-video.html', 350, 131, '600 76px IN', NAVY); })) })); f.position.z = .16; scr.bar.add(o, f); } scr.add(body, scr.glass, scr.bar); HK.add(scr);
  tagS = slab(plate('MONDAY 4 JAN', RED, '#fff', 1240), 3.3, .772, '#ffffff', '#B32F38', 8, .16); S.add(tagS);
  // hook lettering, in front of the screen
  [[slab(plate('NOBODY', '#FFD84D', NAVY, 860), 2.3, .776, '#ffffff', '#B78E10', 8, .14), 2.32], [slab(typ('filmed this', 250, '#fff', 1500, 330), 3.25, .715, '#ffffff', '#0A1A3A', 16, .22), 1.5]].forEach(([o, y]) => { o.userData.y = y; hook.push(o); HK.add(o); });
  // the studio that was never there
  const dk = lam('#2B3D63'), md = lam('#51679A'), lt = lam('#C9D5EC');
  cam3 = new T.Group(); { const head = new T.Group(); head.add(at(box(1.0, .8, 1.3, dk), 0, 0, 0)); for (const [y, z, r] of [[.86, .42, .5], [.78, -.5, .42]]) { const c = cyl(r, .26, md); c.rotation.z = Math.PI / 2; head.add(at(c, 0, y, z)); const d = cyl(r * .35, .3, lt); d.rotation.z = Math.PI / 2; head.add(at(d, 0, y, z)); } const l = cyl(.3, .7, lt, .22); l.rotation.x = -Math.PI / 2; head.add(at(l, 0, 0, -.95)); head.add(at(box(.16, .16, .05, bas(RED)), .25, .2, .66)); head.position.y = 2.3; cam3.add(head); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, g = cyl(.055, 2.1, lt); g.position.set(Math.cos(a) * .42, .98, Math.sin(a) * .42); g.quaternion.setFromUnitVectors(V(0, 1, 0), V(-Math.cos(a) * .84, 1.95, -Math.sin(a) * .84).normalize()); cam3.add(g); } } S.add(cam3);
  for (const s of [-1, 1]) { const g = new T.Group(); g.add(at(cyl(.07, 5.2, lt), 0, 2.6, 0), at(cyl(.55, .1, dk), 0, .05, 0)); const h = new T.Group(); h.add(box(1.15, .95, .55, dk), at(new T.Mesh(new T.PlaneGeometry(1.0, .8), bas('#FFF1C9')), 0, 0, .29)); h.position.y = 5.3; h.rotation.set(.35, -s * .55, 0); g.add(h); g.userData.s = s; lamps.push(g); S.add(g); }
  carG = new T.Group(); { const paint = new T.MeshPhongMaterial({ color: RED, shininess: 80, specular: '#ffb3b7' }), sh = (w, h, d, r, m) => { const o = ex(w, h, d, r, m); o.geometry.translate(0, h / 2, 0); return o; }; carG.add(at(sh(.82, .34, 1.7, .1, paint), 0, .16, 0), at(sh(.7, .32, .85, .12, lam('#13294D')), 0, .48, .1), at(sh(.66, .06, .72, .03, paint), 0, .79, .1)); for (const [x, z] of [[-.42, -.55], [.42, -.55], [-.42, .55], [.42, .55]]) { const w = cyl(.19, .16, lam('#05090F')); w.rotation.z = Math.PI / 2; carG.add(at(w, x, .19, z)); } for (const x of [-.27, .27]) carG.add(at(new T.Mesh(new T.PlaneGeometry(.18, .1), bas('#FFD9DB')), x, .38, .9)); carG.add(at(new T.Mesh(new T.PlaneGeometry(.34, .1), new T.MeshBasicMaterial({ map: tex(cv(340, 100, x => { x.fillStyle = '#FFD84D'; x.fillRect(0, 0, 340, 100); text(x, 'MAYA 1', 170, 78, '700 78px SG', NAVY, 'center'); })) })), 0, .26, .905)); } S.add(carG);
  bits = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), lam('#ffffff'), 72); bits.frustumCulled = false; S.add(bits); for (let i = 0; i < 72; i++) bits.setColorAt(i, new T.Color([['#C9D5EC', '#51679A'], ['#FFF1C9', '#51679A'], [RED, '#FF9CA1']][Math.floor(i / 24)][i % 2]));
  // every frame of Monday's film
  { const g = new T.PlaneGeometry(.7, 1.244); g.setAttribute('ix', new T.InstancedBufferAttribute(Float32Array.from({ length: N }, (_, i) => i), 1)); const im = new Image(); im.src = 'seq/atlas.jpg'; await im.decode(); const x = new T.Texture(im); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 4; x.needsUpdate = true;
    tower = new T.InstancedMesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { a: { value: x } }, vertexShader: 'attribute float ix; varying vec2 v,o; void main(){ v=uv; o=vec2(mod(ix,40.),34.-floor(ix/40.)); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v,o; uniform sampler2D a; void main(){ vec2 e=min(v,1.-v)*vec2(.7,1.244); vec3 c=texture2D(a,(o+clamp(v,.01,.99))/vec2(40.,35.)).rgb; gl_FragColor=vec4(min(e.x,e.y)<.022?vec3(.92):c*(gl_FrontFacing?1.:.25),1.); }' }), N); tower.frustumCulled = false; S.add(tower); }
  // the lesson
  const row = (o, y, l) => { o.userData.y = y; l.push(o); S.add(o); };
  row(slab(plate("DON'T ASK AI", NAVY, '#fff'), 4.3, 1.006, '#ffffff', '#04080F', 8, .16), 1.5, rowA); row(slab(typ('for a', 190, '#fff', 1100, 250), 4.4, 1.0, '#ffffff', '#A3232B', 10, .2), .45, rowA); row(slab(typ('video', 330, '#fff', 1300, 440), 5.0, 1.692, '#ffffff', '#A3232B', 18, .44), -.72, rowA);
  row(slab(plate('ASK FOR A', NAVY, '#fff', 1000), 3.5, 1.015, '#ffffff', '#04080F', 8, .16), 1.5, rowB); row(slab(typ('web page', 270, '#fff', 1500, 380), 5.3, 1.343, '#ffffff', '#0A6B50', 18, .44), .34, rowB); row(slab(typ('that moves', 190, '#fff', 1300, 260), 5.0, 1.0, '#ffffff', '#0A6B50', 12, .3), -.75, rowB);
  // the phone, the voice, the sign-off
  phone = new T.Group(); phone.glass = glass(4.2, 7.467, .42); phone.glass.position.z = .24; phone.add(ex(4.5, 7.8, .34, .6, lam('#14213B')), phone.glass); S.add(phone); playS = slab(cv(500, 500, x => { x.fillStyle = '#fff'; x.beginPath(); x.arc(250, 250, 240, 0, 7); x.fill(); x.fillStyle = ORANGE; x.beginPath(); x.moveTo(190, 140); x.lineTo(370, 250); x.lineTo(190, 360); x.fill(); }), 1.9, 1.9, '#ffffff', '#A84A08', 10, .24); S.add(playS);
  for (let i = 0; i < 25; i++) { const o = ex(.13, 1, .16, .06, lam('#ffffff')); o.castShadow = false; bars.push(o); S.add(o); }
  { const im = new Image(); im.src = 'assets/logo.png'; await im.decode(); const c = cv(im.width, im.height, x => { x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, im.width, im.height); }); logo = slab(c, 3.5 * im.width / im.height, 3.5, '#ffffff', '#A9C4F5', 18, .5); S.add(logo); }
  // accumulation: motion blur and anti-aliasing come from averaging sub-frames (as in tax-missed)
  const o = { type: T.HalfFloatType, depthBuffer: false }, q = new T.Mesh(new T.PlaneGeometry(2, 2)), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new T.Scene(); sc.add(q); q.frustumCulled = false; const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  acc = { rt: new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType }), sum: new T.WebGLRenderTarget(W, H, o), q, cam, sc,
    add: new T.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;uniform sampler2D a;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(a,v).rgb,vec3(3.))*w,1.);}', uniforms: { a: { value: null }, w: { value: 1 } }, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, depthWrite: false }),
    out: new T.ShaderMaterial({ vertexShader: vs, uniforms: { a: { value: null }, t: { value: 0 } }, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 v;uniform sampler2D a;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t*3.1)*43758.5453);}
      void main(){vec3 c=texture2D(a,v).rgb; vec2 d=(v-vec2(.5,.55))*vec2(.9,1.); c*=1.-.22*smoothstep(.25,.85,length(d)); c=c/(1.+max(vec3(0.),c-.92)*.7); c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h(gl_FragCoord.xy)-.5)*.016; gl_FragColor=vec4(c,1.);}` }) };
}

// ---------- camera ----------
const TX = 60, VX = 120, LX = 180, TZ = -14; // the lesson, the voice and the logo each sit on their own spot along x
const cp = track([[0, [0, SY, 10.3]], [B.pull, [0, SY, 9.7], E.lin], [B.noCam + .05, [1.7, 5.0, 19.5], E.io], [B.noCar + .5, [-1.3, 4.6, 18.4], E.sm], [B.tag - .2, [-2.6, 4.9, 16.2], E.io], [B.wire - .5, [2.2, 4.9, 15.2], E.sm], [B.wire + .3, [0, 4.0, 13.2], E.io], [B.burst - .05, [.3, 4.0, 12.5], E.lin], [B.tower + .3, [-9, 14, 34], E.io], [B.dive - .1, [6, 17, 37], E.sm], [B.dive + .75, [-4, 21, 1.5], E.io], [B.play - .25, [2.5, 11, 1.5], E.sm], [B.play + .6, [0, 4.5, 15.5], E.io], [B.edit - .2, [.3, 4.4, 15], E.lin], [B.edit + .5, [-.6, 3.8, 17], E.io], [B.txt - .15, [.7, 3.8, 16], E.lin]]);
const cq = track([[0, [0, SY, 0]], [B.pull, [0, SY, 0]], [B.noCam + .05, [0, 3.5, 1], E.io], [B.noCar + .5, [0, 3.5, 1]], [B.tag - .2, [0, 4.5, 0], E.io], [B.wire - .5, [0, 4.5, 0]], [B.wire + .3, [0, 3.7, 0], E.io], [B.burst - .05, [0, 3.7, 0]], [B.tower + .3, [0, 17.5, TZ], E.io], [B.dive - .1, [0, 18, TZ]], [B.dive + .75, [.5, 20.5, TZ], E.io], [B.play - .25, [0, 11, TZ], E.sm], [B.play + .6, [0, 4.3, 0], E.io], [B.edit - .2, [0, 4.3, 0]], [B.edit + .5, [0, 3.35, 0], E.io], [B.txt - .15, [0, 3.35, 0]]]);
const cp2 = track([[B.txt - .15, [TX - 6, SY + 1, 17]], [B.txt + .5, [TX - .4, SY - .3, 13.2], E.out], [B.chat + .3, [TX + .5, SY - .3, 12.4], E.lin]]), cp3 = track([[B.open, [-3.4, 4.2, 15]], [B.rec, [1.8, 4.4, 13.9], E.sm], [B.bars, [-1, 4.3, 14.6], E.sm]]), cp4 = track([[B.bars, [VX, SY - .3, 16]], [B.bars + .6, [VX - .6, SY - .5, 13], E.out], [B.cta, [VX + .6, SY - .5, 12.4], E.lin]]), cp5 = track([[B.cta, [LX - 2.5, 3, 15]], [B.cta + .6, [LX - 1.4, 2.8, 12.8], E.out], [B.end, [LX + 1.2, 2.9, 12], E.sm]]);
const HITS = [[B.noCam, .08], [B.noStu + .3, .08], [B.noCar, .1], [B.tag, .06], [B.page, .05], [B.burst, .08], [B.edit, .03], [B.green + .2, .05], [B.newp + .2, .05], [B.txt + .2, .07], [B.flip + .35, .07], [B.ad, .07], [B.cta + .4, .05]];
function camera(t) {
  let P, L, roll = 0; if (t < B.txt - .15) { P = cp(t); L = cq(t); roll = .05 * Math.sin(p(t, B.burst, B.play + .5, E.lin) * Math.PI * 2); } else if (t < B.open) { P = cp2(t); L = [TX, SY - .55, 0]; } else if (t < B.bars) { P = cp3(t); L = [0, 3.75, 0]; } else if (t < B.cta) { P = cp4(t); L = [VX, SY - .7, 0]; } else { P = cp5(t); L = [LX, 2.6, 0]; }
  let s = 0; for (const [a, m] of HITS) if (t > a && t < a + 1) s += Math.exp(-(t - a) * 9) * Math.sin((t - a) * 55) * m;
  C.position.set(P[0] + s * .6, P[1] + s, P[2]); C.up.set(0, 1, 0); C.lookAt(V(...L)); C.rotateZ(roll + (t > B.pull && t < B.burst ? .02 * Math.sin(t) : 0)); C.updateMatrixWorld(); return V(...L);
}

const KEYS = [[0, NAVY], [B.pull, NAVY], [B.pull + .3, '#1A3568'], [B.noStu, '#1A3568'], [B.noStu + .5, '#0E1F42'], [B.txt - .25, '#0E1F42'], [B.txt, '#F0424B'], [B.flip + .1, '#F0424B'], [B.flip + .4, '#12A07A'], [B.open - .01, '#12A07A'], [B.open, ORANGE], [B.bars - .1, ORANGE], [B.bars + .15, '#0E1F42'], [B.cta - .1, '#0E1F42'], [B.cta + .2, '#1F6BEE'], [B.end, '#1F6BEE']].map(([t, c]) => [t, new T.Color(c)]), cc = new T.Color();
const M = new T.Matrix4(), M0 = new T.Matrix4(), ONE = V(1, 1, 1), gone = (t, w) => t < w ? 1 + .12 * p(t, w - .12, w, E.out) : 1.12 * (1 - p(t, w, w + .14, E.in));
const slot = i => { const a = (i % 64) / 64 * Math.PI * 2; return [a, .9 + i / 64 * 1.3]; };
function state(t) {
  const over = t > B.lens; ground.visible = shade.visible = !over; const L = camera(t), hk = t < B.pull + .6 || over, inA = t < B.txt - .15;
  let i = KEYS.findIndex(k => k[0] > t); if (i < 0) i = KEYS.length - 1; cc.copy(KEYS[i - 1][1]).lerp(KEYS[i][1], cl((t - KEYS[i - 1][0]) / (KEYS[i][0] - KEYS[i - 1][0]))); S.background.copy(cc); S.fog.color.copy(cc); ground.material.color.copy(cc);
  // screen
  const burst = t > B.burst && t < B.play + .05, pop = t < B.burst ? 1 : p(t, B.play, B.play + .4, E.back); scr.visible = (inA && !burst) || over; scr.position.set(0, SY, 0); scr.scale.setScalar(Math.max(.01, over ? 1 : pop)); scr.rotation.y = inA && t > B.pull ? .07 * Math.sin((t - B.pull) * .9) * p(t, B.pull, B.pull + .8) : 0;
  const bk = over || t < B.page || t > B.price ? 0 : p(t, B.page - .15, B.page + .2, E.back); scr.bar.visible = bk > .01; scr.bar.position.set(0, 4.52, mix(3, 0, bk)); scr.bar.rotation.x = (1 - bk) * 1.5; if (t >= B.page) scr.bar.scale.setScalar(Math.max(.01, bk));
  const u = scr.glass.material.uniforms; u.s.value = over ? 0 : t < B.burst ? p(t, B.wire, B.wire + .7, E.sm) : t < B.edit ? 0 : t < B.price ? p(t, B.green, B.green + .4, E.sm) : p(t, B.newp, B.newp + .35, E.sm); u.g.value = t < B.burst ? 1.7 : 1; u.fl.value = t > B.burst - .1 && t <= B.burst + .1 ? 1.2 * p(t, B.burst - .1, B.burst, E.in) : 0;
  if (t > B.price && t < B.txt) { const q = p(t, B.price, B.price + .4, E.out); scr.rotation.y += (1 - q) * Math.PI; }
  hook.forEach((o, i) => { const k = over ? 0 : p(t, B.pull - .1 + i * .07, B.pull + .2 + i * .07, E.in), a = over ? t - B.end : t; o.visible = hk && k < 1; o.position.set(0, SY + o.userData.y + k * 2, 2.1 + k * 3); o.rotation.set(-k * 1.6, .1 * Math.sin(a * 1.6 + i), i ? 0 : .04); });
  if (over) { const k = p(t, B.lens, B.end - .03, E.out), now = C.matrixWorld.clone(); C.position.set(0, SY, 10.3); C.quaternion.identity(); C.updateMatrixWorld(); M0.copy(C.matrixWorld).invert(); HK.matrix.copy(now).multiply(M.makeTranslation(0, -(1 - k) * 9, 0)).multiply(M0); now.decompose(C.position, C.quaternion, V()); C.updateMatrixWorld(); } else HK.matrix.identity();
  HK.matrixWorldNeedsUpdate = true;
  // studio
  const stu = t > B.pull - .3 && t < B.tag; cam3.visible = stu && t < B.noCam + .14; cam3.position.set(-1.75, 0, 5); cam3.rotation.y = -.25; cam3.scale.setScalar(Math.max(.01, 1.15 * gone(t, B.noCam)));
  lamps.forEach((o, i) => { const w = B.noStu + .28 + i * .1, s = o.userData.s; o.visible = stu && t < w + .14; o.position.set(s * 3.15, 0, .9); o.scale.setScalar(Math.max(.01, gone(t, w))); });
  carG.visible = stu && t < B.noCar + .14; carG.position.set(1.15, 0, 4.9); carG.rotation.y = 2.5 + t * .35; carG.scale.setScalar(Math.max(.01, 1.35 * gone(t, B.noCar)));
  for (let i = 0; i < 72; i++) { const g = Math.floor(i / 24), w = [B.noCam, B.noStu + .3, B.noCar][g] + .1, c = [[-1.75, 1.8, 5], [i % 2 ? 3.15 : -3.15, 4.6, .9], [1.15, .8, 4.9]][g], a = t - w, v = V(hash(i, 1) - .5, hash(i, 2) * .9, hash(i, 3) - .3).multiplyScalar(9), s = a > 0 && a < .9 ? (.1 + .16 * hash(i, 4)) * (1 - a / .9) : 0; M.compose(V(c[0] + v.x * a, Math.max(.08, c[1] + v.y * a - 7 * a * a), c[2] + v.z * a), Q(a * 9 * hash(i, 5), a * 7, i), V(s, s, s)); bits.setMatrixAt(i, M); } bits.instanceMatrix.needsUpdate = true; bits.visible = t > B.noCam && t < B.tag;
  { const k = p(t, B.tag - .2, B.tag + .15, E.back), q = p(t, B.page - .45, B.page - .15, E.in); tagS.visible = k > 0 && q < 1; tagS.position.set(.5, 1.5 - q * 5, mix(6, 1.3, k)); tagS.rotation.set(0, .12 * Math.sin(t * 1.4), -.06 + (1 - k) * .6); tagS.scale.setScalar(Math.max(.01, k)); }
  // tower
  tower.visible = t > B.burst - .02 && t < B.play + 1.9; if (tower.visible) { const sp = (t - B.burst) * .16; for (let i = 0; i < N; i++) { const f = i / N, k = p(t, B.burst + f * 2.3, B.burst + f * 2.3 + .75, E.io), b = p(t, B.play - .15 + f * 1.45, B.play + .2 + f * 1.45, E.in), [a, y] = slot(i), an = a + sp, P = V(Math.sin(an) * 8, y, TZ + Math.cos(an) * 8), q = Q(0, an, 0), m = k * (1 - b), s0 = mix(.25, 1, cl(k * 3)) * (k >= 1 || k > 0 ? 1 : 0); const st = V((hash(i, 6) - .5) * 3, SY + (hash(i, 7) - .5) * 6, .3), lift = Math.sin(k * Math.PI) * 5; if (b > 0) { const e = V(0, SY + 4.2, -.1); P.lerp(e, b); P.y += Math.sin(b * Math.PI) * 2; q.slerp(Q(0, 0, 0), b); } else if (k < 1) { P.lerp(st, 1 - k); P.z += lift; q.slerp(Q(hash(i, 8) * 2, hash(i, 9) * 3, 0), Math.sin(k * Math.PI) * .7); } const s = b >= 1 ? 0 : s0 * (1 - .35 * b); M.compose(P, q, V(s, s, s)); tower.setMatrixAt(i, M); } tower.instanceMatrix.needsUpdate = true; }
  // lesson
  const les = t >= B.txt - .15 && t < B.open; rowA.forEach((o, i) => { const k = p(t, B.txt - .05 + i * .1, B.txt + .35 + i * .1, E.back), q = p(t, B.flip + i * .06, B.flip + .24 + i * .06, E.in); o.visible = les && k > 0 && q < 1; o.position.set(TX, SY + o.userData.y + (1 - k) * 4, 0); o.rotation.set((1 - k) * 1.2 - q * Math.PI / 2, .08 * Math.sin(t * 1.3 + i), i ? 0 : -.04); });
  rowB.forEach((o, i) => { const k = p(t, B.flip + .24 + i * .07, B.flip + .62 + i * .07, E.back), m = i === 2 ? p(t, B.flip + .9, B.flip + 1.2) : 0; o.visible = les && k > 0; o.position.set(TX + m * .22 * Math.sin(t * 9), SY + o.userData.y + m * .09 * Math.abs(Math.sin(t * 9)), 0); o.rotation.set((1 - k) * Math.PI / 2, .08 * Math.sin(t * 1.3 + i), i ? 0 : .04); });
  // phone
  const ph = t >= B.open && t < B.bars, a = t - B.ad; phone.visible = ph; const pk = p(t, B.open, B.open + .55, E.back); phone.position.set(0, 4.25 - (1 - pk) * 9, 0); phone.rotation.set(0, (1 - pk) * -2.4 + .22 * Math.sin((t - B.open) * .9 + .6) + p(t, B.ad - .55, B.ad + .1, E.io) * Math.PI * 2, 0); { const k = p(t, B.ad - .05, B.ad + .3, E.back); playS.visible = ph && k > .01; playS.position.set(0, 4.25, 1.3); playS.scale.setScalar(Math.max(.01, k)); playS.rotation.y = .2 * Math.sin(t * 2); }
  // voice
  const vo = t >= B.bars && t < B.cta; bars.forEach((o, i) => { const d = Math.abs(i - 12), fr = (t - d * .028) * 30, j = Math.floor(fr), am = mix(TM.amp[cl(j, 0, TM.amp.length - 1)], TM.amp[cl(j + 1, 0, TM.amp.length - 1)], fr - j), k = p(t, B.bars + d * .02, B.bars + .35 + d * .02, E.back), h = .16 + am * 6.2 * (1 - d * .045) * (.55 + .45 * Math.sin(i * 2.3 + t * 7) ** 2); o.visible = vo && k > .01; o.position.set(VX + (i - 12) * .178, SY, 0); o.scale.set(k, Math.max(.01, h * k), k); o.material.color.set(t > B.ai - .02 + d * .012 ? '#5CF2C6' : '#ffffff'); });
  const lk = p(t, B.cta + .1, B.cta + .65, E.back); logo.visible = t >= B.cta && lk > .01; logo.position.set(LX, mix(-3, 3.9, lk), -.2); logo.rotation.y = .3 * Math.sin((t - B.cta - .6) * .9);
  const f = t < B.pull ? V(0, 4, 0) : L, e = cl(C.position.distanceTo(f) * .6, 7, 26); key.target.position.copy(f); key.position.copy(f).add(V(-9, 17, 13).multiplyScalar(e / 9)); Object.assign(key.shadow.camera, { left: -e, right: e, top: e * 1.25, bottom: -e * 1.25, near: .1, far: e * 5.5 }); key.shadow.camera.updateProjectionMatrix(); shade.material.opacity = t >= B.txt - .15 && t < B.bars ? .22 : .5;
}
const near = (t, x, a, b) => t > x - a && t < x + b, SUB = t => t < .3 ? 8 : [[B.pull, .1, 1], [B.noCar, .1, .8], [B.noStu, 0, 1], [B.tag, .3, .3], [B.page, .5, .4], [B.wire, .5, .3], [B.txt, .5, .7], [B.flip, 0, .9], [B.open, 0, .7], [B.ad, .6, .5], [B.bars, .1, .7], [B.cta, .1, .8], [B.lens, 0, .5]].some(k => near(t, ...k)) ? 14 : t > B.burst - .1 && t < B.edit + .5 ? 14 : 6;
export const frame = { subs: 0 };
export function render(t, { subs = 0, shutter = .5 } = {}) {
  if (t > B.chat + .3 && t < B.open) { if (frame.pile) return; t = B.chat + .3; frame.pile = true; } else frame.pile = false;
  const n = subs || frame.subs || SUB(t), old = R.autoClear;
  for (let i = 0; i < n; i++) {
    const [jx, jy] = n === 1 ? [0, 0] : [hash(i, 21) - .5, hash(i, 22) - .5]; C.setViewOffset(W, H, jx, jy, W, H); let ts = t + (i / n - .5) * shutter / 30; for (const c of [B.txt - .15, B.open, B.bars, B.cta]) if (t >= c) ts = Math.max(ts, c); else ts = Math.min(ts, c - 1e-4); state(cl(ts, 0, B.end - 1e-4));
    R.setRenderTarget(acc.rt); R.autoClear = true; R.render(S, C); acc.q.material = acc.add; acc.add.uniforms.a.value = acc.rt.texture; acc.add.uniforms.w.value = 1 / n; R.setRenderTarget(acc.sum); R.autoClear = false; if (!i) { R.setClearColor(0, 0); R.clear(); } R.render(acc.sc, acc.cam);
  }
  acc.q.material = acc.out; acc.out.uniforms.a.value = acc.sum.texture; acc.out.uniforms.t.value = Math.floor(t * 30) % 97 / 97; R.setRenderTarget(null); R.autoClear = true; R.render(acc.sc, acc.cam); R.autoClear = old;
}
