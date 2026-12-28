// Görevlerden kalan küçük süsler: görev bitince kasabanın birkaç köşesinde durur
import * as T from './three.module.min.js';
import { TAU, G, Batch } from './temel.js';
import { model } from './paket.js';
import { disli } from './eskikasaba.js';

const BM = () => new T.MeshLambertMaterial({ vertexColors: true }), RENK = ['#ff6b4a', '#ffc43d', '#4fa3ff'];
const koy = (gr, m, x, y, z, s, ry = 0) => { const q = model(m, { s, noglow: 1 }); q.position.set(x, y, z); q.rotation.y = ry; gr.add(q); };
// kur: süsü hazırlar, gizle: aynı yeri kullanan görev sırasında saklanır
const ANI = [
  // bahçe masasında pasta, çitte üç balon
  { id: 'parti', x: -45, z: 36, gizle: g => g.t === 'balon' || g.nerede === 'garden' || g.yer === 'garden', kur: g => { koy(g, 'cake-birthday', -45, 1.38, 36, 1.5); koy(g, 'cupcake', -44, 1.38, 36.2, 1); const b = new Batch(), x = -36.42, z = 29.6; for (let i = 0; i < 3; i++) { const a = i / 3 * TAU, X = x + Math.cos(a) * .3, Z = z + Math.sin(a) * .3, Y = 2.75 + i * .24; b.sph(X, Y, Z, .27, .32, .27, RENK[i], 14, 10); b.cyl(x + Math.cos(a) * .2, .8, z + Math.sin(a) * .2, .009, Y - 1.1, '#ffffff', 4); } g.add(new T.Mesh(b.geo(), BM())); } },
  // oyuncakçının önünde iki hediye
  { id: 'hazirlik', x: -11, z: -7, gizle: g => g.t === 'topla', kur: g => { koy(g, 'present-a-cube', -11.2, .13, -7.6, .8, .3); koy(g, 'present-b-cube', -10.2, .13, -7.4, .6, -.4); } },
  // kumsalda tek renkli halka
  { id: 'ucus', x: 111, z: -20, gizle: () => false, kur: g => { const b = new Batch(); b.add(G.tor(.1), 111, 2.1, -20, 1.05, 1.05, 1.05, '#ffc43d', 0, .5); b.cyl(111, 0, -20, .08, 1.05, '#fff3dc', 8); g.add(new T.Mesh(b.geo(), BM())); } },
];
// 2. bölüm: evin yanında iki boş koli, okulun çiminde top
ANI.push({ id: 'tasin', x: 95, z: -34, gizle: g => g.yer === 'evim', kur: g => { koy(g, 'cardboardboxopen', 94.9, 0, -34.4, 1.2, .4); koy(g, 'cardboardboxclosed', 94.2, 0, -33.7, 1, -.3); } }, { id: 'penalti', x: -121, z: 27, gizle: g => g.t === 'penalti', kur: g => { const b = new Batch(); b.sph(-121, .24, 27, .24, .24, .24, '#fff', 14, 10); for (let i = 0; i < 7; i++) { const a = i * 2.4, y = 1 - i / 3.4, r = Math.sqrt(Math.max(0, 1 - y * y)); b.sph(-121 + Math.cos(a) * r * .19, .24 + y * .19, 27 + Math.sin(a) * r * .19, .08, .08, .08, '#20242e', 7, 5); } g.add(new T.Mesh(b.geo(), BM())); } });
// 3. bölüm: şehirde bir posta kutusu, göl kıyısında kardan adamın atkısı, bahçede sarı top
ANI.push({ id: 'gazete', x: -41, z: -304.6, gizle: g => g.t === 'gazete', kur: g => { const b = new Batch(); b.box(-41, 0, -304.6, .2, .9, .2, '#8a5a34').box(-41, .9, -304.6, .95, .6, .6, '#2f8fe6').add(G.cyl(14, 1), -41, 1.5, -304.6, .3, .95, .5, '#2f8fe6', 0, 0, Math.PI / 2).add(G.cyl(10, 1), -40.7, 1.86, -304.6, .08, .4, .08, '#fff6e6', .4, 0, Math.PI / 2); g.add(new T.Mesh(b.geo(), BM())); } }, { id: 'egit', x: 91.4, z: -37.6, gizle: g => g.yer === 'evim', kur: g => { const b = new Batch(); b.sph(91.4, .17, -37.6, .17, .17, .17, '#ffcf2e', 14, 10); g.add(new T.Mesh(b.geo(), BM())); } });
// 4. bölüm: meydanda küçük bir müzik kutusu, kumsalda dalış maskesi, rampanın yanında kablo makarası
ANI.push({ id: 'dans', x: 47.2, z: -21.4, gizle: g => g.t === 'dans', kur: g => { const b = new Batch(); b.box(47.2, 0, -21.4, .62, .4, .34, '#e2352c', .5).box(47.2, .4, -21.4, .3, .08, .05, '#22252e', .5); for (const s of [-1, 1]) b.add(G.cyl(14, 1), 47.2 + s * .15, .2, -21.2 - s * .1, .11, .04, .11, '#22252e', .5, Math.PI / 2); g.add(new T.Mesh(b.geo(), BM())); } }, { id: 'dalis', x: 113.4, z: 2.6, gizle: g => g.t === 'dalis', kur: g => { const b = new Batch(); b.box(113.4, .06, 2.6, .34, .16, .14, '#ffcf2e', .7).box(113.4, .08, 2.6, .28, .11, .16, '#7fdcff', .7).add(G.cyl(8, 1), 113.65, .2, 2.4, .025, .42, .025, '#ff5a5a', 0, .3); g.add(new T.Mesh(b.geo(), BM())); } }, { id: 'kablo', x: -36.4, z: 178, gizle: g => g.yer === 'rampa', kur: g => { const b = new Batch(); for (const s of [-1, 1]) b.add(G.cyl(18, 1), -36.4 + s * .28, .5, 178, .5, .08, .5, '#c99a5f', 0, 0, Math.PI / 2); b.add(G.cyl(16, 1), -36.4, .5, 178, .34, .5, .34, '#ff7a1f', 0, 0, Math.PI / 2); g.add(new T.Mesh(b.geo(), BM())); } });
// 5. bölüm: meydanda küçük bir çark, Eski Kasaba'da çalar saat ve sahada unutulan top
ANI.push({ id: 'dongu', x: 32.6, z: -34.4, gizle: g => ['dongu', 'ritim'].includes(g.t), kur: g => { const b = new Batch(); disli(b, 32.6, .34, -34.4, .3, '#c9962e', { h: .1 }); g.add(new T.Mesh(b.geo(), BM())); } }, { id: 'kovala', x: 1207.4, z: 1809.4, gizle: g => g.t !== 'yok', kur: g => { const b = new Batch(); b.add(G.cyl(16, 1), 1207.4, -399.6, 1809.4, .2, .14, .2, '#e2352c', .6, Math.PI / 2).add(G.cyl(16, 1), 1207.44, -399.6, 1809.47, .16, .03, .16, '#fffaf0', .6, Math.PI / 2).sph(1207.3, -399.36, 1809.4, .08, .06, .08, '#ffcf2e', 8, 6).sph(1207.5, -399.36, 1809.4, .08, .06, .08, '#ffcf2e', 8, 6); g.add(new T.Mesh(b.geo(), BM())); } }, { id: 'pas', x: 1240.4, z: 1770, gizle: g => g.t !== 'yok', kur: g => { const b = new Batch(); b.sph(1240.4, -399.76, 1770, .24, .24, .24, '#fff', 14, 10); for (let i = 0; i < 6; i++) b.sph(1240.4 + Math.sin(i * 1.05) * .19, -399.76 + (i % 2 ? .11 : -.08), 1770 + Math.cos(i * 1.05) * .19, .07, .07, .07, '#22242c', 7, 5); g.add(new T.Mesh(b.geo(), BM())); } });
export class Ani {
  constructor(O) { this.O = O; this.t = 0; this.L = ANI.map(a => { const g = new T.Group(); a.kur(g); g.visible = false; g.traverse(m => { if (m.isMesh) m.castShadow = true; }); O.sc.add(g); return { ...a, g }; }); }
  update(dt) { if ((this.t -= dt) > 0) return; this.t = .3; const O = this.O, p = O.p; for (const a of this.L) a.g.visible = !!O.K.gorev[a.id] && !(O.gorevde && a.gizle(O.gorevde)) && Math.hypot(a.x - p.x, a.z - p.z) < 90; }
}
