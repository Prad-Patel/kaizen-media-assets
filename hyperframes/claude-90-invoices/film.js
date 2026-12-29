// One continuous shot: 90 real sheets of paper carry the whole story. Everything is a pure function of t (seconds).
import * as T from './lib/three.module.min.js';
import TM from './timing.js';

const W = 1080, H = 1920, N = 90, COLS = 7, ROWS = 13, HOLE = { c: 1, r: 5 }, PH = 1.414;
const NAVY = '#0A1628', BLUE = '#2E7CF6', TEAL = '#34D3A6', RED = '#FF4D55';
const SUP = ['Van lease', 'Fuel card', 'Harbour Electrical', 'Phone', 'Insurance', 'Tool hire', 'Cable Direct', 'Accountant', 'Workwear', 'Broadband', 'Skip hire', 'Parking', 'Software'];
const BASE = [289, 171, 266, 38, 52.6, 64, 143, 95, 47, 41, 180, 22, 36], VAR = [0, 40, 120, 0, 0, 0, 90, 0, 60, 0, 90, 14, 0];
const TINT = ['#1F6FEB', '#C2410C', '#0F766E', '#6D28D9', '#0369A1', '#B45309', '#BE123C', '#334155', '#15803D', '#1D4ED8', '#A16207', '#475569', '#7C3AED'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

// ---------- maths ----------
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const hash = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const E = {
  io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, out: k => 1 - (1 - k) ** 4, expo: k => k >= 1 ? 1 : 1 - 2 ** (-10 * k), in: k => k * k * k,
  lin: k => k, back: k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2, sm: k => k * k * (3 - 2 * k),
};
const p = (t, a, b, e = E.io) => e(cl((t - a) / (b - a)));
// keyed track: [[time, value|array, ease-into], ...]
const track = keys => t => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) {
    const [a, va] = keys[i - 1], [b, vb, e] = keys[i], k = (e || E.io)((t - a) / (b - a));
    return Array.isArray(va) ? va.map((v, j) => mix(v, vb[j], k)) : mix(va, vb, k);
  }
  return keys.at(-1)[1];
};
const V = (x, y, z) => new T.Vector3(x, y, z), Q = (x, y, z, o = 'XYZ') => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, o));
const wordAt = (n, k = 0) => TM.words.filter(w => w[0].toLowerCase() === n.toLowerCase())[k][1];

// ---------- beats (from the voice) ----------
const B = {
  dive: 2.95, slap: [4.72, 5.46, 6.12, 6.34, 6.5, 6.62, 6.73, 6.83, 6.92], white: 7.05, type0: 7.95, type1: 9.75, click: 10.2, world: 10.32,
  hero: 12.0, grid: 14.2, hush: 16.95, plunge: 18.1, stamp: 21.46, ring: 22.02, unwind0: 23.62, unwind1: 24.62, k: 25.3, comment: 25.75, loop: 29.5, end: 30,
};

// ---------- canvases ----------
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, aniso = 8) => { const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = aniso; return x; };
const slots = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (!(c === HOLE.c && r === HOLE.r)) slots.push({ r, c });
slots.forEach((s, i) => { s.amt = s.r === 2 && s.c === 1 ? 318.4 : BASE[s.r] + Math.round(hash(i, 3) * VAR[s.r] * 20) / 20; s.day = s.r === 2 && s.c === 1 ? 14 : 2 + Math.floor(hash(s.r, 9) * 24); });
const gbp = n => '£' + n.toFixed(2), HERO = slots.findIndex(s => s.r === 2 && s.c === 1);

