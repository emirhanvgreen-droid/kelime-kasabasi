// Dünya: ada, yollar, binalar, ağaçlar, tren hattı, gökyüzü, hava. Bütün şekiller kodla kurulur.
import * as T from './three.module.min.js';

// ------------------------------------------------ küçük yardımcılar
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const TAU = Math.PI * 2;
export function angDiff(a, b) { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const FONT = '"Fredoka","Baloo 2",system-ui,sans-serif';

const cache = {};
function geo(k, f) { if (!cache[k]) { const g = f(); cache[k] = g.index ? g.toNonIndexed() : g; } return cache[k]; }
export const G = {
  box: () => geo('box', () => new T.BoxGeometry(1, 1, 1)),
  cyl: (s = 10, t = 1) => geo('cyl' + s + '_' + t, () => new T.CylinderGeometry(t, 1, 1, s)),
  cone: (s = 8) => geo('cone' + s, () => new T.ConeGeometry(1, 1, s)),
  sph: (w = 12, h = 9) => geo('sph' + w + '_' + h, () => new T.SphereGeometry(1, w, h)),
  ico: (d = 1) => geo('ico' + d, () => new T.IcosahedronGeometry(1, d)),
  plane: () => geo('plane', () => new T.PlaneGeometry(1, 1)),
  tor: (r = .3, a = TAU) => geo('tor' + r + '_' + a, () => new T.TorusGeometry(1, r, 7, 18, a)),
  cap: () => geo('cap', () => new T.CapsuleGeometry(1, 1, 4, 10)),
  gable: () => geo('gable', () => { const s = new T.Shape([new T.Vector2(-.5, 0), new T.Vector2(.5, 0), new T.Vector2(0, 1)]); const g = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -.5); return g; }),
  hip: () => geo('hip', () => { const g = new T.ConeGeometry(Math.SQRT1_2, 1, 4); g.rotateY(Math.PI / 4); g.translate(0, .5, 0); return g; }),
};
const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _v = new T.Vector3(), _s = new T.Vector3(), _n3 = new T.Matrix3(), _c = new T.Color();

// Birçok küçük şekli tek parçada toplar (az çizim çağrısı = akıcı oyun)
export class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; }
  add(g, x, y, z, sx, sy, sz, color, ry = 0, rx = 0, rz = 0, shade = 0) {
    _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _m.compose(_v.set(x, y, z), _q, _s.set(sx, sy, sz)); _n3.getNormalMatrix(_m); _c.set(color);
    const P = g.attributes.position, N = g.attributes.normal, r = _c.r, gg = _c.g, b = _c.b;
    for (let i = 0; i < P.count; i++) {
      const ly = P.getY(i); _v.fromBufferAttribute(P, i).applyMatrix4(_m); this.p.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N, i).applyMatrix3(_n3).normalize(); this.n.push(_v.x, _v.y, _v.z);
      const k = shade ? 1 - shade * clamp(.5 - ly, 0, 1) : 1; this.c.push(r * k, gg * k, b * k);
    }
    return this;
  }
  box(x, y, z, w, h, d, col, ry = 0, shade = .12) { return this.add(G.box(), x, y + h / 2, z, w, h, d, col, ry, 0, 0, shade); }
  cyl(x, y, z, r, h, col, seg = 10, top = 1) { return this.add(G.cyl(seg, top), x, y + h / 2, z, r, h, r, col, 0, 0, 0, .1); }
  cone(x, y, z, r, h, col, seg = 8) { return this.add(G.cone(seg), x, y + h / 2, z, r, h, r, col, 0, 0, 0, .25); }
  sph(x, y, z, rx, ry, rz, col, w = 12, h = 9) { return this.add(G.sph(w, h), x, y, z, rx, ry, rz, col); }
  geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeBoundingSphere(); return g; }
}
export const matSolid = new T.MeshLambertMaterial({ vertexColors: true });

