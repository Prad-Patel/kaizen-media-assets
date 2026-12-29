// One continuous shot: a claim with no receipt, a road, a year of calendar days that turns into a city, and the receipt it prints.
// Everything is a pure function of t (seconds). Two sets: A (hook, spike, road, log) sits at z = +600, the city sits at the origin.
import * as T from './lib/three.module.min.js';
import TM from './timing.js';

const W = 1080, H = 1920, NAVY = '#0A1628', TEAL = '#34D3A6', RED = '#FF4D55', AZ = 600;
export const B = {
  spike: 3.35, stack0: 4.35, stack1: 6.9, n560: 5.4, road: 7.75, gantry: 10.55, log: 11.3, cover: 13.42, flip0: 13.62, flip1: 14.5, chat: 14.72, type0: 14.95, type1: 17.45, click: 17.95,
  card: 18.15, city: 20.6, rise: 21.1, rows: [22.0, 22.65, 23.25], drop: 24.03, crane: 25.75, count1: 27.35, morph: 27.5, total: 30.05, pull: 31.55, trap: 35.85, s55: 37.3, next: 39.1, s45: 40.7, cta: 41.95, word: 42.2, lens: 45.3, cut: 45.72, end: 46,
};
export const MILES = 5244, DAYS = 138;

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
export const LOG = VIS.map((i, n) => ({ i, mi: Math.round(24 + 28 * hash(n, 3)) })); { let d = MILES - LOG.reduce((s, x) => s + x.mi, 0), n = 0; while (d) { const s = Math.sign(d); LOG[n++ % DAYS].mi += s; d -= s; } }
if (LOG.length !== DAYS || LOG.reduce((s, x) => s + x.mi, 0) !== MILES || Math.round(MILES * .45) !== 2360 || Math.round((MILES * .45 - 560) * .26) !== 468) throw Error('the sums on screen do not add up');
const PET = Array.from({ length: 24 }, (_, i) => Math.round((14 + 19 * hash(i, 8)) * 100)); { let d = 56000 - PET.reduce((a, b) => a + b, 0), n = 0; while (d) { const s = Math.sign(d) * Math.min(Math.abs(d), 10); PET[n++ % 24] += s; d -= s; } }

// ---------- canvases ----------
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, a = 8) => { const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = a; return x; };
const text = (x, s, px, py, f, col, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(s, px, py); };
const petrol = i => cv(300, 540, (x, w, h) => {
  x.fillStyle = '#FDFDFB'; x.beginPath(); x.moveTo(0, 0); for (let k = 0; k <= 12; k++) x.lineTo(k * 25, h - (k % 2 ? 0 : 14)); x.lineTo(w, 0); x.fill();
  text(x, 'PETROL', w / 2, 74, '700 58px SG', NAVY, 'center'); text(x, ['Pump 4', 'Pump 2', 'Pump 7', 'Pump 1'][i % 4], w / 2, 112, '600 24px IN', '#7B879B', 'center');
  x.fillStyle = '#C3CCDA'; for (let k = 0; k < 5; k++) { x.fillRect(30, 158 + k * 38, 90 + hash(i, k) * 70, 11); x.fillRect(218, 158 + k * 38, 52, 11); }
  x.fillStyle = NAVY; x.fillRect(30, 372, 240, 4); text(x, 'TOTAL', 30, 424, '600 28px IN', NAVY); text(x, '£' + (PET[i % 24] / 100).toFixed(2), 270, 480, '700 56px SG', NAVY, 'right');
});
const logSheet = () => cv(1000, 1400, (x, w, h) => {
  x.fillStyle = '#FDFDFB'; x.fillRect(0, 0, w, h); x.fillStyle = '#2673F2'; x.fillRect(0, 0, w, 24); text(x, 'Mileage log', 70, 150, '700 104px SG', NAVY); text(x, 'Maya, 2025 to 2026', 70, 212, '600 38px IN', '#7B879B');
  x.fillStyle = '#EDF1F7'; x.fillRect(70, 260, w - 140, 76); ['Date', 'From', 'To', 'Miles'].forEach((s, i) => text(x, s, [96, 300, 540, 800][i], 311, '600 36px IN', '#5B6880'));
  x.fillStyle = '#DDE4EE'; for (let k = 0; k < 9; k++) x.fillRect(70, 430 + k * 88, w - 140, 4); for (const c of [270, 510, 770]) x.fillRect(c, 336, 4, 800);
  text(x, 'Total', 96, 1260, '600 46px IN', '#5B6880'); text(x, '0 miles', w - 90, 1268, '700 120px SG', NAVY, 'right');
});
const RW = 750, RR = 46, RH0 = 470, RT = 860, RPX = 150, RHT = RH0 + DAYS * RR + RT; // the long receipt, in pixels; 150 px = 1 unit
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const longReceipt = () => cv(RW, RHT, (x, w, h) => {
  x.fillStyle = '#FDFDFB'; x.beginPath(); x.moveTo(0, 16); for (let k = 0; k <= 30; k++) x.lineTo(k * 25, k % 2 ? 0 : 16); for (let k = 30; k >= 0; k--) x.lineTo(k * 25, h - (k % 2 ? 0 : 16)); x.fill();
  text(x, 'MILEAGE', w / 2, 170, '700 124px SG', NAVY, 'center'); text(x, '6 April 2025 to 5 April 2026', w / 2, 236, '600 38px IN', '#5B6880', 'center'); x.fillStyle = NAVY; x.fillRect(44, 300, w - 88, 5);
  text(x, 'Day', 44, 400, '600 34px IN', '#5B6880'); text(x, 'Miles', 500, 400, '600 34px IN', '#5B6880', 'right'); text(x, 'At 45p', w - 44, 400, '600 34px IN', '#5B6880', 'right');
  LOG.forEach((r, n) => { const y = RH0 + n * RR + 34, d = CAL[r.i].date; text(x, `${DOW[CAL[r.i].w]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`, 44, y, '600 33px IN', NAVY); text(x, String(r.mi), 500, y, '600 33px IN', NAVY, 'right'); text(x, '£' + (r.mi * .45).toFixed(2), w - 44, y, '600 33px IN', NAVY, 'right'); });
  const y = RH0 + DAYS * RR + 40; x.fillStyle = NAVY; x.fillRect(44, y, w - 88, 7);
  text(x, `${DAYS} days`, 44, y + 104, '700 62px SG', NAVY); text(x, '5,244 miles', w - 44, y + 104, '700 62px SG', NAVY, 'right'); text(x, 'at 45p a mile', w - 44, y + 182, '700 62px SG', '#0B8F6C', 'right');
  x.fillStyle = NAVY; x.fillRect(44, y + 232, w - 88, 7); text(x, 'TOTAL CLAIM', 44, y + 330, '600 44px IN', '#5B6880'); text(x, '£2,360', w / 2, y + 530, '700 214px SG', NAVY, 'center'); text(x, 'to the nearest pound', w / 2, y + 606, '600 36px IN', '#5B6880', 'center');
});
const typ = (s, px, col, w, h, al = 'center') => cv(w, h, x => { x.textBaseline = 'middle'; text(x, s, al === 'left' ? 4 : w / 2, h / 2, `700 ${px}px SG`, col, al); });
const sign = (big, small, bg, fg) => cv(900, 620, (x, w, h) => { x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, 70); x.fill(); x.strokeStyle = fg; x.lineWidth = 14; x.beginPath(); x.roundRect(30, 30, w - 60, h - 60, 48); x.stroke(); text(x, big, w / 2, small ? 370 : 430, `700 ${small ? 330 : 380}px SG`, fg, 'center'); if (small) text(x, small, w / 2, 510, '700 78px SG', fg, 'center'); });