function invoice(s, i) {
  return cv(600, 848, (x, w, h) => {
    x.fillStyle = '#FDFDFB'; x.fillRect(0, 0, w, h); const col = TINT[s.r], v = s.r % 3;
    x.fillStyle = col; if (v === 0) x.fillRect(0, 0, w, 14); if (v === 1) x.fillRect(0, 0, 14, h);
    x.beginPath(); v === 2 ? x.arc(w - 74, 78, 34, 0, 7) : x.roundRect(w - 112, 42, 72, 72, 14); x.fill();
    x.fillStyle = '#fff'; x.font = '700 42px SG'; x.textAlign = 'center'; x.fillText(SUP[s.r][0], w - 76, 93); x.textAlign = 'left';
    x.fillStyle = NAVY; x.font = '700 42px SG'; x.fillText(SUP[s.r], 42, 90);
    x.fillStyle = '#7B879B'; x.font = '600 19px IN'; x.fillText('INVOICE', 42, 160); x.fillText('DATE', 42, 214);
    x.fillStyle = NAVY; x.font = '600 25px IN'; x.fillText('No. ' + (4100 + i * 37), 160, 161); x.fillText(s.day + ' ' + MONTH[s.c], 160, 216);
    x.fillStyle = '#EDF1F7'; x.fillRect(42, 262, w - 84, 44); x.fillStyle = '#7B879B'; x.font = '600 17px IN'; x.fillText('Description', 56, 291); x.fillText('Amount', w - 132, 291);
    const n = 3 + s.r % 3; for (let k = 0; k < n; k++) {
      const y = 342 + k * 52; x.fillStyle = '#C3CCDA'; x.beginPath(); x.roundRect(56, y - 12, 150 + hash(i, k) * 170, 13, 6); x.fill(); x.roundRect(w - 132, y - 12, 74, 13, 6); x.fill(); x.fillStyle = '#EDF1F7'; x.fillRect(42, y + 18, w - 84, 2);
    }
    x.fillStyle = '#7B879B'; x.font = '600 22px IN'; x.fillText('Total due', 282, 712); x.fillStyle = NAVY; x.font = '700 58px SG'; x.textAlign = 'right'; x.fillText(gbp(s.amt), w - 42, 776); x.textAlign = 'left';
    x.fillStyle = '#C3CCDA'; x.font = '600 14px IN'; x.fillText('Payment within 30 days. Example data.', 42, 820);
  });
}
const cardBack = (txt, bg = '#fff', fg = NAVY) => cv(300, 424, (x) => { // lower half, mirrored so it reads right once folded over
  x.fillStyle = bg; x.fillRect(0, 0, 300, 424); x.setTransform(1, 0, 0, -1, 0, 424); x.fillStyle = fg; x.textAlign = 'center'; x.font = '700 ' + (txt.length > 6 ? 62 : 68) + 'px SG'; x.fillText(txt, 150, 128);
});
const label = (txt, px, col, w, h, font = 'SG', align = 'center') => cv(w, h, (x) => { x.fillStyle = col; x.font = `700 ${px}px ${font}`; x.textAlign = align; x.textBaseline = 'middle'; txt.split('\n').forEach((l, i, a) => x.fillText(l, align === 'right' ? w - 8 : w / 2, h / 2 + (i - (a.length - 1) / 2) * px * 1.05)); });

