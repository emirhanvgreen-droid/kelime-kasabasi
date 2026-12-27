// Oyuncunun evi: sahil yolunda duvarları, odaları ve eşyaları olan gerçek bir ev. İçeri girince çatı açılır
import * as T from './three.module.min.js';
import { clamp, lerp, TAU, G, Batch, textTex } from './temel.js';
import { model, Topla } from './paket.js';
import { S } from './ses.js';
import * as A from './ui.js';

export const EV = { x0: 95.7, z: -42, w: 13, d: 10.6 };
// ev ölçüsü: u sağa, d içeri doğru
export const yerE = (u, d) => [EV.x0 + d, EV.z + u];
export const icerde = (p, m = 0) => p.x > EV.x0 - .15 + m && p.x < EV.x0 + EV.d - m && Math.abs(p.z - EV.z) < EV.w / 2 - m;
export const ODA = { 'living room': [-2.6, 2.9], kitchen: [4, 3], bedroom: [-4.1, 8], room: [.5, 8.2], bathroom: [4.6, 8.2], garden: [-1, -4.6] };
export const odaBul = p => { const d = p.x - EV.x0, u = p.z - EV.z; if (!icerde(p)) return d < 0 && d > -9.5 && Math.abs(u) < 8.5 ? 'garden' : null; if (d < 5.6) return u < 1.4 ? 'living room' : 'kitchen'; return u < -1.6 ? 'bedroom' : u < 2.6 ? 'room' : 'bathroom'; };
const BM = () => new T.MeshLambertMaterial({ vertexColors: true });
// özel eşyalar: kodla kurulur
const OZEL = {
  phone: b => { b.box(0, 0, 0, .22, .03, .14, '#39424f').box(0, .02, 0, .3, .56, .035, '#1b1e28').box(0, .05, .019, .27, .5, .006, '#4fb3ff'); for (let i = 0; i < 9; i++) b.box(-.08 + i % 3 * .08, .15 + Math.floor(i / 3) * .1, .024, .055, .06, .004, ['#ff6b4a', '#ffd34d', '#3ddc84', '#fff', '#b28dff', '#ff8fb5'][i % 6]); },
  cerceve: (b, r = ['#8a5638', '#8fd0f5', '#5aac33', '#ffd34d']) => { b.box(0, 0, 0, 1.15, .85, .06, r[0]).box(0, .07, .03, 1.01, .71, .02, r[1]).box(0, .07, .04, 1.01, .28, .02, r[2]); b.add(G.sph(14, 10), .28, .58, .045, .1, .1, .02, r[3]); b.add(G.cone(4), -.22, .42, .045, .2, .32, .02, '#4d8a3a'); },
  ayna: b => b.box(0, 0, 0, .8, 1, .05, '#c9973f').box(0, .06, .03, .68, .88, .01, '#cfeaf7'),
  akvaryum: b => { b.box(0, 0, 0, 1, .62, .42, '#6b4a30').box(0, .64, 0, .96, .55, .38, '#5cc4f5').box(0, .62, 0, .98, .06, .4, '#f0d9a0').box(0, 1.19, 0, 1, .05, .42, '#26334a'); for (const [x, y, c] of [[-.24, .85, '#ff6b4a'], [.12, 1, '#ffd34d'], [.3, .8, '#ff8fb5']]) { b.sph(x, y, .2, .07, .045, .02, c, 8, 6); b.add(G.cone(4), x - .09, y, .2, .04, .06, .02, c, 0, 0, -Math.PI / 2); } },
  piyano: b => { b.box(0, 0, 0, 1.5, 1.15, .5, '#1d1f2a').box(0, .68, .34, 1.4, .1, .3, '#1d1f2a').box(0, .78, .36, 1.3, .03, .2, '#fff'); for (let i = 0; i < 12; i++) if (i % 7 !== 2 && i % 7 !== 6) b.box(-.58 + i * .1, .81, .31, .045, .025, .11, '#111'); b.box(0, 0, .95, .7, .5, .32, '#7a2f2a'); },
  somine: b => { b.box(0, 0, 0, 1.5, .16, .5, '#8a92a3').box(-.62, .16, 0, .26, .95, .44, '#c9715a').box(.62, .16, 0, .26, .95, .44, '#c9715a').box(0, .8, 0, 1.5, .34, .46, '#c9715a').box(0, 1.12, .02, 1.66, .1, .58, '#6b4426').box(0, .16, -.16, 1, .66, .06, '#2a1c14'); for (let i = 0; i < 3; i++) b.add(G.cyl(7, 1), -.18 + i * .18, .24, .02, .06, .6, .06, '#6b4426', i * .5, 0, Math.PI / 2); for (const [x, h, c] of [[-.18, .34, '#ff8a1f'], [0, .46, '#ffcf2e'], [.17, .3, '#ff6b2a']]) b.add(G.cone(6), x, .3 + h / 2, .04, .1, h, .08, c); b.sph(-.45, 1.24, .02, .09, .09, .09, '#2f8fe6').sph(.42, 1.26, .02, .07, .11, .07, '#ffcf2e'); },
  kure: b => { b.cyl(0, 0, 0, .13, .05, '#6b4426', 14).cyl(0, .04, 0, .02, .12, '#ffcf2e', 8).sph(0, .32, 0, .19, .19, .19, '#2f8fe6', 18, 14); for (const [x, y, z, a, h] of [[.1, .4, .12, .08, .05], [-.12, .34, .1, .06, .08], [.02, .26, .16, .07, .05], [.15, .28, -.06, .05, .08], [-.08, .36, -.14, .08, .06]]) b.sph(x, y, z, a, h, a, '#4fb85a', 9, 7); b.add(G.tor(.05), 0, .32, 0, .215, .215, .215, '#ffcf2e', 0, 0, .4); },
  minikyildiz: b => { for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + i / 5 * TAU; b.add(G.cone(4), Math.cos(a) * .16, .42 + Math.sin(a) * .16, 0, .11, .26, .08, '#ffd84a', 0, 0, a - Math.PI / 2); } b.sph(0, .42, 0, .15, .15, .09, '#ffd84a', 12, 9); for (const q of [-1, 1]) b.sph(q * .05, .45, .085, .018, .03, .012, '#3a2410', 7, 6); b.cyl(0, 0, 0, .12, .06, '#4a2fa0', 14).cyl(0, .05, 0, .015, .16, '#ffcf2e', 6); },
  mama: b => { b.add(G.tor(.32), 0, .13, 0, .44, .44, .3, '#e2352c', 0, Math.PI / 2).cyl(0, .02, 0, .42, .1, '#fff3dc', 20).cyl(.72, 0, .1, .17, .11, '#2f8fe6', 14, .85).cyl(.72, .08, .1, .13, .04, '#8fdcff', 12); },
  gezlamba: b => { b.cyl(0, .32, 0, .012, .75, '#26334a', 6).sph(0, .16, 0, .2, .2, .2, '#ffb48a', 18, 13).add(G.tor(.09), 0, .16, 0, .32, .32, .1, '#ffe27a', .3, Math.PI / 2 - .3); for (const [x, y, z, c] of [[.4, .3, .1, '#8fdcff'], [-.36, .02, .2, '#a6f0c0'], [.1, .36, -.38, '#c9a6ff']]) b.sph(x, y, z, .07, .07, .07, c, 10, 8).cyl(x, y, z, .005, 1.07 - y, '#26334a', 4); },
  afis: b => { b.box(0, 0, 0, 1.1, .8, .03, '#26334a').box(0, .04, .016, 1.02, .72, .02, '#1a1f5a').sph(-.2, .36, .03, .22, .22, .02, '#ff9a5a', 18, 12).box(-.2, .35, .045, .64, .035, .01, '#ffe27a', 0, 0, .3); for (let i = 0; i < 12; i++) b.sph(-.45 + (i * 37 % 90) / 100, .1 + (i * 23 % 60) / 100, .03, .012, .012, .01, '#ffffff', 6, 5); b.box(.3, .3, .035, .09, .24, .02, '#ffffff').add(G.cone(4), .3, .6, .035, .055, .12, .02, '#e2352c'); },
  robotcuk: b => { b.box(0, .12, 0, .3, .3, .24, '#4fb3ff').box(0, .46, 0, .26, .2, .22, '#dfe6ee').box(0, .5, .112, .2, .11, .01, '#16233d').cyl(0, .66, 0, .01, .1, '#8a93a8', 6).sph(0, .78, 0, .028, .028, .028, '#ff5a5a', 8, 6); for (const s of [-1, 1]) b.sph(s * .05, .555, .118, .022, .022, .01, '#6dff9a', 8, 6).box(s * .19, .16, 0, .06, .22, .08, '#8a93a8').box(s * .08, 0, .02, .1, .12, .16, '#8a93a8'); b.sph(0, .28, .122, .04, .04, .01, '#ffcf2e', 8, 6); },
  roketk: b => { b.cyl(0, .5, 0, .42, 1.5, '#ffffff', 18, .9).cyl(0, 2, 0, .38, .9, '#e2352c', 18, .06).sph(0, 1.5, .36, .17, .17, .07, '#5ac8ff', 14, 10).cyl(0, .3, 0, .36, .22, '#3a4254', 14, 1.1); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + Math.PI; b.box(Math.sin(a) * .5, .05, Math.cos(a) * .5, .08, .95, .42, '#e2352c', a); } b.cyl(0, 0, 0, .7, .06, '#8a93a8', 20); },
  salincak: b => { for (const q of [-1, 1]) for (const z of [-.55, .55]) b.add(G.cyl(8, 1), q * 1.15, 1.05, z, .055, 2.3, .055, '#e2352c', 0, z > 0 ? -.25 : .25); b.add(G.cyl(8, 1), 0, 2.15, 0, .06, 2.5, .06, '#ffcf2e', 0, 0, Math.PI / 2); for (const q of [-.38, .38]) b.box(q, .55, 0, .025, 1.6, .025, '#c9ced8', 0, 0); b.box(0, .5, 0, .95, .07, .36, '#a8713f', 0, 0); },
  havuz: b => { b.add(G.tor(.13), 0, .2, 0, 1.25, 1.25, 1.25, '#35b0e0', 0, Math.PI / 2).add(G.tor(.13), 0, .38, 0, 1.25, 1.25, 1.25, '#ffffff', 0, Math.PI / 2).cyl(0, .02, 0, 1.2, .3, '#7fdcff', 24).sph(.4, .42, .2, .16, .13, .16, '#ffcf2e', 10, 8).sph(.5, .56, .28, .09, .09, .09, '#ffcf2e', 9, 7); b.add(G.cone(6), .58, .55, .34, .03, .07, .03, '#ff8a1f', .8, Math.PI / 2); },
  teleskop: b => { for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; b.add(G.cyl(6, 1), Math.sin(a) * .22, .5, Math.cos(a) * .22, .025, 1.06, .025, '#6b4a30', 0, -Math.cos(a) * .4, Math.sin(a) * .4); } b.add(G.cyl(14, 1), 0, 1.16, .05, .1, .85, .1, '#2f7fd6', 0, 1.05); b.add(G.cyl(14, 1), 0, 1.36, .4, .12, .12, .12, '#ffc43d', 0, 1.05); },
  yildizlamba: b => { b.cyl(0, 0, 0, .16, .06, '#26334a', 16).cyl(0, .06, 0, .025, 1.2, '#26334a', 8); b.add(G.sph(16, 12), 0, 1.42, 0, .26, .26, .26, '#ffe58a'); },
  kutu: b => b.box(0, 0, 0, .6, .5, .6, '#c99a5f').box(0, .5, 0, .62, .02, .1, '#e8d4a8'),
  parlakhali: b => { ['#e8432b', '#ff9a2e', '#ffd34d', '#3dbb5a', '#2f8fe6', '#8a5be0'].forEach((c, i) => b.add(G.cyl(28, 1), 0, .008 + i * .004, 0, 1.25 - i * .19, .012, 1.25 - i * .19, c)); },
};
// [anahtar, model ya da özel, u, d, açı, ölçek, yükseklik, çarpışma eni, boyu]
const E0 = [
  ['stove', 'kitchenstove', 5.98, 1.2, -Math.PI / 2, 1, 0, 0, 0], ['t1', 'kitchencabinet', 5.98, 2.06, -Math.PI / 2, 1, 0], ['sinkk', 'kitchensink', 5.98, 2.92, -Math.PI / 2, 1, 0], ['t2', 'kitchencabinet', 5.98, 3.78, -Math.PI / 2, 1, 0],
  ['toilet', 'toilet', 5.9, 9.8, -Math.PI / 2, 1, 0, 1, .7], ['shower', 'showerround', 3.3, 9.9, 0, 1, 0, 1.1, 1.1], ['lavabo', 'bathroomsink', 4.6, 10.15, 0, 1, 0, .7, .6], ['ayna', '*ayna', 4.6, 10.4, 0, .85, 1.3],
];
export const HIKAYE = [ // görevle gelen eşyalar
  ['bed', 'beddouble', -4.9, 9.2, 0, 1, 0, 2, 2.3], ['lamp', 'lamproundfloor', -3.3, 10, 0, 1, 0, .3, .3], ['sofa', 'loungesofa', -5.7, 2.6, Math.PI / 2, 1.12, 0, .9, 2.2], ['television', 'televisionmodern', -1.1, 5.1, 0, 1, .62, 0, 0, [['cabinettelevision', 0, 0, 0]]], ['table', 'tableround', 3.7, 2.2, 0, 1.1, 0, 1.5, 1.6], ['chair', 'chair', 2.7, 2.2, Math.PI / 2, 1, 0, 0, 0, [['chair', 2, 0, Math.PI]]], ['fridge', 'kitchenfridge', 5.95, .52 - .02, -Math.PI / 2, .98, 0, .6, .8], ['desk', 'desk', .5, 10, 0, 1.05, 0, 1.6, .8, [['chairdesk', 0, -.95, Math.PI]]],
];
export const GECE = [['picture', '*cerceve', -6.42, 5.2, Math.PI / 2, 1, 1.35], ['phone', '*phone', -.2, 9.95, 0, 1, .81], ['computer', 'computerscreen', .65, 10.1, 0, 1, .81, 0, 0, [['computerkeyboard', 0, -.32, 0]]]];
// mağaza: her eşyanın evde hazır yeri var
export const MAGAZA = [
  ['hali', '*parlakhali', 'rug', 'halı', 80, -2.9, 2.6, 0, 1, .02], ['cicek', 'pottedplant', 'plant', 'saksı çiçeği', 50, -5.9, .6, 0, 1, 0, .4, .4], ['kitaplik', 'bookcaseopen', 'bookcase', 'kitaplık', 120, -1.1, 6.1, Math.PI, 1, 0, .8, .5], ['kahve', 'kitchencoffeemachine', 'coffee machine', 'kahve makinesi', 140, 5.95, 2.06, -Math.PI / 2, 1, .9], ['koltuk', 'loungechair', 'armchair', 'koltuk', 130, -3.4, .75, Math.PI, 1, 0, .9, .8], ['ayi', 'bear', 'teddy bear', 'oyuncak ayı', 90, -2.2, 9.7, 0, .9, 0, .5, .5], ['radyo', 'radio', 'radio', 'radyo', 70, 5.95, 3.78, -Math.PI / 2, 1, .9], ['kuvet', 'bathtub', 'bathtub', 'küvet', 200, 3.35, 7.1, Math.PI / 2, .85, 0, 1, 2], ['isik', '*yildizlamba', 'star lamp', 'yıldız lamba', 110, 2.1, 9.9, 0, 1, 0, .3, .3], ['akvaryum', '*akvaryum', 'fish tank', 'akvaryum', 260, -5.9, 6.4, Math.PI / 2, 1, 0, .5, 1], ['teleskop', '*teleskop', 'telescope', 'teleskop', 300, 2.1, 6.3, -.6, 1, 0, .4, .4], ['mama', '*mama', 'dog bed', 'köpek yatağı', 60, .5, 3.9, 0, 1, .02], ['kure', '*kure', 'globe', 'dünya küresi', 90, 1.05, 9.9, .4, 1, .81], ['minik', '*minikyildiz', 'little star', 'minik yıldız', 180, -3.3, 9.95, Math.PI, 1.1, 1.75], ['somine', '*somine', 'fireplace', 'şömine', 280, 1.05, 5.05, Math.PI, 1, 0, 1.5, .5], ['salincak', '*salincak', 'swing', 'salıncak', 220, 4.9, -4.4, Math.PI / 2, 1, 0, 1, 2.4], ['havuz', '*havuz', 'little pool', 'küçük havuz', 240, 2.2, -7.4, 0, 1, 0, 2, 2], ['gezlamba', '*gezlamba', 'planet lamp', 'gezegen lamba', 160, 3.7, 2.2, 0, 1, 1.95], ['afis', '*afis', 'space poster', 'uzay afişi', 70, -6.42, 6.48, Math.PI / 2, 1, 1.35], ['robotcuk', '*robotcuk', 'little robot', 'küçük robot', 210, -5.9, 4.6, Math.PI / 2, 1, 0, .5, .5], ['roketk', '*roketk', 'toy rocket', 'oyuncak roket', 320, -6.3, -2.2, 0, 1, 0, 1.2, 1.2], ['piyano', '*piyano', 'piano', 'piyano', 400, .75, 1, -Math.PI / 2, .92, 0, .8, 1.5],
];
export const DUVAR = [['#f7ead2', 'white', 'krem', 0], ['#bfe0f5', 'blue', 'mavi', 40], ['#cdebc4', 'green', 'yeşil', 40], ['#ffd9e2', 'pink', 'pembe', 40], ['#ffe7a3', 'yellow', 'sarı', 40], ['#dccdf5', 'purple', 'mor', 60]];
export const ZEMIN = [['#c08a55', 'brown', 'kahverengi', 0], ['#e9e2d6', 'white', 'beyaz', 50], ['#6b7280', 'grey', 'gri', 50], ['#7a4630', 'dark brown', 'koyu kahverengi', 50]];