// ---------- layout of the calendar and the streets it turns into ----------
const PX = 1.02, bx = m => m % 3, by = m => Math.floor(m / 3), cellX = c => (bx(c.m) - 1) * 8.3 + (c.w - 3) * PX, row = c => Math.floor((c.d - 1 + c.off) / 7), cellZ = c => (by(c.m) - 1.5) * 7.9 + (row(c) - 2.5) * PX + .5;
const XS = []; for (let b = 0; b < 3; b++) for (let c = 0; c < 8; c++) XS.push((b - 1) * 8.3 + (c - 3.5) * PX);
const ZS = []; for (let b = 0; b < 4; b++) for (let r = 0; r < 7; r++) ZS.push((b - 1.5) * 7.9 + (r - 3) * PX + .5);
const HZ = .5, near = (a, v) => a.reduce((m, x) => Math.abs(x - v) < Math.abs(m - v) ? x : m);
const CAR = 13; // units a second
const PATHS = LOG.map((r, n) => {
  const c = CAL[r.i]; let pts = [[0, HZ]], x = 0, z = HZ; const go = (nx, nz) => { if (Math.abs(nx - x) + Math.abs(nz - z) > .01) pts.push([x = nx, z = nz]); };
  const stops = [[near(XS, cellX(c) + .5), near(ZS, cellZ(c) + .5)], ...Array.from({ length: 1 + (hash(n, 11) > .45) }, (_, k) => [XS[Math.floor(hash(n, 12 + k) * 24)], ZS[Math.floor(hash(n, 15 + k) * 28)]])];
  if (n === 0) stops.splice(0, 9, [4.15, ZS[1]], [-4.15, ZS[1]], [-4.15, ZS[24]]); // the car's own trip keeps to the wide streets between months
  for (const [sx, sz] of stops) { go(sx, z); go(sx, sz); } go(x, HZ); go(0, HZ);
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1])); return { pts, L, len: L.at(-1), t0: n === 0 ? B.drop - .4 / CAR : n < 4 ? B.rows[n - 1] : B.drop + .15 + hash(n, 21) * 2.1, dur: n === 0 ? L.at(-1) / CAR : n < 4 ? .7 : .9 + hash(n, 22) * .5 };
});
const along = (P, s) => { s = cl(s, 0, P.len); let i = 1; while (i < P.L.length - 1 && P.L[i] < s) i++; const k = (s - P.L[i - 1]) / (P.L[i] - P.L[i - 1] || 1); return [mix(P.pts[i - 1][0], P.pts[i][0], k), mix(P.pts[i - 1][1], P.pts[i][1], k)]; };
const avg = (P, a, b) => { let x = 0, z = 0; for (let k = 0; k < 9; k++) { const q = along(P, mix(a, b, k / 8)); x += q[0] / 9; z += q[1] / 9; } return [x, z]; };
const carS = t => CAR * (t - B.drop) + .4;

// ---------- scene ----------
let R, S, C, A, K, ground, shade, key, hemi, red, tiles, aK, aN, labels = [], ribbon, car, house, longR, acc, drops = [], cover, signs = {}, big = {}, spike, roadM, roll, posts = [], gantry, log, stackM, uNum = { value: 1 };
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