// köşeleri yuvarlak dikdörtgen yol; s metre olarak ilerler, saat yönünde
export function rrPath(hx, hz, r) {
  const a = hx - r, b = hz - r, q = Math.PI * r / 2, L = [a, q, 2 * b, q, 2 * a, q, 2 * b, q, a], len = L.reduce((x, y) => x + y, 0);
  return {
    len, at(s) {
      s = ((s % len) + len) % len; let i = 0; while (s > L[i]) { s -= L[i]; i++; } const t = s / r;
      switch (i) {
        case 0: return { x: s, z: -hz, a: Math.PI / 2 };
        case 1: return { x: a + Math.sin(t) * r, z: -b - Math.cos(t) * r, a: Math.PI / 2 - t };
        case 2: return { x: hx, z: -b + s, a: 0 };
        case 3: return { x: a + Math.cos(t) * r, z: b + Math.sin(t) * r, a: -t };
        case 4: return { x: a - s, z: hz, a: -Math.PI / 2 };
        case 5: return { x: -a - Math.sin(t) * r, z: b + Math.cos(t) * r, a: -Math.PI / 2 - t };
        case 6: return { x: -hx, z: b - s, a: Math.PI };
        case 7: return { x: -a - Math.cos(t) * r, z: -b - Math.sin(t) * r, a: Math.PI - t };
        default: return { x: -a + s, z: -hz, a: Math.PI / 2 };
      }
    },
    near(x, z) { let bs = 0, bd = 1e9; for (let s = 0; s < len; s += 3) { const p = this.at(s), d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; bs = s; } } return { s: bs, d: Math.sqrt(bd) }; }
  };
}
function rrShape(hx, hz, r, Cls = T.Shape) {
  const s = new Cls(); s.moveTo(-hx + r, -hz); s.lineTo(hx - r, -hz); s.absarc(hx - r, -hz + r, r, -Math.PI / 2, 0, false); s.lineTo(hx, hz - r); s.absarc(hx - r, hz - r, r, 0, Math.PI / 2, false);
  s.lineTo(-hx + r, hz); s.absarc(-hx + r, hz - r, r, Math.PI / 2, Math.PI, false); s.lineTo(-hx, -hz + r); s.absarc(-hx + r, -hz + r, r, Math.PI, Math.PI * 1.5, false); return s;
}
function ringMesh(hx, hz, r, w, y, col) {
  const s = rrShape(hx + w / 2, hz + w / 2, r + w / 2); s.holes.push(rrShape(hx - w / 2, hz - w / 2, r - w / 2, T.Path));
  const g = new T.ShapeGeometry(s, 10); g.rotateX(-Math.PI / 2); const m = new T.Mesh(g, new T.MeshLambertMaterial({ color: col })); m.position.y = y; m.receiveShadow = true; return m;
}

// yazılı levha dokusu
export function textTex(txt, o = {}) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), fs = o.fs || 64, pad = o.pad ?? 26; x.font = '600 ' + fs + 'px ' + FONT;
  const lines = String(txt).split('\n'), w = Math.ceil(Math.max(...lines.map(l => x.measureText(l).width)) + pad * 2), h = Math.ceil(fs * 1.16 * lines.length + pad * 1.1);
  c.width = w; c.height = h; x.font = '600 ' + fs + 'px ' + FONT; x.fillStyle = o.bg || '#1c2340'; x.beginPath(); x.roundRect(3, 3, w - 6, h - 6, o.r ?? 24); x.fill();
  if (o.line) { x.lineWidth = 7; x.strokeStyle = o.line; x.stroke(); }
  x.fillStyle = o.fg || '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((l, i) => x.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.12 + fs * .04));
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return { t, w, h };
}

// ------------------------------------------------ gökyüzü ve ışık saatleri
const TIME = {
  morning: { top: '#4aa3ea', bot: '#d6ecfb', fog: '#e4eef3', sun: '#ffe6bd', si: 2.5, amb: '#dbe9ff', gr: '#a59a72', ai: 1.6, el: .5, az: 2.2, night: 0 },
  day: { top: '#2f8fe6', bot: '#cdeeff', fog: '#cfeaf7', sun: '#fff6e2', si: 2.7, amb: '#d9ecff', gr: '#90a05e', ai: 1.55, el: 1.0, az: .7, night: 0 },
  afternoon: { top: '#3d8fdc', bot: '#dcedf8', fog: '#e6ebe8', sun: '#ffdf9e', si: 2.6, amb: '#dfe6f5', gr: '#a08a55', ai: 1.4, el: .7, az: -.7, night: 0 },
  evening: { top: '#4f55a8', bot: '#ffb07a', fog: '#e9a98c', sun: '#ffb27a', si: 2.0, amb: '#d3c2ea', gr: '#a07c66', ai: 1.75, el: .3, az: -1.1, night: .5 },
  night: { top: '#0f1a4a', bot: '#3a55a0', fog: '#2b3d7c', sun: '#b9caff', si: .72, amb: '#7f95e0', gr: '#36406a', ai: 1.05, el: .8, az: .5, night: 1 },
  shadow: { top: '#0b1430', bot: '#24394a', fog: '#1a2933', sun: '#9fb6e8', si: .5, amb: '#7d97c4', gr: '#2b3b36', ai: 1.05, el: .9, az: 2.4, night: 1, fn: 7, ff: 66 },
};
export const SKYKEY = { morning: 'morning', day: 'day', afternoon: 'afternoon', evening: 'evening', night: 'night', party: 'evening', farm: 'day', hospital: 'day', restaurant: 'afternoon' };

