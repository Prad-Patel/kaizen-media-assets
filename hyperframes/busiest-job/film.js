// One gardener's year in 3D: a hedge gets trimmed, 154 jobs become a garden, the garden becomes stacks of pound coins, and one hedge becomes a very long day.
// Everything is a pure function of t (seconds). Sets sit apart on one lawn: hook z=600, garden at the origin, coins x=200, the day x=300, the price field x=400, the logo x=500.
import * as T from './lib/three.module.min.js';
import TM from './timing.js';

const W = 1080, H = 1920, NAVY = '#0A1628', TEAL = '#34D3A6', RED = '#FF4D55', GRASS = '#12A06F';
export const B = {
  gar: 2.72, name: 3.0, rain: 3.2, n154: 4.95, hop: 6.35, n61: 6.6, chat: 8.45, type0: 9.0, type1: 12.35, click: 13.05, open: 13.4,
  col: [14.35, 16.8, 18.55, 19.7, 21.7], num: [15.05, 17.5, 19.2, 20.15, 21.8], wide: 20.35, day: 22.98, seg: [23.3, 24.85, 26.03, 27.0, 27.95], top: 28.1, p94: 30.55, pat: 32.4, p222: 34.45,
  field: 36.05, flip: 37.5, back: 39.35, lose: 40.15, same: 41.75, hrs: 43.3, cta: 44.95, word: 45.6, lens: 47.18, cut: 47.52, end: 48,
};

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

// ---------- data: every figure on screen comes from here (the made-up records: drafts/2026-12-29-two-week-tests/tests.py) ----------
const ORDER = 'HFHHFHHLFHHHLHHHHHHPBHPLLFHBLLPBLHHBLBBHBHLBPHHLFHLHLBFLLLLBBLHLBHFLHFBFLBHFLHHLHLHBPHLHHFLHLPHLLLHHBHHHPBHHLLFLLLPLHLLLHHLBFHLPHHHPHLHFHBHBHPHHLPLLHBHFHB';
const JOB = { P: ['Patios', 2667, 50.8], F: ['Fences', 2672, 54.7], L: ['Lawns', 1532, 40.6], B: ['Borders', 2421, 71.3], H: ['Hedges', 5744, 258.3] }, KEYS = ['P', 'F', 'L', 'B', 'H']; // total charged, total hours door to door
const COUNT = KEYS.map(k => [...ORDER].filter(c => c === k).length), RATE = KEYS.map(k => Math.floor(JOB[k][1] / JOB[k][2] + (k === 'P' ? 0 : .5)));
export const HEDGE = { price: 5744 / 61, site: 162.8 / 61, drive: 41.5 / 61, tip: 54 / 61 }, DAYH = 258.3 / 61, PATH = 50.8 / 12;
if (COUNT.join() !== '12,15,44,22,61' || RATE.join() !== '52,49,38,34,22' || Math.round(HEDGE.price) !== 94 || Math.round(2667 / 12) !== 222 || 40 * 145 !== 5800 || Math.round((61 - 40) * DAYH) !== 89 || Math.abs(HEDGE.site + HEDGE.drive + HEDGE.tip - DAYH) > .01) throw Error('the sums on screen do not add up');

// ---------- canvases ----------
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, a = 8) => { const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = a; return x; };
const text = (x, s, px, py, f, col, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(s, px, py); };
const plate = (s, bg, fg, w = 1240, h = 290, px = 158) => cv(w, h, x => { x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, 44); x.fill(); const L = s.split('\n'); L.forEach((l, i) => text(x, l, w / 2, h / 2 + px * .36 + (i - (L.length - 1) / 2) * px * 1.12, `700 ${px}px SG`, fg, 'center')); });
const typ = (s, px, col, w, h, al = 'center') => cv(w, h, x => { x.textBaseline = 'middle'; text(x, s, al === 'left' ? 4 : w / 2, h / 2, `700 ${px}px SG`, col, al); });