export async function init(canvas) {
  await Promise.all(['700 40px SG', '600 40px IN', '800 40px IN'].map(f => document.fonts.load(f)));
  R = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setSize(W, H, false); R.setPixelRatio(1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NoToneMapping;
  S = new T.Scene(); C = new T.PerspectiveCamera(40, W / H, .04, 900); S.background = new T.Color('#1F6BEE'); S.fog = new T.Fog('#1F6BEE', 50, 200);
  hemi = new T.HemisphereLight('#ffffff', '#b9d2ff', 1.9); key = new T.DirectionalLight('#fff2df', 1.9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0008; key.shadow.normalBias = .03; key.shadow.radius = 4; red = new T.PointLight(RED, 0, 14, 1.4); S.add(hemi, key, key.target, red);
  ground = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.MeshBasicMaterial({ color: '#1F6BEE' })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.01; shade = new T.Mesh(new T.PlaneGeometry(1600, 1600), new T.ShadowMaterial({ color: '#0A2F86', opacity: .55 })); shade.rotation.x = -Math.PI / 2; shade.receiveShadow = true; S.add(ground, shade);
  A = new T.Group(); A.position.z = AZ; K = new T.Group(); S.add(A, K);

  // ----- set A: the claim, the spike, the road, the empty log
  big.claim = flat(typ("Maya's biggest", 150, NAVY, 1200, 190), 4.5, .7125); big.claim.position.set(0, 5.5, -.5); big.claim2 = flat(typ('tax claim', 150, NAVY, 1200, 190), 4.5, .7125); big.claim2.position.set(0, 4.86, -.5);
  big.n = slab(typ('£2,360', 330, '#fff', 1200, 400), 4.62, 1.54, '#ffffff', '#A9C4F5'); big.n.position.set(0, 3.78, -.4); big.no = slab(cv(1000, 260, (x, w, h) => { x.fillStyle = RED; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); text(x, 'NO RECEIPT', w / 2, 178, '700 142px SG', '#fff', 'center'); }), 3.3, .858, '#ffffff', '#B32F38', 8, .16); big.no.position.set(0, 2.55, .1);
  big.p560 = slab(typ('£560', 400, '#fff', 1000, 460), 2.6, 1.196, '#ffffff', '#A9C4F5'); big.p560.position.set(0, 3.8, -1.4); A.add(big.claim, big.claim2, big.n, big.no, big.p560);
  spike = new T.Group(); const steel = new T.MeshPhongMaterial({ color: '#C9D4E6', shininess: 90, specular: '#ffffff' }), pin = new T.Mesh(new T.CylinderGeometry(.035, .035, 3.3, 12), steel), tip = new T.Mesh(new T.ConeGeometry(.035, .22, 12), steel), base = new T.Mesh(new T.CylinderGeometry(.75, .8, .14, 48), lam(NAVY)); pin.position.y = 1.65; tip.position.y = 3.4; base.position.y = .07; [pin, tip, base].forEach(o => { o.castShadow = o.receiveShadow = true; spike.add(o); }); A.add(spike);
  drops = Array.from({ length: 38 }, (_, i) => { const o = sheet(petrol(i), 1, 1.8); A.add(o); return o; });
  roadM = new T.Mesh(new T.PlaneGeometry(5, 100), new T.MeshLambertMaterial({ map: (() => { const x = tex(cv(256, 512, (x, w, h) => { x.fillStyle = '#10203B'; x.fillRect(0, 0, w, h); x.fillStyle = '#EAF1FF'; x.fillRect(w / 2 - 6, 60, 12, 220); x.fillStyle = TEAL; x.fillRect(8, 0, 8, h); x.fillRect(w - 16, 0, 8, h); })); x.wrapT = T.RepeatWrapping; x.repeat.set(1, 20); return x; })() })); roadM.geometry.translate(0, 50, 0); roadM.rotation.x = -Math.PI / 2; roadM.position.set(0, .012, -1.4); roadM.receiveShadow = true;
  roll = new T.Mesh(new T.CylinderGeometry(1, 1, 5, 40), lam('#1B2F54')); roll.rotation.z = Math.PI / 2; roll.castShadow = true; A.add(roadM, roll);
  const s45 = tex(sign('45p', '', '#ffffff', NAVY)); for (let i = 0; i < 12; i++) { const g = new T.Group(), b = new T.Mesh(new T.BoxGeometry(1.75, 1.2, .08), [lam('#C9D4E6'), lam('#C9D4E6'), lam('#C9D4E6'), lam('#C9D4E6'), new T.MeshLambertMaterial({ map: s45, transparent: true }), lam('#C9D4E6')]), q = box(.09, 1.5, .09, lam('#C9D4E6')); b.position.y = 2.0; b.castShadow = true; q.position.y = .75; q.position.z = -.09; g.add(b, q); g.position.set(i % 2 ? 2.35 : -2.35, 0, -9 - i * 5.2); posts.push(g); A.add(g); }
  gantry = new T.Group(); { const b = new T.Mesh(new T.PlaneGeometry(6.2, 2.3), new T.MeshLambertMaterial({ map: tex(cv(1240, 460, (x, w, h) => { x.fillStyle = '#0B8F6C'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 10; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 28); x.stroke(); text(x, '45p a mile', w / 2, 240, '700 200px SG', '#fff', 'center'); text(x, 'HMRC flat rate, up to 5 April 2026', w / 2, 360, '600 56px IN', '#fff', 'center'); })), transparent: true })); b.position.y = 5.2; b.castShadow = true; const l = box(.18, 6.3, .18, steel), r = l.clone(); l.position.set(-3.1, 3.15, -.15); r.position.set(3.1, 3.15, -.15); gantry.add(b, l, r); gantry.position.z = -58; A.add(gantry); }
  log = sheet(logSheet(), 5, 7); log.position.set(0, 3.9, -80); A.add(log);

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
      void main(){ vec3 q=position; float m=clamp((uM-aA.z/138.*.55)/.45,0.,1.); m=m*m*(3.-2.*m); vec3 r=vec3((aA.x-.5)*4.4,uTop-aA.z*${(RR / RPX).toFixed(5)}+aA.y*.05,.06); vec3 w=mix(q,r,m); float a=sin(m*3.14159); w.z+=a*7.; w.x+=a*sin(aA.z*1.7)*5.; vS=aA.x; vP=(uT-aA.w)/aB.x; vL=aB.y; vM=m; gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.); }`,
      fragmentShader: 'varying float vS,vP,vL,vM; uniform float uF; void main(){ if(vS>vP) discard; float h=exp(-(vP-vS)*vL*.55)*step(vP,1.25); vec3 c=mix(vec3(.10,.95,.58),vec3(1.),h)*(1.+h*2.2); gl_FragColor=vec4(mix(c,vec3(.55,.75,.95),vM*.6),.94*uF); }' })); ribbon.frustumCulled = false; ribbon.renderOrder = 3; K.add(ribbon);
  }
  car = new T.Group(); { const paint = new T.MeshPhongMaterial({ color: '#FF4D55', shininess: 80, specular: '#ffb3b7' }), rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2; s.moveTo(x + r, 0); s.lineTo(x + w - r, 0); s.quadraticCurveTo(x + w, 0, x + w, r); s.lineTo(x + w, h - r); s.quadraticCurveTo(x + w, h, x + w - r, h); s.lineTo(x + r, h); s.quadraticCurveTo(x, h, x, h - r); s.lineTo(x, r); s.quadraticCurveTo(x, 0, x + r, 0); return s; }, ex = (w, h, d, r, m) => { const g = new T.ExtrudeGeometry(rr(w, h, r), { depth: d, bevelSize: .03, bevelThickness: .04, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -d / 2); const o = new T.Mesh(g, m); o.castShadow = true; return o; };
    const b = ex(.82, .34, 1.7, .1, paint), c = ex(.7, .32, .85, .12, lam('#13294D')), roof = ex(.66, .06, .72, .03, paint); b.position.y = .16; c.position.set(0, .48, .1); roof.position.set(0, .79, .1); car.add(b, c, roof); for (const [x, z] of [[-.42, -.55], [.42, -.55], [-.42, .55], [.42, .55]]) { const w = new T.Mesh(new T.CylinderGeometry(.19, .19, .16, 20), lam('#0A1628')); w.rotation.z = Math.PI / 2; w.position.set(x, .19, z); w.castShadow = true; car.add(w); } for (const x of [-.27, .27]) { const l = new T.Mesh(new T.PlaneGeometry(.18, .1), new T.MeshBasicMaterial({ color: '#FFD9DB' })); l.position.set(x, .38, .9); car.add(l); } { const l = new T.Mesh(new T.PlaneGeometry(.34, .1), new T.MeshBasicMaterial({ map: tex(cv(340, 100, x => { x.fillStyle = '#FFD84D'; x.fillRect(0, 0, 340, 100); text(x, 'MAYA 1', 170, 78, '700 78px SG', NAVY, 'center'); })) })); l.position.set(0, .26, .905); car.add(l); } car.scale.setScalar(.27); K.add(car); }
  house = new T.Group(); { const b = box(.8, .55, .7, lam('#ffffff')), r = new T.Mesh(new T.ConeGeometry(.72, .5, 4), lam(RED)); b.position.y = .28; r.position.y = .8; r.rotation.y = Math.PI / 4; r.castShadow = true; const d = new T.Mesh(new T.PlaneGeometry(.18, .32), new T.MeshBasicMaterial({ color: NAVY })); d.position.set(0, .17, .352); house.add(b, r, d); house.position.set(0, 0, HZ - .75); K.add(house); }
  longR = sheet(longReceipt(), RW / RPX, RHT / RPX, 220); longR.position.set(0, 1.2 + RHT / RPX / 2, 0); longR.material.transparent = true; { const f = longR.material.onBeforeCompile, u = longR.uR = { value: 1 }; longR.material.onBeforeCompile = s => { f(s); s.uniforms.uR = u; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uR;').replace('#include <map_fragment>', '#include <map_fragment>\n if(1.-vMapUv.y>uR) discard;'); }; longR.material.customProgramCacheKey = () => 'long'; longR.castShadow = false; } K.add(longR);
  stackM = new T.Group(); for (let i = 0; i < 24; i++) { const o = new T.Mesh(new T.BoxGeometry(5, .3, 7), lam(i % 2 ? '#FDFDFB' : '#D5DFF0')); o.position.set((hash(i, 1) - .5) * .7, .5 * i + .2, (hash(i, 2) - .5) * .7); o.rotation.y = (hash(i, 3) - .5) * .3; o.castShadow = o.receiveShadow = true; stackM.add(o); } stackM.position.set(-10, 0, 0); K.add(stackM);
  cover = new T.Mesh(new T.PlaneGeometry(5, 7, 1, 1), new T.MeshBasicMaterial({ map: log.material.map, side: T.DoubleSide, color: '#E6E7EE' })); cover.castShadow = false; S.add(cover);
  const board = (a, b, bg, fg) => { const g = new T.Group(), m = new T.MeshBasicMaterial({ map: tex(sign(a, b, bg, fg)), transparent: true }), o = new T.Mesh(new T.BoxGeometry(3.3, 2.27, .14), [0, 1, 2, 3].map(() => lam('#C9D4E6')).concat([m, lam('#C9D4E6')])); o.castShadow = true; g.add(o); K.add(g); return g; };
  signs.a = board('55p', '', '#ffffff', NAVY); signs.a2 = board('55p', "next year's return", RED, '#ffffff'); signs.b = board('45p', "this year's return", TEAL, NAVY);
  { const im = new Image(); im.src = 'assets/logo.png'; await im.decode(); const c = cv(im.width, im.height, x => { x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, im.width, im.height); }); big.k = slab(c, 3.5 * im.width / im.height, 3.5, '#ffffff', '#A9C4F5', 18, .5); K.add(big.k); }

  // accumulation: motion blur, depth of field and anti-aliasing all come from averaging sub-frames
  const o = { type: T.HalfFloatType, depthBuffer: false }, q = new T.Mesh(new T.PlaneGeometry(2, 2)), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new T.Scene(); sc.add(q); q.frustumCulled = false; const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  acc = { rt: new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType }), sum: new T.WebGLRenderTarget(W, H, o), q, cam, sc,
    add: new T.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;uniform sampler2D a;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(a,v).rgb,vec3(3.))*w,1.);}', uniforms: { a: { value: null }, w: { value: 1 } }, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, depthWrite: false }),
    out: new T.ShaderMaterial({ vertexShader: vs, uniforms: { a: { value: null }, t: { value: 0 }, vg: { value: .3 } }, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 v;uniform sampler2D a;uniform float t,vg;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t*3.1)*43758.5453);}
      void main(){vec3 c=texture2D(a,v).rgb; vec2 d=(v-vec2(.5,.58))*vec2(.9,1.); c*=1.-vg*smoothstep(.22,.85,length(d)); c=c/(1.+max(vec3(0.),c-.92)*.7); c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h(gl_FragCoord.xy)-.5)*.018; gl_FragColor=vec4(c,1.);}` }) };
}