export function esyaYap([k, m, u, d, a = 0, s = 1, y = 0, w, h, ek]) {
  const g = new T.Group(); if (m[0] === '*') { const b = new Batch(); OZEL[m.slice(1)](b); const q = new T.Mesh(b.geo(), BM()); q.scale.setScalar(s); g.add(q); } else g.add(model(m, { s, noglow: 1 }));
  for (const [em, eu, ed, ea] of ek || []) { const q = model(em, { s: 1, noglow: 1 }); q.position.set(eu, em === 'cabinettelevision' ? -y : -y, -ed); q.rotation.y = ea - 0; g.add(q); }
  const [x, z] = yerE(u, d); g.position.set(x, .12 + y, z); g.rotation.y = -Math.PI / 2 + a; if (ek) g.rotation.y = -Math.PI / 2 + a; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); g.userData = { k, u, d, y }; return g;
}

// dış kabuk: dünyanın parçası, açılışta kurulur
export function evKur(W) {
  const { x0, z: Z, w, d } = EV, h = 2.95, kok = W.evG = new T.Group(), ic = kok.ic = new T.Group(), dis = kok.dis = new T.Group(); W.root.add(kok); kok.add(ic, dis); const sol = Z - w / 2, sag = Z + w / 2, x1 = x0 + d; const X = v => x0 + v, C = { d: '#fff6e6', s: '#2f6fb0', c: '#c8553d', t: '#8a5638' };
  // zemin ve temel
  const t = new Batch(); t.box(x0 + d / 2, 0, Z, d + .5, .1, w + .5, '#b9ad99'); kok.add(new T.Mesh(t.geo(), BM()));
  const kap = [-2.95, -1.45], kx = -2.2, B = new Batch(), duv = (a0, a1, b0, b1, y0, y1, c = C.d) => B.box((a0 + a1) / 2, y0, (b0 + b1) / 2, a1 - a0, y1 - y0, b1 - b0, c, 0, .06), K = .22;
  // yan ve arka duvarlar (pencereli)
  duv(x0, x1, sol - K, sol, .1, h); duv(x0, x1, sag, sag + K, .1, h); duv(x1, x1 + K, sol - K, sag + K, .1, h);
  const cam = (yer, x, z, en, y = 1.1, by = 1.15) => { const yan = yer !== 'on' && yer !== 'ark'; for (const [q, s] of [[1, 1], [-1, 1]]) { const o = .13 * q; B.box(yan ? x : x + o, y - .07, yan ? z + o : z, yan ? en + .24 : .06, by + .24, yan ? .06 : en + .24, C.s); B.box(yan ? x : x + o * 1.35, y, yan ? z + o * 1.35 : z, yan ? en : .05, by, yan ? .05 : en, '#a9dcf5'); B.box(yan ? x : x + o * 1.6, y, yan ? z + o * 1.6 : z, yan ? .05 : .04, by, yan ? .04 : .05, '#fff'); } };
  cam('sol', X(2.6), sol - K / 2, 2.2); cam('sol', X(8.2), sol - K / 2, 1.7); cam('sag', X(8.1), sag + K / 2, 1, 1.5, .7); cam('sag', X(2.6), sag + K / 2, 1.6, 1.35, .9); cam('ark', x1 + K / 2, Z - 3, 1.2); cam('ark', x1 + K / 2, Z + .9, 1.4, 1.35, .9);
  // ön duvarın alt yarısı her zaman görünür
  const on = 1; duv(x0 - K, x0, sol - K, Z + kap[0], .1, on); duv(x0 - K, x0, Z + kap[1], sag + K, .1, on); for (const s of [0, 1]) B.box(x0 - K / 2, .1, Z + kap[s] + (s ? .06 : -.06), K + .06, on - .1, .12, C.s);
  // dış köşe süsleri ve taş etek
  for (const [a, b] of [[x0 - K, sol - K], [x0 - K, sag + K], [x1 + K, sol - K], [x1 + K, sag + K]]) B.box(a, .1, b, .3, a < x0 ? on - .1 : h - .1, .3, C.s);
  const dm = new T.Mesh(B.geo(), BM()); dm.castShadow = dm.receiveShadow = true; kok.add(dm);
  // üst: ön duvarın üstü, çatı, saçak, tabela
  const U = new Batch(), du = (a0, a1, b0, b1, y0, y1, c = C.d) => U.box((a0 + a1) / 2, y0, (b0 + b1) / 2, a1 - a0, y1 - y0, b1 - b0, c, 0, .05); du(x0 - K, x0, sol - K, Z + kap[0], on, h); du(x0 - K, x0, Z + kap[1], sag + K, on, h); du(x0 - K, x0, Z + kap[0], Z + kap[1], 2.35, h); for (const s of [0, 1]) U.box(x0 - K / 2, on, Z + kap[s] + (s ? .06 : -.06), K + .06, 1.35, .12, C.s); U.box(x0 - K / 2, 2.3, Z + kx, K + .06, .12, 1.62, C.s);
  for (const [q, en] of [[-5, 1.5], [.7, 1.6], [4.2, 2]]) { U.box(x0 - K - .02, 1.03, Z + q, .06, 1.3, en + .24, C.s); U.box(x0 - K - .05, 1.1, Z + q, .05, 1.15, en, '#a9dcf5'); U.box(x0 - K - .08, 1.1, Z + q, .04, 1.15, .06, '#fff'); U.box(x0 - K - .24, .86, Z + q, .34, .2, en + .2, C.t); for (let i = 0; i < en * 4; i++) U.sph(x0 - K - .24, 1.13, Z + q - en / 2 + .12 + i * .25, .1, .1, .1, ['#ff6b7a', '#ffd34d', '#fff', '#ff9a3d'][i % 4], 7, 5); }
  for (const s of [-1, 1]) for (const q of [0, 1]) U.box(q ? x1 + K : x0 - K, on, s < 0 ? sol - K : sag + K, .3, h - on, .3, C.s);
  // beşik çatı: mahya z boyunca
  const ya = d / 2 + .75, yh = 2.5, eg = Math.atan2(yh, ya), L = Math.hypot(ya, yh); for (const s of [-1, 1]) { U.add(G.box(), x0 + d / 2 + s * ya / 2, h + yh / 2, Z, L, .2, w + 1.3, C.c, 0, 0, -s * eg); for (let i = 1; i < 6; i++) U.add(G.box(), x0 + d / 2 + s * ya * i / 6, h + yh * (1 - i / 6) + .13, Z, .12, .07, w + 1.32, '#b1452f', 0, 0, -s * eg); } U.box(x0 + d / 2, h + yh - .02, Z, .5, .24, w + 1.4, '#a53d29'); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const y = h + i * yh / 12, en = 2 * ya * (1 - (i + .5) / 12) - .7; if (en > .1) U.box(x0 + d / 2, y, Z + s * (w / 2 + .1), en, yh / 12 + .01, .2, C.d, 0, 0); } for (const s of [-1, 1]) { U.add(G.cyl(20, 1), x0 + d / 2, h + 1.05, Z + s * (w / 2 + .2), .5, .06, .5, C.s, 0, Math.PI / 2); U.add(G.cyl(20, 1), x0 + d / 2, h + 1.05, Z + s * (w / 2 + .24), .4, .06, .4, '#a9dcf5', 0, Math.PI / 2); }
  U.box(x0 + 7.4, h + 1, Z + 3.4, .8, 2.3, .8, '#b1452f'); U.box(x0 + 7.4, h + 3.3, Z + 3.4, 1, .2, 1, '#fff6e6');
  // kapı önü sundurması
  U.add(G.box(), x0 - .95, 2.62, Z + kx, 1.75, .12, 2.7, C.c, 0, 0, .2); for (const s of [-1, 1]) U.box(x0 - 1.62, .05, Z + kx + s * 1.15, .13, 2.42, .13, '#fff'); const um = new T.Mesh(U.geo(), BM()); um.castShadow = um.receiveShadow = true; dis.add(um);
  // basamak, yol, çit
  const Y = new Batch(); Y.box(x0 - 1, 0, Z + kx, 1.6, .1, 2.6, '#cfc4b0'); for (let i = 0; i < 6; i++) Y.add(G.cyl(9, 1), x0 - 2.5 - i * 1.15, .03, Z + kx + (i % 2 - .5) * .25, .5, .05, .42, i % 2 ? '#d8cdb8' : '#c9bca4', i); Y.box(x0 - 9, 0, Z + kx + 1.9, .12, 1, .12, C.t).box(x0 - 9, 1, Z + kx + 1.9, .3, .26, .46, '#e8432b').box(x0 - 9, 1.12, Z + kx + 2.16, .05, .3, .05, '#ffd34d'); kok.add(new T.Mesh(Y.geo(), BM()));
  const tp = new Topla(1e6); for (let i = 0; i < 9; i++) { const zz = Z - 7.6 + i * 1.9; if (Math.abs(zz - Z - kx) < 1.4) continue; tp.add('fence-simple', x0 - 8.8, 0, zz, { ry: Math.PI / 2, s: .86 }); } W.solid(x0 - 8.8, Z - 6.2, .3, 5, 1); W.solid(x0 - 8.8, Z + 4.4, .3, 10, 1);
  tp.add('CommonTree_3', x0 - 5.2, 0, Z + 5.4, { s: .72, tint: '#8ccf4a' }); W.post(x0 - 5.2, Z + 5.4, .45, 5); for (const [a, b] of [[-1.3, -4.9], [-1.2, .9], [-1.2, 3], [-1.2, 5.2]]) tp.add('Bush_Common_Flowers', x0 + a, 0, Z + b, { s: .6, ry: b * 3 }); for (let i = 0; i < 12; i++) tp.add(['Flower_3_Group', 'Flower_4_Single', 'Flower_6'][i % 3], x0 - 8.1, 0, Z - 7 + i * 1.25 + (i > 3 ? 1.4 : 0), { s: .8, ry: i }); tp.add('detail-parasol-a', x0 - 5, 0, Z - 5.6, { s: .9 }); tp.finish(kok);
  // iç duvarlar alçaktır, oda oda görünür
  const I = new Batch(), al = 1.25, iv = (a0, a1, b0, b1) => { I.box(X((a0 + a1) / 2), .1, Z + (b0 + b1) / 2, a1 - a0, al, b1 - b0, '#ffffff', 0, .06); W.solid(X((a0 + a1) / 2), Z + (b0 + b1) / 2, a1 - a0, b1 - b0, 3); }; const o = 5.6, q = .07;
  iv(o - q, o + q, -6.5, -4.6); iv(o - q, o + q, -3.2, -.3); iv(o - q, o + q, 1.1, 3.6); iv(o - q, o + q, 5.1, 6.5); iv(0, 1.9, 1.4 - q, 1.4 + q); iv(3.9, o, 1.4 - q, 1.4 + q); iv(o, d, -1.6 - q, -1.6 + q); iv(o, d, 2.6 - q, 2.6 + q);
  // iç yüzler aynı duvar rengini alır
  for (const s of [-1, 1]) I.box(X(d / 2), .1, Z + s * (w / 2 - .012), d, h - .1, .02, '#fff'); I.box(X(d - .012), .1, Z, .02, h - .1, w, '#fff'); kok.dm = new T.MeshLambertMaterial({ vertexColors: true }); const im = new T.Mesh(I.geo(), kok.dm); im.receiveShadow = true; ic.add(im);
  const P = new Batch(); for (const s of [-1, 1]) P.box(X(d / 2), .1, Z + s * (w / 2 - .03), d, .14, .03, '#fff'); P.box(X(d - .03), .1, Z, .03, .14, w, '#fff'); P.box(X(2.6), 1.03, Z - w / 2 + .03, 2.44, 1.3, .03, C.s).box(X(2.6), 1.1, Z - w / 2 + .05, 2.2, 1.15, .03, '#bfe8fb').box(X(8.2), 1.03, Z - w / 2 + .03, 1.94, 1.3, .03, C.s).box(X(8.2), 1.1, Z - w / 2 + .05, 1.7, 1.15, .03, '#bfe8fb').box(X(8.1), 1.43, Z + w / 2 - .03, 1.24, .84, .03, C.s).box(X(8.1), 1.5, Z + w / 2 - .05, 1, .7, .03, '#bfe8fb').box(X(d - .04), 1.03, Z - 3, .03, 1.3, 1.44, C.s).box(X(d - .06), 1.1, Z - 3, .03, 1.15, 1.2, '#bfe8fb').box(X(d - .04), 1.28, Z + .9, .03, 1.04, 1.64, C.s).box(X(d - .06), 1.35, Z + .9, .03, .9, 1.4, '#bfe8fb'); ic.add(new T.Mesh(P.geo(), BM()));
  // zeminler
  const zem = (a0, a1, b0, b1, ren, m) => { const b = new Batch(), c = new T.Color(ren); if (m === 'tahta') for (let v = b0, i = 0; v < b1 - .01; v += .32, i++) { const k = .9 + (i * 7 % 5) * .035; b.box(X((a0 + a1) / 2), .1, Z + Math.min(b1, v + .16), a1 - a0, .02, .31, '#' + new T.Color(k, k, k).getHexString(), 0, 0); } else for (let v = b0, i = 0; v < b1 - .01; v += .5, i++) for (let y = a0, j = 0; y < a1 - .01; y += .5, j++) b.box(X(Math.min(a1 - .25, y + .25)), .1, Z + Math.min(b1 - .25, v + .25), .49, .02, .49, (i + j) % 2 ? '#ffffff' : ren, 0, 0); const mt = BM(), k = new T.Mesh(b.geo(), mt); k.receiveShadow = true; ic.add(k); return mt; };
  kok.zm = [zem(0, o, -6.5, 1.4, '', 'tahta'), zem(o, d, -6.5, -1.6, '', 'tahta'), zem(o, d, -1.6, 2.6, '', 'tahta')]; zem(0, o, 1.4, 6.5, '#f0b98a'); zem(o, d, 2.6, 6.5, '#9fd3e8');
  // çarpışma
  W.solid(X(d / 2), sol - K / 2, d + .6, K + .04, 5.4); W.solid(X(d / 2), sag + K / 2, d + .6, K + .04, 5.4); W.solid(x1 + K / 2, Z, K + .04, w + .5, 5.4); W.solid(x0 - K / 2, (sol - K + Z + kap[0]) / 2, K + .04, Z + kap[0] - sol + K, 5.4); W.solid(x0 - K / 2, (sag + K + Z + kap[1]) / 2, K + .04, sag + K - Z - kap[1], 5.4); W.solid(X(d / 2), Z, d - .1, w - .1, 5.5, 2.9); W.evKilit = W.solid(x0 - K / 2, Z + kx, K + .04, 1.6, 2.6); W.solid(X(5.98 - .08) - X(0) + 0, -999, .1, .1);
  W.solid(X(2.5), Z + 6.02, 3.6, .95, 1);
  // kapı kanadı
  const kb = new Batch(); kb.box(0, .1, .7, .1, 2.2, 1.4, '#d9572f').box(-.06, .3, .7, .04, .8, 1, '#b8431f').box(-.06, 1.3, .7, .04, .8, 1, '#b8431f').sph(-.09, 1.15, 1.24, .06, .06, .06, '#ffd34d', 10, 8); const km = kok.kapi = new T.Mesh(kb.geo(), BM()); km.position.set(x0 - K / 2, 0, Z + kap[0] + .05); km.castShadow = true; kok.add(km);
  W.place('evim', 'My house', x0 - 4, Z + kx, Math.PI / 2);
}

