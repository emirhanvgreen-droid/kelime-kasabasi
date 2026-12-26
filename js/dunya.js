// Dünya: ada, yollar, mahalle, çarşı, saat meydanı, mevsim parkı, hastane, okul, istasyon, sahil, çiftlik.
import * as T from './three.module.min.js';
import { clamp, lerp, TAU, rng, G, Batch, rrPath, textTex, FONT } from './temel.js';
import { Topla, M, U, model, box } from './paket.js';

export const ISLE = { x: 152, z: 128 }, RING = { hx: 80, hz: 60, r: 22, w: 9.4 }, RAILZ = -93;
export const isleD = (x, z) => Math.pow(Math.abs(x / ISLE.x), 3) + Math.pow(Math.abs(z / ISLE.z), 3);
const DIR = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
function rrDist(x, z, hx, hz, r) { const qx = Math.abs(x) - hx + r, qz = Math.abs(z) - hz + r; return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - r; }
function rrShape(hx, hz, r, Cls = T.Shape) { const s = new Cls(); s.moveTo(-hx + r, -hz); s.lineTo(hx - r, -hz); s.absarc(hx - r, -hz + r, r, -Math.PI / 2, 0, false); s.lineTo(hx, hz - r); s.absarc(hx - r, hz - r, r, 0, Math.PI / 2, false); s.lineTo(-hx + r, hz); s.absarc(-hx + r, hz - r, r, Math.PI / 2, Math.PI, false); s.lineTo(-hx, -hz + r); s.absarc(-hx + r, -hz + r, r, Math.PI, Math.PI * 1.5, false); return s; }
export const PARK = { x: 39, z: 29, r: 20 }, WEEK = { x: 13.5, z: -14, d: 7.6 };
export const SEASON = ['winter', 'spring', 'summer', 'autumn'];