// ---------- scene ----------
let R, S, C, paper = [], wall, key, hemi, red, gate, gateGlow, phone, big = {}, rows = [], heads = [], hole, stamp, acc;
const dep = [];
const VERT = `uniform float uFold; uniform vec3 uBend;
vec3 kz(vec3 q){ float a=uFold*3.14159265; q.z+=(uBend.x*(q.x*q.x-.08)+uBend.y*sin(q.y*3.2+uBend.z)*.12+uBend.x*.6*q.x*q.y)*(1.-uFold); if(q.y<0.){float y=q.y;q.y=y*cos(a);q.z+=-y*sin(a)+.014*uFold;} q.y-=uFold*.3535; return q; }
vec3 kn(vec3 q){ float a=uFold*3.14159265; float f=1.-uFold; vec3 n=normalize(vec3(-(2.*uBend.x*q.x+uBend.x*.6*q.y)*f,-(uBend.y*.384*cos(q.y*3.2+uBend.z)+uBend.x*.6*q.x)*f,1.)); if(q.y<-.001){n=vec3(n.x,n.y*cos(a)+n.z*sin(a),n.z*cos(a)-n.y*sin(a));} return n; }`;
function patch(m, u, depth) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;' + VERT).replace('#include <begin_vertex>', 'vec3 transformed=kz(position); vW=(modelMatrix*vec4(transformed,1.)).xyz;');
    if (depth) return;
    s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=kn(position);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D uBack; uniform vec4 uScan; uniform vec4 uTint; uniform float uGlow;\nfloat bx(vec2 p,vec4 b){vec2 d=abs(p-b.xy)-b.zw;return smoothstep(.006,-.006,max(d.x,d.y));}')
      .replace('#include <map_fragment>', `vec4 pc = gl_FrontFacing ? texture2D(map,vMapUv) : texture2D(uBack,vMapUv); diffuseColor*=pc;
        if(gl_FrontFacing){ float on=uScan.x*smoothstep(-.01,.01,vW.y-uScan.y); float hl=bx(vMapUv,vec4(.36,.912,.31,.036))+bx(vMapUv,vec4(.42,.752,.175,.022))+bx(vMapUv,vec4(.715,.11,.235,.047)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.13,.83,.55),clamp(hl,0.,1.)*on*.85); }
        diffuseColor.rgb=mix(diffuseColor.rgb,uTint.rgb*pc.rgb,uTint.a);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*uGlow; if(uScan.x>0.){float l=exp(-abs(vW.y-uScan.y)*26.);totalEmissiveRadiance+=vec3(.05,.95,.62)*l*uScan.x*1.4;}');
  };
  m.customProgramCacheKey = () => 'paper' + !!depth;
}
const plane = (c, w, h, lit = true) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new (lit ? T.MeshLambertMaterial : T.MeshBasicMaterial)({ map: tex(c), transparent: true, depthWrite: false })); m.receiveShadow = lit; S.add(m); return m; };

const HANG = [], SPIN = [], TL = [], ORD = [];
for (let i = 0; i < N; i++) {
  const a = i * 2.39996, r = 2.0 + 1.25 * hash(i, 1), z = -1.9 + 7.4 * hash(i, 2) ** 1.7;
  HANG.push(V(Math.cos(a) * r * (z > 2.5 ? .72 : .98), .95 + Math.sin(a) * r * 1.42 - (Math.sin(a) < 0 ? .5 : 0), z)); TL.push(-1.9 + i * .042); SPIN.push([hash(i, 4) * 6, hash(i, 5) * 6, hash(i, 6) * 6]);
}
const LENS = [HERO, 61, 47, 33, 71, 18, 55, 27, 80]; // sheets that hit the lens
const gridPos = s => V((s.c - 3) * 1.06, (6 - s.r) * .765, 0), HP = V((HOLE.c - 3) * 1.06, (6 - HOLE.r) * .765, 0);

export async function init(canvas) {
  await Promise.all(['700 40px SG', '600 40px IN', '800 40px IN'].map(f => document.fonts.load(f)));
  R = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  R.setSize(W, H, false); R.setPixelRatio(1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NoToneMapping;
  S = new T.Scene(); C = new T.PerspectiveCamera(40, W / H, .05, 200);
  hemi = new T.HemisphereLight('#ffffff', '#cfe0ff', 2.05); key = new T.DirectionalLight('#fff4e2', 1.75); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0012; key.shadow.radius = 5;
  red = new T.PointLight(RED, 0, 4.5, 1.6); S.add(hemi, key, key.target, red);
  wall = new T.Mesh(new T.PlaneGeometry(160, 160), new T.MeshLambertMaterial({ color: BLUE })); wall.receiveShadow = true; S.add(wall);
  const g = new T.PlaneGeometry(1, PH, 8, 12);
  const mk = (front, back) => {
    const u = { uFold: { value: 0 }, uBend: { value: V(0, 0, 0) }, uBack: { value: tex(back) }, uScan: { value: new T.Vector4() }, uTint: { value: new T.Vector4(1, 1, 1, 0) }, uGlow: { value: 0 } };
    const m = new T.MeshLambertMaterial({ map: tex(front), side: T.DoubleSide }); patch(m, u); m.shadowSide = T.DoubleSide;
    const d = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }); patch(d, u, true);
    const o = new T.Mesh(g, m); o.customDepthMaterial = d; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.u = u; S.add(o); return o;
  };
  paper = slots.map((s, i) => mk(invoice(s, i), cardBack(gbp(s.amt))));
  stamp = mk(cv(8, 12, x => { x.fillStyle = RED; x.fillRect(0, 0, 8, 12); }), cardBack('MISSING', RED, '#fff'));
  // phone
  phone = new T.Group(); const rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const body = new T.Mesh(new T.ExtrudeGeometry(rr(2.2, 4.4, .34), { depth: .16, bevelSize: .05, bevelThickness: .05, bevelSegments: 4, curveSegments: 12 }), new T.MeshPhongMaterial({ color: '#0b1220', shininess: 90, specular: '#5b6b8a' })); body.castShadow = true; body.position.z = -.21;
  const scr = new T.Mesh(new T.PlaneGeometry(2.06, 4.26), new T.MeshBasicMaterial({ map: tex(cv(515, 1065, (x, w, h) => {
    x.beginPath(); x.roundRect(0, 0, w, h, 74); x.clip(); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = NAVY; x.fillRect(0, 0, w, 150); x.fillStyle = '#fff'; x.font = '700 44px SG'; x.fillText("Sam's inbox", 36, 104);
    x.fillStyle = RED; x.beginPath(); x.roundRect(w - 118, 62, 84, 54, 27); x.fill(); x.fillStyle = '#fff'; x.font = '700 34px SG'; x.fillText('90', w - 97, 101);
    for (let i = 0; i < 9; i++) { const y = 172 + i * 104; x.fillStyle = TINT[(i * 5) % 13]; x.beginPath(); x.arc(66, y + 42, 27, 0, 7); x.fill(); x.fillStyle = NAVY; x.font = '600 27px IN'; x.fillText(SUP[(i * 5) % 13], 112, y + 34); x.fillStyle = '#8894A8'; x.font = '600 21px IN'; x.fillText('Your invoice is attached', 112, y + 64); x.fillStyle = '#E8EDF5'; x.fillRect(30, y + 94, w - 60, 2); }
  })), transparent: true })); scr.position.z = .012; phone.add(body, scr); S.add(phone);
  // scenery type
  big.n90 = plane(label('90', 620, NAVY, 1000, 640), 5.2, 3.33); big.inv = plane(label('invoices', 190, NAVY, 1000, 240), 5.2, 1.25);
  big.h3 = plane(label('3', 700, NAVY, 700, 720), 3.1, 3.19); big.hrs = plane(label('hours', 210, NAVY, 800, 260), 3.4, 1.1);
  SUP.forEach((s, r) => { const m = plane(label(s, 54, '#fff', 620, 80, 'IN', 'right'), 3.3, .426, false); m.position.set(-5.5, (6 - r) * .765, .02); rows.push(m); });
  MON.forEach((s, c) => { const m = plane(label(s, 62, '#fff', 260, 80, 'IN'), 1.38, .426, false); m.position.set((c - 3) * 1.06, 7 * .765 - .12, .02); heads.push(m); });
  hole = plane(cv(700, 495, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, 430); g.addColorStop(0, '#FF6A70'); g.addColorStop(1, '#8E1620'); x.fillStyle = g; x.beginPath(); x.roundRect(0, 0, w, h, 18); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 104px SG'; x.fillText('Tool hire', w / 2, 232); x.font = '600 62px IN'; x.globalAlpha = .9; x.fillText('February', w / 2, 330); }), 1, .707, false); hole.position.copy(HP).setZ(-.02);
  { const im = new Image(); im.src = 'assets/logo.png'; await im.decode(); const c = cv(im.width, im.height, x => { x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, im.width, im.height); });
    big.k = new T.Group(); for (let i = 0; i < 9; i++) { const m = new T.Mesh(new T.PlaneGeometry(3.35 * im.width / im.height, 3.35), new T.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: .5, color: i === 8 ? '#ffffff' : '#B9CDF2' })); m.position.z = i * .03; m.castShadow = i === 8; m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: m.material.map, alphaTest: .5 }); big.k.add(m); } big.k.position.set(0, .98, .3); S.add(big.k); }
  // scan gate
  gate = new T.Group(); const tor = new T.Mesh(new T.TorusGeometry(2.75, .045, 12, 128), new T.MeshBasicMaterial({ color: '#D9FFF2' })); tor.rotation.x = Math.PI / 2;
  gateGlow = new T.Mesh(new T.CircleGeometry(2.75, 96), new T.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); gateGlow.rotation.x = Math.PI / 2; gate.add(tor, gateGlow); S.add(gate);
  // accumulation: motion blur, depth of field and anti-aliasing all come from averaging sub-frames
  const o = { type: T.HalfFloatType, depthBuffer: false }, q = new T.Mesh(new T.PlaneGeometry(2, 2)), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new T.Scene(); sc.add(q); q.frustumCulled = false;
  const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  acc = { rt: new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: 0 }), sum: new T.WebGLRenderTarget(W, H, o), q, cam, sc,
    add: new T.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;uniform sampler2D a;uniform float w;void main(){gl_FragColor=vec4(texture2D(a,v).rgb*w,1.);}', uniforms: { a: { value: null }, w: { value: 1 } }, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, depthWrite: false, toneMapped: false }),
    out: new T.ShaderMaterial({ vertexShader: vs, uniforms: { a: { value: null }, t: { value: 0 }, fl: { value: new T.Vector4(1, 1, 1, 0) }, vg: { value: .3 } }, depthTest: false, depthWrite: false, toneMapped: false,
      fragmentShader: `varying vec2 v;uniform sampler2D a;uniform float t,vg;uniform vec4 fl;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t*3.1)*43758.5453);}
      void main(){vec3 c=texture2D(a,v).rgb; vec2 d=(v-vec2(.5,.58))*vec2(.9,1.); c*=1.-vg*smoothstep(.22,.85,length(d)); c=mix(c,fl.rgb,fl.a); c=c/(1.+max(vec3(0.),c-.92)*.7); c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h(gl_FragCoord.xy)-.5)*.018; gl_FragColor=vec4(c,1.);}` }) };
  R.compile(S, C);
}

// ---------- poses ----------
const camPos = track([[0, [0.25, .5, 10.4]], [B.dive, [-.15, .8, 9.3], E.sm], [4.6, [0, 1.35, 6.9], E.io], [B.world - .1, [0, 1.35, 6.4], E.lin], [B.world, [-3.4, -3.6, 12.6], E.lin], [11.95, [2.6, 2.6, 11.6], E.sm], [12.6, [.3, .6, 7.0], E.io], [14.1, [.3, .5, 6.7], E.sm], [15.15, [2.3, -1.9, 10.6], E.io], [16.75, [-1.25, -1.15, 27.2], E.io], [B.plunge, [-1.3, -1.1, 25.6], E.sm], [19.35, [HP.x, HP.y - .1, 6.3], E.io], [B.stamp, [HP.x, HP.y - .02, 5.5], E.sm], [22.0, [HP.x, HP.y, 6.2], E.out], [22.95, [.9, -2.4, 17.4], E.io], [25.2, [-.5, -.7, 16.2], E.sm], [26.3, [.5, -.6, 14.2], E.io], [B.loop, [-.5, -.45, 13.7], E.sm], [B.end, [.25, .5, 10.4], E.io]]);
const camLook = track([[0, [0, .75, 0]], [B.dive, [0, .9, 0], E.sm], [4.6, [0, 1.45, 0]], [B.world - .1, [0, 1.45, 0]], [B.world, [0, 0, 0], E.lin], [11.95, [0, -.2, 0]], [12.6, [0, -.1, 1]], [14.1, [0, .05, 1]], [15.15, [-.7, 1.9, 0]], [16.75, [-1.25, -1.15, 0]], [B.plunge, [-1.3, -1.1, 0]], [19.35, [HP.x, HP.y, 0]], [22.0, [HP.x, HP.y, 0]], [22.95, [0, -.62, 0]], [25.2, [0, -.62, 0]], [26.3, [0, -.35, 0]], [B.loop, [0, -.35, 0]], [B.end, [0, .75, 0]]]);
const camRoll = track([[0, .05], [B.dive, -.02], [4.6, .03], [B.world, .2, E.lin], [11.95, -.1], [12.6, 0], [14.1, 0], [15.15, -.17], [16.75, 0], [18.1, 0], [18.8, .1], [19.35, 0], [22, 0], [22.5, -.1], [22.95, 0], [B.loop, 0], [B.end, .05]]);
const warp = track([[B.world, 1.1], [11.95, 5.6, E.lin], [12.4, 5.95, E.out], [14.0, 6.15, E.lin], [15.0, 8.2, E.in]]);
const heroY = track([[11.7, -4.2], [12.42, -.72, E.out], [12.75, -.5, E.lin], [13.2, -.42, E.lin], [13.42, -.3, E.io], [13.72, .36, E.io], [14.0, .62, E.lin], [14.4, 1.0, E.io]]);
const PHONE = { p: V(0, -3.05, 1.2), q: Q(-1.02, 0, .06) };
const none = () => ({ p: V(0, -40, 0), q: new T.Quaternion(), s: 0, f: 0, b: [0, 0, 0] });

function erupt(i, t) {
  const a = t - TL[i]; if (a <= 0) return { p: PHONE.p.clone(), q: PHONE.q.clone(), s: 0.0001, f: 0, b: [0, 0, 0] };
  const k = E.expo(cl(a / 1.9)), h = HANG[i], pos = PHONE.p.clone().lerp(h, k); pos.y += Math.sin(k * Math.PI) * .9; pos.x += Math.sin(t * .8 + i) * .1; pos.y += Math.cos(t * .7 + i * 2) * .12;
  const w = 2.4 * (1 - Math.exp(-a * 1.1)) + a * .16, sp = SPIN[i];
  return { p: pos, q: Q(sp[0] * .22 - .6 + w * (sp[0] - 3) * .32, (sp[1] - 3) * .28 + w * (sp[1] - 3) * .22, sp[2] + w * .25), s: mix(.18, 1, p(a, 0, .5, E.out)), f: 0, b: [.75 * Math.sin(a * 5 + i) * Math.exp(-a * .7) + .28 * Math.sin(t * 1.7 + i), .8 * Math.cos(a * 4 + i) * Math.exp(-a * .5) + .3, t * 2 + i] };
}
function lens(j, t) { // sheet slams flat against the camera
  const t0 = B.slap[j], k = p(t, t0 - .34, t0, E.in), dist = mix(4.5, 1.32 - j * .012, k), ov = Math.exp(-(t - t0) * 9) * Math.sin((t - t0) * 34) * (t > t0) * .05;
  const vis = 2 * dist * Math.tan(20 * Math.PI / 180), z = j === 1 ? mix(1, 1.55, p(t, B.slap[1], 6.1, E.sm)) : j === 0 ? mix(1, 1.1, p(t, B.slap[0], 5.4, E.sm)) : 1;
  const off = V(mix((hash(j, 7) - .5) * 5, (hash(j, 8) - .5) * .05 - (j === 1 ? .12 * (z - 1) : 0), k), mix(-3.5, -150 / H * vis + (hash(j, 9) - .5) * .06 + (j === 1 ? .5 * (z - 1) : 0), k), -dist + ov).applyQuaternion(C.quaternion);
  const rot = [-.05, .07, -.1, .12, -.06, .09, -.13, .05, 0][j];
  return { p: C.position.clone().add(off), q: C.quaternion.clone().multiply(Q((1 - k) * -1.3, (1 - k) * .9, rot + (1 - k) * 2)), s: .625 * z, f: 0, b: [(1 - k) * 1.2 + ov * 5, (1 - k) * 1, 0] };
}
function stream(i, t) {
  if (i === HERO && t > 11.6) return { p: V(-.02, heroY(t), 2.15), q: Q(-.05, .1 * Math.sin(t * .9), .03 + .02 * Math.sin(t)), s: 1, f: 0, b: [.1, .1, t] };
  const k = (warp(t) - i * .069) / 1.7; if (k < -.02 || k > 1.05) return none();
  const a = k * 4.4 + i * 2.39996, r = 1.95 + .3 * Math.sin(i * 3), y = mix(-7, 7, k);
  return { p: V(Math.cos(a) * r, y, Math.sin(a) * r - .6), q: Q(-.1 + .14 * Math.sin(i), .75 * Math.cos(a), .1 * Math.sin(i * 5)), s: .98, f: 0, b: [.35, .25, t * 3 + i] };
}
const rank = slots.map(s => (s.c * .9 + s.r) / 17.5);
function grid(i, t) {
  const g = gridPos(slots[i]); let z = 0; const d = g.distanceTo(HP), w = t - B.stamp - d * .05;
  if (w > 0) z = 1.25 * Math.exp(-w * 5.5) * Math.abs(Math.sin(w * 13)) * Math.exp(-d * .16); const h = t - B.plunge - .2 - d * .03; if (h > 0) z += .3 * Math.max(0, Math.sin(h * 5)) * Math.exp(-h * 2);
  return { p: g.setZ(z + .05), q: Q(z * .3, 0, 0), s: 1, f: 1, b: [0, 0, 0] };
}
function ring(i, t) {
  const a = Math.PI / 2 - (i + .5) / N * Math.PI * 2, r = 2.28; let P = V(Math.cos(a) * r, Math.sin(a) * r + .1, 0), q = Q(0, 0, a).multiply(Q(1.02, 0, 0)), s = .82;
  if (i >= 10) { const t0 = mix(B.unwind0, B.unwind1, (89 - i) / 79), k = p(t, t0, t0 + .42, E.in); if (k > 0) { P.multiplyScalar(1 + k * 2.6); P.z += k * 7; q.multiply(Q(k * 5, k * 3, 0)); s *= 1 - k * .1; if (k >= 1) s = 0; } }
  else { const k = p(t, B.unwind1 - .1 + i * .02, B.unwind1 + .3 + i * .02, E.back); s *= 1 + .16 * k; P.multiplyScalar(1 + .03 * k); }
  return { p: P, q, s, f: 1, b: [0, 0, 0] };
}
const KM = t => p(t, 26.35, 26.7) * (1 - p(t, B.loop - .02, B.loop + .06));
const kr = TM.k.map(([x, y]) => .5 * (x + .5) + .5 * (.5 - y));
function kay(i, t) { const [x, y] = TM.k[i], sz = 3.35, w = Math.sin(t * 2.2 - kr[i] * 5) * .5 + .5, m = KM(t); return { p: V(x * sz, y * sz + .98, .1 + .1 * w - m * .25), q: Q(0, 0, 0), s: TM.ks * sz * .96 * (1 - m), f: 1, b: [0, 0, 0], sq: 1 - .3 * m }; }
function blend(a, b, k, arc = 0, spin = 0) {
  if (k <= 0) return a; if (k >= 1) return b; const P = a.p.clone().lerp(b.p, k); P.z += Math.sin(k * Math.PI) * arc;
  const q = a.q.clone().slerp(b.q, k); if (spin) q.multiply(Q(Math.sin(k * Math.PI) * spin, Math.sin(k * Math.PI) * spin * .7, 0));
  return { p: P, q, s: mix(a.s, b.s, k), f: mix(a.f, b.f, cl(k * 1.25)), b: a.b.map((v, j) => mix(v, b.b[j], k)), sq: mix(a.sq || 0, b.sq || 0, k) };
}
function pose(i, t) {
  if (t < B.world) { const j = LENS.indexOf(i); return j >= 0 && t > B.slap[j] - .34 ? lens(j, t) : erupt(i, t); }
  if (t < B.ring) { const t0 = B.grid - .12 + rank[i] * 1.35, k = p(t, t0, t0 + .9, E.io); return blend(k < 1 && t < 16.8 ? stream(i, t) : none(), grid(i, t), k, 1.6, 1.4); }
  if (t < B.k) { const d = gridPos(slots[i]).distanceTo(HP), t0 = B.ring + d * .025 + hash(i, 2) * .06, k = p(t, t0, t0 + .74, E.io); return blend(grid(i, t), ring(i, t), k, 3.2, 1.8); }
  const t0 = B.k + kr[i] * .55, k = p(t, t0, t0 + .7, E.out); let from = ring(i, B.k + .01); if (i >= 10) from = { ...from, p: V(Math.cos(i * 2.4) * 7, Math.sin(i * 2.4) * 9, 5), s: .8 };
  const q = blend(from, kay(i, t), k, 1.5, 2.2); return t < B.loop ? q : blend(q, erupt(i, t - B.end), p(t, B.loop + hash(i, 5) * .08, B.end - .02, E.io), 1.5, 2);
}

// ---------- frame ----------
const col = track([[0, [0, 0, 0]], [24.3, [0, 0, 0]], [24.75, [1, 0, 0]], [25.3, [1, 0, 0]], [25.75, [0, 0, 0]]]);
const cBlue = new T.Color('#1F6BEE'), cTeal = new T.Color(TEAL), cNavy = new T.Color('#0C2450');
function state(t) {
  const cp = camPos(t), lk = camLook(t); C.position.set(...cp); C.up.set(0, 1, 0); C.lookAt(...lk); C.rotateZ(camRoll(t));
  let sh = 0; B.slap.forEach((s, j) => { if (t > s) sh += Math.exp(-(t - s) * 11) * Math.sin((t - s) * 60) * (j < 2 ? .05 : .03); }); if (t > B.stamp) sh += Math.exp(-(t - B.stamp) * 7) * Math.sin((t - B.stamp) * 55) * .09;
  C.position.y += sh; C.position.x += sh * .6; C.updateMatrixWorld();
  const flat = p(t, 15.0, 16.0) * (1 - p(t, B.ring, 22.6)), dim = p(t, B.hush, B.hush + .5) * (1 - p(t, B.ring, 22.5));
  wall.position.z = mix(t < B.world ? -3.2 : -4.5, -.06, flat); if (t > B.ring) wall.position.z = mix(-.06, -2.2, p(t, B.ring, 22.7)); if (t >= B.loop) wall.position.z = mix(-2.2, -3.2, p(t, B.loop, B.end));
  wall.material.color.copy(cBlue).lerp(cNavy, dim * .92).lerp(cTeal, col(t)[0]);
  const focus = V(...lk), wide = flat > .5 && cp[2] > 12; key.position.copy(focus).add(V(-3.2, 5.5, 9)); key.target.position.copy(focus); const e = wide ? 9 : cp[2] < 7 && flat > .5 ? 4 : 6.5; Object.assign(key.shadow.camera, { left: -e, right: e, top: e * 1.2, bottom: -e * 1.2, near: .5, far: 32 }); key.shadow.camera.updateProjectionMatrix();
  key.intensity = 1.75 * (1 - .62 * dim); hemi.intensity = 2.05 * (1 - .66 * dim);
  const rk = p(t, B.plunge - .5, 19.3) * (1 - p(t, B.ring, 22.3)); red.position.set(HP.x, HP.y, .9); red.intensity = rk * (1.7 + .5 * Math.sin(t * 7)) + (t > B.stamp ? 16 * Math.exp(-(t - B.stamp) * 6) * (1 - p(t, 21.9, 22.2)) : 0);
  for (let i = 0; i < N; i++) {
    const o = paper[i], q = pose(i, t), u = o.u; o.visible = q.s > .001; if (!o.visible) continue; o.position.copy(q.p); o.quaternion.copy(q.q); o.scale.set(q.s, q.s * (q.sq ? mix(1, 1.414, q.sq) : 1), q.s);
    u.uFold.value = cl(q.f); u.uBend.value.set(...q.b); const sc = t > B.world && t < 15.6 ? 1 - p(t, 14.9, 15.5) : 0; u.uScan.value.set(sc, 0, 0, 0);
    const ringHi = i < 10 && t > B.unwind0 && t < 26.2 ? p(t, B.unwind1 - .1, B.unwind1 + .15) * (1 - p(t, 25.4, 25.8)) : 0, blank = t > 25.3 ? p(t, 25.4, 26) * (t >= B.loop ? 1 - p(t, B.loop, B.loop + .2) : 1) : 0;
    u.uTint.value.set(...(ringHi ? [.02, .06, .16] : [1, 1, 1]), ringHi); u.uGlow.value = blank * .25;
    if (blank > .5) { if (!o.w) { o.w = tex(cardBack(' ')); } if (o.b0 === undefined) o.b0 = u.uBack.value; u.uBack.value = o.w; } else if (o.b0) u.uBack.value = o.b0;
  }
  const sk = p(t, B.stamp - .3, B.stamp, E.in); stamp.visible = t > B.stamp - .32 && t < 22.6; if (stamp.visible) { const out = p(t, B.ring, 22.5, E.in); stamp.position.set(HP.x, HP.y, mix(5, .1, sk) + out * 9); stamp.quaternion.copy(Q((1 - sk) * 1.2, (1 - sk) * .6, (1 - sk) * .9 - .05)); stamp.scale.setScalar(1.06); stamp.u.uFold.value = 1; stamp.u.uGlow.value = .35; }
  const ph = t < B.white + .2 || t > B.loop; phone.visible = ph; if (ph) { const k = t > B.loop ? p(t, B.loop, B.end) : 1; phone.position.copy(PHONE.p).add(V(0, (k - 1) * 5 - p(t, 2.95, 4.2) * 3 * (t < 10), 0)); phone.quaternion.copy(PHONE.q); }
  // scenery type
  const zt = wall.position.z + .02, s1 = 1 - p(t, 3.0, 3.3, E.in), s2 = p(t, 3.25, 3.75, E.back) * (1 - p(t, 7, 7.1)), lp = t > B.loop ? p(t, B.loop + .1, B.end) : 0;
  big.n90.visible = big.inv.visible = t < 3.35 || lp > 0; big.n90.position.set(0, 2.55, zt); big.inv.position.set(0, .62, zt); const n = t > B.loop ? lp : s1; big.n90.rotation.x = big.inv.rotation.x = (1 - n) * 1.5; big.n90.material.opacity = big.inv.material.opacity = cl(n * 1.4);
  big.h3.visible = big.hrs.visible = t > 3.2 && t < 7.1; big.h3.position.set(0, 2.5, zt); big.hrs.position.set(0, .72, zt); big.h3.rotation.x = big.hrs.rotation.x = (s2 - 1) * 1.5; big.h3.material.opacity = big.hrs.material.opacity = cl(s2);
  rows.forEach((m, r) => { const k = p(t, 15.9 + r * .03, 16.3 + r * .03, E.out) * (1 - p(t, B.ring, 22.2)); m.visible = k > 0; m.material.opacity = k * (dim > .5 && r !== HOLE.r ? .55 : 1); m.position.x = -5.5 - (1 - k) * 1.2; });
  heads.forEach((m, c) => { const k = p(t, 15.8 + c * .04, 16.2 + c * .04, E.out) * (1 - p(t, B.ring, 22.2)); m.visible = k > 0; m.material.opacity = k * (dim > .5 && c !== HOLE.c ? .55 : 1); });
  const hk = p(t, B.plunge - .12, B.plunge + .25) * (1 - p(t, B.ring, 22.2)); hole.visible = hk > 0; hole.material.opacity = hk; hole.position.z = -.03;
  { const m = t > 25 ? KM(t) : 0; big.k.visible = m > .01; big.k.scale.setScalar(.8 + .2 * p(t, 26.35, 26.75, E.back)); big.k.rotation.y = .32 * Math.sin((t - 26.4) * 1.1); big.k.children.forEach(c => { c.material.opacity = m; }); }
  gate.visible = t > B.world - .05 && t < 15.5; const gk = p(t, 10.4, 10.9, E.out) * (1 - p(t, 14.7, 15.3)); gate.scale.setScalar(Math.max(.001, gk)); gateGlow.material.opacity = .16 + .05 * Math.sin(t * 9);
}

const SUB = t => (t < 2.5 ? 18 : t < 3 ? 6 : t < 7.02 ? 8 : t < 10.3 ? 4 : t < 12.2 ? 10 : t < 14.2 ? 6 : t < 16.6 ? 14 : t < 18 ? 3 : t < 19.4 ? 9 : t < 21.1 ? 3 : t < 23 ? 14 : t < 25.3 ? 8 : t < 26.4 ? 12 : t < 29.5 ? 3 : 12);
export const frame = { subs: 0 };
export function render(t, { subs = 0, shutter = .5 } = {}) {
  t = cl(t, 0, B.end - 1e-4); if (t > 7.02 && t < B.click + .02) { if (frame.pile) return; t = 7.02; frame.pile = true; } else frame.pile = false;
  const n = subs || frame.subs || SUB(t), jit = i => [hash(i, 21) - .5, hash(i, 22) - .5]; const old = R.autoClear;
  for (let i = 0; i < n; i++) {
    const [jx, jy] = n === 1 ? [0, 0] : jit(i); C.setViewOffset(W, H, jx, 150 + jy, W, H); state(cl(t + (i / n - .5) * shutter / 30, 0, B.end - 1e-4));
    const fd = t < 4.6 ? .02 : t > 12.2 && t < 14.4 ? .035 : 0; if (fd && n > 2) { const f = t < 4.6 ? 9.5 : 4.3, a = i / n * 6.283 * 2.618, r = Math.sqrt((i + .5) / n) * fd * 1.6, dx = Math.cos(a) * r, dy = Math.sin(a) * r, v = V(dx, dy, 0).applyQuaternion(C.quaternion); C.position.add(v); C.rotateY(dx / f); C.rotateX(-dy / f); C.updateMatrixWorld(); }
    R.setRenderTarget(acc.rt); R.autoClear = true; R.render(S, C);
    acc.q.material = acc.add; acc.add.uniforms.a.value = acc.rt.texture; acc.add.uniforms.w.value = 1 / n; R.setRenderTarget(acc.sum); R.autoClear = false; if (!i) { R.setClearColor(0, 0); R.clear(); } R.render(acc.sc, acc.cam);
  }
  acc.q.material = acc.out; const u = acc.out.uniforms; u.a.value = acc.sum.texture; u.t.value = Math.floor(t * 30) % 97 / 97; u.vg.value = .3 + .5 * p(t, B.plunge, 19.2) * (1 - p(t, B.ring, 22.4)); const fw = t > B.stamp ? .55 * Math.exp(-(t - B.stamp) * 9) : 0; u.fl.value.set(1, .3, .33, fw);
  R.setRenderTarget(null); R.autoClear = true; R.render(acc.sc, acc.cam); R.autoClear = old; state(t); C.setViewOffset(W, H, 0, 150, W, H); C.updateMatrixWorld();
}
// screen position of a point on the hero sheet, for the labels that peel off it
export const project = (i, x, y) => { const o = paper[i]; o.updateMatrixWorld(); const v = V(x, y, 0).applyMatrix4(o.matrixWorld).project(C); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
export { B, HERO, p, E, cl, mix, TM, wordAt };
