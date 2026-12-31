// Model paketi: bütün eşya, bina parçası, ağaç ve araçlar tek dosyadan okunur.
import * as T from './three.module.min.js';

export const M = {};            // malzemeler
export const U = { yak: { value: .01 }, t: { value: 0 }, night: { value: 0 }, wind: { value: 1 } };
let DATA = null, BUF = null;

const TEXN = { boya: 1, icgece: 1, tugla: 1, tas: 1, metal: 1, beton: 1, asfalt: 1, arduvaz: 1, sus: 1, toprak: 1, kabuk: 1, hus: 1, kaya: 1, patika: 1, mantar: 1, bitki: 2, cimen: 1, cicek: 2, yaprak: 3, kiraz: 3, husyaprak: 3, yaprak3: 3, yaprak2: 3, cam: 3, ic: 1 };
const ALIAS = { tugla2: 'tugla', taskoyu: 'tas', tasyesil: 'tas' };
const TINT = { tugla2: '#ffd9a8', taskoyu: '#57504a', kabuk: '#e8d6c2', kaya: '#ffffff', cimen: '#cfe6a4' };

function wind(m, k, base) {
  m.onBeforeCompile = s => {
    s.uniforms.uT = U.t; s.uniforms.uW = U.wind;
    s.vertexShader = 'uniform float uT,uW;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec3 wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
      vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;
      #endif
      float wk=${k.toFixed(3)}*uW*${base ? 'clamp(wp.y*.6,0.,1.)' : 'clamp((wp.y-1.)*.3,0.,1.)'};
      transformed.x+=sin(uT*1.5+wp.x*.35+wp.z*.27)*wk+sin(uT*3.7+wp.z*1.9+wp.y*2.1)*wk*.35;
      transformed.z+=cos(uT*1.2+wp.z*.31)*wk*.7;`);
    if (!base) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal=normalize(vNormal);');
    else s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);');
  };
}
export async function loadPack(base = 'model/', step = () => {}) {
  const names = Object.keys(TEXN), tl = new T.TextureLoader(), tex = {}; let n = 0; const tot = names.length + 2, tick = x => { step(++n / tot); return x; };
  const [d, b] = await Promise.all([fetch(base + 'dunya.json').then(r => r.json()).then(tick), fetch(base + 'dunya.bin').then(r => r.arrayBuffer()).then(tick), ...names.map(k => tl.loadAsync(base + k + '.webp').then(t => { t.flipY = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; tex[k] = t; tick(); }))]);
  DATA = d; BUF = b;
  M.renk = new T.MeshLambertMaterial({ vertexColors: true });
  M.renk.onBeforeCompile = s => { s.uniforms.uN = U.night; s.fragmentShader = 'uniform float uN;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n#ifdef USE_COLOR_ALPHA\n totalEmissiveRadiance+=vec3(1.,.72,.34)*vColor.a*uN*1.15;\n#endif'); };
  for (const k of [...names, ...Object.keys(ALIAS)]) {
    const src = ALIAS[k] || k, kind = TEXN[src], o = { map: tex[src], vertexColors: true, color: TINT[k] || '#ffffff' };
    if (kind >= 2) { o.alphaTest = .42; o.side = T.DoubleSide; }
    if (k === 'cimen') o.side = T.DoubleSide;
    const m = M[k] = new T.MeshLambertMaterial(o);
    if (kind === 3) wind(m, .1, false); if (k === 'cimen' || k === 'cicek' || k === 'bitki') wind(m, .09, true);
    if (k === 'ic') {
      m.emissiveMap = tex.icgece; m.emissive = new T.Color('#ffffff'); // gece bazı pencereler yanar
      m.onBeforeCompile = s => { s.uniforms.uN = U.night; s.fragmentShader = 'uniform float uN;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance*=uN*step(.45,vColor.a)*1.25; totalEmissiveRadiance+=diffuseColor.rgb*.14;').replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.a=1.;'); };
    }
  }
  return DATA;
}
// orman ağaçları için: kameranın önüne gelen dallar noktalı biçimde açılır, oyuncu hep görünür
export function dalKes(k) { const a = M[k], f = a.onBeforeCompile, m = a.clone(); m.onBeforeCompile = (s, r) => { f?.call(a, s, r); s.uniforms.uYak = U.yak; s.vertexShader = 'varying vec3 vYk;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vYk=vec3((modelMatrix*vec4(transformed,1.)).y,-mvPosition.z,1.);'); s.fragmentShader = 'varying vec3 vYk;uniform float uYak;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n { float yk=smoothstep(uYak*.72,uYak,vYk.y)+step(vYk.x,1.9); if(yk<.99){ float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(yk<=dz) discard; } }'); }; m.customProgramCacheKey = () => 'dal_' + k; return m; }
export const has = n => !!DATA[n];
const cache = new Map();
// sıkıştırılmış parçayı açar
function open(name) {
  let r = cache.get(name); if (r) return r; const L = DATA[name]; if (!L) throw Error('model yok: ' + name);
  r = L.map(d => {
    const q = new Uint16Array(BUF, d.p, d.n * 3), P = new Float32Array(d.n * 3), b = d.b; for (let i = 0; i < d.n * 3; i++) { const k = i % 3; P[i] = b[k] + q[i] / 65535 * (b[k + 3] - b[k]); }
    let V = null; if (d.t) { const u = new Uint16Array(BUF, d.u, d.n * 2); V = new Float32Array(d.n * 2); for (let i = 0; i < d.n * 2; i++) V[i] = d.t[i % 2] + u[i] / 65535 * d.t[2 + i % 2]; }
    return { m: d.m, n: d.n, P, N: new Int8Array(BUF, d.q, d.n * 4), V, C: d.c !== undefined ? new Uint8Array(BUF, d.c, d.n * 4) : null, I: d.n < 65536 ? new Uint16Array(BUF, d.x, d.i) : new Uint32Array(BUF, d.x, d.i), k: d.k, v: d.v, b };
  }); cache.set(name, r); return r;
}
export function box(name) { const o = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const d of DATA[name]) { const v = d.v || [0, 0, 0]; for (let k = 0; k < 3; k++) { o[k] = Math.min(o[k], d.b[k] + v[k]); o[k + 3] = Math.max(o[k + 3], d.b[k + 3] + v[k]); } } return o; }

const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(), _n = new T.Matrix3(), _c = new T.Color();
// sRGB renk -> doğrusal çarpan
const lin = c => { _c.set(c); return [_c.r, _c.g, _c.b]; };
const S2L = new Float32Array(256); for (let i = 0; i < 256; i++) { const c = i / 255; S2L[i] = c < .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }

const leafy = m => TEXN[m] === 3;
class Buf { constructor() { this.P = []; this.N = []; this.V = []; this.C = []; this.I = []; this.n = 0; } }
// Duran her şeyi bölge bölge tek parçada birleştirir (az çizim çağrısı = akıcı oyun)
export class Topla {
  constructor(cell = 56) { this.cell = cell; this.map = new Map(); }
  buf(mat, x, z) { const k = mat + '|' + Math.floor(x / this.cell) + '|' + Math.floor(z / this.cell); let b = this.map.get(k); if (!b) this.map.set(k, b = new Buf()); return b; }
  // o: {ry, s, sx, sy, sz, tint, hue:{malzeme:renk}, rx, rz, only, shade}
  add(name, x, y, z, o = {}) {
    const s = o.s ?? 1; _e.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(x, y, z), _q, _s.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1))); return this.addM(name, _m, o, x, z);
  }
  addM(name, m4, o, x, z) {
    const E = m4.elements; _n.getNormalMatrix(m4); const F = _n.elements;
    for (const d of open(name)) {
      if (o.skip && o.skip.includes(d.m)) continue; const mat = o.mat?.[d.m] || d.m, b = this.buf(mat, x, z), t = lin(o.hue?.[mat] || o.hue?.[d.m] || (mat === 'renk' || leafy(mat) ? o.tint : 0) || '#ffffff'), off = b.n, vx = d.v ? d.v[0] : 0, vy = d.v ? d.v[1] : 0, vz = d.v ? d.v[2] : 0, y0 = d.b[1], yh = Math.max(.01, d.b[4] - d.b[1]), leaf = TEXN[mat] === 3;
      for (let i = 0; i < d.n; i++) {
        const a = d.P[i * 3] + vx, c = d.P[i * 3 + 1] + vy, e = d.P[i * 3 + 2] + vz; b.P.push(E[0] * a + E[4] * c + E[8] * e + E[12], E[1] * a + E[5] * c + E[9] * e + E[13], E[2] * a + E[6] * c + E[10] * e + E[14]);
        const p = d.N[i * 4], q = d.N[i * 4 + 1], r = d.N[i * 4 + 2]; let X = F[0] * p + F[3] * q + F[6] * r, Y = F[1] * p + F[4] * q + F[7] * r, Z = F[2] * p + F[5] * q + F[8] * r; const L = 127 / (Math.hypot(X, Y, Z) || 1); b.N.push(X * L, Y * L, Z * L, 0);
        if (d.V) b.V.push(d.V[i * 2], d.V[i * 2 + 1]);
        let k = 1; if (leaf) { const px = d.P[i * 3], pz = d.P[i * 3 + 2], py = d.P[i * 3 + 1]; k = .42 + .56 * Math.pow((py - y0) / yh, .8) + .16 * Math.sin(px * 2.3 + py * 1.7) * Math.sin(pz * 2.6 - py * 1.3); }
        if (d.C) b.C.push(S2L[d.C[i * 4]] * t[0], S2L[d.C[i * 4 + 1]] * t[1], S2L[d.C[i * 4 + 2]] * t[2], o.noglow ? 0 : d.C[i * 4 + 3] / 255 * (o.glow ?? 1)); else b.C.push(Math.min(1, t[0] * k), Math.min(1, t[1] * k), Math.min(1, t[2] * k), mat === 'ic' ? (o.lit ?? 1) : 1);
      }
      for (let i = 0; i < d.I.length; i++) b.I.push(d.I[i] + off); b.n += d.n;
    }
    return this;
  }
  // kodla kurulan şekiller (Batch) de aynı torbaya girer
  batch(bt, x, z) { const b = this.buf('renk', x, z), n = bt.p.length / 3, off = b.n; for (let i = 0; i < n; i++) { b.P.push(bt.p[i * 3], bt.p[i * 3 + 1], bt.p[i * 3 + 2]); b.N.push(bt.n[i * 3] * 127, bt.n[i * 3 + 1] * 127, bt.n[i * 3 + 2] * 127, 0); b.C.push(bt.c[i * 3], bt.c[i * 3 + 1], bt.c[i * 3 + 2], bt.g ? bt.g[i] : 0); b.I.push(off + i); } b.n += n; }
  finish(parent, cast = null) {
    let tris = 0; const out = [];
    for (const [k, b] of this.map) {
      const mat = k.split('|')[0], g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(b.P), 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b.N), 4, true)); if (b.V.length) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(b.V), 2));
      const C = new Uint16Array(b.C.length); for (let i = 0; i < C.length; i++) C[i] = Math.min(65535, b.C[i] * 65535); g.setAttribute('color', new T.BufferAttribute(C, 4, true)); g.setIndex(new T.BufferAttribute(b.n > 65535 ? new Uint32Array(b.I) : new Uint16Array(b.I), 1)); tris += b.I.length / 3;
      const m = new T.Mesh(g, M[mat]); m.castShadow = cast ? cast(mat) : mat !== 'cimen' && mat !== 'cicek' && mat !== 'bitki' && mat !== 'patika'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.mat = mat; parent.add(m); out.push(m);
    }
    this.map.clear(); this.tris = tris; return out;
  }
}
// Hareketli nesne: kendi grubu olur, tekerlek gibi parçaları ayrı kalır
// hayvanlar kendiliğinden canlanır: yer değiştirdikçe bacaklar yürür, dururken nefes alır ve kuyruk sallar
const _w = new T.Vector3();
function canli(g) {
  const P = g.parts, m = g.children.find(q => q.isMesh && !Object.values(P).includes(q)); if (!m) return; let x0 = null, y0 = 0, z0 = 0, t0 = 0, f = Math.random() * 6, v = 0; const zi = g; g.vurKanat = 0;
  m.onBeforeRender = () => { const t = performance.now() / 1000, dt = Math.min(.1, Math.max(.001, t - t0)); t0 = t; const e = m.matrixWorld.elements, s = Math.hypot(e[0], e[1], e[2]) || 1; _w.setFromMatrixPosition(m.matrixWorld); if (x0 === null) { x0 = _w.x; y0 = _w.y; z0 = _w.z; } const d = Math.hypot(_w.x - x0, _w.z - z0), h = d > 3 ? 0 : d / dt / s, hv = Math.abs(_w.y - y0) / dt / s; x0 = _w.x; y0 = _w.y; z0 = _w.z; v += (Math.min(h, 9) - v) * Math.min(1, dt * 8); f += dt * (2 + Math.min(v, 7) * 1.9); const a = Math.min(.75, v * .16), c = Math.sin(f);
    if (P['leg-fl']) { P['leg-fl'].rotation.x = c * a; P['leg-br'] && (P['leg-br'].rotation.x = c * a); P['leg-fr'].rotation.x = -c * a; P['leg-bl'] && (P['leg-bl'].rotation.x = -c * a); } else if (P['leg-bl']) { P['leg-bl'].rotation.x = c * a; P['leg-br'].rotation.x = -c * a; }
    if (P.tail) { P.tail.rotation.y = Math.sin(t * (name0(g) ? 9 : 2.1) + f * .2) * .22; }
    if (P['wing-l']) { const k = hv > 1.2 || zi.vurKanat > 0 ? Math.abs(Math.sin(t * 16)) * 1.25 : v > .4 ? Math.abs(c) * .22 : .02 + Math.sin(t * 1.7) * .02; P['wing-l'].rotation.z = k; P['wing-r'].rotation.z = -k; } };
}
const name0 = g => g.balik;
export function model(name, o = {}) {
  const g = new T.Group(); g.parts = {}; const by = {}; for (const d of DATA[name]) (by[d.k || '_'] ||= []).push(d);
  const src = open(name);
  for (const d of src) {
    const t = new Topla(1e6), one = [d], save = cache.get(name), v = d.v; cache.set(name, one); const keep = d.v; d.v = null; t.add(name, 0, 0, 0, o); d.v = keep; cache.set(name, save);
    const ms = t.finish(g); for (const m of ms) { m.matrixAutoUpdate = true; if (v) m.position.set(...v); if (d.k) g.parts[d.k] = m; }
  }
  if (name.startsWith('animal-')) { g.balik = name === 'animal-fish'; canli(g); }
  return g;
}
export function release() { cache.clear(); }