// ---------- camera ----------
const TOP = 1.2 + RHT / RPX, KZ = 30, CH = 1.0;
const cp = track([[-.3, [.5, 2.6, 12.6]], [0, [.35, 2.7, 12.2], E.lin], [3.2, [-.4, 3.0, 11.2], E.lin], [4.4, [-1.1, 5.2, 7.6]], [7.35, [1.0, 4.9, 6.9], E.sm], [8.35, [.2, 1.7, 3.2]], [10.9, [-.15, 1.75, -54], E.lin], [11.9, [.1, 3.3, -67.4], E.out], [13.0, [0, 3.7, -69.2], E.lin], [B.cover, [0, 3.2, -77.2], E.in]]);
const cq = track([[-.3, [0, 3.0, 0]], [3.2, [0, 3.1, 0]], [4.4, [0, 2.5, 0]], [7.35, [0, 2.6, 0]], [8.35, [0, 1.6, -9]], [10.9, [0, 2.4, -66], E.lin], [11.9, [0, 3.45, -80], E.out], [13.0, [0, 3.7, -80], E.lin], [B.cover, [0, 3.2, -80], E.in]]);
const cp2 = track([[B.cover, [0, 24, -4]], [13.8, [0, 30, -3], E.out], [14.75, [0, 63, 2]], [B.city, [0, 63, 2], E.lin], [22.2, [-9, 21, 25]], [23.5, [-5, 15.5, 21], E.sm], [B.drop + .1, [0, 3, 4.5], E.in]]);
const cq2 = track([[B.cover, [0, 0, -4]], [13.8, [0, 0, -3]], [14.75, [0, 0, 2]], [B.city, [0, 0, 2]], [22.2, [0, 0, -1]], [23.5, [0, 0, -2]], [B.drop + .1, [0, .3, .3], E.in]]);
const cp3 = track([[B.crane, [0, 0, 0]], [26.6, [10, 27, 27]], [B.morph, [3, 40, 34], E.sm], [28.35, [.6, TOP - 6, 15.4]], [30.05, [-.25, 5.35, 13.6], E.io], [B.pull, [.15, 4.7, 12.9], E.sm], [33.0, [-4.6, 17, 90]], [B.trap, [-2, 18, 86], E.sm], [36.7, [0, 3.1, KZ + 11.6]], [41.8, [0, 3.0, KZ + 11], E.lin], [42.6, [-1.6, 2.6, KZ + 12.8]], [B.cut, [1.4, 2.9, KZ + 11.8], E.sm]]);
const cq3 = track([[B.crane, [0, 0, 0]], [26.6, [0, 0, 0]], [B.morph, [0, 6, 0], E.sm], [28.35, [0, TOP - 7, 0]], [30.05, [0, 4.95, 0], E.io], [B.pull, [0, 4.5, 0]], [33.0, [-3, 12, 0]], [B.trap, [-3, 12, 0]], [36.7, [0, 3.0, KZ]], [41.8, [0, 3.0, KZ]], [42.6, [0, 2.5, KZ]], [B.cut, [0, 2.5, KZ]]]);
const croll = track([[0, .03], [3.2, -.02], [4.4, .04], [7.35, -.03], [8.1, .1], [9.2, -.06, E.sm], [10.9, .03, E.sm], [11.9, 0], [B.city, 0], [21.6, .1], [23.5, -.04], [B.drop + .1, 0]]);

