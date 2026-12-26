// Gölge Ormanı: köprüyle gidilen karanlık ada. Kayıp defter sayfaları, gölgeler ve taş kapı.
import * as T from './three.module.min.js';
import { clamp, lerp, TAU, rng, G, Batch, angDiff, textTex } from './temel.js';
import { Topla, U, dalKes } from './paket.js';
import { S, say } from './ses.js';
import * as A from './ui.js';

export const OR = { x: -244, z: 30, rx: 66, rz: 72 }, KOP = { x0: -187, x1: -144, z: 30, w: 1.9 };
export const ormanD = (x, z) => Math.pow(Math.abs((x - OR.x) / OR.rx), 2.6) + Math.pow(Math.abs((z - OR.z) / OR.rz), 2.6);
export const kopruY = x => .14 + 1.5 * Math.sin(clamp((x - KOP.x0) / (KOP.x1 - KOP.x0), 0, 1) * Math.PI);
const kopruda = (x, z, m = .3) => x > KOP.x0 && x < KOP.x1 && Math.abs(z - KOP.z) < KOP.w + m;
export const kopruZemin = (x, z) => kopruda(x, z) ? kopruY(x) : 0;
export { kopruda };
const YOL = [[[-184, 30], [-194, 27], [-204, 14], [-218, 6], [-232, 14], [-244, 30], [-262, 34], [-278, 30], [-288, 30]], [[-218, 6], [-226, -10], [-240, -20], [-256, -18]], [[-244, 30], [-240, 48], [-228, 62], [-232, 80], [-240, 84]], [[-262, 34], [-270, 14], [-280, 4]], [[-228, 62], [-212, 62], [-204, 54]]];
export const yolD = (x, z) => { let m = 1e9; for (const L of YOL) for (let i = 1; i < L.length; i++) { const [ax, az] = L[i - 1], [bx, bz] = L[i], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; };
const KAPI = { x: -291.5, z: 30 };
const YER = [[-292, 30, 11], [-248, -20, 13], [-240, 84, 8], [-244, 30, 7.5], [-282, 3, 5], [-203, 53, 5], [-184, 30, 6]];

export function ormanKur(W) {
  const r = rng(913), low = W.q.low, S1 = low ? 512 : 1024, H = 82, c = document.createElement('canvas'); c.width = c.height = S1; const g = c.getContext('2d'), k = S1 / (H * 2), X = v => (v - OR.x + H) * k, Z = v => (v - OR.z + H) * k;
  g.fillStyle = '#56643f'; g.fillRect(0, 0, S1, S1); const blob = (x, z, R, col, a) => { const q = g.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), R * k); q.addColorStop(0, col); q.addColorStop(1, col + '00'); g.globalAlpha = a; g.fillStyle = q; g.fillRect(X(x - R), Z(z - R), R * 2 * k, R * 2 * k); g.globalAlpha = 1; };
  for (let i = 0; i < 260; i++) blob(OR.x + (r() - .5) * 150, OR.z + (r() - .5) * 156, 4 + r() * 12, ['#3f4d31', '#6d6a45', '#4a5a4a', '#5e4f38'][i % 4], .5);
  for (const [w, col] of [[4.2, '#4d4430'], [3, '#8a7858'], [1.6, '#9c8a68']]) { g.strokeStyle = col; g.lineWidth = w * k; g.lineCap = g.lineJoin = 'round'; for (const L of YOL) { g.beginPath(); L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p[0]), Z(p[1]))); g.stroke(); } } for (const [x, z, R] of YER.slice(0, 4)) { blob(x, z, R, '#8a7858', .9); blob(x, z, R * .7, '#8a7858', .9); }
  for (let i = 0; i < 4200; i++) { g.fillStyle = ['#2f3a26', '#a07c42', '#7d5a33', '#6f7a4c'][i % 4]; g.globalAlpha = .55; g.fillRect(r() * S1, r() * S1, (.12 + r() * .3) * k, (.12 + r() * .2) * k); } g.globalAlpha = 1;
  { const im = g.getImageData(0, 0, S1, S1), d = im.data; for (let j = 0; j < S1; j++) for (let i = 0; i < S1; i++) { const x = i / k - H + OR.x, z = j / k - H + OR.z, e = ormanD(x, z) + Math.sin(x * .3) * .03 + Math.sin(z * .27) * .03, t = clamp((e - .86) / .06, 0, 1); if (t > 0) { const o = (j * S1 + i) * 4; d[o] = lerp(d[o], 128, t); d[o + 1] = lerp(d[o + 1], 118, t); d[o + 2] = lerp(d[o + 2], 104, t); } } g.putImageData(im, 0, 0); }
  W.ormanMap = c; const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; tx.flipY = false;
  const n = 72, pos = [], uv = [], idx = [], R = [0, .35, .65, .88, .97, 1.02, 1.1]; R.forEach((f, i) => { for (let a = 0; a <= n; a++) { const t = a / n * TAU, cx = Math.cos(t), cz = Math.sin(t), e = Math.pow(Math.pow(Math.abs(cx / OR.rx), 2.6) + Math.pow(Math.abs(cz / OR.rz), 2.6), -1 / 2.6), x = OR.x + cx * e * f, z = OR.z + cz * e * f; pos.push(x, i > 5 ? -4 : i > 4 ? -1 : i > 3 ? -.2 : 0, z); uv.push((x - OR.x + H) / (H * 2), (z - OR.z + H) / (H * 2)); } });
  for (let i = 0; i < R.length - 1; i++) for (let a = 0; a < n; a++) { const p = i * (n + 1) + a, q = p + n + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); } const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals(); const zm = new T.Mesh(ge, new T.MeshLambertMaterial({ map: tx })); zm.receiveShadow = true; W.root.add(zm);

  const t = new Topla(38), kok = W.ormanG = new T.Group(); W.root.add(kok); const sil = new Batch(), L = [], ek = (x, z, R1, m = 2.6) => ormanD(x, z) < .84 && yolD(x, z) > m + R1 * .4 && !W.blocked(x, z, R1) && !L.some(q => Math.abs(q[0] - x) < R1 * 2 && Math.hypot(q[0] - x, q[1] - z) < R1 * 1.9) && !YER.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2]);
  // taş kapı ve mezar odası
  t.add('crypt-large', KAPI.x - 4.2, 0, KAPI.z, { ry: Math.PI / 2, s: 1.25, tint: '#aab6c6' }); t.add('crypt-large-roof', KAPI.x - 4.2, 3.25, KAPI.z, { ry: Math.PI / 2, s: 1.25, tint: '#8d99ac' }); W.solid(KAPI.x - 4.2, KAPI.z, 7.6, 6.2, 5.4); for (const s of [-1, 1]) { t.add('pillar-obelisk', KAPI.x + 2.4, 0, KAPI.z + s * 3.4, { s: 1.25, tint: '#9fadc0' }); W.post(KAPI.x + 2.4, KAPI.z + s * 3.4, .6, 3.4); t.add('fire-basket', KAPI.x + .8, 0, KAPI.z + s * 2.2, { s: 1.1 }); }
  // mezarlık
  const M1 = ['gravestone-round', 'gravestone-cross', 'gravestone-broken', 'gravestone-roof', 'gravestone-decorative']; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { if ((i + j * 3) % 7 === 4) continue; const x = -257 + i * 4.6 + r(), z = -27.5 + j * 4.6 + r(); if (yolD(x, z) < 1.6) continue; t.add(M1[(i * 2 + j) % 5], x, 0, z, { ry: (r() - .5) * .5, s: .95, rz: (r() - .5) * .16, tint: '#a8b2bd' }); W.post(x, z, .55, 1.4); }
  for (let i = 0; i < 8; i++) for (const s of [0, 1]) { const x = -260 + i * 3.35, z = s ? -8.5 : -31.5; if (s && i > 2 && i < 7) continue; t.add(i % 3 === 1 ? 'iron-fence-damaged' : 'iron-fence', x, 0, z + .85, { s: 1.28, tint: '#b07a90' }); W.solid(x, z, 3.3, .3, 2.4); }
  // taş halka
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .3, x = -240 + Math.cos(a) * 5.6, z = 84 + Math.sin(a) * 5.6; if (yolD(x, z) < 1.7) continue; t.add('pillar-obelisk', x, 0, z, { s: 1.1 + (i % 3) * .25, ry: a, rz: (i % 2) * .08, tint: '#93a4b4' }); W.post(x, z, .55, 3); } t.add('altar-stone', -240, 0, 84, { s: 1.1, tint: '#a3b0be' }); W.solid(-240, 84, 2.9, 1.8, 1.4); t.add('candle-multiple', -240.6, 1.42, 84, { s: 1 });
  // sönmüş kamp
  t.add('tent-smallopen', -249.5, 0, 35.5, { s: 2, ry: 2.3, tint: '#8f93a0' }); W.solid(-249.5, 35.5, 3.2, 3.2, 2); t.add('campfire-stones', -244.6, 0, 29, { s: 1.7 }); t.add('log-stack', -240, 0, 35, { s: 1.6, ry: .6 }); t.add('stump-round', -241.6, 0, 26, { s: 1.3 }); t.add('stump-round', -247.4, 0, 26.4, { s: 1.3 });
  t.add('stone-wall-damaged', -203, 0, 58, { s: 1.2 }); t.add('stone-wall', -206.6, 0, 58, { s: 1.2 }); t.add('debris', -201, 0, 55, { s: 1.2 }); W.solid(-204.8, 56.8, 6.6, .7, 2);
  // ağaçlar
  const N = low ? 115 : W.q.mid ? 175 : 235; for (let i = 0, a = 0; i < 9000 && a < N; i++) { const x = OR.x + (r() - .5) * 128, z = OR.z + (r() - .5) * 140, q = r(), R1 = q < .28 ? 2 : 1.55; if (!ek(x, z, R1)) continue; a++; let s, h; if (q < .28) { s = .42 + r() * .2; h = 15 * s; t.add('TwistedTree_5', x, 0, z, { s, ry: r() * 6, tint: ['#6d7a4a', '#7b6a45', '#5d7058'][a % 3] }); } else if (q < .66) { s = 1.35 + r() * .9; h = 5.2 * s; t.add(a % 2 ? 'pine-crooked' : 'pine-fall-crooked', x, .25 * s, z, { s, ry: r() * 6, tint: ['#5d8f8c', '#6b9a7c', '#4f8290'][a % 3] }); } else if (q < .86) { s = .75 + r() * .4; h = 10 * s; t.add('Pine_4', x, 0, z, { s, ry: r() * 6, tint: ['#5b7f63', '#4f7360'][a % 2] }); } else { s = 1.3 + r() * .9; h = 2.6 * s; t.add('trunk-long', x, 0, z, { s, ry: r() * 6, tint: '#5f7f92' }); } L.push([x, z, h]); W.post(x, z, .38 + s * (q < .28 ? .5 : .14), 6); if (h > 4) sil.cone(x, 0, z, 1.5, h, '#1d2f2c', 5); }
  // çalı, eğrelti, kaya, parlayan mantar
  const pr = []; for (let i = 0, a = 0; i < 2500 && a < (low ? 60 : 130); i++) { const x = OR.x + (r() - .5) * 126, z = OR.z + (r() - .5) * 138; if (ormanD(x, z) > .84 || yolD(x, z) < 1.9 || W.blocked(x, z, .6)) continue; a++; const m = a % 6; if (m === 0) { t.add('Mushroom_Common', x, 0, z, { s: 1.6 + r() * 1.2, ry: r() * 6 }); pr.push([x, .5, z]); } else if (m === 1) t.add('rocks-tall', x, 0, z, { s: .5 + r() * .5, ry: r() * 6, tint: '#97a3a8' }); else if (m === 2) t.add('trunk', x, 0, z, { s: .8 + r() * .5, ry: r() * 6, tint: '#5f7f92' }); else if (m === 3) t.add('Bush_Common', x, 0, z, { s: .7 + r() * .5, ry: r() * 6, tint: '#5f7350' }); else t.add('Fern_1', x, 0, z, { s: .8 + r() * .6, ry: r() * 6 }); }
  // yol fenerleri ve kabaklar
  W.orLamba = []; const lam = (x, z, a, s = 0) => { t.add('lightpost-single', x, 0, z, { s: 1.12, ry: a, tint: '#c26a86' }); W.post(x, z, .2, 4); W.orLamba.push({ x: x + Math.sin(a) * .8, y: 3.05, z: z + Math.cos(a) * .8, titre: s }); };
  lam(-142.5, 33.4, Math.PI); lam(-189.5, 32.6, Math.PI); lam(-207.5, 13.2, .9, 1); lam(-229, 9.4, .3); lam(-246.5, 37.6, Math.PI, 1); lam(-271, 35.6, Math.PI); lam(-288, 25.6, 0); lam(-235, -21.6, 0, 1); lam(-242.6, 50, 1.6); lam(-231.5, 68, 1.6, 1);
  for (const [x, z] of [[-214, 4], [-233, 17.5], [-259.5, 37], [-226.5, 65], [-244, -15]]) { t.add(r() < .5 ? 'pumpkin-carved' : 'pumpkin-tall-carved', x, 0, z, { s: 1.35, ry: Math.atan2(OR.x + 40 - x, 20 - z) }); pr.push([x, .55, z, 1]); }
  // köprü
  const b = new Batch(), wd = ['#7a5a3c', '#6b4d33', '#84664a']; for (let x = KOP.x0, i = 0; x < KOP.x1; x += .62, i++) { if (i % 17 === 9) continue; const y = kopruY(x); b.add(G.box(), x, y - .07, KOP.z + (r() - .5) * .08, .54, .12, KOP.w * 2 + .3, wd[i % 3], (r() - .5) * .06, 0, 0, .1); } for (const s of [-1, 1]) for (let x = KOP.x0; x <= KOP.x1 + .1; x += 3.9) { const y = kopruY(x), y2 = kopruY(Math.min(KOP.x1, x + 3.9)), z = KOP.z + s * (KOP.w + .12); b.box(x, y - 2.4, z, .2, 3.5, .2, '#5b4029'); if (x + 3.8 < KOP.x1) for (const h of [.95, .5]) b.add(G.box(), x + 1.95, (y + y2) / 2 + h, z, 3.92, .09, .09, '#6b4d33', 0, 0, Math.atan2(y2 - y, 3.9)); } const km = new T.Mesh(b.geo(), new T.MeshLambertMaterial({ vertexColors: true })); km.castShadow = km.receiveShadow = true; W.root.add(km);
  const tb = textTex('Shadow Forest', { fs: 74, bg: '#3a2a1c', fg: '#ffe2a8', r: 12 }), lv = new T.Mesh(new T.PlaneGeometry(3, 3 * tb.h / tb.w), new T.MeshLambertMaterial({ map: tb.t, transparent: true, side: T.DoubleSide })); lv.position.set(-141.2, 2.1, 26.2); lv.rotation.y = Math.PI / 2; W.root.add(lv); const dk = new Batch(); dk.box(-141.35, 0, 26.2, .16, 2.4, .16, '#5b4029'); W.root.add(new T.Mesh(dk.geo(), new T.MeshLambertMaterial({ vertexColors: true }))); W.post(-141.35, 26.2, .2, 2.4);
  { const D = {}; for (const m of t.finish(kok)) m.material = D[m.userData.mat] ||= dalKes(m.userData.mat); } W.ormanTris = t.tris; const sm = W.ormanS = new T.Mesh(sil.geo(), new T.MeshLambertMaterial({ vertexColors: true })); W.root.add(sm); W.parlak = pr; W.place('kopru', 'Shadow Forest', -136, 29, -Math.PI / 2);
}