export class Sky {
  constructor(scene) {
    this.scene = scene; this.u = { top: { value: new T.Color() }, bot: { value: new T.Color() }, night: { value: 0 }, sunDir: { value: new T.Vector3(0, 1, 0) }, sunCol: { value: new T.Color() }, gloom: { value: 0 } };
    const m = new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false, fog: false, uniforms: this.u,
      vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 d;uniform vec3 top,bot,sunDir,sunCol;uniform float night,gloom;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 n=normalize(d);float t=pow(clamp(n.y*1.25+.02,0.,1.),.55);vec3 c=mix(bot,top,t);float s=max(dot(n,sunDir),0.);
c+=sunCol*(pow(s,420.)*2.2*(1.-gloom)+pow(s,14.)*.22*(1.-gloom));
if(night>.6&&n.y>.03){vec2 g=vec2(atan(n.z,n.x)*46.,n.y*64.);vec2 i=floor(g);float r=h(i);vec2 f=fract(g)-.5;float st=step(.93,r)*smoothstep(.16,.02,length(f));c+=st*night*(1.-gloom)*.9;}
if(night>.3){c+=vec3(.93,.96,1.)*smoothstep(.99855,.99885,s)*(1.-.22*smoothstep(.3,.7,h(floor(n.xy*90.))))*night*(1.-gloom);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
    this.dome = new T.Mesh(new T.SphereGeometry(500, 24, 16), m); this.dome.frustumCulled = false; this.dome.renderOrder = -10; scene.add(this.dome);
    this.sun = new T.DirectionalLight('#fff', 2.5); this.sun.castShadow = true; const s = this.sun.shadow; s.mapSize.set(1024, 1024); s.camera.near = 10; s.camera.far = 190; s.bias = -.0006; s.normalBias = .35; this.setShadow(46);
    scene.add(this.sun, this.sun.target); this.hemi = new T.HemisphereLight('#fff', '#888', 1.4); scene.add(this.hemi);
    scene.fog = new T.Fog('#fff', 70, 360); this.cur = null; this.to = null; this.gloom = 0; this.wantGloom = 0; this.night = 0;
    // bulutlar
    const r = rng(5), b = new Batch(); for (let i = 0; i < 16; i++) { const a = r() * TAU, R = 110 + r() * 230, x = Math.cos(a) * R, z = Math.sin(a) * R, y = 74 + r() * 34; for (let k = 0; k < 5; k++) b.add(G.sph(14, 10), x + (k - 2) * 7.4 + r() * 3, y + r() * 2.4 - Math.abs(k - 2) * 1.5, z + r() * 6, 8 + r() * 4, 4.4 + r() * 2.6 - Math.abs(k - 2) * .8, 6 + r() * 4, '#ffffff'); }
    this.cloudMat = new T.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .92, fog: false, emissive: '#ffffff', emissiveIntensity: .25 }); this.clouds = new T.Mesh(b.geo(), this.cloudMat); scene.add(this.clouds);
    // yağmur ve kar
    const N = 900, p = new Float32Array(N * 6); this.rp = Array.from({ length: N }, () => [(Math.random() - .5) * 44, Math.random() * 24, (Math.random() - .5) * 44, .7 + Math.random() * .6]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); this.rain = new T.LineSegments(g, new T.LineBasicMaterial({ color: '#cfe4ff', transparent: true, opacity: .5, fog: false })); this.rain.frustumCulled = false; this.rain.visible = false; scene.add(this.rain);
    const g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3)); this.snow = new T.Points(g2, new T.PointsMaterial({ color: '#fff', size: .16, transparent: true, opacity: .9, fog: false })); this.snow.frustumCulled = false; this.snow.visible = false; scene.add(this.snow);
    this.set('day', true);
  }
  setShadow(r) { const c = this.sun.shadow.camera; c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.updateProjectionMatrix(); }
  weather(w) { this.w = w || 'clear'; this.wantGloom = w === 'rain' ? .75 : w === 'snow' ? .5 : 0; this.rain.visible = w === 'rain'; this.snow.visible = w === 'snow'; }
  preset(k, v) { TIME[k] = v; }
  zorla(k) { this.zor = k; this.set(this.ist || 'day'); }
  set(k, now) { this.ist = k; if (this.zor) k = this.zor; const t = { fn: 80, ff: 380, ...(TIME[k] || TIME.day) }; this.key = k; const o = {}; for (const q in t) o[q] = typeof t[q] === 'string' ? new T.Color(t[q]) : t[q]; this.to = o; if (now || !this.cur) { this.cur = {}; for (const q in o) this.cur[q] = o[q].isColor ? o[q].clone() : o[q]; } }
  update(dt, cam, focus, time) {
    const k = 1 - Math.exp(-dt * .9), c = this.cur; for (const q in c) if (c[q].isColor) c[q].lerp(this.to[q], k); else c[q] = lerp(c[q], this.to[q], k);
    this.gloom = lerp(this.gloom, this.wantGloom, k); const g = this.gloom, grey = _c.set(c.night > .5 ? '#1c2444' : '#93a1b2');
    this.u.top.value.copy(c.top).lerp(grey, g); this.u.bot.value.copy(c.bot).lerp(grey, g * .8); this.u.night.value = c.night; this.u.gloom.value = g; this.u.sunCol.value.copy(c.sun); this.night = Math.max(c.night, g * .35);
    this.scene.fog.color.copy(c.fog).lerp(grey, g * .8); this.scene.fog.near = lerp(c.fn, Math.min(c.fn, 40), g); this.scene.fog.far = lerp(c.ff, Math.min(c.ff, 230), g);
    const ce = Math.cos(c.el), d = this.u.sunDir.value.set(Math.sin(c.az) * ce, Math.sin(c.el), Math.cos(c.az) * ce).normalize();
    this.sun.color.copy(c.sun); this.sun.intensity = c.si * (1 - g * .72); this.hemi.color.copy(c.amb); this.hemi.groundColor.copy(c.gr); this.hemi.intensity = c.ai * (1 + g * .12);
    const sx = Math.round(focus.x / 2) * 2, sz = Math.round(focus.z / 2) * 2; const sy = focus.y > 4 || focus.y < -100 ? Math.round(focus.y / 4) * 4 : 0; this.sun.target.position.set(sx, sy, sz); this.sun.position.set(sx + d.x * 95, sy + Math.max(d.y, .3) * 95, sz + d.z * 95);
    this.dome.position.copy(cam.position); this.clouds.rotation.y = time * .004; this.cloudMat.color.copy(c.bot).lerp(_c.set('#ffffff'), .6 - c.night * .45); this.cloudMat.emissiveIntensity = .3 * (1 - c.night);
    if (this.rain.visible) { const a = this.rain.geometry.attributes.position; this.rp.forEach((p, i) => { p[1] -= dt * 30 * p[3]; if (p[1] < 0) p[1] += 24; const x = cam.position.x + p[0], z = cam.position.z + p[2], y = cam.position.y - 11 + p[1]; a.setXYZ(i * 2, x, y, z); a.setXYZ(i * 2 + 1, x + .06, y + .8, z); }); a.needsUpdate = true; }
    if (this.snow.visible) { const a = this.snow.geometry.attributes.position; this.rp.forEach((p, i) => { p[1] -= dt * 2.4 * p[3]; if (p[1] < 0) p[1] += 24; a.setXYZ(i, cam.position.x + p[0] + Math.sin(time + i) * .6, cam.position.y - 11 + p[1], cam.position.z + p[2]); }); a.needsUpdate = true; }
  }
}