function camera(t) {
  const A0 = t < B.cover || t >= B.cut, a = t >= B.cut ? t - B.end : t; let P, L, up = V(0, 1, 0), roll = t < B.crane ? croll(a) : 0;
  if (A0) { P = V(...cp(a)).add(V(0, 0, AZ)); L = V(...cq(a)).add(V(0, 0, AZ)); }
  else if (t < B.crane) {
    P = V(...cp2(t)); L = V(...cq2(t)); const k = p(t, B.city, 21.9, E.sm); up = V(0, k, -(1 - k)).normalize();
    if (t > B.drop - .15) { const s = carS(t), q = avg(PATHS[0], s - 3.3, s - 1.7), l = avg(PATHS[0], s - .3, s + 1.1), k = p(t, B.drop - .15, B.drop + .3, E.sm); P.lerp(V(q[0], CH, q[1]), k); L.lerp(V(l[0], .1, l[1]), k); }
  } else { P = V(...cp3(t)); L = V(...cq3(t)); if (t < 26.6) { const s = carS(t), q = avg(PATHS[0], s - 3.3, s - 1.7), l = avg(PATHS[0], s - .3, s + 1.1), k = p(t, B.crane, 26.6); P = V(q[0], CH, q[1]).lerp(V(10, 27, 27), k); L = V(l[0], .1, l[1]).lerp(V(0, 0, 0), p(t, B.crane, 26.45)); } roll = -.12 * Math.sin(p(t, B.crane, B.morph) * Math.PI); }
  let sh = 0; for (const [s, m] of [[2.72, .07], [B.n560, .05], [B.total, .1], [B.s55, .07], [B.next, .1], [B.s45, .09], [B.cta + .5, .05]]) if (t > s && t < s + 1) sh += Math.exp(-(t - s) * 9) * Math.sin((t - s) * 55) * m;
  C.position.copy(P); C.position.y += sh; C.position.x += sh * .6; C.up.copy(up); C.lookAt(L); C.rotateZ(roll); C.updateMatrixWorld(); return { L, d: P.distanceTo(L), A0, a };
}

