// One continuous shot: four things plug in, a year of calendar days turns into a city, and the city turns into a report.
// Everything is a pure function of t (seconds). Two sets: A (hook and the plug-in box) sits at z = +600, the city and the report sit at the origin.
import * as T from './lib/three.module.min.js';
import TM from './timing.js';

const W = 1080, H = 1920, NAVY = '#0A1628', TEAL = '#34D3A6', RED = '#FF4D55', AZ = 600;
export const B = {
  flip: 2.2, con: 3.95, ins: [7.8, 8.8, 9.62, 10.6], chat: 11.15, type0: 11.5, type1: 14.5, click: 15.3, open: 15.7,
  drop: 16.03, flip0: 15.98, tilt: 16.75, rise: 17.0, ignite: 17.45, chase: 18.2, crane: 19.05, morph: 19.45, head: 20.55, sec: [21.3, 23.45, 25.45, 27.45], tot: 30.05, jan: 32.95, stamp: 38.1, cards: 39.75, cta: 41.85, word: 42.3, lens: 45.3, cut: 45.72, end: 46,
};
const DAYS = 138;
export const AMT = [468, 31, 195, 252], TOTAL = 946;

// ---------- maths ----------
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const hash = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
export const E = {
  io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, out: k => 1 - (1 - k) ** 4, in: k => k * k * k, lin: k => k, sm: k => k * k * (3 - 2 * k),
  back: k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2,
};
export const p = (t, a, b, e = E.io) => e(cl((t - a) / (b - a)));
const track = keys => t => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) {
    const [a, va] = keys[i - 1], [b, vb, e] = keys[i], k = (e || E.io)((t - a) / (b - a));
    return Array.isArray(va) ? va.map((v, j) => mix(v, vb[j], k)) : mix(va, vb, k);
  }
  return keys.at(-1)[1];
};
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, 'YXZ'));
export const wordAt = (w, n = 0) => TM.words.filter(x => x[0].toLowerCase() === w.toLowerCase())[n][1];

// ---------- data: every figure on screen comes from here ----------
const CAL = Array.from({ length: 360 }, (_, i) => { const d = new Date(Date.UTC(2025, 3, 6 + i)); return { m: (d.getUTCMonth() + 9) % 12, d: d.getUTCDate(), w: (d.getUTCDay() + 6) % 7, off: (new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).getUTCDay() + 6) % 7, wk: Math.floor(i / 7), date: d }; });
const AWAY = [2, 18, 19, 37, 38, 51]; // weeks off, leaving 46 weeks of three days
const VIS = CAL.map((c, i) => [1, 3, 4].includes(c.w) && !AWAY.includes(c.wk) ? i : -1).filter(i => i >= 0).slice(0, DAYS);
// 138 days x 38 miles x 45p, less the 560 of petrol already claimed; 25 to 50 hours a month at home is 10 a month; 750 of kit; all at 20% + 6%; Marriage Allowance is a flat 252
const SUMS = [Math.round((DAYS * 38 * .45 - 560) * .26), Math.round(120 * .26), Math.round(750 * .26), 252];
if (VIS.length !== DAYS || SUMS.join() !== AMT.join() || AMT.reduce((a, b) => a + b) !== TOTAL) throw Error('the sums on screen do not add up: ' + SUMS);