// ------------------------------------------------ gizem
// Kayıp defter: 1. bölümün kelimeleriyle yazıldı, her bölümde yeni sayfalar eklenecek
export const DEFTER = [
  ['My [[name]] is Leo. I am [[twelve]] years old. This is my secret book.', 'Benim adım Leo. On iki yaşındayım. Bu benim gizli defterim.', [-196, 23.4]],
  ['It is [[October]]. Every [[night]] a small light walks in the forest.', 'Ekim ayındayız. Her gece ormanda küçük bir ışık yürüyor.', [-241.4, 28]],
  ['My [[grandfather]] says: "Never go there [[today]]." But I want to see the light.', 'Dedem diyor ki: "Bugün sakın oraya gitme." Ama ben ışığı görmek istiyorum.', [-251, -15.4]],
  ['A tall [[man]] stands under the trees. He has no face. He is not our [[neighbour]].', 'Ağaçların altında uzun bir adam duruyor. Yüzü yok. O bizim komşumuz değil.', [-206, 53]],
  ['The shadows are [[late]]. They come after [[midnight]]. They do not like light.', 'Gölgeler geç kalır. Gece yarısından sonra gelirler. Işığı sevmezler.', [-240, 80.6]],
  ['[[Tomorrow]] is my [[birthday]]. I will open the stone door. Please, find me.', 'Yarın benim doğum günüm. Taş kapıyı açacağım. Lütfen beni bul.', [-281, 6]],
];
const LEO = [
  { k: 'leo', en: 'You have a light! You found my book!', tr: 'Senin ışığın var! Defterimi bulmuşsun!' },
  { sor: 1, tr: 'Sen kimsin?', en: 'Who are you?', no: ['Who is you?', 'Who you are?'] },
  { k: 'leo', en: 'I am Leo. I am a [[child]], not a monster.', tr: 'Ben Leo. Ben bir çocuğum, canavar değilim.' },
  { sor: 1, tr: 'Gölgeler kim?', en: 'Who are the shadows?', no: ['Who is the shadows?', 'Who the shadows are?'] },
  { k: 'leo', en: 'I do not know. But look! There is a second door behind me.', tr: 'Bilmiyorum. Ama bak! Arkamda ikinci bir kapı var.' },
  { k: 'leo', en: 'It opens with new words. Come back soon, my [[friend]]!', tr: 'O kapı yeni kelimelerle açılıyor. Yakında geri gel arkadaşım!' },
];