export class Dunya {
  constructor(scene, q = {}) { this.scene = scene; this.q = q; this.grid = new Map(); this.places = {}; this.anim = []; this.parked = []; this.signs = []; this.lamps = []; this.r = rng(77); this.ring = rrPath(RING.hx, RING.hz, RING.r); this.t = new Topla(q.cell || 54); this.b = new Map(); this.root = new T.Group(); scene.add(this.root); }
  async kur(step = () => {}) {
    const W = () => new Promise(r => setTimeout(r)); this.env = []; const AD = [[/^(CommonTree|Birch|Pine|CherryBlossom|palm)/, 'tree'], [/^(Flower|Bush.*Flowers|display-flowers)/, 'flower'], [/^chair/, 'chair'], [/^table/, 'table'], [/^loungesofa/, 'sofa'], [/^light-curved/, 'lamp'], [/^display-fruit/, 'fruit'], [/^display-bread/, 'bread'], [/^Door/i, 'door'], [/Window/, 'window']], ekle = this.t.add.bind(this.t); this.t.add = (n, x, y, z, o) => { const a = AD.find(q => q[0].test(n)); if (a && y < 3.4) this.env.push([a[1], x, y, z]); return ekle(n, x, y, z, o); }; const L = [() => this.ground(), () => this.roads(), () => this.homes(), () => this.shops(), () => this.square(), () => this.park(), () => this.west(), () => this.north(), () => this.east(), () => this.farm(), () => this.green(), () => this.bitir()];
    for (let i = 0; i < L.length; i++) { L[i](); step((i + 1) / L.length); await W(); }
  }
  B(x, z) { const k = Math.floor(x / 54) + ',' + Math.floor(z / 54); let b = this.b.get(k); if (!b) { b = new Batch(); b.at = [x, z]; this.b.set(k, b); } return b; }
  // ---------- çarpışma
  reg(o, x0, x1, z0, z1) { for (let i = Math.floor(x0 / 10); i <= Math.floor(x1 / 10); i++) for (let j = Math.floor(z0 / 10); j <= Math.floor(z1 / 10); j++) { const k = i * 1000 + j; let a = this.grid.get(k); if (!a) this.grid.set(k, a = []); a.push(o); } return o; }
  solid(x, z, w, d, h = 9, y0 = 0) { return this.reg({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h, y0 }, x - w / 2, x + w / 2, z - d / 2, z + d / 2); }
  post(x, z, r, h = 5) { return this.reg({ c: 1, x, z, r, h, y0: 0 }, x - r, x + r, z - r, z + r); }
  near(x, z, r) { const S = new Set(); for (let i = Math.floor((x - r) / 10); i <= Math.floor((x + r) / 10); i++) for (let j = Math.floor((z - r) / 10); j <= Math.floor((z + r) / 10); j++) { const a = this.grid.get(i * 1000 + j); if (a) for (const o of a) S.add(o); } return S; }
  push(p, r, y = 0) {
    let hit = 0; for (const o of this.near(p.x, p.z, r)) {
      if (o.off || y >= o.h - .25 || y + 1.6 < o.y0) continue;
      if (o.c) { const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz) || .001, m = r + o.r; if (d < m) { p.x = o.x + dx / d * m; p.z = o.z + dz / d * m; hit = Math.max(hit, m - d); } continue; }
      const cx = clamp(p.x, o.x0, o.x1), cz = clamp(p.z, o.z0, o.z1), dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
      if (d >= r) continue; if (d > .0001) { p.x = cx + dx / d * r; p.z = cz + dz / d * r; hit = Math.max(hit, r - d); }
      else { const a = [p.x - o.x0, o.x1 - p.x, p.z - o.z0, o.z1 - p.z], i = a.indexOf(Math.min(...a)); if (i === 0) p.x = o.x0 - r; else if (i === 1) p.x = o.x1 + r; else if (i === 2) p.z = o.z0 - r; else p.z = o.z1 + r; hit = Math.max(hit, r); }
    }
    const pier = p.x > 120 && p.x < 171 && Math.abs(p.z - 8) < 2.6; if (pier) { p.x = Math.min(p.x, 169); if (p.x > 146) p.z = clamp(p.z, 6, 10); }
    else { const e = isleD(p.x, p.z); if (e > 1) { const k = Math.pow(1 / e, 1 / 3); p.x *= k; p.z *= k; hit = Math.max(hit, .05); } } return hit;
  }
  floorAt(x, z, y) { let g = (x > 128 && Math.abs(z - 8) < 2.7) ? .55 : 0; for (const o of this.near(x, z, .1)) if (!o.c && !o.off && x > o.x0 && x < o.x1 && z > o.z0 && z < o.z1 && o.h <= y + .55 && o.h > g) g = o.h; return g; }
  blocked(x, z, r, y = 0) { return this.push({ x, z }, r, y) > 0; }
  ringDist(x, z) { return rrDist(x, z, RING.hx, RING.hz, RING.r); }
  onRoad(x, z, m = 0) { if (Math.abs(this.ringDist(x, z)) < RING.w / 2 + m) return true; if (Math.abs(x) < 80 && Math.abs(z) < 60 && (Math.abs(x) < 4 + m || Math.abs(z) < 4 + m)) return true; return Math.abs(z - RAILZ) < 3 + m; }
  free(x, z, r = 1, road = true) { for (let R = 0; R < 50; R += 1.1) for (let k = 0; k < (R ? 14 : 1); k++) { const a = k / 14 * TAU + R, X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R; if (isleD(X, Z) < .92 && !this.blocked(X, Z, r) && !(road && this.onRoad(X, Z, r))) return { x: X, z: Z }; } return { x, z }; }
  place(k, name, x, z, a = 0) { this.places[k] = { name, x, z, a }; }

  // ---------- zemin
  ground() {
    const S = this.q.low ? 1024 : 2048, HX = 160, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), k = S / (HX * 2), X = v => (v + HX) * k, r = rng(3);
    g.fillStyle = '#7db94e'; g.fillRect(0, 0, S, S);
    const blob = (x, z, R, col, a) => { const gr = g.createRadialGradient(X(x), X(z), 0, X(x), X(z), R * k); gr.addColorStop(0, col); gr.addColorStop(1, col + '00'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(X(x - R), X(z - R), R * 2 * k, R * 2 * k); g.globalAlpha = 1; };
    for (let i = 0; i < 420; i++) blob((r() - .5) * 310, (r() - .5) * 280, 5 + r() * 16, ['#8fcb55', '#69a83f', '#a3d160', '#5f9c3c', '#b4d56a'][i % 5], .35);
    // kum kıyı
    const im = g.getImageData(0, 0, S, S), d = im.data; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const x = i / k - HX, z = j / k - HX; let e = isleD(x, z); const w = Math.sin(x * .16) * .02 + Math.sin(z * .21 + 1) * .02 + Math.sin((x + z) * .5) * .006, east = clamp((x - 104 - Math.sin(z * .12) * 4) / 9, 0, 1) * clamp((44 - Math.abs(z - 6)) / 10, 0, 1); let t = clamp((e + w - .8) / .05, 0, 1); t = Math.max(t, east); const o = (j * S + i) * 4, n = (r() - .5) * 13; if (t > 0) { const wet = clamp((e - .93) / .06, 0, 1), sr = lerp(238, 196, wet), sg = lerp(214, 164, wet), sb = lerp(156, 116, wet); d[o] = lerp(d[o], sr, t); d[o + 1] = lerp(d[o + 1], sg, t); d[o + 2] = lerp(d[o + 2], sb, t); } d[o] += n; d[o + 1] += n; d[o + 2] += n * .8; } g.putImageData(im, 0, 0);
    const path = (pts, w, col = '#d9c193', edge = '#b79b69') => { for (const [W, C] of [[w + .9, edge], [w, col]]) { g.strokeStyle = C; g.lineWidth = W * k; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), X(p[1])) : g.moveTo(X(p[0]), X(p[1]))); g.stroke(); } };
    const rect = (x0, z0, x1, z1, col) => { g.fillStyle = col; g.fillRect(X(x0), X(z0), (x1 - x0) * k, (z1 - z0) * k); };
    const tiles = (x0, z0, x1, z1, s, cols) => { for (let x = x0; x < x1; x += s) for (let z = z0; z < z1; z += s) { rect(x, z, Math.min(x + s, x1), Math.min(z + s, z1), cols[Math.floor(r() * cols.length)]); } g.strokeStyle = 'rgba(90,70,50,.25)'; g.lineWidth = Math.max(1, .08 * k); for (let x = x0; x <= x1; x += s) { g.beginPath(); g.moveTo(X(x), X(z0)); g.lineTo(X(x), X(z1)); g.stroke(); } for (let z = z0; z <= z1; z += s) { g.beginPath(); g.moveTo(X(x0), X(z)); g.lineTo(X(x1), X(z)); g.stroke(); } };
    // meydan ve çarşı taşları
    tiles(6.6, -51, 71, -6.6, 1.6, ['#e6dac2', '#dccfb4', '#e2d5bb', '#d6c8ac', '#e9dfca']); tiles(-71, -20, -6.6, -6.6, 1.6, ['#ddd3c4', '#d3c8b8', '#e0d7c9']);
    // mevsim parkı: dört çeyrek
    const P = PARK, q = [['#f3f8fd', '#dfeaf6'], ['#9ddc6a', '#f6c9dd'], ['#6fbf3f', '#8fd252'], ['#d99a45', '#c9702f']]; for (let i = 0; i < 4; i++) { const a0 = -Math.PI / 2 + i * Math.PI / 2; g.fillStyle = q[i][0]; g.beginPath(); g.moveTo(X(P.x), X(P.z)); g.arc(X(P.x), X(P.z), (P.r + 1) * k, a0, a0 + Math.PI / 2); g.fill(); for (let j = 0; j < 420; j++) { const a = a0 + r() * Math.PI / 2, R = Math.sqrt(r()) * P.r; g.fillStyle = q[i][1]; g.globalAlpha = .55; g.beginPath(); g.ellipse(X(P.x + Math.cos(a) * R), X(P.z + Math.sin(a) * R), (.12 + r() * .35) * k, (.1 + r() * .2) * k, r() * 3, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    g.strokeStyle = '#d8c7a2'; g.lineWidth = 2.6 * k; g.beginPath(); g.arc(X(P.x), X(P.z), P.r + 1.2, 0, 0); g.stroke(); for (const R of [P.r + 1.6, 12.6]) { g.strokeStyle = '#b79f74'; g.lineWidth = 3.2 * k; g.beginPath(); g.arc(X(P.x), X(P.z), R * k, 0, TAU); g.stroke(); g.strokeStyle = '#e4d5b2'; g.lineWidth = 2.5 * k; g.stroke(); }
    path([[6, 29], [18, 29]], 2.6, '#e4d5b2'); path([[39, 6], [39, 9]], 2.6, '#e4d5b2'); path([[60, 29], [72, 29]], 2.6, '#e4d5b2'); path([[39, 49], [39, 52]], 2.6, '#e4d5b2');
    // mahalle bahçeleri
    for (const x of [-62, -45, -28, -13]) { path([[x, 6], [x, 13]], 1.6, '#e0d2b4'); } path([[-53.5, 7], [-53.5, 28], [-45, 36], [-28, 40], [-13, 37], [-4, 37]], 1.9); path([[-45, 28], [-45, 40]], 2.2); blob(-45, 38, 11, '#a9d873', .9);
    // çiftlik, tren, sahil yolları
    path([[-40, 64], [-40, 80], [-30, 86], [-8, 90], [30, 92], [52, 90]], 3); path([[-40, 80], [-62, 84]], 3); path([[86, 8], [120, 8]], 3.4, '#e4d5b2'); path([[0, -66], [0, -76]], 6, '#ddd3c4'); path([[-86, -22], [-93, -22]], 7, '#ddd3c4'); path([[-86, 22], [-93, 22]], 7, '#ddd3c4'); path([[60, 66], [58, 80], [52, 90], [74, 98]], 2.2);
    for (const [x0, z0, x1, z1] of [[-22, 95, 4, 113], [-60, 98, -34, 112]]) { rect(x0, z0, x1, z1, '#8a5f3c'); g.fillStyle = '#75492b'; for (let z = z0 + .6; z < z1; z += 1.5) g.fillRect(X(x0), X(z), (x1 - x0) * k, .5 * k); } blob(-66, 90, 11, '#b99663', .9);
    // demiryolu balastı
    rect(-160, RAILZ - 3.4, 160, RAILZ + 3.4, '#a99a86'); for (let i = 0; i < 5200; i++) { g.fillStyle = ['#8d8072', '#c1b3a0', '#7b7064'][i % 3]; g.fillRect(X(-160 + r() * 320), X(RAILZ - 3.4 + r() * 6.8), .3 * k, .22 * k); }
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; tx.flipY = false;
    // ada ağı
    const n = 112, pos = [], uv = [], idx = [], R = [0, .3, .55, .75, .9, .96, 1, 1.03, 1.09]; R.forEach((f, i) => { for (let a = 0; a <= n; a++) { const t = a / n * TAU, cx = Math.cos(t), cz = Math.sin(t), e = Math.pow(Math.pow(Math.abs(cx / ISLE.x), 3) + Math.pow(Math.abs(cz / ISLE.z), 3), -1 / 3), x = cx * e * f, z = cz * e * f; pos.push(x, i >= 8 ? -4 : i === 7 ? -1.1 : i === 6 ? -.35 : 0, z); uv.push((x + HX) / (HX * 2), (z + HX) / (HX * 2)); } });
    for (let i = 0; i < R.length - 1; i++) for (let a = 0; a < n; a++) { const p = i * (n + 1) + a, q2 = p + n + 1; idx.push(p, p + 1, q2, q2, p + 1, q2 + 1); }
    const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals(); const m = new T.Mesh(ge, new T.MeshLambertMaterial({ map: tx })); m.receiveShadow = true; this.root.add(m); this.map = c;
    // deniz
    this.wu = { t: U.t, c1: { value: new T.Color('#1f86c4') }, c2: { value: new T.Color('#55c6dd') }, fogC: { value: new T.Color() }, fn: { value: 80 }, ff: { value: 380 }, dim: { value: 1 }, sun: { value: new T.Vector3(0, 1, 0) }, sunC: { value: new T.Color('#fff') } };
    const w = new T.Mesh(new T.CircleGeometry(620, 48), new T.ShaderMaterial({ uniforms: this.wu, vertexShader: 'varying vec3 w;varying float z;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 v=viewMatrix*p;z=-v.z;gl_Position=projectionMatrix*v;}', fragmentShader: `varying vec3 w;varying float z;uniform float t,fn,ff,dim;uniform vec3 c1,c2,fogC,sun,sunC;
void main(){vec2 p=w.xz;float a=sin(p.x*.11+t*.7+sin(p.y*.07+t*.3)*2.)*sin(p.y*.13-t*.5+sin(p.x*.05)*2.);float b=sin(p.x*.9+p.y*.55+t*1.8)*sin(p.y*1.1-p.x*.4-t*1.3);
float e=pow(pow(abs(p.x/${ISLE.x.toFixed(1)}),3.)+pow(abs(p.y/${ISLE.z.toFixed(1)}),3.),.3333);float f=smoothstep(1.16,1.0,e+sin(t*.8+p.x*.09+p.y*.08)*.008);
vec3 n=normalize(vec3(cos(p.x*.5+t)*.10+cos(p.y*.9+p.x*.3+t*1.4)*.08,1.,cos(p.y*.6-t*1.1)*.10+sin(p.x*.8-t)*.07));vec3 v=normalize(cameraPosition-w);float fr=pow(1.-max(dot(v,n),0.),3.);
vec3 c=mix(c1,c2,.32+.22*a);c=mix(c,fogC*1.05,fr*.55);c+=smoothstep(.8,.97,b)*.12;vec3 h=normalize(v+sun);c+=sunC*pow(max(dot(n,h),0.),160.)*.9;c=mix(c,vec3(.95,.99,1.),smoothstep(.66,.74,f)*.8*step(f,.93)*(.6+.4*b));c=mix(c,c2*1.15,f*.4);c*=dim;gl_FragColor=vec4(mix(c,fogC,smoothstep(fn,ff,z)),1.);
#include <colorspace_fragment>
}`})); w.rotation.x = -Math.PI / 2; w.position.y = -.72; this.root.add(w);
    // ufukta dağlar
    const mb = new Batch(); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + r() * .1, D = 430 + r() * 60, h = 34 + r() * 60; for (let j = 0; j < 3; j++) mb.add(G.ico(2), Math.cos(a + j * .05) * D, -14, Math.sin(a + j * .05) * D, 40 + r() * 55, h * (.55 + r() * .5), 40 + r() * 40, ['#7fa7b8', '#8fb4bf', '#769db0'][j], r() * 3); } const mm = new T.Mesh(mb.geo(), new T.MeshLambertMaterial({ vertexColors: true, fog: false })); this.mount = mm; this.root.add(mm);
  }
  // ---------- yollar
  roads() {
    const flat = (shape, y, mat, rep = 5) => { const g = new T.ShapeGeometry(shape, 12), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / rep, p.getY(i) / rep); const cc = new Float32Array(p.count * 4).fill(1); g.setAttribute('color', new T.BufferAttribute(cc, 4)); g.rotateX(-Math.PI / 2); const m = new T.Mesh(g, mat); m.position.y = y; m.receiveShadow = true; this.root.add(m); return m; };
    const asf = M.asfalt.clone(); asf.color.set('#8a90a0'); const kal = M.beton.clone(); kal.color.set('#fff6ea');
    const ring = (w, y, mat, rep) => { const s = rrShape(RING.hx + w / 2, RING.hz + w / 2, RING.r + w / 2); s.holes.push(rrShape(RING.hx - w / 2, RING.hz - w / 2, RING.r - w / 2, T.Path)); return flat(s, y, mat, rep); };
    const rect = (x0, z0, x1, z1) => new T.Shape([new T.Vector2(x0, z0), new T.Vector2(x1, z0), new T.Vector2(x1, z1), new T.Vector2(x0, z1)]);
    ring(RING.w + 5.6, .05, kal, 4); ring(RING.w, .085, asf, 6);
    const hw = 4, e = RING.hx - RING.w / 2 + .1, f = RING.hz - RING.w / 2 + .1; flat(rect(-e, -hw - 2.6, e, hw + 2.6), .047, kal, 4); flat(rect(-hw - 2.6, -f, hw + 2.6, f), .053, kal, 4); flat(rect(-e, -hw, e, hw), .082, asf, 6); flat(rect(-hw, -f, hw, f), .088, asf, 6);
    // şeritler
    const line = (x, z, a, l, w, y = .115, c = '#f7f3e6') => this.B(x, z).add(G.box(), x, y, z, w, .02, l, c, a);
    for (let s = 2; s < this.ring.len; s += 5) { const p = this.ring.at(s); line(p.x, p.z, p.a, 2.3, .18); } for (const s of [-1, 1]) for (let i = 9; i < 73; i += 5) { line(i * s, 0, Math.PI / 2, 2.3, .18); if (i < 52) line(0, i * s, 0, 2.3, .18); }
    const zeb = (x, z, a, w) => { for (let i = -3; i <= 3; i++) line(x + Math.cos(a) * i * 1.05, z - Math.sin(a) * i * 1.05, a, 2.6, .55, .118); }; zeb(-7.6, 0, Math.PI / 2); zeb(7.6, 0, Math.PI / 2); zeb(0, -7.6, 0); zeb(0, 7.6, 0); for (const s of [-1, 1]) { zeb(0, s * 60, Math.PI / 2 * 0); } zeb(80, 8, Math.PI / 2); zeb(-80, -22, Math.PI / 2); zeb(-80, 22, Math.PI / 2); zeb(-40, 60, 0);
    // kaldırım kenarı
    const curb = (x, z, a, l) => this.B(x, z).add(G.box(), x, .09, z, .24, .2, l, '#cfc6b8', a, 0, 0, .1); const gap = (x, z) => (Math.abs(x) < 4.6 && Math.abs(Math.abs(z) - 60) < 7) || (Math.abs(z) < 4.6 && Math.abs(Math.abs(x) - 80) < 7);
    for (const o of [-1, 1]) for (let s = 0; s < this.ring.len; s += 1.7) { const p = this.ring.at(s + .85), x = p.x + Math.cos(p.a) * o * RING.w / 2, z = p.z - Math.sin(p.a) * o * RING.w / 2; if (!(o === (Math.abs(x) + Math.abs(z) < 0 ? 1 : o) && gap(x, z) && this.ringDist(x, z) < 0)) curb(x, z, p.a, 1.78); }
    for (const s of [-1, 1]) for (const o of [-1, 1]) { curb(s * (hw + e) / 2, o * hw, Math.PI / 2, e - hw - .1); curb(o * hw, s * (hw + f) / 2, 0, f - hw - .1); }
    // sokak lambaları
    const lamp = (x, z, a) => { this.t.add('light-curved', x, 0, z, { ry: a, s: 3.4 }); this.post(x, z, .16, 5); this.lamps.push([x + Math.sin(a + Math.PI) * 1.05, 4.9, z + Math.cos(a + Math.PI) * 1.05]); };
    for (let i = 14; i < 74; i += 15) for (const s of [-1, 1]) { lamp(i * s, -4.7, Math.PI); lamp((i + 7) * s > 0 ? Math.min(i + 7, 72) : -Math.min(i + 7, 72), 4.7, 0); } for (let i = 14; i < 50; i += 16) for (const s of [-1, 1]) { lamp(-4.7, i * s, -Math.PI / 2); lamp(4.7, (i + 8) * s, Math.PI / 2); }
    for (let s = 8; s < this.ring.len; s += 21) { const p = this.ring.at(s), x = p.x + Math.cos(p.a) * 5.4, z = p.z - Math.sin(p.a) * 5.4; if (Math.abs(x) > 8 || true) lamp(x, z, p.a + Math.PI / 2); }
    for (const [x, z, a] of [[-5.4, -5.4, 0], [5.4, -5.4, Math.PI / 2], [5.4, 5.4, Math.PI], [-5.4, 5.4, -Math.PI / 2]]) { this.t.add('traffic-light', x, 0, z, { ry: a, s: 3.1 }); this.post(x, z, .2, 4); }
  }
  // ---------- bina kurucu: 2 metrelik parçalar, 3 metrelik katlar
  bina(cx, cz, nx, nz, dir, o) {
    const W = nx * 2, D = nz * 2, a = DIR[dir], ca = Math.cos(a), sa = Math.sin(a), hue = o.hue || {}, mat = o.mat || { tugla: 'boya', tugla2: 'boya' }, r = rng(Math.abs(cx * 31 + cz * 17 + nx) | 0);
    const put = (n, lx, ly, lz, la = 0, e = {}) => { const x = cx + lx * ca + lz * sa, z = cz - lx * sa + lz * ca; this.t.add(n, x, ly, z, { ry: a + la, hue: { metal: '#6b707a', ...hue }, mat, lit: r() < .62 ? 1 : 0, ...e }); };
    const side = (s, i) => s === 0 ? [-W / 2 + 1 + 2 * i, D / 2, 0] : s === 1 ? [W / 2, D / 2 - 1 - 2 * i, Math.PI / 2] : s === 2 ? [W / 2 - 1 - 2 * i, -D / 2, Math.PI] : [-W / 2, -D / 2 + 1 + 2 * i, -Math.PI / 2];
    const F = o.floors, base = o.base || 0;
    if (base) for (let s = 0; s < 4; s++) for (let i = 0; i < (s % 2 ? nz : nx); i++) { const [x, z, q] = side(s, i); put('Brick_Plain_1', x, 0, z, q, { sy: base, mat: { tugla: 'beton' }, hue: {} }); }
    for (let f = 0; f < F; f++) { const y = base + f * 3, k = f === 0 ? o.k0 : f === F - 1 && o.kt ? o.kt : o.k1; for (let s = 0; s < 4; s++) { const n = s % 2 ? nz : nx; for (let i = 0; i < n; i++) { const [x, z, q] = side(s, i); let p = s === 0 ? k.f : s === 2 ? k.b || k.s : k.s; if (typeof p === 'function') p = p(i, n, f); if (Array.isArray(p)) p = p[i % p.length]; if (p === 'KAPI') { this.kapi(put, x, y, z, q, o); continue; } if (p === null) continue; if (p.endsWith('4')) { if (i % 2 === 0) { if (i + 1 < n) { const [x2, z2] = side(s, i + 1); put(p.slice(0, -1), (x + x2) / 2, y, (z + z2) / 2, q); } else put(k.p, x, y, z, q); } continue; } put(p, x, y, z, q); } } }
    const top = base + F * 3;
    if (o.roof === 'slate') { for (let s = 0; s < 4; s++) { const n = s % 2 ? nz : nx; for (let i = 0; i < n; i++) { const [x, z, q] = side(s, i); if (i === 0) put('Roof_Slate_Corner', x, top, z, q); else if (i === n - 1) continue; else put((s === 0 || s === 2) && (n < 5 ? i === Math.floor(n / 2) : i % 2 === 1) ? 'Roof_Slate_Window_1' : 'Roof_Slate_Center', x, top, z, q); } } this.t.batch(new Batch().add(G.box(), cx, top + 2.98, cz, ...(dir % 2 ? [D - 1.6, .12, W - 1.6] : [W - 1.6, .12, D - 1.6]), '#5b6470'), cx, cz); }
    else { const c = o.cornice || 'Cornice_Trim'; for (let s = 0; s < 4; s++) { const n = s % 2 ? nz : nx; for (let i = 0; i < n; i++) { const [x, z, q] = side(s, i); put(c + (s === 0 ? (i === 0 ? '_L' : i === n - 1 ? '_R' : '_Center') : '_Center'), x, top, z, q); } } this.t.batch(new Batch().add(G.box(), cx, top + .3, cz, ...(dir % 2 ? [D - .1, .1, W - .1] : [W - .1, .1, D - .1]), '#8d8a86'), cx, cz); if (nx > 3) for (let i = 0; i < 2; i++) put('Prop_ACUnit', (r() - .5) * (W - 3), top + .35, (r() - .5) * (D - 3), i * 1.5, { s: 1.6 }); }
    this.solid(cx, cz, dir % 2 ? D : W, dir % 2 ? W : D, top + 1); return { at: (lx, lz) => [cx + lx * ca + lz * sa, cz - lx * sa + lz * ca], a, W, D, put, top };
  }
  kapi(put, x, y, z, q, o) {
    const c = Math.cos(q), s = Math.sin(q), at = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c], fr = o.door || 'DoorFrame_Trim'; put(fr, x, y, z, q, { hue: { tasyesil: o.trim || '#a7432f', tas: '#ffffff', tugla: o.hue?.boya, metal: '#ffffff', ...(fr === 'DoorFrame_Wooden' ? { tas: o.trim || '#8a5a3a' } : {}) }, mat: { tugla: 'boya', tugla2: 'boya' } });
    const [dx, dz] = at(.5, -.12); put('Door_1', dx, y, dz, q, { hue: { metal: '#ffffff' }, mat: { metal: 'tasyesil' }, sy: 1.02, ...(o.trim ? { hue: { tasyesil: o.trim } } : {}) }); const [bx, bz] = at(0, -.35); put('Metal_Plain_3', bx, y, bz, q, { hue: { metal: '#6d6a72' }, mat: {} });
    if (y > .3) { const [sx, sz] = at(0, 0); put('Stairs_Entrance_Concrete', sx, 0, sz, q, { sy: y, hue: { metal: '#ffffff' }, mat: {} }); }
  }
  sign(txt, x, y, z, a, h, o) { const { t, w, h: hh } = textTex(txt, { fs: 70, ...o }), m = new T.Mesh(new T.PlaneGeometry(h * w / hh, h), new T.MeshLambertMaterial({ map: t, transparent: true, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .12 })); m.position.set(x, y, z); m.rotation.y = a; m.userData.sign = 1; this.root.add(m); this.signs.push(m); return m; }
  awning(x, y, z, a, w, c1, c2 = '#fff8ea') { const b = this.B(x, z), n = Math.round(w / .5); for (let i = 0; i < n; i++) { const o = (i + .5 - n / 2) * (w / n), X = x + Math.cos(a) * o + Math.sin(a) * .7, Z = z - Math.sin(a) * o + Math.cos(a) * .7; b.add(G.box(), X, y, Z, w / n + .005, .07, 1.55, i % 2 ? c2 : c1, a, .42); b.add(G.box(), X + Math.sin(a) * .7, y - .42, Z + Math.cos(a) * .7, w / n + .005, .26, .05, i % 2 ? c2 : c1, a); } }
  // ---------- mahalle: Ali'nin evi ve komşular
  homes() {
    const H = [[-62, '#f2c4b0', 2, '#7a5140'], [-45, '#fbe3a6', 2, '#2f6f9c'], [-28, '#bcdcc8', 2, '#a7432f'], [-13, '#cfd6ee', 2, '#4c7a55']], no = [1, 3, 5, 7];
    H.forEach(([x, c, f, trim], i) => {
      const nx = i === 3 ? 5 : 6, b = this.bina(x, 18, nx, 5, 2, { floors: f, base: .5, hue: { boya: c, tasyesil: trim }, trim, roof: 'slate', door: 'DoorFrame_Wooden', k0: { f: (k, n) => k === 2 ? 'KAPI' : 'Brick_Window_Trim', b: k => k === 2 ? 'KAPI' : k === 0 || k === 4 ? 'Brick_Window_Trim' : 'Brick_BottomTrim', s: k => k === 2 ? 'Brick_Window_Trim_Single' : 'Brick_BottomTrim', p: 'Brick_BottomTrim' }, k1: { f: k => k % 2 ? 'Brick_Window_Trim' : 'Brick_Window_Square_Single', b: k => k % 2 ? 'Brick_Window_Square_Single' : 'Brick_TopTrim', s: k => k % 2 ? 'Brick_Window_Square_Single' : 'Brick_TopTrim', p: 'Brick_TopTrim' } });
      const [dx, dz] = b.at(-b.W / 2 + 6.6, b.D / 2 + .08); this.sign(String(no[i]), dx, 2.2, dz, Math.PI, .62, { bg: '#1d3f8f', line: '#ffffff', r: 14 }); // kapı numarası
      for (const s of [-1, 1]) { this.t.add('Prop_Planter_Single', x + s * 3.9, 0, 11.6, { s: .8, hue: { metal: '#ffffff' } }); this.t.add(i % 2 ? 'Bush_Common_Flowers' : 'Bush_Common', x + s * 3.9, .3, 11.6, { s: .7, tint: '#7fbf4a' }); this.solid(x + s * 3.9, 11.6, 1.6, 1.6, 1); }
      // bahçe çiti
      for (let k = 0; k < 4; k++) this.t.add('fence', x - (i === 3 ? 6 : 8.4), 0, 25 + k * 2.9, { ry: Math.PI / 2, tint: '#f0e2cc', noglow: 1 }); this.solid(x - (i === 3 ? 6 : 8.4), 29.4, .4, 11.6, 1.5);
    });
    // Ali'nin arka bahçesi: masa, sandalyeler, ağaç, ışıklar
    const X = -45, Z = 36; this.t.add('tablecloth', X, 0, Z, { s: 1.9, noglow: 1 }); this.solid(X, Z, 3.2, 1.7, 1.2); for (const [dx, dz, a] of [[-1, 1.5, Math.PI], [.9, 1.5, Math.PI], [-1, -1.5, 0], [.9, -1.5, 0]]) this.t.add('chaircushion', X + dx, 0, Z + dz, { s: 1.25, ry: a });
    this.t.add('CherryBlossom_4', X + 7, 0, Z + 7, { s: .62, tint: '#ffc2dc' }); this.post(X + 7, Z + 7, .5, 6); this.t.add('loungesofa', X - 6, 0, Z + 6, { s: 1.35, ry: 2.4 }); this.solid(X - 6, Z + 6, 2.2, 2.2, 1);
    this.place('home', "Ali's house", X, 10.2, Math.PI); this.place('garden', "Ali's garden", X, 31.6, 0); this.place('party', "Ali's garden", X, 40, Math.PI); this.place('kaya', "Mrs Kaya's house", -28, 10.2, Math.PI); this.gardenTable = [X, Z];
  }
  // ---------- çarşı
  shops() {
    const row = [[-63, 7, 3, '#e9a27c', 'MARKET', '#c8443a', 'tugla'], [-47, 8, 2, '#a8c8df', 'CAFE & RESTAURANT', '#2d6e8e', 'boya'], [-30, 7, 3, '#f0dca6', 'BAKERY', '#c97a2b', 'boya'], [-14.5, 6, 2, '#d8b7d6', 'TOY SHOP', '#7a4fa0', 'boya']];
    row.forEach(([x, nx, f, c, name, trim, w], i) => {
      const n = nx, dk = Math.floor(n / 2), b = this.bina(x, -13.5, nx, 5, 0, { floors: f, hue: { boya: c, tasyesil: trim, tugla: '#ffffff' }, trim, mat: { tugla: w, tugla2: w }, roof: i === 1 ? 'slate' : 'flat', k0: { f: k => k === dk ? 'KAPI' : 'Trim_FirstFloor_Window_001', b: 'Brick_BottomTrim', s: 'Brick_BottomTrim', p: 'Brick_BottomTrim' }, k1: { f: i % 2 ? 'Brick_Window_Trim' : n % 2 ? 'Brick_Window_Square_Single' : 'Brick_Inset_Window_Curved4', b: 'Brick_Window_Square_Single', s: k => k % 2 ? 'Brick_Window_Trim_Single' : 'Brick_Plain_3', p: 'Brick_TopTrim' } });
      this.awning(x, 3.05, -8.45, 0, nx * 2 - .6, trim); this.sign(name, x, 3.95, -8.25, 0, 1.05, { bg: trim, line: '#fff3d6' });
    });
    // yüksek binalar: kuzeye bakar
    const ty = [[-62, 6, 5, 6, '#c9d3dd'], [-46, 6, 5, 8, '#ffffff'], [-30, 7, 5, 5, '#e6b7a0'], [-14, 5, 5, 7, '#f0e2c4']];
    ty.forEach(([x, nx, nz, f, c], i) => this.bina(x, -44.5, nx, nz, 2, { floors: f, hue: { boya: c, tasyesil: '#3d5a52', tugla: '#ffffff' }, trim: '#3d5a52', mat: i === 1 ? { tugla: 'tugla', tugla2: 'tugla2' } : { tugla: 'boya', tugla2: 'boya' }, k0: { f: k => k === 2 ? 'KAPI' : i % 2 ? 'Trim_FirstFloor_Window_001' : 'Metal_FirstFloor_Window', b: 'Trim_FirstFloor_Wall', s: 'Trim_FirstFloor_Wall', p: 'Trim_FirstFloor_Wall' }, k1: i === 0 ? { f: 'Metal_FullWindow', b: 'Metal_FullWindow', s: k => k % 2 ? 'Metal_FullWindow' : 'Metal_Plain_3', p: 'Metal_Plain_3' } : i === 1 ? { f: k => k % 2 ? 'Brick_Window_Trim' : 'Brick_Window_Trim_Single', b: 'Brick_Window_Square_Single', s: k => k % 2 ? 'Brick_Window_Square_Single' : 'Brick_Plain_3', p: 'Brick_Plain_3' } : i === 2 ? { f: 'Brick_RedWhite_DoubleWindow4', b: 'Brick_Window_Square_Single', s: k => k % 2 ? 'Brick_Window_Square_Single' : 'Brick_TopTrim', p: 'Brick_TopTrim' } : { f: 'Brick_Window_Trim_Single', b: 'Brick_Window_Trim_Single', s: k => k % 2 ? 'Brick_Window_Trim_Single' : 'Brick_Plain_3', p: 'Brick_Plain_3' }, cornice: i === 0 ? 'Cornice_Metal' : 'Cornice_Trim' }));
    // kafe masaları, tezgâhlar
    for (const dx of [-6, -3, 3, 6]) { this.t.add('detail-parasol-a', -47 + dx, 0, -6.6 + .1, { s: 2.35, tint: '#ffffff' }); this.post(-47 + dx, -6.5, .5, 3); }
    this.t.add('display-fruit', -67.5, 0, -7.1, { s: 1.2 }); this.t.add('display-fruit', -65.6, 0, -7.1, { s: 1.2 }); this.t.add('display-bread', -34.6, 0, -7.2, { s: 1.2 }); this.t.add('display-flowers', -58.6, 0, -7.1, { s: 1.3 }); this.t.add('shopping-cart', -56.6, 0, -7, { s: 1.1, ry: .7 }); for (const x of [-67.5, -65.6, -34.6, -58.6]) this.solid(x, -7.1, 1.3, 1.1, 1.3);
    this.place('shops', 'Market', -63, -5.6, 0); this.place('cafe', 'Cafe', -47, -4.6, 0); this.place('toy', 'Toy shop', -14.5, -5.6, 0);
  }
  // ---------- saat meydanı
  square() {
    const X = 39, Z = -38; const b = this.bina(X, Z, 3, 3, 0, { floors: 5, hue: { boya: '#f3e4c8', tasyesil: '#2f5f8a' }, trim: '#2f5f8a', k0: { f: k => k === 1 ? 'KAPI' : 'Trim_FirstFloor_Wall', s: 'Trim_FirstFloor_Wall', p: 'Trim_FirstFloor_Wall' }, k1: { f: k => k === 1 ? 'Brick_Window_Trim' : 'Brick_Plain_3', s: k => k === 1 ? 'Brick_Window_Trim' : 'Brick_Plain_3', p: 'Brick_Plain_3' }, kt: { f: 'Brick_TopTrim', s: 'Brick_TopTrim', p: 'Brick_TopTrim' } });
    const bt = this.B(X, Z); bt.add(G.hip(), X, 15.9, Z, 6.6, 5.2, 6.6, '#3f6f8f'); bt.add(G.sph(8, 6), X, 21.4, Z, .3, .3, .3, '#ffd45e'); for (const [dx, dz] of [[-3, -3], [3, -3], [3, 3], [-3, 3]]) bt.box(X + dx, 0, Z + dz, .55, 16, .55, '#efe1c4');
    // saatin dört yüzü; akrep ve yelkovan gerçekten döner
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#26415f'; g.beginPath(); g.arc(256, 256, 254, 0, TAU); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(256, 256, 226, 0, TAU); g.fill(); g.fillStyle = '#22314a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 62px ' + FONT; for (let i = 1; i <= 12; i++) { const a = i / 12 * TAU; g.fillText(i, 256 + Math.sin(a) * 178, 260 - Math.cos(a) * 178); } for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; g.lineWidth = i % 5 ? 3 : 8; g.strokeStyle = '#22314a'; g.beginPath(); g.moveTo(256 + Math.sin(a) * 222, 256 - Math.cos(a) * 222); g.lineTo(256 + Math.sin(a) * (i % 5 ? 212 : 206), 256 - Math.cos(a) * (i % 5 ? 212 : 206)); g.stroke(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const fm = new T.MeshLambertMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .18 }), hm = new T.MeshLambertMaterial({ color: '#1c2a40' }), hm2 = new T.MeshLambertMaterial({ color: '#c8443a' }); this.clock = { h: 7, m: 0, f: [], set(h, m, now) { this.h = h; this.m = m; if (now) this.show = h * 60 + m; }, show: 420 };
    for (let i = 0; i < 4; i++) { const p = new T.Group(); p.position.set(X + Math.sin(DIR[i]) * 3.2, 13, Z + Math.cos(DIR[i]) * 3.2); p.rotation.y = DIR[i]; const f = new T.Mesh(new T.CircleGeometry(2.2, 40), fm); const H = new T.Group(), Mi = new T.Group(); const a = new T.Mesh(new T.BoxGeometry(.24, 1.15, .06), hm), bb = new T.Mesh(new T.BoxGeometry(.15, 1.75, .06), hm2); a.position.y = .45; bb.position.y = .72; H.add(a); Mi.add(bb); H.position.z = .06; Mi.position.z = .12; p.add(f, H, Mi); this.root.add(p); this.clock.f.push([H, Mi]); }
    // çeşmeler, banklar, haftanın yedi taşı
    for (const s of [-1, 1]) { this.t.add('fountain-round-detail', X + s * 17, 0, -33, { s: 1.25, tint: '#fff' }); this.post(X + s * 17, -33, 2.8, 1.3); this.fount(X + s * 17, -33); }
    this.week = []; const bw = new Batch(); for (let i = 0; i < 7; i++) { const x = WEEK.x + i * WEEK.d, z = WEEK.z; bw.add(G.cyl(28, 1), x, .13, z, 2.9, .26, 2.9, '#b9a988'); bw.add(G.cyl(28, 1), x, .19, z, 2.6, .3, 2.6, i > 4 ? '#ffcf7a' : '#f7edd6'); this.week.push({ x, z }); this.reg({ x0: x - 2, x1: x + 2, z0: z - 2, z1: z + 2, h: .34, y0: 0 }, x - 2, x + 2, z - 2, z + 2); } this.t.batch(bw, 38, -14);
    for (const x of [20, 30, 48, 58]) { this.t.add('bench', x, 0, -24, { s: 1 }); } for (const [x, z] of [[14, -28], [26, -44], [52, -44], [64, -28]]) { this.t.add('Prop_Planter_Single', x, 0, z, { s: 1.5, hue: { metal: '#ffffff' } }); this.t.add('CommonTree_5', x, .4, z, { s: .78, ry: x, tint: '#86c64b' }); this.solid(x, z, 3, 3, 1.2); this.post(x, z, .5, 5); }
    // belediye binası ve müze: meydanın iki yanı
    this.bina(16, -44.5, 5, 5, 0, { floors: 4, hue: { boya: '#f0c9a6', tasyesil: '#4a6d8c' }, trim: '#4a6d8c', k0: { f: k => k === 2 ? 'KAPI' : 'Trim_FirstFloor_Window_001', s: 'Trim_FirstFloor_Wall', p: 'Trim_FirstFloor_Wall' }, k1: { f: 'Brick_Window_Trim_Single', s: k => k % 2 ? 'Brick_Window_Trim_Single' : 'Brick_Plain_3', p: 'Brick_Plain_3' } }); this.bina(63, -44.5, 5, 5, 0, { floors: 3, hue: { boya: '#b9cfe0', tasyesil: '#6a4a7c' }, trim: '#6a4a7c', roof: 'slate', k0: { f: k => k === 2 ? 'KAPI' : 'Trim_FirstFloor_Window_001', s: 'Trim_FirstFloor_Wall', p: 'Trim_FirstFloor_Wall' }, k1: { f: 'Brick_Window_Trim', s: k => k % 2 ? 'Brick_Window_Trim' : 'Brick_Plain_3', p: 'Brick_Plain_3' } }); this.sign('CITY HALL', 16, 3.3, -39.35, 0, .8, { bg: '#4a6d8c', line: '#fff3d6' }); this.sign('MUSEUM', 63, 3.3, -39.35, 0, .8, { bg: '#6a4a7c', line: '#fff3d6' });
    this.place('plaza', 'Clock Square', 39, -28, 0); this.place('week', 'Week stones', 39, -9.4, 0);
  }
  fount(x, z) { const n = 46, p = new Float32Array(n * 3), g = new T.BufferGeometry(), s = Array.from({ length: n }, () => [Math.random() * TAU, Math.random(), .5 + Math.random() * .8]); g.setAttribute('position', new T.BufferAttribute(p, 3)); const m = new T.Points(g, new T.PointsMaterial({ color: '#dff4ff', size: .16, transparent: true, opacity: .85 })); m.frustumCulled = false; this.root.add(m); this.anim.push((t, d, cx, cz) => { if (Math.hypot(cx - x, cz - z) > 70) { m.visible = false; return; } m.visible = true; const a = g.attributes.position; s.forEach((q, i) => { const u = (t * .7 + q[1]) % 1; a.setXYZ(i, x + Math.cos(q[0]) * q[2] * u * 1.7, 1.4 + u * 4.2 - u * u * 4.8, z + Math.sin(q[0]) * q[2] * u * 1.7); }); a.needsUpdate = true; }); }
  // ---------- mevsim parkı
  park() {
    const P = PARK, L = [{ t: ['CommonTree_1', 'Pine_4', 'CommonTree_5'], c: ['#f4f9ff', '#e6f0fb'] }, { t: ['CherryBlossom_4', 'CommonTree_3'], c: ['#ffc4de', '#ffb3d3', '#ffd6e8'] }, { t: ['CommonTree_1', 'CommonTree_3', 'CommonTree_5'], c: ['#76bd3a', '#8ccf45', '#69ad38'] }, { t: ['Birch_4', 'TwistedTree_5', 'CommonTree_1'], c: ['#f08a2c', '#e2622b', '#f2b134'] }], r = rng(21);
    for (let q = 0; q < 4; q++) { const a0 = -Math.PI / 2 + q * Math.PI / 2; for (let i = 0; i < 5; i++) { const a = a0 + (.12 + i * .19) * Math.PI / 2 * 1.02, R = i % 2 ? 17.3 : 8.4 - (i === 2 ? 1 : 0), x = P.x + Math.cos(a) * R, z = P.z + Math.sin(a) * R, n = L[q].t[i % L[q].t.length], big = /Cherry|Twisted/.test(n), s = big ? .5 + r() * .1 : .72 + r() * .2; if (i === 0 && R < 10) continue; this.t.add(n, x, 0, z, { s, ry: r() * 6, tint: L[q].c[i % L[q].c.length] }); this.post(x, z, .42, 5); }
      for (let i = 0; i < 15; i++) { const a = a0 + r() * Math.PI / 2, R = [6.5, 16.5, 18][i % 3] + r() * 2.4, x = P.x + Math.cos(a) * R, z = P.z + Math.sin(a) * R; if (R > 10.6 && R < 14.6) continue; if (q === 0) { if (i < 4) this.t.add('Rock_Medium_2', x, 0, z, { s: .35, hue: { kaya: '#ffffff' }, ry: r() * 6 }); } else if (q === 3) { if (i % 2) this.t.add('Bush_Common', x, 0, z, { s: .6, tint: '#e58a34', ry: r() * 6 }); else if (i < 5) this.t.add('Mushroom_Common', x, 0, z, { s: 1.4 }); } else this.t.add(q === 1 ? ['Flower_1_Single', 'Flower_2_Single', 'Flower_3_Group', 'Flower_7_Single'][i % 4] : ['Flower_4_Single', 'Grass_Wide_Short', 'Bush_Common_Flowers'][i % 3], x, 0, z, { s: .62, ry: r() * 6, tint: '#7cc244' }); } }
    this.t.add('snowman-hat', P.x + 5.4, 0, P.z - 5.6, { s: 1, ry: .6 }); this.post(P.x + 5.4, P.z - 5.6, .8, 2); this.t.add('detail-parasol-b', P.x - 5.6, 0, P.z + 5.4, { s: 2.2, noglow: 1 }); this.post(P.x - 5.6, P.z + 5.4, .5, 2);
    // takvim taşları: on iki ay, saat gibi dizili
    this.months = []; const b = new Batch(), col = ['#cfe2f5', '#cfe2f5', '#ffd0e4', '#ffd0e4', '#ffd0e4', '#c8ea9c', '#c8ea9c', '#c8ea9c', '#f7bd7c', '#f7bd7c', '#f7bd7c', '#cfe2f5']; for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (i + .5) / 12 * TAU - TAU / 24 * 0 - TAU / 12, x = P.x + Math.cos(a) * 12.6, z = P.z + Math.sin(a) * 12.6; b.add(G.cyl(22, 1), x, .1, z, 1.75, .2, 1.75, '#b8a27a'); b.add(G.cyl(22, 1), x, .16, z, 1.5, .24, 1.5, col[i]); this.months.push({ x, z }); } this.t.batch(b, P.x, P.z);
    // ortadaki dört mevsim levhası
    const bt = this.B(P.x, P.z); bt.cyl(P.x, 0, P.z, 1.5, .35, '#d8c9aa', 20).cyl(P.x, .35, P.z, .16, 3.1, '#7a5a3a', 8); this.solid(P.x, P.z, .6, .6, 4);
    this.season = [0, 1, 2, 3].map(q => { const a = -Math.PI / 2 + (q + .5) * Math.PI / 2; return { k: SEASON[q], x: P.x + Math.cos(a) * 13, z: P.z + Math.sin(a) * 13, a }; });
    this.fall = this.season.map((s, q) => { const n = q === 2 ? 14 : 70, g = new T.BufferGeometry(), a0 = -Math.PI / 2 + q * Math.PI / 2, S = Array.from({ length: n }, () => [a0 + Math.random() * Math.PI / 2, Math.sqrt(Math.random()) * 18, Math.random(), Math.random() * 6]); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); const m = new T.Points(g, new T.PointsMaterial({ color: ['#ffffff', '#ffb8d6', '#ffe97a', '#e87b2e'][q], size: [.14, .2, .18, .24][q], transparent: true, opacity: .95 })); m.frustumCulled = false; this.root.add(m); return [m, g, S, q]; });
    this.anim.push((t, d, cx, cz) => { const on = Math.hypot(cx - P.x, cz - P.z) < 75; for (const [m, g, S, q] of this.fall) { m.visible = on; if (!on) continue; const p = g.attributes.position; S.forEach((s, i) => { const u = (t * [.12, .09, .05, .1][q] + s[2]) % 1, x = P.x + Math.cos(s[0]) * s[1] + Math.sin(t + s[3]) * .5, z = P.z + Math.sin(s[0]) * s[1] + Math.cos(t * .8 + s[3]) * .5; p.setXYZ(i, x, q === 2 ? 1 + Math.sin(t * 1.4 + s[3]) * .5 + u : 7.5 * (1 - u), z); }); p.needsUpdate = true; } });
    this.place('park', 'Season Park', 39, 8.6, 0); this.place('months', 'Calendar stones', 39, 29, 0);
  }
  // ---------- hastane ve okul
  west() {
    this.bina(-102, -22, 11, 6, 1, { floors: 3, hue: { boya: '#f4f8fb', tasyesil: '#3f8fb5', taskoyu: '#ffffff' }, trim: '#3f8fb5', k0: { f: k => k === 5 ? 'KAPI' : 'Trim_FirstFloor_Window_001', s: 'Trim_FirstFloor_Wall', p: 'Trim_FirstFloor_Wall' }, k1: { f: 'Brick_Window_Square_Single', s: k => k % 2 ? 'Brick_Window_Square_Single' : 'Brick_TopTrim', p: 'Brick_TopTrim' } }); this.sign('HOSPITAL', -95.75, 10.3, -22, Math.PI / 2, 1.5, { bg: '#ffffff', fg: '#d43a3a', line: '#d43a3a' }); const b = this.B(-96, -22); for (const [y, z] of [[7, -32]]) { b.box(-95.8, y - 1.1, z, .1, 2.6, .9, '#d43a3a').box(-95.8, y - .25, z, .1, .9, 2.6, '#d43a3a'); } this.awning(-95.8, 3.3, -22, Math.PI / 2, 6, '#3f8fb5');
    this.parked.push({ x: -90.5, z: -31, a: 0, m: 'ambulance' }); this.place('hospital', 'Hospital', -91.5, -22, Math.PI / 2);
    this.bina(-102, 22, 11, 6, 1, { floors: 2, base: .5, hue: { boya: '#ffd58a', tasyesil: '#b5452f' }, trim: '#b5452f', roof: 'slate', door: 'DoorFrame_Wooden', k0: { f: k => k === 5 ? 'KAPI' : 'Brick_Window_Trim', b: 'Brick_BottomTrim', s: k => k % 2 ? 'Brick_Window_Trim' : 'Brick_BottomTrim', p: 'Brick_BottomTrim' }, k1: { f: 'Brick_Window_Square_Single', s: k => k % 2 ? 'Brick_Window_Square_Single' : 'Brick_TopTrim', p: 'Brick_TopTrim' } }); this.sign('SCHOOL', -95.75, 3.95, 22, Math.PI / 2, 1, { bg: '#b5452f', line: '#fff3d6' });
    const f = this.B(-90, 32); f.cyl(-90.5, 0, 33, .09, 7.5, '#dfe4ea', 8); this.flag = this.bayrak(-90.5, 6.7, 33); this.post(-90.5, 33, .15, 7); this.place('school', 'School', -91.5, 22, Math.PI / 2);
    for (const z of [-40, -4, 4, 40]) { this.t.add('CommonTree_3', -93, 0, z, { s: .8, ry: z, tint: '#7fc046' }); this.post(-93, z, .4, 5); }
  }
  bayrak(x, y, z) { const c = document.createElement('canvas'); c.width = 300; c.height = 200; const g = c.getContext('2d'); g.fillStyle = '#e30a17'; g.fillRect(0, 0, 300, 200); g.fillStyle = '#fff'; g.beginPath(); g.arc(110, 100, 50, 0, TAU); g.fill(); g.fillStyle = '#e30a17'; g.beginPath(); g.arc(122.5, 100, 40, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.save(); g.translate(176, 100); g.rotate(-Math.PI / 2 * 0 + Math.PI); g.beginPath(); for (let i = 0; i < 5; i++) { const a = i * TAU * 2 / 5; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 25, Math.sin(a) * 25); } g.fill(); g.restore(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const ge = new T.PlaneGeometry(2.4, 1.6, 10, 1); ge.translate(1.2, 0, 0); const m = new T.Mesh(ge, new T.MeshLambertMaterial({ map: t, side: T.DoubleSide })); m.position.set(x, y, z); m.rotation.y = -.6; this.root.add(m); const b = ge.attributes.position, X0 = Array.from(b.array); this.anim.push(t => { for (let i = 0; i < b.count; i++) b.setZ(i, Math.sin(t * 4 - X0[i * 3] * 2.6) * .13 * X0[i * 3]); b.needsUpdate = true; }); return m; }
  // ---------- istasyon ve demiryolu
  north() {
    this.bina(0, -77.5, 9, 4, 2, { floors: 1, hue: { boya: '#f3d9b4', tasyesil: '#2a5c86' }, trim: '#2a5c86', roof: 'slate', k0: { f: k => k === 4 ? 'KAPI' : 'Trim_FirstFloor_Window_001', b: k => k === 4 ? 'KAPI' : 'Brick_Window_Trim', s: 'Brick_BottomTrim', p: 'Brick_BottomTrim' }, k1: null }); this.sign('STATION', 0, 3.4, -73.3, 0, 1, { bg: '#2a5c86', line: '#fff3d6' });
    const b = new Batch(); b.box(0, 0, -86.4, 54, .55, 6.4, '#cfc7ba'); b.box(0, .55, -89.3, 54, .03, .5, '#ffd23f', 0, 0); for (let x = -22; x <= 22; x += 11) { b.cyl(x, .55, -85, .14, 3.5, '#2a5c86', 8); b.box(x, 3.9, -86.4, .16, .16, 5.6, '#2a5c86'); this.post(x, -85, .2, 4); } b.box(0, 4.05, -86.4, 50, .14, 6, '#d9534a'); this.t.batch(b, 0, -86); this.solid(0, -86.4, 54, 6.4, .55); for (const x of [-16, -6, 6, 16]) this.t.add('bench', x, .55, -84.6, { s: 1.15, ry: 0 });
    const rl = new Batch(); for (const s of [-1, 1]) rl.add(G.box(), 0, .16, RAILZ + s * .85, 900, .16, .12, '#8f929c'); for (let x = -158; x < 158; x += 1.15) rl.add(G.box(), x, .06, RAILZ, .34, .12, 2.7, '#6b4d36'); this.t.batch(rl, 0, RAILZ);
    // denizin üstünde viyadük
    const v = new Batch(); for (const s of [-1, 1]) { v.add(G.box(), s * 290, -.35, RAILZ, 300, .7, 4.2, '#b9b2a8'); for (let x = 152; x < 440; x += 18) v.add(G.box(), s * x, -4, RAILZ, 1.6, 8, 3.6, '#a39c92'); } const vm = new T.Mesh(v.geo(), M.renk); this.root.add(vm);
    this.train = new Tren(this); this.place('station', 'Station', 0, -70, Math.PI);
  }
  // ---------- sahil
  east() {
    const b = new Batch(); for (let x = 128; x < 170; x += 1) b.box(x, .42, 8, .92, .13, 5, x % 2 ? '#b98a57' : '#a97c4c'); for (let x = 134; x < 170; x += 6) for (const s of [-1, 1]) b.cyl(x, -4, 8 + s * 2.3, .18, 5.6, '#7a5636', 7); this.t.batch(b, 148, 8);
    for (const [x, z, a, c] of [[118, -14, .5, '#ff7a6b'], [122, -24, 1.4, '#57b8e0'], [120, 26, .2, '#ffcf5c'], [126, 34, 2, '#8ed36b']]) { this.t.add('detail-parasol-b', x, 0, z, { s: 2.7, ry: a }); this.post(x, z, .4, 2); const t = this.B(x, z); t.add(G.box(), x + 3, .05, z + 1, 1.1, .05, 2.3, c, a); t.add(G.box(), x + 3 + Math.sin(a) * .8, .1, z + 1 + Math.cos(a) * .8, .7, .1, .4, '#fff', a); }
    this.boats = [['boat-sail-a', 176, 34, 1.5], ['boat-fishing-small', 164, 14, 1.3], ['boat-sail-a', 205, -40, 1.7], ['ship-ocean-liner-small', 300, 60, 2]].map(([n, x, z, s], i) => { const m = model(n, { s, noglow: 1 }); m.position.set(x, -.9, z); m.rotation.y = i * 1.3 + (i === 3 ? 0 : .4); m.traverse(o => { o.castShadow = false; }); this.root.add(m); return m; }); this.anim.push(t => this.boats.forEach((m, i) => { m.position.y = (i === 3 ? -1.4 : -.95) + Math.sin(t * 1.1 + i * 2) * .1; m.rotation.z = Math.sin(t * .9 + i) * .04; }));
    // deniz feneri
    const f = this.B(128, -52); f.cyl(127, 0, -54, 2.4, .8, '#c9c1b4', 16).cyl(127, .8, -54, 1.75, 9.5, '#fff6ea', 16, .68).cyl(127, 3, -54, 1.62, 1.6, '#d9423a', 16, .93).cyl(127, 6.6, -54, 1.38, 1.5, '#d9423a', 16, .93).cyl(127, 10.3, -54, 1.5, .25, '#39424f', 16).cyl(127, 10.5, -54, .85, 1.3, '#ffe9a0', 12).cone(127, 11.8, -54, 1.25, 1.1, '#d9423a', 14); this.post(127, -54, 2.4, 12); this.place('beach', 'Beach', 114, 8, Math.PI / 2); this.place('pier', 'Pier', 160, 8, Math.PI / 2);
  }
  // ---------- köy ve çiftlik
  farm() {
    const h = (n, x, z, a, c) => { this.t.add(n, x, 0, z, { ry: a, tint: c, s: 1.32 }); const b = box(n), w = (b[3] - b[0]) * 1.32, d = (b[5] - b[2]) * 1.32, s = Math.abs(Math.sin(a)) > .5; this.solid(x, z, s ? d : w, s ? w : d, 6); };
    this.bina(-26, 79, 5, 4, 0, { floors: 1, base: .5, hue: { boya: '#fff3dc', tasyesil: '#5b7f3a' }, trim: '#5b7f3a', roof: 'slate', door: 'DoorFrame_Wooden', k0: { f: k => k === 2 ? 'KAPI' : 'Brick_Window_Trim', s: k => k % 2 ? 'Brick_Window_Trim_Single' : 'Brick_BottomTrim', p: 'Brick_BottomTrim' }, k1: null });
    // ahır
    const x = -66, z = 80, b = this.B(x, z); b.box(x, 0, z, 9, 4.6, 11, '#b43c32'); b.add(G.gable(), x, 4.6, z, 9.8, 3, 11.8, '#6c4a3c'); b.add(G.gable(), x, 4.58, z + 5.55, 9, 2.7, .1, '#b43c32'); for (const s of [-1, 1]) b.box(x + s * 4.4, 0, z + 5.55, .3, 4.6, .15, '#fff3e4'); b.box(x, 0, z + 5.56, 3.6, 3.3, .12, '#fff3e4').box(x, .1, z + 5.6, 3.2, 3, .12, '#8f2c25').add(G.box(), x, 1.6, z + 5.7, .22, 4.1, .06, '#fff3e4', 0, 0, .82).add(G.box(), x, 1.6, z + 5.7, .22, 4.1, .06, '#fff3e4', 0, 0, -.82).box(x, 4.9, z + 5.62, 1.2, 1.2, .1, '#fff3e4').box(x, 5.05, z + 5.66, .9, .9, .1, '#4a2b22'); this.solid(x, z, 9, 11, 7);
    for (let i = 0; i < 6; i++) { const X = -57.5 + (i % 3) * 1.6, Z = 76 + Math.floor(i / 3) * 1.2; this.t.add('hay-bale', X, i > 4 ? .9 : 0, Z, { s: 1.35 }); } this.solid(-56, 76.6, 5, 2.6, 1);
    // ağıl
    const fx0 = -78, fx1 = -52, fz0 = 90, fz1 = 97; for (let X = fx0; X < fx1; X += 2.2) for (const Z of [fz0, fz1]) if (!(Z === fz0 && X > -66 && X < -63)) this.t.add('fence-simple', X + 1.1, 0, Z, {}); this.solid((fx0 - 66) / 2, fz0, 12, .3, 1.1); this.solid((-63 + fx1) / 2, fz0, 11, .3, 1.1); this.solid((fx0 + fx1) / 2, fz1, 26, .3, 1.1); for (const X of [fx0, fx1]) { for (let Z = fz0; Z < fz1; Z += 2.2) this.t.add('fence-simple', X, 0, Z + 1.1, { ry: Math.PI / 2 }); this.solid(X, (fz0 + fz1) / 2, .3, 7, 1.1); } this.pen = { x0: fx0 + 1.5, x1: fx1 - 1.5, z0: fz0 + 1.5, z1: fz1 - 1.5 };
    // tarlalar
    const r = rng(8); for (let Z = 95.8; Z < 113; Z += 1.5) for (let X = -21; X < 4; X += 1.7) if (isleD(X, Z) < .84) this.t.add('Grass_Wheat', X + r() * .5, 0, Z, { s: .72, ry: r() * 6 }); for (let Z = 98.8; Z < 112; Z += 1.5) for (let X = -59; X < -35; X += 1.9) if (isleD(X, Z) < .84) this.t.add(Math.floor((Z - 98) / 3) % 2 ? 'crops-cornstaged' : 'crop-pumpkin', X, 0, Z, { s: Math.floor((Z - 98) / 3) % 2 ? .9 : .8, ry: r() * 6 });
    // yel değirmeni
    const wx = 6, wz = 82, w = this.B(wx, wz); w.cyl(wx, 0, wz, 2.7, 7.6, '#fbf3e3', 14, .68).cone(wx, 7.6, wz, 2.3, 2.2, '#a7432f', 14).box(wx, 0, wz + 2.4, 1.3, 2.2, .5, '#7a5140').box(wx, 4.4, wz + 1.95, .8, .9, .4, '#3b5166'); this.post(wx, wz, 2.7, 9); const bl = model('windmill', { s: 1.3, ry: -Math.PI / 2 }); bl.position.set(wx, 7.3, wz + 2.6); this.root.add(bl); this.anim.push(t => { bl.rotation.z = t * .55; });
    this.t.add('cart-high', -34, 0, 90, { s: 1.1, ry: .6 }); this.solid(-34, 90, 2.4, 2.4, 1.6); this.parked.push({ x: -47.5, z: 86.5, a: 2.3, m: 'tractor' }); this.t.add('log-stack', -18, 0, 84, { s: 1.4 }); this.t.add('stump-round', -20.4, 0, 87, { s: 1.4 });
    this.place('farm', "Grandparents' farm", -26, 88.5, 0);
    // orman kampı
    this.t.add('tent-smallopen', 78, 0, 100, { s: 2.2, ry: -2.2 }); this.solid(78, 100, 3.4, 3.4, 2); this.t.add('campfire-stones', 73.4, 0, 97, { s: 1.7 }); this.place('forest', 'Forest', 58, 84, 0);
  }
  // ---------- yeşillik
  green() {
    const r = rng(41), T1 = ['CommonTree_1', 'CommonTree_3', 'CommonTree_5', 'CommonTree_1', 'Birch_4'], col = ['#7cc142', '#8ccb4a', '#6fb23d', '#9ad256', '#5fa03a'], tree = (n, x, z, s, c) => { this.t.add(n, x, 0, z, { s, ry: r() * 6.3, tint: c || col[Math.floor(r() * 5)] }); this.post(x, z, .42 * s + .12, 6); };
    const ok = (x, z, R) => isleD(x, z) < .8 && !this.onRoad(x, z, R + 2.6) && !this.blocked(x, z, R) && this.g_uygun(x, z);
    // cadde ağaçları
    for (let s = 15; s < this.ring.len; s += 16) { const p = this.ring.at(s), x = p.x - Math.cos(p.a) * 9.4, z = p.z + Math.sin(p.a) * 9.4; if (isleD(x, z) < .8 && !this.blocked(x, z, 1.6) && Math.abs(x) > 7 && !(Math.abs(z - 8) < 6 && x > 0) && !(x < 0 && Math.abs(Math.abs(z) - 22) < 7) && Math.abs(x + 40) > 5 && Math.abs(x - 60) > 4) tree(T1[Math.floor(r() * 4)], x, z, .72 + r() * .2); }
    // orman (güneydoğu)
    for (let i = 0, k = 0; i < 400 && k < 34; i++) { const x = 34 + r() * 74, z = 72 + r() * 40; if (ok(x, z, 2.3) && Math.hypot(x - 73, z - 97) > 6 && Math.hypot(x - 58, z - 84) > 5) { tree(r() < .55 ? 'Pine_4' : r() < .5 ? 'Pine_5' : 'CommonTree_3', x, z, .85 + r() * .45, ['#4f9a4a', '#5aa652', '#458c45', '#6db04f'][k % 4]); k++; } }
    for (let i = 0, k = 0; i < 500 && k < 30; i++) { const x = (r() - .5) * 280, z = (r() - .5) * 236; if (Math.abs(this.ringDist(x, z)) > 11 && this.ringDist(x, z) > 0 && ok(x, z, 2.6) && !(x > 100 && Math.abs(z) < 44)) { tree(T1[Math.floor(r() * 5)], x, z, .8 + r() * .35); k++; } }
    for (const [x, z] of [[-70, 44], [-60, 47], [-20, 46], [-9, 30], [-68, 30], [-8, 47], [-33, 47]]) if (!this.blocked(x, z, 1)) tree(T1[Math.floor(r() * 4)], x, z, .75 + r() * .2);
    for (const [x, z] of [[-62, -30], [-50, -28], [-38, -30], [-26, -28], [-14, -30]]) tree('CommonTree_5', x, z, .8);
    // sahil palmiyeleri
    for (const [x, z, s] of [[112, -34, 1], [116, -18, 1.15], [113, 15, .95], [115, 38, 1.1], [124, 44, 1], [110, 46, .9], [122, -38, 1.2]]) if (!this.blocked(x, z, .8)) { this.t.add(s > 1 ? 'palm-detailed-bend' : 'palm-detailed-straight', x, 0, z, { s, ry: r() * 6 }); this.post(x, z, .35, 5); }
    // çalı ve taş
    for (let i = 0, k = 0; i < 900 && k < 120; i++) { const x = (r() - .5) * 290, z = (r() - .5) * 245; if (!ok(x, z, .8) || (Math.abs(this.ringDist(x, z)) < 9) || (x > 100 && Math.abs(z - 6) < 44)) continue; k++; const n = ['Bush_Common', 'Bush_Common_Flowers', 'Bush_Large', 'Bush_Large_Flowers', 'Fern_1', 'Flower_3_Group', 'Flower_4_Single', 'Rock_Medium_1', 'Rock_Medium_3', 'Plant_5'][Math.floor(r() * 10)], big = /Large|Rock/.test(n), s = /Rock/.test(n) ? .35 + r() * .5 : /Large/.test(n) ? .45 + r() * .2 : .6 + r() * .35; this.t.add(n, x, 0, z, { s, ry: r() * 6, tint: col[k % 5] }); if (big) this.post(x, z, s * 1.4, 1.4); }
    for (let i = 0; i < 46; i++) { const a = i / 46 * TAU + r() * .08, cx = Math.cos(a), cz = Math.sin(a), e = Math.pow(Math.pow(Math.abs(cx / ISLE.x), 3) + Math.pow(Math.abs(cz / ISLE.z), 3), -1 / 3) * (1.0 + r() * .04), x = cx * e, z = cz * e; if ((x > 118 && Math.abs(z - 6) < 46) || Math.abs(z - RAILZ) < 7) continue; this.t.add(i % 5 ? 'Rock_Medium_' + (1 + i % 3) : 'Rock_Big_1', x, -.9, z, { s: .7 + r() * .8, ry: r() * 6 }); }
  }
  g_uygun(x, z) { if (x > 6 && x < 72 && z > -52 && z < -6) return false; if (Math.hypot(x - PARK.x, z - PARK.z) < PARK.r + 4) return false; if (x > -58 && x < -33 && z > 27 && z < 50) return false; if (x > -62 && x < 6 && z > 93) return false; if (Math.abs(x + 40) < 4 && z > 60) return false; if (x > -82 && x < -48 && z > 86 && z < 100) return false; if (x > -44 && x < 40 && z > 82 && z < 95) return false; if (x > 82 && x < 124 && Math.abs(z - 8) < 4) return false; if (Math.abs(x) < 30 && z < -64) return false; if (x < -84 && x > -96 && Math.abs(Math.abs(z) - 22) < 14) return false; return x > -72 || Math.abs(z) < 200; }
  // rengi zeminden okur: çim nerede?
  grassAt(x, z) { if (this.onRoad(x, z, 3.2)) return false; if (isleD(x, z) > .78) return false; if (!this._px) { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(this.map, 0, 0, 512, 512); this._px = g.getImageData(0, 0, 512, 512).data; } const i = Math.floor((x + 160) / 320 * 512), j = Math.floor((z + 160) / 320 * 512), o = (j * 512 + i) * 4, R = this._px[o], Gk = this._px[o + 1], B = this._px[o + 2]; return Gk > R + 14 && Gk > B + 40; }
  bitir() {
    for (const b of this.b.values()) this.t.batch(b, ...b.at); this.b.clear(); this.meshes = this.t.finish(this.root); this.tris = this.t.tris;
    // lamba ışıkları (parlak nokta)
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,236,190,1)'); gr.addColorStop(.25, 'rgba(255,205,120,.55)'); gr.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); this.glowTex = new T.CanvasTexture(c); const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(this.lamps.flat(), 3)); this.glow = new T.Points(ge, new T.PointsMaterial({ map: this.glowTex, size: 4.2, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); this.root.add(this.glow);
    // oyuncunun çevresinde çim
    const src = new Topla(1e6); src.add('Grass_Common_Short', 0, 0, 0, { s: .2 }); const tmp = new T.Group(), gm = src.finish(tmp)[0]; this.nG = this.q.low ? 0 : this.q.mid ? 380 : 900; this.gr = new T.InstancedMesh(gm.geometry, M.cimen, Math.max(1, this.nG)); this.gr.frustumCulled = false; this.gr.receiveShadow = true; this.gr.count = 0; this.root.add(this.gr); this.gk = '';
  }
  grass(cx, cz) {
    if (!this.nG) { this.gr.count = 0; return; } const S = .82, k = Math.round(cx / 4) + ',' + Math.round(cz / 4); if (k === this.gk) return; this.gk = k; const R = Math.sqrt(this.nG / Math.PI) * S * .98, m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = new T.Vector3(), s = new T.Vector3(); let n = 0; const X = Math.round(cx / 4) * 4, Z = Math.round(cz / 4) * 4;
    for (let i = Math.floor((X - R) / S); i <= (X + R) / S && n < this.nG; i++) for (let j = Math.floor((Z - R) / S); j <= (Z + R) / S && n < this.nG; j++) { let h = Math.imul(i * 374761393 + j * 668265263, 1274126177); h = (h ^ h >>> 13) >>> 0; const a = (h & 255) / 255, b = (h >>> 8 & 255) / 255, c = (h >>> 16 & 255) / 255; if (c < .3) continue; const x = (i + a) * S, z = (j + b) * S; if (Math.hypot(x - X, z - Z) > R || !this.grassAt(x, z)) continue; e.set(0, a * 9, 0); q.setFromEuler(e); const v = .7 + b * .8; m.compose(p.set(x, 0, z), q, s.set(v, v * (.7 + c * .5), v)); this.gr.setMatrixAt(n++, m); } this.gr.count = n; this.gr.instanceMatrix.needsUpdate = true;
  }
  update(dt, time, sky, cx, cz) {
    U.t.value = time; const nt = clamp((sky.night - .25) / .5, 0, 1); U.night.value = nt; this.glow.material.opacity = nt * .95; for (const f of this.anim) f(time, dt, cx, cz);
    const u = this.wu; u.fogC.value.copy(this.scene.fog.color); u.fn.value = this.scene.fog.near; u.ff.value = this.scene.fog.far * 1.1; u.dim.value = lerp(1, .32, Math.max(sky.cur.night, 0)); u.sun.value.copy(sky.u.sunDir.value); u.sunC.value.copy(sky.cur.sun).multiplyScalar(1 - sky.cur.night * .8); this.mount.material.color.copy(this.scene.fog.color).lerp(_w, .25);
    const k = this.clock, w = k.h * 60 + k.m; let d = ((w - k.show) % 720 + 720) % 720; if (d > 360) d -= 720; k.show += d * (1 - Math.exp(-dt * 4)); for (const [H, Mi] of k.f) { H.rotation.z = -k.show / 720 * TAU; Mi.rotation.z = -k.show / 60 * TAU; }
    this.train.update(dt, cx, cz); this.grass(cx, cz);
  }
}
const _w = new T.Color('#ffffff');

// Marmaray: denizden gelir, istasyonda durur, denize gider
class Tren {
  constructor(w) { this.w = w; this.x = -260; this.v = 20; this.wait = 0; this.dir = 1; this.cars = ['train-electric-city-a', 'train-electric-city-b', 'train-electric-city-c', 'train-electric-city-b', 'train-electric-city-a'].map((n, i) => { const m = model(n, { s: 1, sz: 1.55, ry: (i === 4 ? Math.PI : 0) + Math.PI / 2 }); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); w.root.add(m); return m; }); }
  update(dt) { if (this.wait > 0) { this.wait -= dt; this.v = 0; } else { const d = this.x < 19 ? 19 - this.x : 1e9, vm = Math.min(24, Math.max(1, Math.sqrt(d * 7))); this.v = Math.min(vm, this.v + dt * 5); const px = this.x; this.x += this.v * dt; if (px < 19 && this.x >= 18.9) { this.x = 19.05; this.wait = 9; } if (this.x > 420) { this.x = -420; } } this.cars.forEach((m, i) => { m.position.set(this.x - i * 9.4, .1, RAILZ); }); }
  dist(x, z) { return Math.min(...this.cars.map(m => Math.hypot(m.position.x - x, m.position.z - z))); }
}