// ---------- canvases ----------
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, a = 8) => { const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = a; return x; };
const text = (x, s, px, py, f, col, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(s, px, py); };
const SHOP = [['PETROL', 'Pump 4'], ['SCISSORS', 'Salon Direct'], ['PARKING', '2 hours'], ['TOWELS', 'Pack of 12'], ['PETROL', 'Pump 2'], ['COLOUR', 'Salon Direct'], ['PHONE', 'Monthly bill'], ['HAIRDRYER', 'Salon Direct']];
const slip = i => cv(300, 540, (x, w, h) => {
  const [a, b] = SHOP[i % 8], amt = 6 + Math.round(hash(i, 8) * 6000) / 100; x.fillStyle = '#FDFDFB'; x.beginPath(); x.moveTo(0, 0); for (let k = 0; k <= 12; k++) x.lineTo(k * 25, h - (k % 2 ? 0 : 14)); x.lineTo(w, 0); x.fill();
  text(x, a, w / 2, 74, `700 ${a.length > 7 ? 46 : 56}px SG`, NAVY, 'center'); text(x, b, w / 2, 112, '600 24px IN', '#7B879B', 'center');
  x.fillStyle = '#C3CCDA'; for (let k = 0; k < 5; k++) { x.fillRect(30, 158 + k * 38, 90 + hash(i, k) * 70, 11); x.fillRect(218, 158 + k * 38, 52, 11); }
  x.fillStyle = NAVY; x.fillRect(30, 372, 240, 4); text(x, 'TOTAL', 30, 424, '600 28px IN', NAVY); text(x, '£' + amt.toFixed(2), 270, 480, '700 56px SG', NAVY, 'right');
});
const DOC = ['Bank statements', 'Receipts', 'Calendar', 'About me'], DCOL = ['#2673F2', '#FF4D55', '#34D3A6', '#FFB020'];
const doc = i => cv(1200, 860, (x, w, h) => { // only the top strip shows once it is plugged in
  x.fillStyle = '#FDFDFB'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.fillStyle = DCOL[i]; x.beginPath(); x.roundRect(48, 50, 120, 120, 30); x.fill(); text(x, DOC[i], 206, 146, '700 108px SG', NAVY); x.fillStyle = '#C3CCDA';
  if (i === 0) for (let k = 0; k < 7; k++) { x.fillRect(48, 250 + k * 80, 520 + hash(k, 1) * 200, 22); x.fillRect(1000, 250 + k * 80, 150, 22); }
  if (i === 1) for (let k = 0; k < 4; k++) { x.strokeStyle = '#C3CCDA'; x.lineWidth = 10; x.strokeRect(60 + k * 280, 240, 230, 420); for (let j = 0; j < 4; j++) x.fillRect(90 + k * 280, 290 + j * 60, 150, 16); }
  if (i === 2) for (let k = 0; k < 28; k++) { x.fillStyle = [1, 3, 4].includes(k % 7) ? '#34D3A6' : '#DDE4EE'; x.beginPath(); x.roundRect(48 + (k % 7) * 160, 240 + Math.floor(k / 7) * 110, 140, 90, 16); x.fill(); }
  if (i === 3) ['Mobile hairdresser, first tax return', 'Started April 2025', 'Married', 'Do my admin at home'].forEach((s, k) => text(x, s, 60, 320 + k * 96, '600 60px IN', '#3B4A63'));
});
const RW = 900, RPX = 180, H0 = 560, HS = 640, TB = 520, RT = 420, RHT = H0 + 5 * HS + TB + RT, secY = k => H0 + k * HS + (k > 3 ? TB : 0), totPx = H0 + 4 * HS; // the report, in pixels; 180 px = 1 unit
const SEC = [['Business miles', '138 days of client visits at about', '38 miles a day. No mileage claimed.'], ['Working from home', 'About 8 hours a week of bookings and', 'accounts. Nothing claimed.'], ['Kit before day one', '£750 of scissors, dryers and a trolley,', 'bought before the first client.'], ['Marriage Allowance', 'You are married, and your husband', 'earned about £11,000.'], ['Plan for January', 'If you owe £1,000 or more, you may', 'have to pay half as much again.']];
const ASK = [['Can I claim 45p a mile', 'instead of petrol?'], ['Do my hours at home', 'count for the flat rate?'], ['Can this count from my', 'first day of trading?'], ['Can my husband transfer', 'his allowance to me?'], ['Will I have to make', 'payments on account?']];
const report = () => cv(RW, RHT, (x, w, h) => {
  x.fillStyle = '#FDFDFB'; x.beginPath(); x.roundRect(0, 0, w, h, 26); x.fill(); x.fillStyle = TEAL; x.beginPath(); x.roundRect(0, 0, w, 40, [26, 26, 0, 0]); x.fill();
  text(x, 'What Maya', 60, 190, '700 116px SG', NAVY); text(x, 'might have missed', 60, 306, '700 90px SG', NAVY); text(x, 'Tax return 2025 to 2026. Example figures.', 60, 382, '600 36px IN', '#5B6880'); x.fillStyle = NAVY; x.fillRect(60, 440, w - 120, 6);
  SEC.forEach(([a, b, c], k) => { const y = secY(k); x.fillStyle = k > 3 ? RED : NAVY; x.beginPath(); x.arc(92, y + 50, 36, 0, 7); x.fill(); text(x, k > 3 ? '!' : String(k + 1), 92, y + 66, '700 44px SG', '#fff', 'center'); text(x, a, 148, y + 68, '700 50px SG', NAVY); text(x, b, 60, y + 158, '600 38px IN', '#4A5871'); text(x, c, 60, y + 208, '600 38px IN', '#4A5871'); x.fillStyle = '#EDF1F7'; x.beginPath(); x.roundRect(60, y + 252, w - 120, 270, 30); x.fill(); x.fillStyle = '#DDE4EE'; x.fillRect(60, y + 566, w - 120, 4); });
  text(x, 'Worth asking about', w / 2, totPx + 70, '700 72px SG', NAVY, 'center'); x.fillStyle = '#DDE4EE'; x.fillRect(60, totPx + 456, w - 120, 4);
  const y = secY(4) + HS; text(x, 'Not advice, and not a promise.', w / 2, y + 40, '600 44px IN', '#4A5871', 'center'); text(x, 'Get an accountant to check every line.', w / 2, y + 102, '600 44px IN', '#4A5871', 'center');
});
const ask = k => cv(1560, 540, (x, w, h) => { x.fillStyle = TEAL; x.beginPath(); x.roundRect(0, 0, w, h, 64); x.fill(); text(x, 'ASK YOUR ACCOUNTANT', 80, 118, '600 58px IN', '#0A4F3D'); text(x, ASK[k][0], 80, 268, '700 112px SG', NAVY); text(x, ASK[k][1], 80, 408, '700 112px SG', NAVY); });
const card = k => cv(1560, 310, (x, w, h) => { x.fillStyle = TEAL; x.beginPath(); x.roundRect(0, 0, w, h, 60); x.fill(); x.fillStyle = NAVY; x.beginPath(); x.arc(150, h / 2, 74, 0, 7); x.fill(); text(x, String(k + 1), 150, h / 2 + 34, '700 96px SG', '#fff', 'center'); text(x, ASK[k][0], 280, 134, '700 98px SG', NAVY); text(x, ASK[k][1], 280, 244, '700 98px SG', NAVY); });
const plate = (s, bg, fg, w = 1240, h = 290, px = 158) => cv(w, h, x => { x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, 44); x.fill(); const L = s.split('\n'); L.forEach((l, i) => text(x, l, w / 2, h / 2 + px * .36 + (i - (L.length - 1) / 2) * px * 1.12, `700 ${px}px SG`, fg, 'center')); });
const typ = (s, px, col, w, h, al = 'center') => cv(w, h, x => { x.textBaseline = 'middle'; text(x, s, al === 'left' ? 4 : w / 2, h / 2, `700 ${px}px SG`, col, al); });

// ---------- layout of the calendar and the streets it turns into ----------
const PX = 1.02, bx = m => m % 3, by = m => Math.floor(m / 3), cellX = c => (bx(c.m) - 1) * 8.3 + (c.w - 3) * PX, row = c => Math.floor((c.d - 1 + c.off) / 7), cellZ = c => (by(c.m) - 1.5) * 7.9 + (row(c) - 2.5) * PX + .5;
const XS = []; for (let b = 0; b < 3; b++) for (let c = 0; c < 8; c++) XS.push((b - 1) * 8.3 + (c - 3.5) * PX);
const ZS = []; for (let b = 0; b < 4; b++) for (let r = 0; r < 7; r++) ZS.push((b - 1.5) * 7.9 + (r - 3) * PX + .5);
const CAR = 21, HZ = .5, near = (a, v) => a.reduce((m, x) => Math.abs(x - v) < Math.abs(m - v) ? x : m);
const PATHS = VIS.map((v, n) => {
  const c = CAL[v]; let pts = [[0, HZ]], x = 0, z = HZ; const go = (nx, nz) => { if (Math.abs(nx - x) + Math.abs(nz - z) > .01) pts.push([x = nx, z = nz]); };
  for (const [sx, sz] of [[near(XS, cellX(c) + .5), near(ZS, cellZ(c) + .5)], ...Array.from({ length: 1 + (hash(n, 11) > .45) }, (_, k) => [XS[Math.floor(hash(n, 12 + k) * 24)], ZS[Math.floor(hash(n, 15 + k) * 28)]])]) { go(sx, z); go(sx, sz); } go(x, HZ); go(0, HZ);
  if (n === 0) pts = [[4.15, 19], [4.15, -19]]; // the car's street: the wide one between two columns of months
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1])); return { pts, L, len: L.at(-1), t0: n ? B.ignite + hash(n, 21) * 1.5 : B.chase - .3, dur: n ? .8 + hash(n, 22) * .5 : L.at(-1) / CAR };
});
const carZ = t => 19 - CAR * (t - B.chase + .3);