// ---------- scene ----------
let R, S, C, ground, shade, key, hemi, acc, G = {}, leaves, sprigs, trimmer, minis = {}, coins, van, big = {}, rows = [];
const lam = (c, o = {}) => new T.MeshLambertMaterial({ color: c, ...o }), vc = () => new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
function slab(c, w, h, front, side, n = 14, d = .4) { // real lettering with thickness: a stack of cut-out layers
  const g = new T.Group(), map = tex(c); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, alphaTest: .5, color: i === n - 1 ? front : side })); m.position.z = i * d / n; if (i === n - 1) { m.castShadow = true; m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map, alphaTest: .5 }); } g.add(m); } return g;
}
const flat = (c, w, h) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
const word = (s, px, k, front = '#ffffff', side = '#0B5E43') => { const w = Math.max(300, s.length * px * .66 + 60), h = px * 1.4; return slab(typ(s, px, '#fff', w, h), w / 300 * k, h / 300 * k, front, side); };
const board = (s, bg, fg, side, k, px = 150) => { const L = s.split('\n'), w = Math.max(...L.map(l => l.length)) * px * .64 + 130, h = L.length * px * 1.12 + 110; return slab(plate(s, bg, fg, w, h, px), w / 300 * k, h / 300 * k, '#ffffff', side, 8, .16); };
function merge(parts) { // [geometry, colour, x, y, z, rx, ry, rz], one vertex-coloured mesh
  const P = [], N = [], K = []; for (const [g0, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0] of parts) { const g = (g0.index ? g0.toNonIndexed() : g0.clone()).applyMatrix4(new T.Matrix4().compose(V(x, y, z), Q(rx, ry, rz), V(1, 1, 1))), c = new T.Color(col); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) K.push(c.r, c.g, c.b); }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(K, 3)); return o;
}
const LEAFC = ['#0E7A4B', '#15935A', '#0A6440', '#2BB673', '#63D08D'], bx = (w, h, d) => new T.BoxGeometry(w, h, d);
const leafG = s => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, -s, 0, s * .5, 0, s * .12, 0, 0, -s * .1, 0, 0, -s * .1, s * .5, 0, s * .12, 0, s, 0, 0, -s, 0, 0, 0, -s * .1, -s * .5, 0, s * .12, -s * .5, 0, s * .12, 0, 0, -s * .1, 0, s, 0], 3)); g.computeVertexNormals(); return g; };
function leafy(w, h, d, n, s, seed = 0) { // a clipped hedge: a dark block covered in leaves
  const out = [[bx(w - .06, h, d - .06), '#0A5C3C', 0, h / 2, 0]], a = [h * d, h * d, w * d, w * h, w * h], tot = a.reduce((x, y) => x + y); let i = 0;
  a.forEach((q, f) => { for (let k = 0; k < n * q / tot; k++, i++) { const u = hash(i, seed + 1) - .5, v = hash(i, seed + 2) - .5, r = (hash(i, seed + 3) - .5) * 1.1, r2 = (hash(i, seed + 4) - .5) * 1.1, z = hash(i, seed + 5) * 6.3, c = LEAFC[Math.floor(hash(i, seed + 6) ** 1.6 * 5)]; out.push(f < 2 ? [leafG(s), c, (f ? 1 : -1) * w / 2, h * (v + .5), d * u, r, Math.PI / 2 * (f ? 1 : -1) + r2, z] : f === 2 ? [leafG(s), c, w * u, h, d * v, -Math.PI / 2 + r, r2, z] : [leafG(s), c, w * u, h * (v + .5), (f === 3 ? 1 : -1) * d / 2, r, (f === 3 ? 0 : Math.PI) + r2, z]); } });
  return merge(out);
}
const MINI = {
  H: () => leafy(.92, .92, .92, 190, .11), L: () => merge([[bx(.98, .14, .98), '#6B4A2B', 0, .07, 0], ...[0, 1, 2, 3].map(i => [bx(.245, .1, .98), i % 2 ? '#7EDB6B' : '#A4EE84', -.3675 + i * .245, .19, 0])]),
  P: () => merge([[bx(.98, .1, .98), '#8C8577', 0, .05, 0], ...[0, 1, 2, 3].map(i => [bx(.44, .1, .44), i % 3 ? '#F4E3C1' : '#E3CCA0', (i % 2 - .5) * .48, .13, (Math.floor(i / 2) - .5) * .48])]),
  F: () => merge([[bx(.98, .07, .1), '#A8612B', 0, .3, -.05], [bx(.98, .07, .1), '#A8612B', 0, .66, -.05], ...[0, 1, 2, 3, 4].map(i => [bx(.16, .86, .07), i % 2 ? '#F0A35C' : '#E08E43', -.4 + i * .2, .43, .04])]),
  B: () => merge([[bx(.98, .22, .98), '#5A3A22', 0, .11, 0], ...Array.from({ length: 9 }, (_, i) => [new T.IcosahedronGeometry(.15, 1), ['#FF7AA8', '#FFD84D', '#ffffff', '#B78BFF'][i % 4], (i % 3 - 1) * .3 + hash(i, 1) * .08, .38 + hash(i, 2) * .1, (Math.floor(i / 3) - 1) * .3]), ...Array.from({ length: 12 }, (_, i) => [leafG(.14), '#2BB673', (hash(i, 3) - .5) * .8, .28, (hash(i, 4) - .5) * .8, .3, i, 0])]),
};
const HEAD = 600, setX = { gar: 0, coin: 200, day: 300, field: 400, cta: 500 }, GRID = [...ORDER].map((c, i) => ({ c, x: (i % 11 - 5) * 1.2, z: (Math.floor(i / 11) - 6.5) * 1.2, n: [...ORDER.slice(0, i)].filter(q => q === c).length }));
const colX = k => 200 + (k - 2) * 1.8, CH = .075, HR = 5, SW = 4.2; // one pound an hour is one coin; one hour is five units of road
const FG = Array.from({ length: 61 }, (_, i) => ({ x: 400 + (i % 8 - 3.5) * 1.55, z: 1.2 - Math.floor(i / 8) * 1.55 })), HERO = 3, GONE = new Set(Array.from({ length: 61 }, (_, i) => i).filter(i => i !== HERO).sort((a, b) => hash(a, 77) - hash(b, 77)).slice(0, 21));
const inst = (g, m, n) => { const o = new T.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; S.add(o); return o; };