// ---------- set A ----------
function setA(t) {
  const out = p(t, B.spike - .1, B.spike + .55, E.in); big.n.visible = big.no.visible = big.claim.visible = big.claim2.visible = out < 1;
  big.n.position.y = 3.78 + out * 9; big.n.rotation.x = -out * 1.2; big.n.rotation.y = .1 * Math.sin(t * 1.3 + .3); big.claim.position.y = 5.5 + out * 8; big.claim2.position.y = 4.86 + out * 8;
  const hit = t > 2.72 ? Math.exp(-(t - 2.72) * 7) * .28 : 0; big.no.scale.setScalar(1 + hit); big.no.rotation.z = -.07 + hit * .12; big.no.position.y = 2.55 + out * 9; big.no.position.z = .1 + hit * 2;
  const up = p(t, B.spike + .1, B.spike + .75, E.back); spike.visible = t > B.spike && t < 9.5; spike.position.y = -3.8 * (1 - up);
  const n5 = p(t, B.n560 - .28, B.n560 + .2, E.back) * (1 - p(t, B.road - .1, B.road + .4, E.in)); big.p560.visible = n5 > .01; big.p560.scale.setScalar(Math.max(.01, n5)); big.p560.rotation.y = .12 * Math.sin(t * 1.4);
  drops.forEach((o, i) => {
    const a = i * 2.39996 + t * .42, r = 2.9 + 1.5 * hash(i, 1), h = .3 + 6.4 * hash(i, 2), sp = p(t, 2.72, 3.6, E.out) * (1 - p(t, 3.4, 4.6)) * 1.6; const front = E.sm(cl(Math.sin(a) * 1.6 + .5)), hy = mix(h, .2 + h * .24, front); let P = V(Math.cos(a) * (r + sp) * .72, hy + .25 * Math.sin(t * 1.3 + i), Math.sin(a) * (r + sp) + .8), q = Q(hash(i, 4) * 6 + t * (.5 + hash(i, 7) * .5), hash(i, 5) * 6 + t * .6, hash(i, 6) * 6), b = [.22 * Math.sin(t * 1.6 + i), .7 * Math.sin(t * 1.2 + i * 2), t * 3 + i], s = .62;
    if (i < 24) { const t0 = mix(B.stack0, B.stack1 - .5, i / 23), k = p(t, t0, t0 + .5, E.in), k0 = p(t, t0 - .75, t0, E.sm), y = .2 + i * .1, set = t > t0 + .5 ? Math.exp(-(t - t0 - .5) * 12) * .12 : 0; P.lerp(V(0, 4.3, 0), k0); q.slerp(Q(-Math.PI / 2, hash(i, 3) * 6.28, 0), k0); if (k > 0) P.y = mix(4.3, y + set, k); b = b.map((v, j) => j < 2 ? mix(v, j ? .22 * (hash(i, 9) - .5) : .06, k0) : v * (1 - k0)); s = mix(.62, .82, k0); o.visible = t < 9.5; }
    else { const k = p(t, 3.3, 4.7, E.in); P.multiplyScalar(1 + k * 2.4); o.visible = k < 1; }
    if (t < 0 && i >= 30) { const j = i - 30, k = p(t, B.cut - B.end + .01, -.02, E.in); const L = V((j % 3 - 1) * .52 + (j > 4 ? .2 : 0), (Math.floor(j / 3) - 1) * .8 + .2, -1.25 - j * .01).applyQuaternion(C.quaternion).add(C.position).sub(V(0, 0, AZ)); P = L.lerp(P, k); q = C.quaternion.clone().multiply(Q(0, 0, (hash(j, 2) - .5) * .5)).slerp(q, k); s = mix(.72, .62, k); b = b.map(v => v * k); }
    o.position.copy(P); o.quaternion.copy(q); o.scale.setScalar(s); o.b.set(...b);
  });
  const rd = p(t, B.road - .25, 9.3, E.sm), len = 96 * rd; roadM.visible = rd > .001 && t < 13.5; roadM.scale.y = Math.max(.001, rd * .96); roadM.material.map.repeat.y = 19 * rd + .01; roll.visible = rd > 0 && rd < .97; const rr = .95 * (1 - rd) + .06; roll.scale.set(rr, 1, rr); roll.position.set(0, rr, -1.4 - len); roll.rotation.x = len / 1.2;
  const cz = C.position.z - AZ; posts.forEach((g, i) => { const k = p(cz - g.position.z, 27, 17, E.back); g.visible = k > .01 && t > B.road && t < 12; g.scale.setScalar(Math.max(.01, k)); g.rotation.y = (i % 2 ? -.28 : .28); g.rotation.x = (1 - k) * 1.2; }); const gk = p(t, 9.0, 9.6, E.back); gantry.visible = gk > .01 && t < 12; gantry.scale.y = Math.max(.01, gk);
  log.visible = t > 9.5; log.b.set(.004 * Math.sin(t * 2), .25, t * 1.5); log.position.y = 3.9; log.rotation.x = -.04;
}