// ---------- scene ----------
let R, S, C, A, K, ground, shade, key, hemi, red, tiles, aK, aN, labels = [], ribbon, car, house, longR, acc, drops = [], rowsA = [], rowsB = [], rowsC = [], con, docs = [], leds = [], amts = [], asks = [], quick = [], totS, stampS, big = {}, uNum = { value: 1 };
const BEND = 'uniform vec3 uB; vec3 bd(vec3 q){ q.z+=uB.x*q.y*q.y+uB.y*sin(q.y*3.+uB.z)*.12+uB.x*.4*q.x*q.y; return q; }';
function bendy(m, u, depth) { m.onBeforeCompile = s => { s.uniforms.uB = u; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + BEND).replace('#include <begin_vertex>', 'vec3 transformed=bd(position);'); if (!depth) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(vec3(-uB.x*.4*position.y,-(2.*uB.x*position.y+uB.y*.36*cos(position.y*3.+uB.z)+uB.x*.4*position.x),1.));'); }; m.customProgramCacheKey = () => 'bend' + !!depth; }
function sheet(c, w, h, seg = 14) {
  const u = { value: V() }, map = tex(c), m = new T.MeshLambertMaterial({ map, side: T.DoubleSide, alphaTest: .5 }); bendy(m, u); m.shadowSide = T.DoubleSide; const d = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map, alphaTest: .5, side: T.DoubleSide }); bendy(d, u, true);
  const o = new T.Mesh(new T.PlaneGeometry(w, h, 4, seg), m); o.customDepthMaterial = d; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.b = u.value; return o;
}
function slab(c, w, h, front, side, n = 16, d = .4) { // real lettering with thickness: a stack of cut-out layers
  const g = new T.Group(), map = tex(c); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, alphaTest: .5, color: i === n - 1 ? front : side })); m.position.z = i * d / n; if (i === n - 1) { m.castShadow = true; m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map, alphaTest: .5 }); } g.add(m); } return g;
}
const flat = (c, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false })); return m; };
const lam = (c, o = {}) => new T.MeshLambertMaterial({ color: c, ...o });
const box = (w, h, d, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; };

