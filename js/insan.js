// İnsanlar ve hayvanlar: iskeletli modeller, hareketler, kıyafet renkleri, aksesuarlar.
import * as T from './three.module.min.js';
import { GLTFLoader } from './GLTFLoader.js';
import { clone } from './SkeletonUtils.js';
import { G, Batch, clamp, lerp, angDiff, TAU } from './temel.js';
import { birles } from './yeniler.js';

let RENK = {}, BASE = {}, CLIP = {}; const san = n => n.replace(/[\s.:\[\]\/]/g, m => m === ' ' ? '_' : '');
const loader = new GLTFLoader();
export async function loadPeople(base, names, step = () => {}) {
  const [rk, hj, hb] = await Promise.all([fetch(base + 'insan/renk.json').then(r => r.json()), fetch(base + 'hareket.json').then(r => r.json()), fetch(base + 'hareket.bin').then(r => r.arrayBuffer())]); RENK = rk;
  for (const k in hj) { CLIP[k] = {}; for (const n in hj[k]) { const c = hj[k][n], tr = c.t.filter(q => !/^(men|women)$/.test(k) || q[0] !== 'Root').map(([bone, p, len, off, sc]) => { const w = p === 'r' ? 4 : 3, q = new Int16Array(hb, off, len * w), v = new Float32Array(len * w), t = new Float32Array(len); for (let i = 0; i < v.length; i++) v[i] = q[i] / 32767 * sc; for (let i = 0; i < len; i++) t[i] = len > 1 ? c.d * i / (len - 1) : 0; return p === 'r' ? new T.QuaternionKeyframeTrack(san(bone) + '.quaternion', t, v) : new T.VectorKeyframeTrack(san(bone) + '.position', t, v); }); CLIP[k][n] = new T.AnimationClip(n, c.d, tr); } }
  let i = 0; await Promise.all(names.map(async n => { const animal = CLIP[n], g = await loader.loadAsync(base + (animal ? '' : 'insan/') + n + '.glb'); BASE[n] = g.scene; prep(n, g.scene, animal); step(++i / names.length); }));
}
function smooth(g) { // aynı noktadaki köşelerin yönünü birleştirir: yumuşak yüzey
  const p = g.attributes.position, ix = g.index, m = new Map(), id = new Int32Array(p.count); let n = 0; for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) * 2e4) + ',' + Math.round(p.getY(i) * 2e4) + ',' + Math.round(p.getZ(i) * 2e4); let v = m.get(k); if (v === undefined) m.set(k, v = n++); id[i] = v; }
  const N = new Float32Array(n * 3), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(); for (let i = 0; i < ix.count; i += 3) { const A = ix.getX(i), B = ix.getX(i + 1), C = ix.getX(i + 2); a.fromBufferAttribute(p, A); b.fromBufferAttribute(p, B).sub(a); c.fromBufferAttribute(p, C).sub(a); b.cross(c); for (const k of [A, B, C]) { const o = id[k] * 3; N[o] += b.x; N[o + 1] += b.y; N[o + 2] += b.z; } }
  const O = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const o = id[i] * 3, L = Math.hypot(N[o], N[o + 1], N[o + 2]) || 1; O[i * 3] = N[o] / L; O[i * 3 + 1] = N[o + 1] / L; O[i * 3 + 2] = N[o + 2] / L; } g.setAttribute('normal', new T.BufferAttribute(O, 3));
}
function prep(n, scene, animal) {
  scene.updateMatrixWorld(true); scene.traverse(o => { if (o.isSkinnedMesh) { o.frustumCulled = false; if (!o.geometry.attributes.normal) smooth(o.geometry); scene.userData.mesh ||= []; } });
  const b = {}; scene.traverse(o => { if (o.isBone) b[o.name] = o.matrixWorld.clone(); }); scene.userData.bind = b;
}
const matBody = new T.MeshLambertMaterial({ vertexColors: true });
const _c = new T.Color(), _q = new T.Quaternion(), _q2 = new T.Quaternion(), _pq = new T.Quaternion(), _v = new T.Vector3(), _m = new T.Matrix4(), _m2 = new T.Matrix4(), _v2 = new T.Vector3(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1);
const geoC = new Map();
function dressed(model, look) {
  const key = model + JSON.stringify(look.c || {}) + (look.skin || '') + (look.hair || ''); if (geoC.has(key)) return geoC.get(key); let src; BASE[model].traverse(o => { if (o.isSkinnedMesh) src = o.geometry; }); const R = RENK[model], pal = R.m.map((n, i) => { const s = n.split('/').pop(); let c = R.c[i]; if (/Skin/.test(s)) { c = look.skin || '#e2b48c'; if (/Darker/.test(s)) c = '#' + _c.set(c).multiplyScalar(.86).getHexString(); } else if (/^(Hair|Moustache)/.test(s) || (model === 'woman-a' && n === 'Head/Red') || (/punk/.test(model) && n === 'Head/Pink')) c = look.hair || c; else if (s === 'White') c = '#f2f2f0'; if (s === 'Eyebrows') c = look.brow || look.hair || c; if (s === 'Eye' || (s === 'Brown' && /woman/.test(model) && !/adventurer/.test(model))) c = '#2a1c14'; return look.c?.[n] || look.c?.[s] || c; }).map(c => { _c.set(c); return [_c.r, _c.g, _c.b]; });
  const at = src.attributes._palette || src.attributes._PALETTE, n = src.attributes.position.count, C = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const p = pal[at.getX(i)] || [1, 0, 1]; C.set(p, i * 3); } const g = new T.BufferGeometry(); for (const k in src.attributes) if (!/palette/i.test(k)) g.setAttribute(k, src.attributes[k]); g.setIndex(src.index); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.boundingSphere = new T.Sphere(new T.Vector3(0, 1, 0), 3); geoC.set(key, g); return g;
}
// aksesuarlar: kafa kemiğine takılır. b: Batch, ölçüler baş merkezine göre (y=0 başın ortası)
const WEAR = {
  polis: b => { b.cyl(0, .055, 0, .137, .055, '#1d2b55', 16).add(G.cyl(16, 1.22), 0, .125, .008, .13, .05, .142, '#24366b', 0, .08); b.add(G.cyl(14), 0, .055, .1, .1, .014, .09, '#10172e', 0, .2); b.box(0, .072, .14, .045, .045, .02, '#ffd34d'); },
  biyik: (b, c) => { b.sph(-.016, -.05, .112, .021, .0075, .012, c, 8, 6).sph(.016, -.05, .112, .021, .0075, .012, c, 8, 6); },
  sofor: b => { b.sph(0, .06, -.005, .13, .1, .14, '#3d4654', 14, 8); b.add(G.cyl(14), 0, .07, .11, .105, .016, .09, '#2f3743', 0, .12); },
  hemsire: b => { b.box(0, .125, .02, .17, .07, .12, '#ffffff').box(0, .145, .083, .055, .018, .012, '#e04848').box(0, .127, .083, .018, .055, .012, '#e04848'); },
  gozluk: b => { for (const s of [-1, 1]) { b.add(G.tor(.16), s * .046, .012, .128, .034, .03, .03, '#26282e'); } b.box(0, .01, .13, .03, .008, .008, '#26282e'); for (const s of [-1, 1]) b.box(s * .083, .01, .07, .006, .01, .12, '#26282e'); },
  asci: b => { b.cyl(0, .09, 0, .11, .1, '#ffffff', 14).sph(0, .23, 0, .15, .085, .15, '#ffffff', 12, 8); },
  parti: b => { b.cone(0, .09, 0, .085, .24, '#ff5d8f', 12).sph(0, .33, 0, .03, .03, .03, '#ffe36b', 8, 6); b.cyl(0, .12, 0, .076, .025, '#ffe36b', 12); },
  topuz: (b, c) => { b.sph(0, .12, -.1, .07, .065, .07, c, 10, 8); },
  kurdele: b => { b.sph(-.05, .14, .02, .045, .03, .02, '#ff5d8f', 8, 6).sph(.05, .14, .02, .045, .03, .02, '#ff5d8f', 8, 6).sph(0, .14, .025, .018, .018, .02, '#ffd1e0', 8, 6); },
  sac: (b, c) => { b.sph(0, .055, -.02, .118, .105, .125, c, 14, 10); b.sph(-.03, .13, .06, .05, .035, .05, c, 8, 6); },
  bere: b => { b.sph(0, .075, -.008, .125, .105, .13, '#e2352c', 16, 10); b.add(G.tor(.2), 0, .06, -.004, .121, .121, .126, '#fff6e6', 0, Math.PI / 2 + .06); b.sph(0, .19, -.01, .036, .036, .036, '#fff6e6', 10, 8); },
  gunes: b => { for (const s of [-1, 1]) b.add(G.cyl(14, 1), s * .046, .01, .131, .037, .012, .031, '#15171f', 0, Math.PI / 2); b.box(0, .012, .132, .03, .008, .008, '#e8b23a'); for (const s of [-1, 1]) b.box(s * .083, .01, .07, .006, .012, .12, '#15171f'); },
  anten: (b, c) => { b.add(G.tor(.09, Math.PI), 0, .03, 0, .115, .115, .115, '#4a4f7a'); for (const s of [-1, 1]) b.add(G.cyl(6, 1), s * .07, .2, 0, .008, .16, .008, '#4a4f7a', 0, 0, -s * .35).sph(s * .1, .29, 0, .03, .03, .03, '#6dff9a', 10, 8); },
  kulaklik: b => { b.add(G.tor(.1, Math.PI), 0, .03, 0, .125, .125, .125, '#22252e'); for (const s of [-1, 1]) b.add(G.cyl(14, 1), s * .122, .0, 0, .05, .035, .05, '#ff5a8a', 0, 0, Math.PI / 2).add(G.cyl(14, 1), s * .143, .0, 0, .03, .012, .03, '#ffd34d', 0, 0, Math.PI / 2); },
  yildiztac: b => { b.cyl(0, .085, 0, .108, .02, '#ffcf2e', 18, 1); for (let i = 0; i < 5; i++) { const a = (i - 2) * .52, k = i === 2 ? 1.5 : 1; for (let j = 0; j < 5; j++) { const q = j / 5 * TAU + Math.PI / 2; b.add(G.cone(4), Math.sin(a) * .11 + Math.cos(q) * .012 * k * Math.cos(a), .13 + (k - 1) * .02 + Math.sin(q) * .012 * k, Math.cos(a) * .11 - Math.cos(q) * .012 * k * Math.sin(a), .009 * k, .026 * k, .007, '#ffe27a', a, 0, q - Math.PI / 2); } } },
  tac: b => { b.cyl(0, .09, 0, .1, .045, '#ffcf2e', 16, 1.05); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; b.add(G.cone(5), Math.sin(a) * .098, .158, Math.cos(a) * .098, .025, .06, .025, '#ffcf2e'); b.sph(Math.sin(a) * .098, .192, Math.cos(a) * .098, .011, .011, .011, i % 2 ? '#e2352c' : '#2f8fe6', 6, 5); } },
  sihirbaz: b => { b.add(G.cyl(18, 1), 0, .085, 0, .19, .012, .19, '#4a2fa0'); b.cone(0, .085, 0, .108, .3, '#5b3ac0', 16); for (let i = 0; i < 5; i++) b.sph(Math.sin(i * 1.4) * (.085 - i * .013), .13 + i * .045, Math.cos(i * 1.4) * (.085 - i * .013), .012, .012, .012, '#ffd34d', 6, 5); },
  silindir: b => { b.add(G.cyl(20, 1), 0, .085, 0, .17, .014, .18, '#3a2a5c').cyl(0, .09, 0, .112, .24, '#4a3578', 20, 1.08).cyl(0, .1, 0, .117, .045, '#c9962e', 20); b.add(G.cyl(14, 1), .03, .15, .118, .042, .02, .042, '#ffcf2e', 0, Math.PI / 2); for (let i = 0; i < 8; i++) b.box(.03 + Math.cos(i * .785) * .045, .14 + Math.sin(i * .785) * .045, .118, .016, .016, .016, '#ffcf2e'); },
  zamangoz: b => { b.add(G.tor(.1), 0, .03, .005, .128, .128, .128, '#6b4426', 0, Math.PI / 2); for (const q of [-1, 1]) { b.add(G.cyl(16, 1), q * .05, .035, .13, .046, .035, .046, '#c9962e', 0, Math.PI / 2).add(G.cyl(16, 1), q * .05, .035, .15, .036, .012, .036, '#7fe0ff', 0, Math.PI / 2); } },
  robotsapka: b => { b.box(0, .06, 0, .27, .16, .25, '#7ad7ff').box(0, .09, .127, .2, .07, .012, '#141a3a'); for (const q of [-1, 1]) b.sph(q * .05, .125, .134, .018, .024, .008, '#7dffe0', 8, 6).cyl(q * .08, .22, 0, .008, .09, '#8a93c8', 5).sph(q * .08, .325, 0, .022, .022, .022, '#ffe14a', 8, 6).add(G.cyl(12, 1), q * .145, .13, 0, .04, .03, .04, '#ff8fc4', 0, 0, Math.PI / 2); },
  pizzasapka: b => { b.add(G.cyl(24, 1), 0, .12, 0, .2, .035, .2, '#d98f3e').add(G.cyl(24, 1), 0, .143, 0, .175, .02, .175, '#ffd24a'); for (let i = 0; i < 6; i++) { const a = i * 1.05; b.add(G.cyl(10, 1), Math.sin(a) * .11, .156, Math.cos(a) * .11, .028, .012, .028, '#d9402f'); } b.sph(0, .17, 0, .025, .02, .025, '#3f8f3a', 8, 6); },
  kralicetac: b => { b.cyl(0, .09, 0, .1, .03, '#ffcf2e', 18, 1.05); for (let i = 0; i < 9; i++) { const a = (i - 4) * .4, h = i === 4 ? .1 : i % 2 ? .05 : .07; b.add(G.cone(4), Math.sin(a) * .1, .11 + h / 2, Math.cos(a) * .1, .02, h, .02, '#ffe27a').sph(Math.sin(a) * .1, .115 + h, Math.cos(a) * .1, .013, .013, .013, i === 4 ? '#ff5a8a' : '#8fdcff', 6, 5); } },
  melon: b => { b.add(G.cyl(18, 1), 0, .085, 0, .165, .012, .175, '#22242c'); b.sph(0, .1, 0, .115, .1, .122, '#22242c', 16, 10); b.cyl(0, .09, 0, .118, .022, '#7a2f3a', 16); },
  palyaco: b => { b.sph(0, -.02, .15, .032, .032, .032, '#ff2f3f', 12, 9); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) b.sph(s * (.13 + (i % 2) * .035), .02 + i * .035, -.03 + (i % 2) * .03, .055, .055, .055, i % 2 ? '#ff6ba8' : '#ff9ac8', 9, 7); b.sph(s * .062, -.035, .118, .022, .018, .012, '#ff8aa0', 7, 5); } b.cone(.02, .12, -.01, .062, .17, '#4a6fe0', 14).sph(.02, .3, -.01, .026, .026, .026, '#ffe14a', 8, 6).cyl(.02, .115, -.01, .066, .022, '#ffe14a', 14); },
  yuzmaske: b => { b.sph(0, .0, .1, .108, .125, .055, '#fbf8ff', 18, 14); for (const s of [-1, 1]) b.sph(s * .042, .025, .146, .023, .013, .012, '#22102e', 9, 7).sph(s * .058, -.028, .143, .016, .012, .008, '#ff6a8a', 7, 5); b.add(G.tor(.14, Math.PI), 0, -.075, .143, .03, .022, .03, '#8a1f4a', 0, 0, 0); b.add(G.cone(4), .042, -.012, .15, .009, .04, .006, '#5b3ac0', 0, Math.PI); },
  karasilindir: b => { b.add(G.cyl(20, 1), 0, .088, 0, .175, .014, .185, '#1c1a26').cyl(0, .092, 0, .112, .21, '#1c1a26', 20, 1.06).cyl(0, .1, 0, .117, .04, '#c8303a', 20); },
  turban: b => { b.sph(0, .1, -.005, .135, .095, .14, '#5b3ac0', 16, 11).add(G.tor(.3), 0, .07, 0, .118, .118, .122, '#8a5cd6', 0, Math.PI / 2 + .1).sph(0, .1, .135, .03, .035, .018, '#ffcf2e', 10, 8).sph(0, .1, .148, .016, .02, .01, '#ff5a8a', 8, 6); b.add(G.cone(6), 0, .2, .11, .018, .13, .018, '#7fe0ff', 0, -.3); },
  bebek: (b, c) => { b.sph(0, .07, -.03, .112, .09, .115, c, 14, 10).sph(.0, .16, .02, .02, .03, .02, c, 6, 5); },
  kasket: (b, c) => { b.sph(0, .055, -.005, .128, .105, .135, c || '#d9483b', 14, 9); b.add(G.cyl(14), 0, .07, .125, .09, .016, .1, c || '#d9483b', 0, .1); },
};
Object.assign(WEAR, birles('wear'));
// yüzü kapatmasın diye biraz yukarı takılan yuvarlak başlıklar
const YUK = { hucre43s: .11, baret45s: .1, pilot47s: .15, mamut48s: .14, baret52: .17, can53: .17, yosun54: .13, dagci54: .17, caydan55: .1, kulak58: .14, pilot59: .17, perv59: .14 };
const wm = new T.MeshLambertMaterial({ vertexColors: true }), wearC = new Map();
export class Kisi {
  // look: {m: model, c: renkler, skin, hair, w: [aksesuar], s: boy, head: kafa oranı}
  constructor(look) {
    this.look = look; const rigged = clone(BASE[look.m]); this.g = new T.Group(); this.in = new T.Group(); this.g.add(this.in); this.in.add(rigged); this.rig = rigged; this.b = {}; rigged.traverse(o => { if (o.isBone) this.b[o.name] = o; if (o.isSkinnedMesh) { this.mesh = o; } });
    const animal = CLIP[look.m]; if (!animal) { this.mesh.geometry = dressed(look.m, look); this.mesh.material = matBody; } else if (this.mesh.geometry.attributes.color) this.mesh.material = matBody; this.mesh.castShadow = true; this.mesh.frustumCulled = false; const s = look.s || 1; this.in.scale.setScalar(s); this.h = (animal ? 1.4 : 1.85) * s;
    this.mod = new Map(); this.mix = new T.AnimationMixer(rigged); this.act = {}; const set = animal || CLIP[RENK[look.m].r === 'w' ? 'women' : 'men']; for (const n in set) this.act[n] = this.mix.clipAction(set[n]); this.cur = null; this.t = Math.random() * 9; this.pose = null; this.poseK = 0; this.talk = 0; this.play('Idle', 0);
    if (!animal) { this.mix.update(.01); this.kol = {}; for (const n of ['ShoulderL', 'UpperArmL', 'LowerArmL', 'WristL', 'ShoulderR', 'UpperArmR', 'LowerArmR', 'WristR']) if (this.b[n]) this.kol[n] = this.b[n].quaternion.clone(); }
    this.mix.update(Math.random() * 2);
    if (look.head && look.head !== 1 && this.b.Head) this.headS = look.head; if (look.w) for (const w of look.w) this.wear(w, look.hair);
  }
  wear(k, col) { const bone = this.b.Head, key = k + (col || ''); let g = wearC.get(key); if (!g) { const b = new Batch(); WEAR[k](b, col || '#5a3a24'); g = b.geo(); if (/(2[5-9]|3\d)$|[4-6]\ds?$/.test(k)) { g.scale(.61, .61, .61); g.translate(0, k.startsWith('gozluk') ? .012 : YUK[k] || .048, 0); } wearC.set(key, g); } const m = new T.Mesh(g, wm); m.castShadow = true; const bd = BASE[this.look.m].userData.bind.Head, p = new T.Vector3().setFromMatrixPosition(bd); _m.copy(bd).invert().multiply(new T.Matrix4().makeTranslation(p.x, p.y + .1, p.z + .012)); m.matrixAutoUpdate = false; m.matrix.copy(_m); m.userData.w = k; bone.add(m); (this.worn ||= {})[k] = m; return m; }
  // göğüs kemiğine takılır, gövdeyle birlikte eğilir; verilen konumlar göğsün ortasına göredir
  sirt(g) { const bd = BASE[this.look.m].userData.bind.Chest, p = new T.Vector3().setFromMatrixPosition(bd); g.matrixAutoUpdate = false; g.matrix.copy(bd).invert().multiply(new T.Matrix4().makeTranslation(p.x, p.y, p.z)); this.b.Chest.add(g); }
  // bir kemiğe, duruş konumuna göre çizilmiş parçayı takar (kol, bacak)
  kemik(ad, f) { const B = BASE[this.look.m].userData.bind, p = n => new T.Vector3().setFromMatrixPosition(B[n]); if (!B[ad] || !this.b[ad]) return; const m = f(p); m.matrixAutoUpdate = false; m.matrix.copy(B[ad]).invert(); m.castShadow = true; this.b[ad].add(m); }
  unwear(k) { const m = this.worn?.[k]; if (m) { m.removeFromParent(); delete this.worn[k]; } }
  play(n, f = .22, o = {}) { const a = this.act[n]; if (!a || this.cur === n && !o.force) return; const p = this.act[this.cur]; a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.timeScale = o.speed || 1; a.setLoop(o.once ? T.LoopOnce : T.LoopRepeat, Infinity); a.clampWhenFinished = !!o.once; a.play(); if (p && f) p.crossFadeTo(a, f, false); else if (p) p.stop(); this.cur = n; if (o.once) this.back = (a.getClip().duration / (o.speed || 1)) - .15; else this.back = 0; }
  once(n, speed = 1) { if (this.act[n]) this.play(n, .15, { once: 1, speed, force: 1 }); }
  // dünya eksenine göre kemik döndürür
  rot(bone, axis, a) { const b = this.b[bone]; if (!b || !a) return; if (!this.mod.has(b)) this.mod.set(b, [b.quaternion.clone(), b.position.clone()]); b.parent.getWorldQuaternion(_pq); this.in.getWorldQuaternion(_q2); _v.copy(axis).applyQuaternion(_q2); _v.applyQuaternion(_pq.invert()); _q.setFromAxisAngle(_v, a); b.quaternion.premultiply(_q); b.updateMatrixWorld(true); }
  // ayaklar bacağın ucuna yapışır (iskelette ayrı duruyorlar)
  feet(k) { const bd = BASE[this.look.m].userData.bind; for (const s of ['L', 'R']) { const l = this.b['LowerLeg' + s], f = this.b['Foot' + s]; if (!f || !bd['Foot' + s]) continue; if (!this.mod.has(f)) this.mod.set(f, [f.quaternion.clone(), f.position.clone()]); _m.copy(bd['LowerLeg' + s]).invert().multiply(bd['Foot' + s]).premultiply(l.matrixWorld).premultiply(_m2.copy(f.parent.matrixWorld).invert()); _m.decompose(_v, _q, _v2); f.position.lerp(_v, k); f.quaternion.slerp(_q, k); f.updateMatrixWorld(true); } }
  update(dt, near = 1) {
    this.t += dt; if (this.back > 0) { this.back -= dt; if (this.back <= 0) this.play('Idle', .25); } for (const [b, [q, v]] of this.mod) { b.quaternion.copy(q); b.position.copy(v); } this.mod.clear(); this.mix.update(dt); const p = this.pose; this.poseK = lerp(this.poseK, p ? 1 : 0, 1 - Math.exp(-dt * 9)); if (p) this.last = p; const k = this.poseK, L = this.last, t = this.t; if (this.headS) this.b.Head.scale.setScalar(this.headS);
    if ((k > .02 && L) || this.talk) {
      this.g.updateMatrixWorld(true);
      if (L && k > .02) {
        if (L === 'sit' || L === 'drive' || L === 'ground') { const up = L === 'ground' ? -1.5 : -1.42, lo = L === 'ground' ? .25 : 1.4; for (const s of ['L', 'R']) { const sg = s === 'L' ? 1 : -1; this.rot('UpperLeg' + s, X, up * k); this.rot('UpperLeg' + s, Y, sg * .13 * k); this.rot('LowerLeg' + s, X, lo * k); } this.feet(k); if (L === 'drive') for (const s of ['L', 'R']) { this.rot('UpperArm' + s, X, -.85 * k); this.rot('LowerArm' + s, X, -.45 * k); } }
        if (L === 'cheer') for (const s of ['L', 'R']) { const sg = s === 'L' ? 1 : -1; this.rot('UpperArm' + s, Z, sg * (2.35 + Math.sin(t * 9 + (s === 'L' ? 0 : 1)) * .22) * k); this.rot('LowerArm' + s, Z, sg * (.25 + Math.sin(t * 9) * .15) * k); }
        if (L === 'carry') for (const s of ['L', 'R']) { this.rot('UpperArm' + s, X, -.75 * k); this.rot('LowerArm' + s, X, -.75 * k); }
        if (L === 'dans') { const v = Math.sin(t * 9); this.rot('UpperArmL', Z, (1.5 + v * .9) * k); this.rot('UpperArmR', Z, (-1.5 + v * .9) * k); this.rot('Torso', Y, v * .35 * k); this.rot('Head', Z, v * .16 * k); for (const s of ['L', 'R']) { const q = Math.max(0, s === 'L' ? v : -v); this.rot('UpperLeg' + s, X, -.75 * q * k); this.rot('LowerLeg' + s, X, 1.1 * q * k); } this.feet(k); }
        if (L === 'swim') { const v = t * 5; this.rot('UpperArmL', X, (-2.7 + Math.sin(v) * .5) * k); this.rot('UpperArmR', X, (-2.7 - Math.sin(v) * .5) * k); this.rot('UpperArmL', Z, (.5 + Math.sin(v) * .4) * k); this.rot('UpperArmR', Z, (-.5 - Math.sin(v) * .4) * k); this.rot('Head', X, -.6 * k); for (const s of ['L', 'R']) this.rot('UpperLeg' + s, X, Math.sin(v * 2 + (s === 'L' ? 0 : Math.PI)) * .38 * k); this.feet(k); }
        if (L === 'sing') { this.rot('UpperArmR', X, -.75 * k); this.rot('LowerArmR', X, -1.95 * k); this.rot('LowerArmR', Y, .5 * k); this.rot('UpperArmL', Z, (1.1 + Math.sin(t * 3) * .4) * k); this.rot('Head', X, -.18 * k); this.rot('Torso', Z, Math.sin(t * 3) * .1 * k); }
        if (L === 'think') { this.rot('UpperArmR', X, -.7 * k); this.rot('LowerArmR', X, -2.1 * k); this.rot('LowerArmR', Y, .7 * k); this.rot('UpperArmL', X, -.55 * k); this.rot('LowerArmL', X, -1.2 * k); this.rot('LowerArmL', Y, -.8 * k); this.rot('Head', Z, .16 * k); this.rot('Head', X, -.12 * k); }
        if (L === 'look') { this.rot('UpperArmR', X, -1.35 * k); this.rot('UpperArmR', Z, -.55 * k); this.rot('LowerArmR', X, -1.75 * k); this.rot('LowerArmR', Y, .75 * k); this.rot('Head', Y, Math.sin(t * 1.4) * .4 * k); }
        if (L === 'phone') { this.rot('UpperArmR', X, -.9 * k); this.rot('LowerArmR', X, -1.9 * k); }
        if (L === 'aim') { const e = this.egim || 0; for (const n in this.kol) { const b = this.b[n]; if (!this.mod.has(b)) this.mod.set(b, [b.quaternion.clone(), b.position.clone()]); b.quaternion.slerp(this.kol[n], k); b.updateMatrixWorld(true); } this.rot('UpperArmR', X, (-1.28 + e) * k); this.rot('UpperArmR', Y, .3 * k); this.rot('LowerArmR', X, -.3 * k); this.rot('UpperArmL', X, (-1.2 + e) * k); this.rot('UpperArmL', Y, -.62 * k); this.rot('LowerArmL', X, -.28 * k); }
        if (L === 'point') { this.rot('UpperArmR', X, -1.45 * k); this.rot('LowerArmR', X, -.1 * k); }
        if (L === 'fly') { for (const s of ['L', 'R']) { const sg = s === 'L' ? 1 : -1; this.rot('UpperArm' + s, Z, sg * .5 * k); this.rot('UpperLeg' + s, X, (.25 + Math.sin(t * 3 + sg) * .1) * k); this.rot('LowerLeg' + s, X, .35 * k); } this.feet(k); }
      }
      if (this.talk) { const w = this.talk; this.rot('Head', X, Math.sin(t * 5.2) * .06 * w); this.rot('Head', Y, Math.sin(t * 1.7) * .1 * w); if (!L || k < .3) { this.rot('UpperArmR', X, (-.45 + Math.sin(t * 2.6) * .16) * w); this.rot('LowerArmR', X, (-.95 + Math.sin(t * 3.4) * .3) * w); this.rot('UpperArmL', X, (-.2 + Math.sin(t * 2.1 + 1) * .13) * w); this.rot('LowerArmL', X, (-.6 + Math.sin(t * 2.9 + 2) * .25) * w); } }
    }
  }
}
// hazır insan modeli dışındaki kişiler (robot, yıldız çocuk, kral): türü -> yapan işlev
export const OZEL = {}; export const kisiYap = l => { const k = Object.keys(OZEL).find(t => l[t]); return k ? OZEL[k](l) : new Kisi(l); };
export const CANAVAR = ['Alien', 'Cactus', 'Crab', 'Cyclops', 'GreenDemon', 'Mushroom', 'Yeti'];
export const ANIMALS = ['Cow', 'Horse', 'ShibaInu'];
export const MODELS = ['adventurer-woman', 'beach-man', 'business-man', 'casual-man', 'farmer-man', 'hooded-woman', 'hoodie-man', 'punk-man', 'punk-woman', 'suit-woman', 'woman-a', 'woman-b', 'worker-man', 'worker-woman'];