// ---------- city ----------
const M = new T.Matrix4(), HERO = CAL.map(c => PATHS[0].pts.some((q, i) => i && Math.abs(cl(cellX(c), Math.min(q[0], PATHS[0].pts[i - 1][0]), Math.max(q[0], PATHS[0].pts[i - 1][0])) - cellX(c)) < 1.8 && Math.abs(cl(cellZ(c), Math.min(q[1], PATHS[0].pts[i - 1][1]), Math.max(q[1], PATHS[0].pts[i - 1][1])) - cellZ(c)) < 1.8)), LIT = new Set(VIS);
function city(t) {
  const rise = t > B.rise, night = p(t, B.trap, 36.6) * (1 - p(t, B.cta - .1, 42.7)), late = t > B.trap + .3;
  CAL.forEach((c, i) => {
    const x = cellX(c), z = cellZ(c), d = Math.hypot(x, z - HZ), fl = LIT.has(i) ? p(t, B.flip0 + c.wk * .0155, B.flip0 + c.wk * .0155 + .34) : 0, k = p(t, B.rise + d * .035, B.rise + d * .035 + .7, E.back), h = HERO[i] ? .16 + .3 * hash(i, 41) : .2 + 1.9 * hash(i, 41) ** 2.2, s = mix(.9, .66, cl(k)), y = mix(.12, h, k);
    M.compose(V(x, fl > 0 && fl < 1 ? Math.sin(fl * Math.PI) * .9 : 0, z), Q(fl * Math.PI * 2, 0, 0), V(s, Math.max(.02, y), s)); tiles.setMatrixAt(i, M); aK.array[i] = fl > .25 ? 1 : 0;
  }); tiles.instanceMatrix.needsUpdate = aK.needsUpdate = true; uNum.value = 1 - p(t, B.rise, B.rise + .5); labels.forEach(o => { o.material.opacity = 1 - p(t, B.city, B.rise + .1); o.visible = o.material.opacity > 0; });
  const hs = p(t, B.rise + .2, B.rise + .8, E.back); house.visible = hs > .01; house.scale.setScalar(Math.max(.01, hs));
  const u = ribbon.material.uniforms; u.uT.value = t; u.uTop.value = TOP - (RH0 + 22) / RPX; u.uM.value = late ? 0 : p(t, B.morph, B.morph + 1.35, E.lin) ; ribbon.visible = t > B.rows[0] - .1; u.uF.value = late ? 1 : 1 - p(t, 28.7, 29.1);
  car.visible = t > B.drop - .5 && t < 26.7; if (car.visible) { const s = Math.max(.02, carS(t)), q = along(PATHS[0], s), a = avg(PATHS[0], s - .28, s), b = avg(PATHS[0], s, s + .28); car.position.set(q[0], .05, q[1]); car.rotation.y = Math.atan2(a[0] - b[0], a[1] - b[1]); }
  longR.visible = t > 28.0 && t < 36.3; longR.uR.value = p(t, 28.05, 28.95, E.lin) * 1.02; longR.b.set(0, .5, t * 1.2);
  const st = p(t, B.pull + .2, 32.7, E.back); stackM.visible = st > .01 && t < 36.3; stackM.scale.set(1, Math.max(.01, st), 1);
  // the trap
  const pose = (g, y, z, rx, s = 1) => { g.visible = s > .01; g.position.set(0, y, KZ + z); g.rotation.set(rx, .05 * Math.sin(t * 1.5 + y), 0); g.scale.setScalar(Math.max(.01, s)); };
  const down = p(t, B.cta - .1, B.cta + .35, E.in), i5 = p(t, B.s55 - .4, B.s55, E.in), fl = p(t, B.next - .3, B.next + .12), up5 = p(t, B.s45 - .75, B.s45 - .1), i4 = p(t, B.s45 - .4, B.s45, E.in);
  pose(signs.a, 3.6 - down * 9, mix(9, 0, i5), fl * Math.PI, t > B.s55 - .4 && fl < .5 ? 1.12 : 0); pose(signs.a2, mix(3.6, 5.05, up5) - down * 9, 0, (fl - 1) * Math.PI, fl >= .5 && down < 1 ? mix(1.12, .64, up5) : 0); pose(signs.b, 3.1 - down * 9, mix(9, .1, i4), (1 - i4) * .5, t > B.s45 - .4 && down < 1 ? .96 : 0);
  const kk = p(t, B.cta + .2, B.cta + .85, E.back); big.k.visible = kk > .01 && t >= B.cta; big.k.position.set(0, mix(-3, 3.95, kk), KZ - .2); big.k.rotation.y = .3 * Math.sin((t - 42.6) * .9);
  return night;
}
const lensDrops = t => { // petrol receipts blow across the lens and hide the join back to the first frame
  drops.slice(30).forEach((o, j) => { const k = p(t, B.lens + j * .03, B.lens + .26 + j * .02, E.out), L = V((j % 3 - 1) * .52 + (j > 4 ? .2 : 0) + (1 - k) * (j % 2 ? 3 : -3), (Math.floor(j / 3) - 1) * .8 + .2 - (1 - k) * 2, -1.25 - j * .01 - (1 - k) * 2).applyQuaternion(C.quaternion).add(C.position); o.visible = k > 0; o.position.copy(L).sub(V(0, 0, AZ)); o.quaternion.copy(C.quaternion).multiply(Q((1 - k) * 2, (1 - k) * 2, (hash(j, 2) - .5) * .5)); o.scale.setScalar(.72); o.b.set(0, 0, 0); });
};