export class Gizem {
  constructor(O) {
    this.O = O; const K = O.K, W = O.W; K.defter ||= {}; this.ic = false; this.korku = 0; this.bek = 14; this.g = null; this.s = O.W.glowTex; const ad = (c, op = 1, map = this.s) => new T.SpriteMaterial({ map, color: c, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false });
    // defter sayfaları
    const kg = new T.PlaneGeometry(.5, .66), km = new T.MeshBasicMaterial({ color: '#fff3cf', side: T.DoubleSide }); this.say = DEFTER.map(([, , [x, z]], i) => { const f = W.free(x, z, .5, false), m = new T.Mesh(kg, km), h = new T.Sprite(ad('#ffe08a', .8)); h.scale.setScalar(2.4); m.add(h); m.position.set(f.x, 1.15, f.z); O.sc.add(m); m.visible = !K.defter[i]; return { i, x: f.x, z: f.z, m }; });
    // mantar ve kabak ışıkları
    const P = W.parlak, ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(P.flatMap(p => p.slice(0, 3)), 3)); ge.setAttribute('color', new T.Float32BufferAttribute(P.flatMap(p => p[3] ? [1, .5, .12] : [.15, .75, .7]), 3)); this.par = new T.Points(ge, new T.PointsMaterial({ map: this.s, size: 2.1, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); W.ormanG.add(this.par);
    // karanlıkta bakan gözler
    this.goz = Array.from({ length: 7 }, () => ({ t: Math.random() * 5, a: 0 })); const gg = this.gg = new T.BufferGeometry(); gg.setAttribute('position', new T.BufferAttribute(new Float32Array(42), 3)); gg.setAttribute('color', new T.BufferAttribute(new Float32Array(42), 3)); this.gm = new T.Points(gg, new T.PointsMaterial({ map: this.s, size: .5, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); this.gm.frustumCulled = false; O.sc.add(this.gm);
    // sis
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const q = cv.getContext('2d'), gr = q.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); this.sisT = new T.CanvasTexture(cv); this.sis = Array.from({ length: [0, 6, 10][O.K.kalite] }, (_, i) => { const m = new T.Sprite(new T.SpriteMaterial({ map: this.sisT, color: '#7f97a8', transparent: true, opacity: .1, depthWrite: false, fog: false })); m.scale.set(17 + i % 5 * 3, 4.5 + i % 3, 1); m.position.set(Math.random() * 60, .9 + Math.random(), Math.random() * 60); O.sc.add(m); return m; });
    // gölge
    const b = new Batch(); b.add(G.cone(9), 0, 1.15, 0, .62, 2.3, .5, '#05070c'); b.sph(0, 2.28, 0, .3, .36, .3, '#05070c', 10, 8); for (const s of [-1, 1]) b.add(G.cone(6), s * .46, 1.25, .1, .13, 1.5, .13, '#05070c', 0, 0, s * .3); const go = new T.Group(); this.gmat = new T.MeshBasicMaterial({ color: '#05070c', transparent: true, opacity: .92 }); go.add(new T.Mesh(b.geo(), this.gmat)); this.ge = [-1, 1].map(s => { const e = new T.Sprite(ad('#ff5a3c')); e.scale.setScalar(.34); e.position.set(s * .12, 2.32, .28); go.add(e); return e; }); go.visible = false; O.sc.add(go); this.go = go;
    this.kr = document.getElementById('karanlik'); this.kapiL = new T.Sprite(ad('#5effb0', 0)); this.kapiL.scale.set(7, 7, 1); this.kapiL.position.set(KAPI.x + .6, 1.6, KAPI.z); O.sc.add(this.kapiL); this.et = O.etiket('Shadow Forest', () => this.ic || O.gorevde ? null : [-141.3, 3.4, 26.2, 46]);
  }
  sayi() { return Object.keys(this.O.K.defter).length; }
  gir(v) {
    const O = this.O; this.ic = v; O.sky.zorla(v ? 'shadow' : null); this.bek = 13; this.gizle(); U.yak.value = v ? 5.6 : .01; if (!O.gorevde) { if (v) this.yazi(); else O.akis(); } if (v) { if (!O.K.ormanda) { O.K.ormanda = 1; O.kaydet(); A.ucan('Shadow Forest', '', 'Gölge Ormanı'); O.gece.ac(true); setTimeout(() => { A.ipucu('Feneri gölgelere tut, ışıktan kaçarlar. Kayıp sayfaları bul.'); setTimeout(() => A.ipucu(''), 7000); }, 1600); } else { A.ucan('Shadow Forest', '', `Kayıp sayfa ${this.sayi()} / ${DEFTER.length}`); O.gece.ac(true); } } else { this.korku = 0; S.orman(0); }
  }
  yazi() { const O = this.O, n = this.sayi(); O.hedefKoy(null); if (O.K.leo) A.hedef('Leo ile dost oldun. Gölgelere dikkat et.'); else if (n >= DEFTER.length) { A.hedef('<b>Taş kapıya</b> git'); O.hedefKoy(KAPI.x + 2, KAPI.z); } else A.hedef(`Kayıp sayfa <b>${n} / ${DEFTER.length}</b>`); }
  gizle() { this.g = null; this.go.visible = false; }
  isikta(x, z) { return this.O.W.orLamba.some(l => Math.hypot(l.x - x, l.z - z) < 6.5); }
  dogur() { const O = this.O, p = O.p; for (let i = 0; i < 30; i++) { const a = O.yaw + (Math.random() - .5) * 2.6, d = 15 + Math.random() * 7, x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d; if (ormanD(x, z) > .8 || O.W.blocked(x, z, .5) || this.isikta(x, z)) continue; this.g = { x, z, t: 0, kor: 0, d: 'bak', sr: 3.5 + Math.random() * 3 }; this.go.visible = true; this.go.position.set(x, 0, z); this.gmat.opacity = 0; S.fisilti(); return; } this.bek = 2; }
  async yakala() {
    const O = this.O, K = O.K; this.gizle(); this.bek = 24; O.kilit = true; O.p.v = 0; S.golge(); this.korku = 1; const z = Object.keys(K.tekrar), b = O.tum.map(k => k.w).filter(w => K.kelime[w]), L = Math.random() < .6 && z.length ? z : b.length > 5 ? b : O.D.gorev[0].w, w = L[Math.floor(Math.random() * L.length)]; O.puan = { ok: 0, no: 0, sorulan: new Set(), yanlis: new Set() }; let ok = false; await new Promise(r => setTimeout(r, 650)); try { ok = await A.hizli(w, O.celdirici(w, 2, O.tum.map(k => k.w)), { baslik: 'Gölge fısıldadı: bu ne demek?' }); O.bildi(w, ok); } finally { O.kilit = false; }
    if (ok) { O.paraVer(5); S.ok(); O.olay('golge'); O.silah.duman(O.p.x + Math.sin(O.p.a) * 1.6, 1.4, O.p.z + Math.cos(O.p.a) * 1.6, '#8fa4ff', 1.6); A.ucan('Gölge kaçtı!', '', '+5 para'); } else { O.isinla(-191.5, 30, -Math.PI / 2); A.ucan('Köprünün başındasın', 'no', `${w}: ${A.wordOf(w).tr}`); } O.kaydet();
  }
  eylem() {
    const O = this.O, p = O.p; if (!this.ic) return null; const s = this.say.find(q => q.m.visible && Math.hypot(q.x - p.x, q.z - p.z) < 2.2); if (s) return { id: 'sayfa', ik: 'defter', yazi: 'Sayfayı oku', f: () => this.oku(s) };
    if (Math.hypot(p.x - KAPI.x - 1, p.z - KAPI.z) < 3.4) { if (O.K.leo) return { id: 'kapi2', ik: 'in', yazi: 'İkinci kapı', f: () => { S.no(); A.ucan('Kapı kilitli', 'no', 'Yeni bölümün kelimeleriyle açılacak'); } }; return { id: 'kapi', ik: 'in', yazi: 'Kapıyı aç', f: () => this.kapi() }; } return null;
  }
  oku(s) { const O = this.O; s.m.visible = false; O.K.defter[s.i] = 1; O.paraVer(10); O.kaydet(); S.pick(); this.gizle(); this.bek = 16; A.defterSayfa(s.i, () => { const n = this.sayi(); this.yazi(); if (n >= DEFTER.length) { S.win(); A.ucan('Bütün sayfalar tamam!', '', 'Taş kapıya git'); } else A.ucan(`Sayfa ${n} / ${DEFTER.length}`, '', '+10 para'); }); }
  async kapi() {
    const O = this.O, n = this.sayi(); if (n < DEFTER.length) { S.no(); A.ucan('Kapı kilitli', 'no', `Sayfalar: ${n} / ${DEFTER.length}`); return; } if (O.gorevde) return; const eski = O.konusulan; O.gorevde = { id: 'leo', w: [], t: 'leo', a: LEO, z: [] }; O.hedefKoy(null); A.hedef(null); O.iptaller = []; O._iptal = e => O.iptaller.forEach(f => f(e)); const o = { iptal: f => O.iptaller.push(f) }; O.puan = { ok: 0, no: 0, sorulan: new Set(), yanlis: new Set() }; S.door(); S.golge(); this.kapiAc = 1; U.yak.value = .01;
    try { O.koy('leo', KAPI.x + 1.4, KAPI.z, Math.PI / 2); await O.konusma('leo', LEO, o); O.K.leo = 1; O.paraVer(100); S.win(); O.olay('gizem'); O.kaydet(); O.kilit = true; await A.sonuc({ yildiz: 3, baslik: 'Leo bulundu!', para: 100, yazi: 'Kayıp defteri tamamladın. İkinci kapı yeni bölümde açılacak.' }, o); } catch (e) { if (e?.message !== 'iptal') { console.error(e); window.__hata = String(e.stack || e); } }
    this.kapiAc = 0; U.yak.value = 5.6; O.temizle(); document.getElementById('kat').innerHTML = ''; O.kilit = false; O.durdu = false; document.getElementById('hud').classList.remove('gizli'); O.gorevde = null; O._iptal = null; if (O.kam) O.serbest(); O.akis(); this.yazi();
  }
  update(dt) {
    const O = this.O, p = O.p, t = O.time, ic = p.x < -166 && ormanD(p.x, p.z) < 1.25 && !O.gorevde || O.gorevde?.id === 'leo'; if (ic !== this.ic) this.gir(ic); const uz = Math.hypot(p.x - OR.x, p.z - OR.z); O.W.ormanG.visible = uz < [98, 108, 125][O.K.kalite]; O.W.ormanS.visible = !O.W.ormanG.visible;
    for (const s of this.say) if (s.m.visible) { s.m.rotation.y = t * 1.3; s.m.position.y = 1.15 + Math.sin(t * 2 + s.i) * .12; } this.par.material.opacity = .55 + Math.sin(t * 1.7) * .12; this.kapiL.material.opacity = lerp(this.kapiL.material.opacity, this.kapiAc ? .9 : this.sayi() >= DEFTER.length ? .35 + Math.sin(t * 2) * .12 : 0, 1 - Math.exp(-dt * 3)); this.kapiL.visible = this.kapiL.material.opacity > .02;
    const c = O.cam.position; for (const m of this.sis) { m.visible = this.ic; if (!this.ic) continue; m.position.x += dt * .5; const dx = m.position.x - c.x, dz = m.position.z - c.z; if (dx > 32) m.position.x -= 64; if (dx < -32) m.position.x += 64; if (dz > 32) m.position.z -= 64; if (dz < -32) m.position.z += 64; const d = Math.hypot(dx, dz); m.material.opacity = .13 * clamp((d - 5) / 9, 0, 1) * clamp((33 - d) / 10, 0, 1); }
    this.gozler(dt); let hed = 0; const serb = this.ic && !O.kilit && !O.gorevde && !O.roket.acik && p.mode === 'yaya';
    if (serb && !this.g && (this.bek -= dt) < 0) { if (this.isikta(p.x, p.z)) this.bek = 2; else this.dogur(); }
    if (this.g) {
      const g = this.g, dx = p.x - g.x, dz = p.z - g.z, d = Math.hypot(dx, dz) || 1; g.t += dt; const ya = Math.abs(angDiff(O.gece.yon, Math.atan2(-dx, -dz))), lit = O.gece.acik && ya < .34 && d < 21; hed = clamp(1 - (d - 2) / 15, 0, 1);
      if (!serb) this.gizle(); else {
        if (lit) { g.kor += dt; g.x += (Math.random() - .5) * .08; } else { g.kor = Math.max(0, g.kor - dt * .5); if (g.t > g.sr) { const v = d < 6 ? 3.1 : 2.3; if (!this.isikta(p.x, p.z)) { g.x += dx / d * v * dt; g.z += dz / d * v * dt; } else if (g.t > g.sr + 7) { this.gizle(); this.bek = 9; } } }
        if (this.g) { this.go.position.set(g.x, Math.sin(t * 1.6) * .08, g.z); this.go.rotation.y = Math.atan2(dx, dz); this.gmat.opacity = clamp(g.t * .7, 0, .92) * (1 - clamp(g.kor / .95, 0, 1) * .85); this.go.scale.setScalar(1 + g.kor * .18); this.ge.forEach(e => { e.material.opacity = (Math.sin(t * 2.1) > .97 ? 0 : 1) * (1 - g.kor); });
          if (g.kor > .95) { O.silah.duman(g.x, 1.4, g.z, '#8fa4ff', 2.2); S.kacti(); O.olay('golge'); O.paraVer(2); A.ucan('Gölge dağıldı', '', '+2 para'); this.gizle(); this.bek = 16 + Math.random() * 14; } else if (d < 1.5) this.yakala(); else if (d > 34 || g.t > 34) { this.gizle(); this.bek = 8; } }
      }
    }
    this.korku = lerp(this.korku, hed, 1 - Math.exp(-dt * 2)); const kv = this.ic ? .5 + this.korku * .5 : 0; if (Math.abs(kv - (this._k ?? -1)) > .012) { this._k = kv; this.kr.style.opacity = kv; }
    if (this.ic) { S.orman(1); if ((this.kt = (this.kt || 0) - dt) < 0 && this.korku > .12) { this.kt = lerp(1.15, .42, this.korku); S.kalp(this.korku); } if ((this.st = (this.st ?? 5) - dt) < 0) { this.st = 6 + Math.random() * 10; [S.baykus, S.dal, S.ulu][Math.floor(Math.random() * 3)](); } }
  }
  gozler(dt) {
    const O = this.O, p = O.p, P = this.gg.attributes.position, C = this.gg.attributes.color; this.gm.visible = this.ic; if (!this.ic) return; this.goz.forEach((e, i) => { e.t -= dt; if (e.t < 0) { const a = Math.random() * TAU, d = 13 + Math.random() * 13, x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d; if (ormanD(x, z) < .84 && yolD(x, z) > 3.4 && !this.isikta(x, z)) Object.assign(e, { x, z, y: .5 + Math.random() * 1.7, t: 3 + Math.random() * 5, a: 1 }); else { e.a = 0; e.t = .4; } } let v = 0; if (e.a) { const dx = e.x - p.x, dz = e.z - p.z, d = Math.hypot(dx, dz), l = O.gece.acik && Math.abs(angDiff(O.gece.yon, Math.atan2(dx, dz))) < .3; if (d < 8 || l) { e.a = 0; e.t = 1 + Math.random() * 3; } v = Math.sin(O.time * 1.3 + i * 2) > .95 ? 0 : clamp(e.t, 0, 1); const nx = dz / d * .11, nz = -dx / d * .11; P.setXYZ(i * 2, e.x + nx, e.y, e.z + nz); P.setXYZ(i * 2 + 1, e.x - nx, e.y, e.z - nz); } for (const j of [0, 1]) C.setXYZ(i * 2 + j, v, v * .82, v * .3); }); P.needsUpdate = C.needsUpdate = true;
  }
}