export class Ev {
  constructor(O) {
    O.sky.preset('evgece', { top: '#141a4a', bot: '#3f4f96', fog: '#2f3a78', sun: '#d3d8ff', si: 1, amb: '#a9b0ee', gr: '#5a5a86', ai: 1.75, el: .9, az: 2.6, night: .9 }); this.O = O; this.g = O.W.evG; this.o = {}; this.ic = false; this.ac = 0; this.zorla = null; for (const e of E0) this.ekle(e); this.kur(); this.renk(); this.g.ic.visible = false;
    this.satilik = (() => { const { t, w, h } = textTex('FOR SALE', { fs: 74, bg: '#e8432b', fg: '#fff', r: 14, line: '#fff' }), m = new T.Mesh(new T.PlaneGeometry(1.7, 1.7 * h / w), new T.MeshLambertMaterial({ map: t, transparent: true, side: T.DoubleSide })); m.position.set(EV.x0 - 9.1, 1.55, EV.z + 1.4); m.rotation.y = -Math.PI / 2; O.sc.add(m); return m; })();
    O.etiket('My house', () => !this.benim() || this.ic || O.gorevde ? null : [EV.x0 - 1, 4.2, EV.z - 2.2, 42]);
  }
  benim() { return this.O.bolum > 1 || (this.O.K.acik || 1) > 1; }
  ekle(e, kisa) { const g = esyaYap(e), k = e[0]; this.g.ic.add(g); this.o[k] = g; if (e[7]) { const [x, z] = yerE(e[2], e[3]); g.userData.kat = this.O.W.solid(x, z, e[7 + (0)] && Math.abs(Math.sin(e[4] || 0)) > .5 ? e[7] : e[8], Math.abs(Math.sin(e[4] || 0)) > .5 ? e[8] : e[7], 1.2); } return g; }
  sil(k) { const g = this.o[k]; if (!g) return; g.removeFromParent(); if (g.userData.kat) g.userData.kat.off = 1; delete this.o[k]; }
  // kayda göre evdeki eşyalar
  kur() { const K = this.O.K, G1 = K.gorev, E = K.ev ||= {}; const L = [...(G1.dose || this.zorla ? HIKAYE : []), ...(G1.fark || this.zorla === 2 ? GECE : []), ...MAGAZA.filter(m => E[m[0]] === 1).map(m => [m[0], m[1], ...m.slice(5)])], var1 = new Set([...L, ...E0].map(e => e[0])); for (const k in this.o) if (!var1.has(k)) this.sil(k); for (const e of L) if (!this.o[e[0]]) this.ekle(e); }
  renk() { const E = this.O.K.ev; this.g.dm.color.set(DUVAR[E.duvar || 0][0]); this.g.zm.forEach(m => m.color.set(ZEMIN[E.zemin || 0][0])); }
  zip(k) { const g = this.o[k]; if (g) { g.userData.t = 0; g.scale.setScalar(.01); } }
  eylem() { const O = this.O, p = O.p; if (Math.abs(p.x - EV.x0) < 2.4 && Math.abs(p.z - EV.z + 2.2) < 1.6 && !this.benim()) return { id: 'satilik', ik: 'kapat', yazi: 'Kapalı', f: () => { S.no(); A.ucan('Bu ev satılık', '', '2. bölümde senin olacak'); } }; if (this.ic) return { id: 'dose', ik: 'sapka', yazi: 'Evi döşe', f: () => A.evSayfa(this) }; return null; }
  // evin içinde kamera yukarıdan bakar, çatı kalkar
  kam() { const p = this.O.p, u = clamp(p.z - EV.z, -4.4, 4.4), d = clamp(p.x - EV.x0, 1.2, 8.2); return [EV.x0 + d - 5.4, 8.6, EV.z + u, EV.x0 + d + .35, .9, EV.z + u]; }
  update(dt) {
    const O = this.O, p = O.p, uz = Math.hypot(p.x - EV.x0 - 5, p.z - EV.z), v = !!this.tut || (this.ic ? icerde(p, -.1) : icerde(p, .35)); this.satilik.visible = !this.benim() && uz < 90; O.W.evKilit.off = this.benim() && !this.kilitli ? 1 : 0;
    if (v !== this.ic) { this.ic = v; this.g.dis.visible = !v; if (v) { O.yaw = Math.PI / 2; if (O.roket.acik) O.roket.dur(); if (O.silah.elde && !O.gorevde) O.silah.cek(false); } O.kamN = 1; O.yumusa = 1; }
    this.g.ic.visible = v || uz < 13; if (uz > 130) return; const hd = this.benim() && !this.kilitli && uz < 9.5 && p.mode === 'yaya' || v ? 1 : 0; if (Math.abs(this.ac - hd) > .01) { if (hd && this.ac < .02) S.door(); this.ac = lerp(this.ac, hd, 1 - Math.exp(-dt * 6)); this.g.kapi.rotation.y = this.ac * 1.75; }
    for (const k in this.o) { const g = this.o[k], q = g.userData; if (q.t !== undefined) { q.t += dt; const t = Math.min(1, q.t / .55), s = t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; g.scale.setScalar(Math.max(.01, s)); if (t >= 1) delete q.t; } }
  }
}