// ---------- frame ----------
const cBlue = new T.Color('#1F6BEE'), cNavy = new T.Color('#0B1F45'), cc = new T.Color();
function state(t) {
  const { L, d, A0, a } = camera(t); let night = 0;
  A.visible = A0 || t > B.lens; K.visible = !A0; if (A0) setA(a); else { night = city(t); if (t > B.lens) { A.children.forEach(o => { o.visible = false; }); lensDrops(t); } }
  const cv0 = p(t, B.cover + .02, B.cover + .48, E.in); cover.visible = t >= B.cover && cv0 < 1; if (cover.visible) { cover.quaternion.copy(C.quaternion).multiply(Q(-cv0 * 1.9, 0, cv0 * .5)); cover.position.copy(V(cv0 * 1.5, .7 + cv0 * 5, -2.8 - cv0 * 3).applyQuaternion(C.quaternion).add(C.position)); }
  cc.copy(cBlue).lerp(cNavy, night); S.background.copy(cc); S.fog.color.copy(cc); ground.material.color.copy(cc); S.fog.near = d * 1.1 + 28; S.fog.far = d * 2 + 95; shade.material.opacity = .55 * (1 - night);
  const f = A0 && a > 8 && a < 12 ? V(0, 0, C.position.z - 8) : L, e = cl(d * .62, 5, 34), tall = t > 28 && t < B.trap + .3; key.target.position.copy(f); key.position.copy(f).add(V(-9, 17, 11).multiplyScalar(e / 9)); Object.assign(key.shadow.camera, { left: -e, right: e, top: e * 1.25, bottom: -e * 1.25, near: .1, far: e * 5.5 }); key.shadow.camera.updateProjectionMatrix();
  key.intensity = (1.9 - (tall ? .35 : 0)) * (1 - .72 * night); hemi.intensity = 1.9 * (1 - .62 * night); red.position.set(0, 3.2, KZ + 5); red.intensity = night * (t > B.next ? 46 * (1 - .8 * p(t, B.s45 - .5, B.s45)) : 0);
}
const SUB = t => t < .7 ? 16 : t < 3.3 ? 9 : t < 4.4 ? 12 : t < 7.6 ? 9 : t < 11 ? 14 : t < 13 ? 5 : t < 14.75 ? 12 : t < B.city ? 4 : t < 22.2 ? 9 : t < 23.4 ? 6 : t < 27.3 ? 13 : t < 28.4 ? 12 : t < 30.3 ? 14 : t < B.pull ? 4 : t < 33 ? 11 : t < B.trap ? 4 : t < 36.8 ? 13 : t < 42.8 ? 7 : t < B.lens ? 4 : 13;
export const frame = { subs: 0 };
export function render(t, { subs = 0, shutter = .5 } = {}) {
  t = cl(t, 0, B.end - 1e-4); if (t > B.chat + .2 && t < B.city) { if (frame.pile) return; t = B.chat + .2; frame.pile = true; } else frame.pile = false;
  const n = subs || frame.subs || SUB(t), old = R.autoClear;
  for (let i = 0; i < n; i++) {
    const [jx, jy] = n === 1 ? [0, 0] : [hash(i, 21) - .5, hash(i, 22) - .5]; C.setViewOffset(W, H, jx, 150 + jy, W, H); let ts = t + (i / n - .5) * shutter / 30; for (const c of [B.cover, B.cut]) if (t >= c) ts = Math.max(ts, c); else ts = Math.min(ts, c - 1e-4); state(cl(ts, 0, B.end - 1e-4));
    const fd = t < 3.3 ? [.03, 12] : t > 4.4 && t < 7.4 ? [.04, 7.5] : t > B.drop + .3 && t < B.crane ? [.012, 1.8] : 0; if (fd && n > 2) { const a = i * 2.39996, r = Math.sqrt((i + .5) / n) * fd[0] * 1.6, dx = Math.cos(a) * r, dy = Math.sin(a) * r; C.position.add(V(dx, dy, 0).applyQuaternion(C.quaternion)); C.rotateY(dx / fd[1]); C.rotateX(-dy / fd[1]); C.updateMatrixWorld(); }
    R.setRenderTarget(acc.rt); R.autoClear = true; R.render(S, C); acc.q.material = acc.add; acc.add.uniforms.a.value = acc.rt.texture; acc.add.uniforms.w.value = 1 / n; R.setRenderTarget(acc.sum); R.autoClear = false; if (!i) { R.setClearColor(0, 0); R.clear(); } R.render(acc.sc, acc.cam);
  }
  acc.q.material = acc.out; const u = acc.out.uniforms; u.a.value = acc.sum.texture; u.t.value = Math.floor(t * 30) % 97 / 97; u.vg.value = .3; R.setRenderTarget(null); R.autoClear = true; R.render(acc.sc, acc.cam); R.autoClear = old; state(t); C.setViewOffset(W, H, 0, 150, W, H); C.updateMatrixWorld();
}
// screen position of a point in the city, for labels that sit on it
export const project = (x, y, z) => { const v = V(x, y, z).project(C); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
export const TOWER = TOP, dayName = n => { const c = CAL[LOG[n].i]; return `${DOW[c.w]} ${c.date.getUTCDate()} ${MON[c.date.getUTCMonth()]}`; };