const TOP = 1.2 + RHT / RPX, KZ = 30, CH = 1.0, Y = px => TOP - px / RPX; // Y: height of a point on the report, from its pixel row
export async function init(canvas) {
  await Promise.all(['700 40px SG', '600 40px IN', '800 40px IN'].map(f => document.fonts.load(f)));
  R = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setSize(W, H, false); R.setPixelRatio(1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NoToneMapping;
  S = new T.Scene(); C = new T.PerspectiveCamera(40, W / H, .04, 900); S.background = new T.Color('#1F6BEE'); S.fog = new T.Fog('#1F6BEE', 50, 200);
  hemi = new T.HemisphereLight('#ffffff', '#b9d2ff', 1.9); key = new T.DirectionalLight('#fff2df', 1.9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0008; key.shadow.normalBias = .03; key.shadow.radius = 4; red = new T.PointLight(RED, 0, 14, 1.4); S.add(hemi, key, key.target, red);
  ground = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.MeshBasicMaterial({ color: '#1F6BEE' })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.01; shade = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.ShadowMaterial({ color: '#0A2F86', opacity: .55 })); shade.rotation.x = -Math.PI / 2; shade.receiveShadow = true; S.add(ground, shade);
  A = new T.Group(); A.position.z = AZ; K = new T.Group(); S.add(A, K);

  // ----- set A: the hook, then the box four things plug into
  const row = (o, y, list) => { o.position.set(0, y, 0); o.userData.y = y; A.add(o); list.push(o); }, navyT = (s, px = 170) => flat(typ(s, px, NAVY, 1100, 210), 4.4, .84), bigT = s => slab(typ(s, 270, '#fff', 1500, 380), 5.0, 1.267, '#ffffff', '#A9C4F5');
  row(slab(plate("DON'T ASK AI", RED, '#fff'), 4.1, .96, '#ffffff', '#B32F38', 8, .16), 5.35, rowsA); row(navyT('to do your'), 4.45, rowsA); row(bigT('tax return'), 3.5, rowsA);
  row(slab(plate('ASK IT', TEAL, NAVY, 800), 2.65, .96, '#ffffff', '#1F9C79', 8, .16), 5.35, rowsB); row(navyT("what you've"), 4.45, rowsB); row(bigT('missed'), 3.5, rowsB);
  row(bigT('Maya'), 5.0, rowsC); row(navyT('mobile hairdresser', 112), 4.12, rowsC); row(navyT('first tax return', 112), 3.5, rowsC);
  drops = Array.from({ length: 38 }, (_, i) => { const o = sheet(slip(i), 1, 1.8); A.add(o); return o; });
  con = new T.Group(); { const g = new T.Mesh(new T.BoxGeometry(4.7, 1.35, 3.3), [0, 1, 2, 3].map(() => lam('#0F2347')).concat([new T.MeshLambertMaterial({ map: tex(cv(1410, 405, (x, w, h) => { x.fillStyle = '#0F2347'; x.fillRect(0, 0, w, h); text(x, 'Claude', 80, 262, '700 170px SG', '#fff'); })) }), lam('#0F2347')])); g.position.y = .675; g.castShadow = g.receiveShadow = true; con.add(g);
    for (let i = 0; i < 4; i++) { const s = new T.Mesh(new T.PlaneGeometry(4.2, .2), new T.MeshBasicMaterial({ color: '#050B18' })); s.rotation.x = -Math.PI / 2; s.position.set(0, 1.356, 1.05 - i * .7); con.add(s); const l = new T.Mesh(new T.CircleGeometry(.15, 32), new T.MeshBasicMaterial({ color: '#2A4372' })); l.position.set(.55 + i * .47, .68, 1.656); leds.push(l); con.add(l); const o = sheet(doc(i), 3.9, 2.795, 6); docs.push(o); A.add(o); } } A.add(con);

  // ----- the calendar that becomes a city
  const g = new T.BoxGeometry(1, 1, 1); g.translate(0, .5, 0); aN = new T.InstancedBufferAttribute(new Float32Array(CAL.map(c => c.d)), 1); aK = new T.InstancedBufferAttribute(new Float32Array(CAL.length), 1); g.setAttribute('aN', aN); g.setAttribute('aK', aK);
  const at = tex(cv(1024, 1024, x => { x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 1024); x.textBaseline = 'middle'; for (let d = 1; d < 32; d++) text(x, String(d), (d % 6) * 170 + 85, Math.floor(d / 6) * 170 + 92, '700 104px SG', '#fff', 'center'); })); at.colorSpace = T.NoColorSpace;
  const mt = lam('#ffffff'); mt.onBeforeCompile = s => { s.uniforms.uA = { value: at }; s.uniforms.uNum = uNum; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aN,aK; varying float vK,vTop; varying vec2 vA;').replace('#include <begin_vertex>', 'vec3 transformed=position; vK=aK; vTop=step(.5,normal.y); vec2 g=vec2(mod(aN,6.),floor(aN/6.)); vA=vec2((g.x+position.x+.5)*170./1024.,1.-(g.y+position.z+.5)*170./1024.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK,vTop; varying vec2 vA; uniform sampler2D uA; uniform float uNum;').replace('#include <map_fragment>', 'vec3 on=vec3(.035,.65,.38), ink=mix(vec3(.004,.008,.02),vec3(1.),vK); float n=texture2D(uA,vA).r*vTop*uNum; diffuseColor.rgb=mix(mix(vec3(.93,.95,1.),on,vK),ink,n);'); };
  tiles = new T.InstancedMesh(g, mt, CAL.length); tiles.castShadow = tiles.receiveShadow = true; tiles.frustumCulled = false; K.add(tiles);
  for (let m = 0; m < 12; m++) { const o = flat(typ(['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March'][m], 120, '#fff', 800, 160, 'left'), 5.2, 1.04); o.rotation.x = -Math.PI / 2; o.position.set((bx(m) - 1) * 8.3 - .92, .03, (by(m) - 1.5) * 7.9 - 3.12); labels.push(o); K.add(o); }
  { // every day's round trip, as one ribbon mesh that can also fly up and become a line of the receipt
    const P = [], U = [], I = []; PATHS.forEach((q, n) => { for (let i = 1; i < q.pts.length; i++) { const [ax, az] = q.pts[i - 1], [cx, cz] = q.pts[i], L = q.L[i] - q.L[i - 1], ux = (cx - ax) / L, uz = (cz - az) / L, w = n < 4 ? .085 : .05, o = (hash(n, 31) - .5) * .13 * (n > 3), y = .035 + n * .0012, v = P.length / 3; for (const [e, s] of [[0, -1], [0, 1], [1, -1], [1, 1]]) { const d = e ? L + w : -w; P.push(ax + ux * d - uz * s * w + o, y, az + uz * d + ux * s * w + o); U.push((q.L[i - 1] + d) / q.len, s, n, q.t0, q.dur, q.len); } I.push(v, v + 1, v + 2, v + 2, v + 1, v + 3); } });
    const G = new T.BufferGeometry(), ib = new T.InterleavedBuffer(new Float32Array(U), 6); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('aA', new T.InterleavedBufferAttribute(ib, 4, 0)); G.setAttribute('aB', new T.InterleavedBufferAttribute(ib, 2, 4)); G.setIndex(I);
    ribbon = new T.Mesh(G, new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uM: { value: 0 }, uTop: { value: 0 }, uF: { value: 1 } }, vertexShader: `attribute vec4 aA; attribute vec2 aB; uniform float uT,uM,uTop; varying float vS,vP,vL,vM;
      void main(){ vec3 q=position; float m=clamp((uM-aA.z/138.*.55)/.45,0.,1.); m=m*m*(3.-2.*m); vec3 r=vec3((aA.x-.5)*4.4,uTop-aA.z*${(RHT / RPX / DAYS).toFixed(5)}+aA.y*.05,.06); vec3 w=mix(q,r,m); float a=sin(m*3.14159); w.z+=a*7.; w.x+=a*sin(aA.z*1.7)*5.; vS=aA.x; vP=(uT-aA.w)/aB.x; vL=aB.y; vM=m; gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.); }`,
      fragmentShader: 'varying float vS,vP,vL,vM; uniform float uF; void main(){ if(vS>vP) discard; float h=exp(-(vP-vS)*vL*.55)*step(vP,1.25); vec3 c=mix(vec3(.10,.95,.58),vec3(1.),h)*(1.+h*2.2); gl_FragColor=vec4(mix(c,vec3(.55,.75,.95),vM*.6),.94*uF); }' })); ribbon.frustumCulled = false; ribbon.renderOrder = 3; K.add(ribbon);
  }
  car = new T.Group(); { const paint = new T.MeshPhongMaterial({ color: '#FF4D55', shininess: 80, specular: '#ffb3b7' }), rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2; s.moveTo(x + r, 0); s.lineTo(x + w - r, 0); s.quadraticCurveTo(x + w, 0, x + w, r); s.lineTo(x + w, h - r); s.quadraticCurveTo(x + w, h, x + w - r, h); s.lineTo(x + r, h); s.quadraticCurveTo(x, h, x, h - r); s.lineTo(x, r); s.quadraticCurveTo(x, 0, x + r, 0); return s; }, ex = (w, h, d, r, m) => { const g = new T.ExtrudeGeometry(rr(w, h, r), { depth: d, bevelSize: .03, bevelThickness: .04, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -d / 2); const o = new T.Mesh(g, m); o.castShadow = true; return o; };
    const b = ex(.82, .34, 1.7, .1, paint), c = ex(.7, .32, .85, .12, lam('#13294D')), roof = ex(.66, .06, .72, .03, paint); b.position.y = .16; c.position.set(0, .48, .1); roof.position.set(0, .79, .1); car.add(b, c, roof); for (const [x, z] of [[-.42, -.55], [.42, -.55], [-.42, .55], [.42, .55]]) { const w = new T.Mesh(new T.CylinderGeometry(.19, .19, .16, 20), lam('#0A1628')); w.rotation.z = Math.PI / 2; w.position.set(x, .19, z); w.castShadow = true; car.add(w); } for (const x of [-.27, .27]) { const l = new T.Mesh(new T.PlaneGeometry(.18, .1), new T.MeshBasicMaterial({ color: '#FFD9DB' })); l.position.set(x, .38, .9); car.add(l); } { const l = new T.Mesh(new T.PlaneGeometry(.34, .1), new T.MeshBasicMaterial({ map: tex(cv(340, 100, x => { x.fillStyle = '#FFD84D'; x.fillRect(0, 0, 340, 100); text(x, 'MAYA 1', 170, 78, '700 78px SG', NAVY, 'center'); })) })); l.position.set(0, .26, .905); car.add(l); } car.scale.setScalar(.27); K.add(car); }
  house = new T.Group(); { const b = box(.8, .55, .7, lam('#ffffff')), r = new T.Mesh(new T.ConeGeometry(.72, .5, 4), lam(RED)); b.position.y = .28; r.position.y = .8; r.rotation.y = Math.PI / 4; r.castShadow = true; const d = new T.Mesh(new T.PlaneGeometry(.18, .32), new T.MeshBasicMaterial({ color: NAVY })); d.position.set(0, .17, .352); house.add(b, r, d); house.position.set(0, 0, HZ - .75); K.add(house); }
  longR = sheet(report(), RW / RPX, RHT / RPX, 160); longR.position.set(0, TOP - RHT / RPX / 2, 0); { const f = longR.material.onBeforeCompile, u = longR.uR = { value: 1 }; longR.material.onBeforeCompile = s => { f(s); s.uniforms.uR = u; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uR;').replace('#include <map_fragment>', '#include <map_fragment>\n if(1.-vMapUv.y>uR) discard;'); }; longR.material.customProgramCacheKey = () => 'long'; longR.castShadow = false; } K.add(longR);
  const lit = (c, w, h) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: .02 })); K.add(o); return o; };
  AMT.forEach(a => { const o = slab(typ('£' + a, 190, '#fff', 520, 220), 1.36, .575, '#0B8F6C', '#7FD9BF', 10, .16); amts.push(o); K.add(o); }); ASK.forEach((_, k) => asks.push(lit(ask(k), 4.333, 1.5))); AMT.forEach((_, k) => quick.push(lit(card(k), 4.333, .861)));
  totS = slab(typ('£' + TOTAL, 420, '#fff', 1100, 480), 4.3, 1.876, '#0B8F6C', '#7FD9BF', 16, .34); stampS = slab(plate('GET IT CHECKED\nBY AN ACCOUNTANT', RED, '#fff', 1400, 520, 142), 4.5, 1.671, '#ffffff', '#B32F38', 10, .2); K.add(totS, stampS);
  { const im = new Image(); im.src = 'assets/logo.png'; await im.decode(); const c = cv(im.width, im.height, x => { x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, im.width, im.height); }); big.k = slab(c, 3.5 * im.width / im.height, 3.5, '#ffffff', '#A9C4F5', 18, .5); K.add(big.k); }

  // accumulation: motion blur, depth of field and anti-aliasing all come from averaging sub-frames
  const o = { type: T.HalfFloatType, depthBuffer: false }, q = new T.Mesh(new T.PlaneGeometry(2, 2)), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new T.Scene(); sc.add(q); q.frustumCulled = false; const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  acc = { rt: new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType }), sum: new T.WebGLRenderTarget(W, H, o), q, cam, sc,
    add: new T.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;uniform sampler2D a;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(a,v).rgb,vec3(3.))*w,1.);}', uniforms: { a: { value: null }, w: { value: 1 } }, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, depthWrite: false }),
    out: new T.ShaderMaterial({ vertexShader: vs, uniforms: { a: { value: null }, t: { value: 0 }, vg: { value: .3 } }, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 v;uniform sampler2D a;uniform float t,vg;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t*3.1)*43758.5453);}
      void main(){vec3 c=texture2D(a,v).rgb; vec2 d=(v-vec2(.5,.58))*vec2(.9,1.); c*=1.-vg*smoothstep(.22,.85,length(d)); c=c/(1.+max(vec3(0.),c-.92)*.7); c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h(gl_FragCoord.xy)-.5)*.018; gl_FragColor=vec4(c,1.);}` }) };
}

// ---------- camera ----------
const cp = track([[-.3, [.45, 3.0, 12.7]], [0, [.35, 3.0, 12.4], E.lin], [B.flip, [-.35, 3.1, 11.6], E.lin], [B.con - .2, [.3, 3.3, 11.4], E.lin], [B.con + .9, [-1.5, 5.0, 14.6]], [B.chat + .2, [1.2, 4.6, 13.7], E.sm]]);
const cq = track([[-.3, [0, 3.0, 0]], [B.con - .2, [0, 3.0, 0]], [B.con + .9, [0, 2.05, 0]], [B.chat + .2, [0, 2.05, 0]]]);
const cp2 = track([[B.open, [0, 47, 0]], [B.tilt, [0, 61, 2], E.sm], [B.chase - .25, [-7, 19, 27]], [B.chase + .35, [4.15, CH, 14]]]);
const cq2 = track([[B.open, [0, 0, 0]], [B.tilt, [0, 0, 2], E.sm], [B.chase - .25, [0, 0, -1]], [B.chase + .35, [4.15, .1, 10]]]);
const mid = B.sec.map((s, k) => [s, Y(secY(k) + 300)]), totY = Y(totPx + 250), janY = Y(secY(4) + 450), LK = janY + 1;
const cp3 = track([[B.crane, [0, 0, 0]], [B.morph + .35, [5, 38, 36], E.io], [B.head, [.3, Y(420), 13.6], E.io], ...mid.flatMap(([t, y], k) => [[t - .32, k ? [.12, mid[k - 1][1] - .12, 12.6] : [.2, Y(440), 13.3], E.lin], [t + .22, [(k % 2 ? -.35 : .35), y, 12.9], E.io]]), [B.tot - .4, [-.2, mid[3][1] - .12, 12.6], E.lin], [B.tot + .35, [.2, totY, 13.2], E.io], [B.jan - .35, [-.2, totY - .12, 12.6], E.lin], [B.jan + .25, [.25, janY, 13.0], E.io], [B.cards - .15, [-.1, janY - .1, 12.4], E.lin], [B.cards + .75, [-.3, LK + .15, 15.9], E.io], [B.cta - .25, [.3, LK + .15, 15.5], E.lin], [B.cta + .6, [-1.6, 2.7, KZ + 12.8], E.io], [B.cut, [1.4, 2.9, KZ + 11.8], E.sm]]);
const cq3 = track([[B.crane, [0, 0, 0]], [B.morph + .35, [0, 4, 0], E.io], [B.head, [0, Y(430), 0], E.io], ...mid.flatMap(([t, y], k) => [[t - .32, k ? [0, mid[k - 1][1] - .12, 0] : [0, Y(450), 0], E.lin], [t + .22, [0, y, 0], E.io]]), [B.tot - .4, [0, mid[3][1] - .12, 0], E.lin], [B.tot + .35, [0, totY, 0], E.io], [B.jan - .35, [0, totY - .12, 0], E.lin], [B.jan + .25, [0, janY, 0], E.io], [B.cards - .15, [0, janY, 0]], [B.cards + .75, [0, LK, 0], E.io], [B.cta - .25, [0, LK, 0]], [B.cta + .6, [0, 2.5, KZ], E.io], [B.cut, [0, 2.5, KZ]]]);
const HITS = [[B.flip + .3, .05], ...B.ins.map(t => [t, .06]), ...B.sec.map(t => [t + .3, .04]), [B.tot + .3, .09], [B.jan + .3, .05], [B.stamp, .11], [B.cta + .5, .05]];

function camera(t) {
  const A0 = t < B.open || t >= B.cut, a = t >= B.cut ? t - B.end : t; let P, L, up = V(0, 1, 0), roll = 0;
  if (A0) { P = V(...cp(a)).add(V(0, 0, AZ)); L = V(...cq(a)).add(V(0, 0, AZ)); roll = .03 * Math.sin(a * .9 + 1); }
  else if (t < B.crane) {
    P = V(...cp2(t)); L = V(...cq2(t)); const k = p(t, B.tilt - .1, B.chase - .5, E.sm); up = V(0, k, -(1 - k)).normalize(); roll = .1 * Math.sin(p(t, B.tilt, B.chase + .2) * Math.PI);
    const c = p(t, B.chase - .1, B.chase + .3, E.sm), z = carZ(t); P.lerp(V(4.15, CH, z + 2.6), c); L.lerp(V(4.15, .1, z - .5), c);
  } else { P = V(...cp3(t)); L = V(...cq3(t)); if (t < B.morph + .35) { const z = carZ(t), k = p(t, B.crane, B.morph + .35, E.io); P = V(4.15, CH, z + 2.6).lerp(V(5, 38, 36), k); L = V(4.15, .1, z - .5).lerp(V(0, 4, 0), k); roll = -.1 * Math.sin(k * Math.PI); } }
  let sh = 0; for (const [s, m] of HITS) if (t > s && t < s + 1) sh += Math.exp(-(t - s) * 9) * Math.sin((t - s) * 55) * m;
  C.position.copy(P); C.position.y += sh; C.position.x += sh * .6; C.up.copy(up); C.lookAt(L); C.rotateZ(roll); C.updateMatrixWorld(); return { L, d: P.distanceTo(L), A0, a };
}

// ---------- set A ----------
const slotY = i => 1.55 + i * .86, slotZ = i => 1.05 - i * .7;
function setA(t) {
  const out = p(t, B.con - .45, B.con + .1, E.in);
  rowsA.forEach((o, i) => { const k = p(t, B.flip + i * .07, B.flip + .24 + i * .07, E.in); o.visible = k < 1; o.rotation.set(-k * Math.PI / 2, .07 * Math.sin(t * 1.3 + i), i ? 0 : -.05); });
  rowsB.forEach((o, i) => { const k = p(t, B.flip + .24 + i * .07, B.flip + .62 + i * .07, E.back); o.visible = k > 0 && out < 1; o.rotation.set((1 - k) * Math.PI / 2 - out, .07 * Math.sin(t * 1.3 + i), i ? 0 : .04); o.position.y = o.userData.y + out * 9; });
  rowsC.forEach((o, i) => { const k = p(t, B.con + .1 + i * .12, B.con + .6 + i * .12, E.back), q = p(t, B.ins[0] - 1.15, B.ins[0] - .6, E.in); o.visible = k > 0 && q < 1; o.rotation.set((1 - k) * Math.PI / 2 - q, .07 * Math.sin(t * 1.3 + i), 0); o.position.y = o.userData.y + q * 9; });
  const up = p(t, B.con, B.con + .7, E.back); con.visible = t > B.con; con.position.y = -2.2 * (1 - up); leds.forEach((l, i) => { const on = t > B.ins[i]; l.material.color.set(on ? '#5CF2C6' : '#2A4372'); l.scale.setScalar(1 + (on ? .8 * Math.exp(-(t - B.ins[i]) * 7) : 0)); });
  docs.forEach((o, i) => { const t0 = B.ins[i], k0 = p(t, t0 - .95, t0 - .22, E.out), k = p(t, t0 - .22, t0, E.in), s = i % 2 ? 1 : -1, set = t > t0 ? Math.exp(-(t - t0) * 11) * Math.sin((t - t0) * 40) * .05 : 0; o.visible = k0 > 0 && t > B.con; o.position.set(s * 6.5 * (1 - k0), mix(mix(7, slotY(i) + 2.3, k0), slotY(i), k) + set, slotZ(i) + (1 - k0) * 4); o.quaternion.copy(Q((1 - k0) * .8, s * (1 - k0) * 1.4, -s * (1 - k0) * .5)); o.b.set((1 - k) * .03, .35 * (1 - k), t * 4 + i); });
  const suck = B.ins[1], gust = 2.3 * p(t, B.flip, B.flip + 1.5, E.out), lift = Math.sin(p(t, B.flip, B.flip + 1.3, E.out) * Math.PI); // the flip whips the receipts round
  drops.forEach((o, i) => {
    const a = i * 2.39996 + t * .55 + gust * (.7 + .6 * hash(i, 13)), r = 2.9 + 1.5 * hash(i, 1), h = .3 + 6.4 * hash(i, 2), front = E.sm(cl(Math.sin(a) * 1.6 + .5)), wide = p(t, B.con - .3, B.con + .8) * 1.5; let P = V(Math.cos(a) * (r + wide) * .72, mix(h, .2 + h * .24, front) + .25 * Math.sin(t * 1.3 + i) + lift * (.5 + 1.3 * hash(i, 14)), Math.sin(a) * (r + wide) + .8), q = Q(hash(i, 4) * 6 + t * (.7 + hash(i, 7) * .6) + gust * 1.3, hash(i, 5) * 6 + t * .8 + gust, hash(i, 6) * 6), b = [.22 * Math.sin(t * 1.6 + i), .7 * Math.sin(t * 1.2 + i * 2), t * 3 + i], s = .62; o.visible = true;
    const t0 = suck - 1.15 + i * .024, k = p(t, t0, t0 + .5, E.io), k2 = p(t, t0 + .42, t0 + .62, E.in); if (k > 0) { P.lerp(V((hash(i, 3) - .5) * 2.2, slotY(1) + 2.9, slotZ(1)), k); q.slerp(Q(0, (hash(i, 9) - .5) * .4, 0), k); P.y -= k2 * 3.4; b = b.map(v => v * (1 - k)); s = mix(.62, .5, k); o.visible = k2 < 1; }
    if (t < 0 && i >= 30) { const j = i - 30, k = p(t, B.cut - B.end + .01, -.02, E.in), L = V((j % 3 - 1) * .52 + (j > 4 ? .2 : 0), (Math.floor(j / 3) - 1) * .8 + .2, -1.25 - j * .01).applyQuaternion(C.quaternion).add(C.position).sub(V(0, 0, AZ)); P = L.lerp(P, k); q = C.quaternion.clone().multiply(Q(0, 0, (hash(j, 2) - .5) * .5)).slerp(q, k); s = mix(.72, .62, k); b = b.map(v => v * k); }
    o.position.copy(P); o.quaternion.copy(q); o.scale.setScalar(s); o.b.set(...b);
  });
}

// ---------- city and report ----------
const M = new T.Matrix4(), LIT = new Set(VIS), LOW = CAL.map(c => Math.abs(cellX(c) - 4.15) < 1.9);
function city(t) {
  const night = p(t, B.stamp - .35, B.stamp + .1) * (1 - p(t, B.cta - .1, B.cta + .6)), late = t > B.cta - .3;
  CAL.forEach((c, i) => {
    const x = cellX(c), z = cellZ(c), d = Math.hypot(x, z - HZ), fl = LIT.has(i) ? p(t, B.flip0 + c.wk * .0135, B.flip0 + c.wk * .0135 + .3) : 0, k = p(t, B.rise + d * .03, B.rise + d * .03 + .6, E.back), h = LOW[i] ? .3 + .5 * hash(i, 41) : .2 + 1.9 * hash(i, 41) ** 2.2, s = mix(.9, .66, cl(k)), y = mix(.12, h, k);
    M.compose(V(x, fl > 0 && fl < 1 ? Math.sin(fl * Math.PI) * .9 : 0, z), Q(fl * Math.PI * 2, 0, 0), V(s, Math.max(.02, y), s)); tiles.setMatrixAt(i, M); aK.array[i] = fl > .25 ? 1 : 0;
  }); tiles.instanceMatrix.needsUpdate = aK.needsUpdate = true; uNum.value = 1 - p(t, B.rise, B.rise + .4); labels.forEach(o => { o.material.opacity = 1 - p(t, B.tilt, B.rise + .1); o.visible = o.material.opacity > 0; });
  const hs = p(t, B.rise + .2, B.rise + .8, E.back); house.visible = hs > .01; house.scale.setScalar(Math.max(.01, hs));
  const u = ribbon.material.uniforms; u.uT.value = t; u.uTop.value = TOP - .15; u.uM.value = late ? 0 : p(t, B.morph, B.morph + 1.0, E.lin); ribbon.visible = t > B.ignite; u.uF.value = late ? 1 : 1 - p(t, B.morph + .95, B.morph + 1.25);
  car.visible = t > B.chase - .3 && t < B.crane + .6; car.position.set(4.15, .05, carZ(t)); car.rotation.y = 0;
  const pap = t > B.morph + .4 && t < B.cta + .4; longR.visible = pap; const stops = [...B.sec.map((s, k) => [s, secY(k) + HS - 60]), [B.tot, totPx + 450], [B.jan, RHT * 1.02]], away = -40 * p(t, B.cards + .05, B.cards + .6, E.in); // the paper prints as far as the line being talked about
  longR.uR.value = p(t, B.morph + .45, B.morph + 1.2, E.lin) * stops.reduce((v, [s, px], i) => i ? mix(v, px, p(t, s - .3, s + .3)) : px, 0) / RHT; longR.position.y = TOP - RHT / RPX / 2 + away; longR.b.set(0, .35, t * 1.2);
  amts.forEach((o, k) => { const q = p(t, B.sec[k] + .12, B.sec[k] + .45, E.back); o.visible = pap && q > .01; o.position.set(758 / RPX - 2.5, Y(secY(k) + 52) + away, .12); o.scale.setScalar(Math.max(.01, q)); o.rotation.y = -.12; });
  asks.forEach((o, k) => { const t0 = k < 4 ? B.sec[k] + .55 : B.jan + .7, q = p(t, t0, t0 + .35, E.back), f = k < 4 ? p(t, B.cards + k * .08, B.cards + .6 + k * .08) : 0, y = Y(secY(k) + 387); o.visible = pap && q > .01 && f < .5; o.position.set(0, k < 4 ? mix(y, LK + 1.72 - k * .98, f) : y + away, .1 + Math.sin(f * Math.PI) * 3 + f * 2.4); o.rotation.set((1 - q) * 1.4 + f * Math.PI, 0, 0); o.scale.setScalar(Math.max(.01, q));
    if (k < 4) { const c = quick[k], g = p(t, B.cta - .3 + k * .03, B.cta + .1 + k * .03, E.in); c.visible = f >= .5 && g < 1; c.position.copy(o.position); c.position.x = g * 9; c.rotation.set((f - 1) * Math.PI, 0, -g * .5); } });
  const tk = p(t, B.tot + .1, B.tot + .45, E.back); totS.visible = pap && tk > .01; totS.position.set(0, Y(totPx + 260) + away, .15); totS.scale.setScalar(Math.max(.01, tk)); totS.rotation.y = .1 * Math.sin(t * 1.2);
  const sk = p(t, B.stamp - .3, B.stamp, E.in), so = p(t, B.cards - .1, B.cards + .5, E.in); stampS.visible = pap && sk > 0 && so < 1; stampS.position.set(0, Y(secY(4) + 615) - so * 6, mix(8, .5, sk)); stampS.rotation.set((1 - sk) * .9, 0, -.07 + (1 - sk) * .5); stampS.scale.setScalar(mix(1.6, 1, sk));
  const kk = p(t, B.cta + .2, B.cta + .85, E.back); big.k.visible = kk > .01 && t >= B.cta; big.k.position.set(0, mix(-3, 3.95, kk), KZ - .2); big.k.rotation.y = .3 * Math.sin((t - B.cta - .6) * .9);
  return night;
}
const lensDrops = t => { // receipts blow across the lens and hide the join back to the first frame
  drops.slice(30).forEach((o, j) => { const k = p(t, B.lens + j * .03, B.lens + .26 + j * .02, E.out), L = V((j % 3 - 1) * .52 + (j > 4 ? .2 : 0) + (1 - k) * (j % 2 ? 3 : -3), (Math.floor(j / 3) - 1) * .8 + .2 - (1 - k) * 2, -1.25 - j * .01 - (1 - k) * 2).applyQuaternion(C.quaternion).add(C.position); o.visible = k > 0; o.position.copy(L).sub(V(0, 0, AZ)); o.quaternion.copy(C.quaternion).multiply(Q((1 - k) * 2, (1 - k) * 2, (hash(j, 2) - .5) * .5)); o.scale.setScalar(.72); o.b.set(0, 0, 0); });
};

// ---------- frame ----------
const cBlue = new T.Color('#1F6BEE'), cNavy = new T.Color('#0B1F45'), cc = new T.Color();
function state(t) {
  const { L, d, A0, a } = camera(t); let night = 0;
  A.visible = A0 || t > B.lens; K.visible = !A0; if (A0) setA(a); else { night = city(t); if (t > B.lens) { A.children.forEach(o => { o.visible = false; }); lensDrops(t); } }
  cc.copy(cBlue).lerp(cNavy, night); S.background.copy(cc); S.fog.color.copy(cc); ground.material.color.copy(cc); S.fog.near = d * 1.1 + 28; S.fog.far = d * 2 + 95; shade.material.opacity = .55 * (1 - night);
  const f = L, e = cl(d * .62, 5, 34); key.target.position.copy(f); key.position.copy(f).add(V(-9, 17, 11).multiplyScalar(e / 9)); Object.assign(key.shadow.camera, { left: -e, right: e, top: e * 1.25, bottom: -e * 1.25, near: .1, far: e * 5.5 }); key.shadow.camera.updateProjectionMatrix();
  key.intensity = 1.9 * (1 - .6 * night); hemi.intensity = 1.9 * (1 - .5 * night); red.intensity = 0;
}
const SUB = t => { const near = (x, a, b) => t > x - a && t < x + b; return t < .7 ? 16 : t < B.con - .5 ? (near(B.flip, .05, .6) ? 14 : 8) : t < B.chat + .4 ? (B.ins.some(x => near(x, .95, .12)) || t < B.con + .9 ? 13 : 6) : t < B.tilt ? 8 : t < B.head + .1 ? 14 : t > B.lens - .05 ? 14 : B.sec.some(x => near(x, .35, .6)) || near(B.tot, .45, .5) || near(B.jan, .4, .4) || near(B.stamp, .35, .2) || near(B.cards, .2, 1) || near(B.cta, .3, .95) ? 14 : 4; };
export const frame = { subs: 0 };
export function render(t, { subs = 0, shutter = .5 } = {}) {
  t = cl(t, 0, B.end - 1e-4); if (t > B.chat + .3 && t < B.open) { if (frame.pile) return; t = B.chat + .3; frame.pile = true; } else frame.pile = false;
  const n = subs || frame.subs || SUB(t), old = R.autoClear;
  for (let i = 0; i < n; i++) {
    const [jx, jy] = n === 1 ? [0, 0] : [hash(i, 21) - .5, hash(i, 22) - .5]; C.setViewOffset(W, H, jx, 150 + jy, W, H); let ts = t + (i / n - .5) * shutter / 30; for (const c of [B.open, B.cut]) if (t >= c) ts = Math.max(ts, c); else ts = Math.min(ts, c - 1e-4); state(cl(ts, 0, B.end - 1e-4));
    const fd = t < B.chat ? [.03, 11.5] : t > B.chase + .3 && t < B.crane ? [.012, 2.8] : 0; if (fd && n > 2) { const a = i * 2.39996, r = Math.sqrt((i + .5) / n) * fd[0] * 1.6, dx = Math.cos(a) * r, dy = Math.sin(a) * r; C.position.add(V(dx, dy, 0).applyQuaternion(C.quaternion)); C.rotateY(dx / fd[1]); C.rotateX(-dy / fd[1]); C.updateMatrixWorld(); }
    R.setRenderTarget(acc.rt); R.autoClear = true; R.render(S, C); acc.q.material = acc.add; acc.add.uniforms.a.value = acc.rt.texture; acc.add.uniforms.w.value = 1 / n; R.setRenderTarget(acc.sum); R.autoClear = false; if (!i) { R.setClearColor(0, 0); R.clear(); } R.render(acc.sc, acc.cam);
  }
  acc.q.material = acc.out; const u = acc.out.uniforms; u.a.value = acc.sum.texture; u.t.value = Math.floor(t * 30) % 97 / 97; u.vg.value = .3; R.setRenderTarget(null); R.autoClear = true; R.render(acc.sc, acc.cam); R.autoClear = old; state(t); C.setViewOffset(W, H, 0, 150, W, H); C.updateMatrixWorld();
}