export async function init(canvas) {
  await Promise.all(['700 40px SG', '600 40px IN', '800 40px IN'].map(f => document.fonts.load(f)));
  R = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setSize(W, H, false); R.setPixelRatio(1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NoToneMapping;
  S = new T.Scene(); C = new T.PerspectiveCamera(40, W / H, .04, 900); S.background = new T.Color(GRASS); S.fog = new T.Fog(GRASS, 50, 200);
  hemi = new T.HemisphereLight('#ffffff', '#a9e6c8', 1.9); key = new T.DirectionalLight('#fff2df', 1.9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0008; key.shadow.normalBias = .03; key.shadow.radius = 4; S.add(hemi, key, key.target);
  ground = new T.Mesh(new T.PlaneGeometry(3000, 3000), new T.MeshBasicMaterial({ color: GRASS })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.01; shade = new T.Mesh(new T.PlaneGeometry(3000, 3000), new T.ShadowMaterial({ color: '#03472F', opacity: .55 })); shade.rotation.x = -Math.PI / 2; shade.receiveShadow = true; S.add(ground, shade);
  for (const k of ['hook', 'gar', 'coin', 'day', 'field', 'cta']) { G[k] = new T.Group(); G[k].position.set(setX[k] || 0, 0, k === 'hook' ? 600 : 0); S.add(G[k]); }
  const add = (g, o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); o.userData.y = y; G[g].add(o); return o; };

  // ----- hook: a long hedge, a trimmer working along the top, sprigs that fall as it passes
  const hedge = new T.Mesh(leafy(11, 1.75, 1.7, 5200, .13, 20), vc()); hedge.castShadow = hedge.receiveShadow = true; add('hook', hedge);
  rows = [add('hook', board('YOUR BUSIEST JOB', NAVY, '#ffffff', '#050B18', .92, 122), 0, 5.3), add('hook', flat(typ('could be your', 170, NAVY, 1200, 210), 4.8, .84), 0, 4.45), add('hook', slab(typ('worst paid', 270, '#fff', 1500, 380), 4.55, 1.153, '#ffffff', '#0A5C3C'), 0, 3.5)];
  trimmer = new T.Group(); { const m = new T.Mesh(merge([[bx(.95, .5, .5), RED, -.55, .12, 0], [bx(.5, .3, .36), NAVY, -1.15, .1, 0], [bx(.1, .55, .1), NAVY, -.32, .55, 0], [bx(.7, .1, .1), NAVY, -.62, .8, 0], [bx(.1, .45, .1), NAVY, -.92, .55, 0], [bx(.12, .72, .72), '#13294D', -.04, .12, 0], [bx(2.7, .06, .22), '#E8EEF6', 1.35, 0, 0]]), vc()), tg = new T.ConeGeometry(.075, .24, 4); m.castShadow = true; trimmer.add(m);
    trimmer.teeth = [1, -1].map(s => { const o = new T.Mesh(merge(Array.from({ length: 15 }, (_, i) => [tg, '#C5D0DF', .12 + i * .18, 0, s * .2, s * Math.PI / 2])), vc()); o.castShadow = true; trimmer.add(o); return o; }); } G.hook.add(trimmer);
  sprigs = inst(leafG(.2), new T.MeshLambertMaterial({ side: T.DoubleSide }), 620); leaves = inst(leafG(1), new T.MeshLambertMaterial({ side: T.DoubleSide }), 260);
  sprigs.position.z = HEAD;
  for (const o of [sprigs, leaves]) for (let i = 0; i < o.count; i++) o.setColorAt(i, new T.Color((o === sprigs ? ['#8BE36B', '#B5F07F', '#5FCF6A', '#A6E86A', '#3DBE72'] : LEAFC)[Math.floor(hash(i, 60) * 5)]));
  for (const k of KEYS) minis[k] = inst(MINI[k](), vc(), 90);

  // ----- the garden: every job of the year, in date order
  big.dan = add('gar', word('Dan', 300, 3.3), 0, 7.6, -11); big.gard = add('gar', board('gardener', NAVY, '#ffffff', '#050B18', 2.7), 0, 4.0, -11); big.n154 = add('gar', word('154 jobs', 300, 2.35), 0, 2.6, -11); big.n61 = add('gar', word('61 hedges', 300, 2.15, '#FFD84D', '#9A7400'), 0, 3.4, -11);

  // ----- pound coins
  const ct = tex(cv(256, 256, x => { x.fillStyle = '#FFC93C'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#D9971A'; x.lineWidth = 14; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke(); text(x, '£', 128, 182, '700 150px SG', '#B87A0C', 'center'); })), cg = new T.CylinderGeometry(.68, .68, CH * .86, 36);
  coins = new T.InstancedMesh(cg, [lam('#F2AE2E'), new T.MeshLambertMaterial({ map: ct }), lam('#C98512')], 195); coins.castShadow = coins.receiveShadow = true; coins.frustumCulled = false; S.add(coins);
  KEYS.forEach((k, i) => { const x = (i - 2) * 1.8; big['l' + i] = add('coin', board(`${JOB[k][0]}\n${COUNT[i]} jobs`, i === 4 ? '#FFD84D' : '#ffffff', NAVY, i === 4 ? '#9A7400' : '#9FB3C8', .5, 150), x, .62, 2.35); big['v' + i] = add('coin', word('£' + RATE[i], 300, .98, '#ffffff', i === 4 ? '#7A1018' : '#0B5E43'), x, RATE[i] * CH + .72, .1); });

  // ----- one hedge as a day: an hour is five units long
  { const seg = [[HEDGE.site, '#0C7B50', 'Cutting', '2h 40m'], [HEDGE.drive / 2, '#33405A', 'Drive', '20m'], [HEDGE.tip, '#7A4E2B', 'Tip', '53m'], [HEDGE.drive / 2, '#33405A', 'Drive', '20m']]; let z = 0; big.seg = []; const strip = (L, col, x, z) => { const o = new T.Mesh(bx(SW, .12, L), lam(col)); o.receiveShadow = true; return add('day', o, x, .06, z - L / 2); };
    seg.forEach(([h, col, a, b], i) => { const L = h * HR; strip(L - .06, col, 0, z); const small = i % 2, o = flat(typ(small ? `${a} ${b}` : a, small ? 130 : 200, '#fff', 1100, 230), small ? 3.7 : 4.6, small ? .77 : .96); o.rotation.x = -Math.PI / 2; o.renderOrder = 2; add('day', o, 0, .14, small ? z - L / 2 : z - L / 2 - .55); if (!small) { const q = flat(typ(b, 200, '#D8FFE9', 1100, 230), 4.6, .96); q.rotation.x = -Math.PI / 2; q.renderOrder = 2; add('day', q, 0, .14, z - L / 2 + .6); } z -= L; });
    G.pat = new T.Group(); G.day.add(G.pat); { const L = PATH * HR, o = new T.Mesh(bx(SW, .12, L), lam('#E3CCA0')); o.receiveShadow = true; o.position.set(5.6, .06, -L / 2); G.pat.add(o); for (let i = 0; i < 40; i++) { const q = new T.Mesh(bx(SW / 2 - .12, .06, L / 20 - .12), lam(hash(i, 3) > .5 ? '#F7E8CB' : '#EEDDB8')); q.receiveShadow = true; q.position.set(5.6 + (i % 2 - .5) * SW / 2, .14, -(Math.floor(i / 2) + .5) * L / 20); G.pat.add(q); } const s = flat(typ('Patio', 200, NAVY, 1100, 230), 4.6, .96); s.rotation.x = -Math.PI / 2; s.position.set(5.6, .2, -L / 2 - 4.6); s.renderOrder = 2; G.pat.add(s); }
    big.t1 = add('day', board('4.2 hours', NAVY, '#ffffff', '#050B18', 1.35), 0, 1.2, 1.9); big.t2 = add('day', board('4.2 hours', NAVY, '#ffffff', '#050B18', 1.35), 5.6, 1.2, 1.9); big.p94 = add('day', word('£94', 300, 2.3, '#ffffff', RED), 0, 2.5, -8.2); big.p222 = add('day', word('£222', 300, 2.0, NAVY, '#ffffff'), 5.6, 2.5, -8.2); }
  van = new T.Group(); { const m = new T.Mesh(merge([[bx(1.15, .5, 1.0), '#ffffff', 0, .5, -.75], [bx(1.05, .48, .7), '#ffffff', 0, .95, -.55], [bx(1.0, .36, .04), '#13294D', 0, .97, -.91], [bx(1.07, .32, .45), '#13294D', 0, .98, -.55], [bx(1.15, .16, 1.5), '#2673F2', 0, .36, .45], [bx(.07, .4, 1.5), '#2673F2', -.54, .6, .45], [bx(.07, .4, 1.5), '#2673F2', .54, .6, .45], [bx(1.15, .4, .07), '#2673F2', 0, .6, 1.17], [bx(.18, .1, .03), RED, -.42, .72, 1.21], [bx(.18, .1, .03), RED, .42, .72, 1.21], ...[[-.55, -.75], [.55, -.75], [-.55, .7], [.55, .7]].map(([x, z]) => [new T.CylinderGeometry(.25, .25, .18, 18), NAVY, x, .25, z, 0, 0, Math.PI / 2])]), vc()), h = new T.Mesh(leafy(.92, .5, 1.3, 260, .13, 40), vc()); m.castShadow = h.castShadow = true; h.position.set(0, .5, .42); van.add(m, h); S.add(van); }

  // ----- the price field and the logo
  big.tagA = add('field', board('£94', RED, '#ffffff', '#8E1F28', 1.05, 190), 0, 1.55, 3.3); big.tagB = add('field', board('£145', TEAL, NAVY, '#1F9C79', 1.05, 190), 0, 1.55, 3.3);
  big.was = add('field', board('was £5,744', NAVY, '#ffffff', '#050B18', 2.1), 0, 6.4, -12.5); big.now = add('field', word('£5,800', 300, 2.7), 0, 2.9, -12.5); big.hrs = add('field', word('90 hours', 300, 2.35, '#FFD84D', '#9A7400'), 0, 6.2, -12.5); big.hrs2 = add('field', board('back, roughly', NAVY, '#ffffff', '#050B18', 2.0, 130), 0, 2.9, -12.5);
  big.hero = new T.Mesh(leafy(2.9, 2.9, 2.9, 3600, .14, 80), vc()); big.hero.castShadow = big.hero.receiveShadow = true; add('field', big.hero);
  { const im = new Image(); im.src = 'assets/logo.png'; await im.decode(); const c = cv(im.width, im.height, x => { x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, im.width, im.height); }); big.k = add('cta', slab(c, 3.5 * im.width / im.height, 3.5, '#ffffff', '#0A5C3C', 18, .5), 0, 3.95, -.2); const h2 = new T.Mesh(hedge.geometry, hedge.material); h2.castShadow = h2.receiveShadow = true; add('cta', h2, 0, -.55, -1.8); }

  // accumulation: motion blur, depth of field and anti-aliasing all come from averaging sub-frames
  const o = { type: T.HalfFloatType, depthBuffer: false }, q = new T.Mesh(new T.PlaneGeometry(2, 2)), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new T.Scene(); sc.add(q); q.frustumCulled = false; const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  acc = { rt: new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType }), sum: new T.WebGLRenderTarget(W, H, o), q, cam, sc,
    add: new T.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;uniform sampler2D a;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(a,v).rgb,vec3(3.))*w,1.);}', uniforms: { a: { value: null }, w: { value: 1 } }, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, depthWrite: false }),
    out: new T.ShaderMaterial({ vertexShader: vs, uniforms: { a: { value: null }, t: { value: 0 }, vg: { value: .3 } }, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 v;uniform sampler2D a;uniform float t,vg;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t*3.1)*43758.5453);}
      void main(){vec3 c=texture2D(a,v).rgb; vec2 d=(v-vec2(.5,.58))*vec2(.9,1.); c*=1.-vg*smoothstep(.22,.85,length(d)); c=c/(1.+max(vec3(0.),c-.92)*.7); c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h(gl_FragCoord.xy)-.5)*.018; gl_FragColor=vec4(c,1.);}` }) };
}

// ---------- camera ----------
const zAt = track([[22.9, 0, E.lin], [24.75, -HEDGE.site * HR, E.sm], [25.9, -(HEDGE.site + HEDGE.drive / 2) * HR, E.sm], [26.95, -(DAYH - HEDGE.drive / 2) * HR, E.sm], [27.95, -DAYH * HR, E.sm]]), endZ = -DAYH * HR;
export const clock = zAt;
const at = (k, y, z) => [colX(k) + .4, y, z, colX(k) + .15, 2.95, 0];
const cam = [ // [from, track of position + look-at]
  [-1, track([[-.5, [.5, 3.0, HEAD + 12.9, 0, 3, HEAD]], [0, [.35, 3.0, HEAD + 12.4, 0, 3, HEAD], E.lin], [B.gar, [-.45, 3.1, HEAD + 11.9, 0, 3, HEAD], E.lin]])],
  [B.gar, track([[B.gar, [2, 7, 17, 0, 4, -10]], [B.rain - .1, [1, 9, 20, 0, 4.4, -10], E.sm], [B.n154 + .3, [-3, 31, 24, 0, 0, -1.6]], [B.hop - .1, [-1, 31, 25, 0, 0, -1.6], E.lin], [B.hop + .7, [3, 25, 28, 0, .6, -1.8]], [B.open, [4.5, 24, 27, 0, .6, -1.8], E.lin]])],
  [B.open, track([[B.open, [203, 11, 17, 200, 2, 0]], [B.col[0] + .3, at(0, 3.9, 14), E.io], [B.col[1] - .25, at(0, 4.1, 13.4), E.lin], [B.col[1] + .4, at(1, 4.0, 13.9)], [B.col[2] - .2, at(1, 4.1, 13.4), E.lin], [B.col[2] + .4, at(2, 3.8, 13.9)], [B.col[3] - .1, at(2, 3.7, 13.4), E.lin], [B.wide + .3, [200.8, 4.6, 25.5, 200, 3.0, 0]], [B.num[4] - .1, [201.2, 4.4, 24, 200.1, 2.9, 0], E.lin], [B.num[4] + .3, [204.4, 2.9, 11.6, 203.6, 1.75, 0]], [B.day - .15, [204.5, 2.9, 11.1, 203.6, 1.75, 0], E.lin]])],
  [B.day, t => { const z = zAt(t), k = p(t, B.top - .1, B.top + .75), q = p(t, B.pat - .1, B.pat + .7), a = [301.6 - .3 * (t - 23.25), 7.4, z + 10.6, 300, .5, z - 3.8], b = [300 + 2.8 * q + 1 - .25 * (t - 28), 45, endZ / 2 + 27 - 1.7, 300 + 2.8 * q, 0, endZ / 2 - 1.7]; return a.map((v, i) => mix(v, b[i], k)); }],
  [B.field, track([[B.field, [401.3, 3.6, 13.4, 400, 2.5, 1.2]], [B.back, [399.4, 3.2, 11.8, 400, 2.5, 1.2], E.sm], [B.back + .85, [397.5, 21, 27, 400, .6, -5.2]], [B.cta, [401.5, 20, 26, 400, .6, -5.2], E.lin]])],
  [B.cta, track([[B.cta, [498.4, 2.7, 13.2, 500, 2.5, 0]], [B.cut, [501.4, 2.9, 11.8, 500, 2.5, 0], E.sm]])],
];
const HITS = [[1.75, .05], [B.gar + .5, .05], [B.n154 + .1, .07], [B.n61 + .1, .07], ...B.num.map((t, i) => [t, i === 4 ? .14 : .04]), [B.p94, .28], [B.p222, .28], [B.flip + .22, .09], [B.same + .15, .15], [B.hrs + .15, .15], [B.cta + .6, .05]];
function camera(t) {
  const a = t >= B.cut ? t - B.end : t, [, f] = cam.filter(c => a >= c[0]).at(-1), v = f(a), P = V(v[0], v[1], v[2]), L = V(v[3], v[4], v[5]); let sh = 0; for (const [s, m] of HITS) if (t > s && t < s + 1) sh += Math.exp(-(t - s) * 9) * Math.sin((t - s) * 55) * m;
  C.position.copy(P); C.position.y += sh; C.position.x += sh * .6; C.up.set(0, 1, 0); C.lookAt(L); C.rotateZ(.025 * Math.sin(a * .9 + 1) + .09 * Math.sin(p(a, B.top - .1, B.top + .75) * Math.PI)); C.updateMatrixWorld(); return { L, d: P.distanceTo(L), a };
}

// ---------- motion ----------
const M = new T.Matrix4(), ZERO = new T.Matrix4().makeScale(0, 0, 0), put = (o, i, P, q, s) => { M.compose(P, q, typeof s === 'number' ? V(s, s, s) : s); o.setMatrixAt(i, M); };
const pop = (o, k, face) => { o.visible = k > .01; o.scale.setScalar(Math.max(.01, k)); if (face) o.quaternion.copy(C.quaternion); };
const trimX = t => -3.6 + 2.35 * (t + .3);
function burst(i0, n, t, t0, c, sp, s) { for (let j = 0; j < n; j++) { const i = i0 + j, u = t - t0; if (u < 0 || u > 1.6) continue; const a = hash(i, 1) * 6.283, v = sp * (.4 + hash(i, 2)); put(leaves, i, V(c.x + Math.cos(a) * v * u, Math.max(.05, c.y + v * (1 + hash(i, 3)) * u - 5 * u * u), c.z + Math.sin(a) * v * u), Q(u * 7 + i, u * 5, i), s * (1 - cl((u - 1.1) * 2))); } }
function lens(t, c) { // leaves blow across the lens and hide a cut
  if (t < c - .34 || t > c + .4) return; for (let i = 0; i < 77; i++) { const k = p(t, c - .33 + hash(i, 5) * .12, c - .04, E.out), o = p(t, c + .02 + hash(i, 6) * .1, c + .38, E.in), s = i % 2 ? 1 : -1, P = V((i % 7 - 3) * .1 + s * (1 - k) * .9 + s * o * .9, (Math.floor(i / 7) - 5) * .1 - (1 - k) * .5 + o * .5, -1.25 - i * .0012).applyQuaternion(C.quaternion).add(C.position); put(leaves, 180 + i, P, C.quaternion.clone().multiply(Q((1 - k) * 2 + o * 2, (1 - k) * 2, hash(i, 7) * 6.3)), .17); }
}
function state(t) {
  const { L, d, a } = camera(t), inn = (x, y) => a >= x && a < y, hook = a < B.gar, gar = inn(B.gar, B.open), coin = inn(B.open, B.day), day = inn(B.day, B.field), field = inn(B.field, B.cta), cta = a >= B.cta;
  G.hook.visible = sprigs.visible = hook; G.gar.visible = gar; G.coin.visible = coins.visible = coin; G.day.visible = day; G.field.visible = field; G.cta.visible = cta; for (let i = 0; i < 260; i++) leaves.setMatrixAt(i, ZERO); const n = Object.fromEntries(KEYS.map(k => [k, 0])), mini = (k, P, q, s) => put(minis[k], n[k]++, P, q, s);
  if (hook) {
    const x = trimX(a); trimmer.position.set(x, 1.98 + .03 * Math.sin(a * 90), .35); trimmer.rotation.set(.32, -.16 + .05 * Math.sin(a * 3), .05 * Math.sin(a * 5)); trimmer.teeth.forEach((o, i) => { o.position.x = (i ? 1 : -1) * .045 * Math.sin(a * 80); });
    rows.forEach((o, i) => { o.rotation.set(0, .07 * Math.sin(a * 1.3 + i), i ? 0 : -.04); }); const w = Math.exp(-Math.max(0, a - 1.72) * 5) * (a > 1.72); rows[2].scale.setScalar(1 + .16 * w); rows[2].children.at(-1).material.color.set('#ffffff').lerp(new T.Color('#FFD84D'), cl((a - 1.72) * 12));
    for (let i = 0; i < 620; i++) { const sx = -5.4 + 10.8 * hash(i, 31), sz = (hash(i, 32) - .5) * 1.6, cut = (sx - 1.6 + 3.6) / 2.35 - .3 - hash(i, 34) * .1, u = a - cut, h = .2 + .62 * hash(i, 33), q = Q((hash(i, 35) - .5) * .9, hash(i, 36) * 6, (hash(i, 37) - .5) * .9); if (u < 0) put(sprigs, i, V(sx, 1.72 + h * .6 + .015 * Math.sin(a * 6 + i), sz), q, V(1.2, h * 3.4, 1.2)); else { const v = 1.5 + 2.4 * hash(i, 38), y = 1.9 + v * u - 3.6 * u * u; if (y < .03 && sz < .9 && u > 2) sprigs.setMatrixAt(i, ZERO); else put(sprigs, i, V(sx + (hash(i, 39) - .35) * 2.4 * u, Math.max(.04, y), sz + (.5 + hash(i, 40) * 2.4) * u), Q(u * 8 + i, u * 6, i), 1.15); } } sprigs.instanceMatrix.needsUpdate = true;
  }
  if (gar) {
    GRID.forEach((g, i) => { const t0 = B.rain + i * .0085, k = p(a, t0, t0 + .34, E.in), sq = a > t0 + .34 ? Math.exp(-(a - t0 - .34) * 10) * Math.sin((a - t0 - .34) * 26) * .22 : 0, hop = g.c === 'H' ? p(a, B.hop + g.n * .006, B.hop + .45 + g.n * .006, E.lin) : 0, dn = g.c !== 'H' ? p(a, B.hop, B.hop + .4) : 0, up = g.c === 'H' ? p(a, B.hop + .1, B.hop + .6, E.back) : 0; if (k > 0) mini(g.c, V(g.x, mix(15, 0, k) + Math.sin(hop * Math.PI) * 1.9 - dn * .12, g.z), Q(0, hop * Math.PI, (1 - k) * .8), V(1.06 * (1 - dn * .42) + sq * .4, (1 - dn * .55) * (1 - sq) * (1 + up * .55), 1.06 * (1 - dn * .42) + sq * .4)); });
    const out = p(a, B.n154 - .35, B.n154 - .1, E.in), o2 = p(a, B.n61 - .25, B.n61 - .05, E.in); pop(big.dan, p(a, B.name - .05, B.name + .3, E.back) * (1 - out)); pop(big.gard, p(a, B.name + .3, B.name + .62, E.back) * (1 - out)); pop(big.n154, p(a, B.n154 - .1, B.n154 + .2, E.back) * (1 - o2), 1); pop(big.n61, p(a, B.n61 - .05, B.n61 + .25, E.back), 1);
  }
  if (coin) {
    let i = 0; KEYS.forEach((k, c) => { const N = RATE[c], dur = c === 4 ? .5 : c === 3 ? .5 : .75; for (let j = 0; j < N; j++, i++) { const t0 = B.col[c] - (c === 4 ? .45 : .05) + j / N * dur, q = p(a, t0, t0 + .3, E.in), b = a > t0 + .3 ? Math.exp(-(a - t0 - .3) * 14) * .05 * Math.sin((a - t0) * 50) : 0; if (q > 0) put(coins, i, V(colX(c) + (hash(i, 51) - .5) * .09, CH * (j + .5) + (1 - q) * 7 + b, (hash(i, 52) - .5) * .09), Q((1 - q) * 3, hash(i, 53) * 6, (1 - q) * 2), 1); else coins.setMatrixAt(i, ZERO); }
      const v = big['v' + c], w = p(a, B.num[c], B.num[c] + .3, E.back); pop(v, c === 4 ? w * 1.75 : w * (1 - p(a, B.num[4] - .1, B.num[4] + .15))); v.rotation.y = .12 * Math.sin(a * 1.4 + c); v.position.y = v.userData.y + (c === 4 ? .5 : 0); big['l' + c].rotation.x = -.28; const h = p(a, B.open + .15 + c * .08, B.open + .5 + c * .08, E.back); mini(k, V(colX(c), 0, 1.35), Q(0, .3, 0), Math.max(.001, h) * 1.05); pop(big['l' + c], h); }); coins.instanceMatrix.needsUpdate = true;
    if (a > B.num[4]) burst(0, 60, a, B.num[4], V(colX(4), 2, .5), 3.2, .13);
  }
  van.visible = day || cta; if (day) {
    const z = zAt(a), mv = a > B.day && a < B.seg[4]; van.position.set(300, .12 + (mv ? .025 * Math.sin(a * 38) : 0), z); van.rotation.set(0, 0, mv ? .02 * Math.sin(a * 21) : 0); van.scale.setScalar(1.45);
    for (let i = 0; i < 24; i++) { const s = i % 2 ? 1 : -1; mini('H', V(300 + s * (SW / 2 + .62), 0, -.55 - Math.floor(i / 2) * 1.09), Q(0, i, 0), V(1.12, 1.25, 1.12)); } const tz = -(HEDGE.site + HEDGE.drive / 2) * HR; for (let i = 0; i < 14; i++) mini('H', V(300 + (i % 2 ? 1 : -1) * (SW / 2 + .7 + .3 * hash(i, 2)), -.25 + .2 * hash(i, 5), tz - .5 - Math.floor(i / 2) * .56), Q((hash(i, 3) - .5) * 1.2, i, (hash(i, 4) - .5) * 1.2), .95);
    if (a > 22.9 && a < 24.8) for (let i = 0; i < 3; i++) burst(i * 20, 20, a, 23 + i * .55, V(300 + (i % 2 ? 2 : -2), 1.2, zAt(23 + i * .55) - 3), 2.4, .15);
    pop(big.t1, p(a, B.top + .5, B.top + .85, E.back), 1); const q = p(a, B.pat - .05, B.pat + .6, E.out); G.pat.visible = q > 0; G.pat.position.z = (1 - q) * 34; pop(big.t2, p(a, B.pat + 1.0, B.pat + 1.3, E.back), 1);
    for (const [o, t0] of [[big.p94, B.p94], [big.p222, B.p222]]) { const k = p(a, t0 - .3, t0, E.in); o.visible = k > 0; o.quaternion.copy(C.quaternion); o.scale.setScalar(mix(2.4, 1, k)); o.position.y = mix(16, 2.5, k); }
  }
  if (field) {
    const k = p(a, B.back, B.back + .7); FG.forEach((g, i) => { if (i === HERO && k >= 1) { big.hero.visible = false; mini('H', V(g.x, 0, g.z), Q(0, 0, 0), 1.22); return; } if (i === HERO) { big.hero.visible = true; big.hero.position.set(mix(0, g.x - 400, k), 0, mix(1.2, g.z, k)); big.hero.rotation.y = .25 * Math.sin(a * .8) * (1 - k); big.hero.scale.setScalar(mix(1, .39, k)); return; } const u = p(a, B.back - .05 + hash(i, 8) * .25, B.back + .5 + hash(i, 8) * .25, E.back); if (u <= .01) return; const go = GONE.has(i) ? cl(a - B.lose - hash(i, 9) * .55) : 0; if (go >= .95) return; mini('H', V(g.x + (hash(i, 10) - .5) * 9 * go, 13 * go * go + 1.5 * go, g.z - 5 * go), Q(go * 5, go * 4, 0), u * 1.22); });
    let bi = 0; for (const i of GONE) if (bi < 8) burst(20 * bi++, 20, a, B.lose + hash(i, 9) * .55, V(FG[i].x, .5, FG[i].z), 2.2, .16);
    const f = p(a, B.flip, B.flip + .45, E.back), o = p(a, B.back - .1, B.back + .3, E.in); big.tagA.visible = f < .5 && o < 1; big.tagB.visible = f >= .5 && o < 1; big.tagA.rotation.set(f * Math.PI, 0, .04 * Math.sin(a * 2.5)); big.tagB.rotation.set((f - 1) * Math.PI, 0, .04 * Math.sin(a * 2.5)); for (const x of [big.tagA, big.tagB]) { x.scale.setScalar(Math.max(.01, (1 - o) * p(a, B.field + .1, B.field + .45, E.back))); }
    const x = p(a, B.hrs - .25, B.hrs - .02, E.in); pop(big.was, p(a, B.back + .5, B.back + .85, E.back) * (1 - x), 1); pop(big.now, p(a, B.same, B.same + .32, E.back) * (1 - x), 1); pop(big.hrs, p(a, B.hrs, B.hrs + .32, E.back), 1); pop(big.hrs2, p(a, B.hrs + .35, B.hrs + .65, E.back), 1);
  }
  if (cta) { const k = p(a, B.cta + .05, B.cta + .6, E.back); pop(big.k, k); big.k.position.y = mix(-2, 3.95, cl(k)); big.k.rotation.y = .3 * Math.sin((a - B.cta - .6) * .9); van.position.set(mix(495, 501.1, p(a, B.cta + .2, B.cta + 1.5, E.out)), 0, .6); van.rotation.set(0, -Math.PI / 2, 0); van.scale.setScalar(.95); }
  for (const c of [B.gar, B.day, B.field, B.cta]) lens(t, c); if (t > B.lens) lens(t, B.cut); else if (t < .4) lens(t + B.end, B.cut);
  leaves.instanceMatrix.needsUpdate = true; for (const k of KEYS) { minis[k].count = n[k]; minis[k].visible = n[k] > 0; minis[k].instanceMatrix.needsUpdate = true; }
  const bad = p(a, B.num[4] - .06, B.num[4] + .08, E.out) * (a < B.day); cc.set(GRASS).lerp(cBad, bad); S.background.copy(cc); S.fog.color.copy(cc); ground.material.color.copy(cc); shade.material.color.set('#03472F').lerp(cBad2, bad); S.fog.near = d * 1.1 + 28; S.fog.far = d * 2 + 95;
  const e = cl(d * .62, 5, 34); key.target.position.copy(L); key.position.copy(L).add(V(-9, 17, 11).multiplyScalar(e / 9)); Object.assign(key.shadow.camera, { left: -e, right: e, top: e * 1.25, bottom: -e * 1.25, near: .1, far: e * 5.5 }); key.shadow.camera.updateProjectionMatrix();
}
const cc = new T.Color(), cBad = new T.Color('#E8434C'), cBad2 = new T.Color('#6E0D16');

// ---------- frame ----------
const FAST = [[-1, .7], [B.gar - .4, B.gar + .6], [B.rain - .1, B.n154 + .4], [B.hop - .1, B.hop + .8], [B.open - .1, B.col[0] + .4], ...[0, 1, 2].map(i => [B.col[i] - .3, B.col[i] + .6]), [B.wide - .3, B.wide + .4], [B.num[4] - .4, B.num[4] + .5], [B.day - .4, B.top + .9], [B.p94 - .35, B.p94 + .3], [B.pat - .1, B.pat + .8], [B.p222 - .35, B.p222 + .3], [B.field - .4, B.field + .5], [B.flip - .05, B.flip + .5], [B.back - .1, B.lose + 1.2], [B.same - .05, B.same + .4], [B.hrs - .25, B.hrs + .5], [B.cta - .4, B.cta + 1.4], [B.lens - .05, 99]];
const SUB = t => FAST.some(([x, y]) => t > x && t < y) ? 13 : 5;
export const frame = { subs: 0 };
export function render(t, { subs = 0, shutter = .5 } = {}) {
  t = cl(t, 0, B.end - 1e-4); if (t > B.chat + .3 && t < B.open) { if (frame.pile) return; t = B.chat + .3; frame.pile = true; } else frame.pile = false;
  const n = subs || frame.subs || SUB(t), old = R.autoClear;
  for (let i = 0; i < n; i++) {
    const [jx, jy] = n === 1 ? [0, 0] : [hash(i, 21) - .5, hash(i, 22) - .5]; C.setViewOffset(W, H, jx, 150 + jy, W, H); let ts = t + (i / n - .5) * shutter / 30; for (const c of [B.gar, B.open, B.day, B.field, B.cta, B.cut]) if (t >= c) ts = Math.max(ts, c); else ts = Math.min(ts, c - 1e-4); state(cl(ts, 0, B.end - 1e-4));
    const fd = t < B.gar ? [.03, 11.5] : 0; if (fd && n > 2) { const a = i * 2.39996, r = Math.sqrt((i + .5) / n) * fd[0] * 1.6, dx = Math.cos(a) * r, dy = Math.sin(a) * r; C.position.add(V(dx, dy, 0).applyQuaternion(C.quaternion)); C.rotateY(dx / fd[1]); C.rotateX(-dy / fd[1]); C.updateMatrixWorld(); }
    R.setRenderTarget(acc.rt); R.autoClear = true; R.render(S, C); acc.q.material = acc.add; acc.add.uniforms.a.value = acc.rt.texture; acc.add.uniforms.w.value = 1 / n; R.setRenderTarget(acc.sum); R.autoClear = false; if (!i) { R.setClearColor(0, 0); R.clear(); } R.render(acc.sc, acc.cam);
  }
  acc.q.material = acc.out; const u = acc.out.uniforms; u.a.value = acc.sum.texture; u.t.value = Math.floor(t * 30) % 97 / 97; u.vg.value = .3; R.setRenderTarget(null); R.autoClear = true; R.render(acc.sc, acc.cam); R.autoClear = old; C.setViewOffset(W, H, 0, 150, W, H); C.updateMatrixWorld();
}
