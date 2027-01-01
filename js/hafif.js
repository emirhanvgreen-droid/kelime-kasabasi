// Telefon için yük azaltma: uzaktaki küçük şeyler çizilmez, ince süsler gölge düşürmez, gece ışıkları gündüz kapalıdır
import * as T from './three.module.min.js';

const KUCUK = new Set(['cicek', 'bitki', 'cimen', 'patika', 'mantar']), AGAC = new Set(['yaprak', 'yaprak2', 'yaprak3', 'kiraz', 'husyaprak', 'kabuk', 'hus']);
const SUS = new Set(['tas', 'tasyesil', 'taskoyu', 'sus', 'metal', 'ic', 'icgece', 'mantar', 'cicek']);
export class Hafif {
  constructor(O) {
    this.O = O; const q = this.q = O.K.kalite; this.t = 0; this.L = []; const uz = { k: [55, 80, 110][q], a: [110, 150, 200][q], d: [150, 200, 270][q] };
    O.W.root.traverse(m => { const mt = m.userData.mat; if (!mt || !m.isMesh || !m.visible) return; let v = m; while (v) { if (v === O.W.ormanG || v.userData.kendi) return; v = v.parent; } const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const s = g.boundingSphere; if (s.radius > 60) return; const c = s.center.clone().applyMatrix4(m.matrixWorld); this.L.push({ m, x: c.x, z: c.z, r: s.radius, u: KUCUK.has(mt) ? uz.k : AGAC.has(mt) ? uz.a : uz.d }); });
    // ince süsler gölge düşürmez, gölge her karede akıcı kalır
    O.sc.traverse(m => { if (SUS.has(m.userData.mat)) m.castShadow = false; });
  }
  // iki ışık düzeni ve bütün modeller açılışta ekran kartına yüklenir, yürürken takılma olmaz
  hazirla() {
    const O = this.O, E = []; O.W.root.updateMatrixWorld(true); O.sc.traverse(o => { if (o !== O.sc && !o.isLight) { E.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; } }); const bx = O.R.getPixelRatio(); O.R.setPixelRatio(.15);
    for (const v of [true, false]) { this.isik(v); O.R.compile(O.sc, O.cam); O.R.render(O.sc, O.cam); } for (const [o, v, f] of E) { o.visible = v; o.frustumCulled = f; } O.R.setPixelRatio(bx);
  }
  isik(v) { if (this.iv === v) return; this.iv = v; const G = this.O.gece; for (const q of G.pl) q.l.visible = v; G.sp.visible = v; }
  // uzaktaki kişiler (başka bölgelerdekiler de) çizilmez: katman değişir, görünürlüklerine dokunulmaz
  kisiler() {
    const O = this.O, c = O.cam.position; for (const g of O.sc.children) { let k = g.userData.kisi1; if (k === undefined) { k = null; if (g.isGroup || g.isObject3D && g.children.length) { const L = []; g.traverse(m => { if (m.isMesh) L.push(m); }); if (L.some(m => m.isSkinnedMesh)) k = { L, n: g.children.length, u: 0 }; } g.userData.kisi1 = k; } if (!k) continue; const u = Math.hypot(g.position.x - c.x, g.position.z - c.z, (g.position.y - c.y) * .7) > 125 ? 1 : 0; if (u === k.u) continue; k.u = u; k.L.length = 0; g.traverse(m => { if (m.isMesh) k.L.push(m); }); for (const m of k.L) m.layers.set(u ? 31 : 0); g.matrixWorldAutoUpdate = !u; }
  }
  update(dt) {
    const O = this.O; this.isik(O.sky.cur.night > .02); const cx = O.cam.position.x, cz = O.cam.position.z; if ((this.kt = (this.kt || 0) - dt) < 0 || Math.hypot(cx - this.cx, cz - this.cz) > 12) { this.kt = .4; this.cx = cx; this.cz = cz; this.kisiler(); }
    if ((this.t -= dt) > 0) return; this.t = .3; const c = O.cam.position, k = O.p.y > 8 ? 1.3 : 1; for (const e of this.L) { const d = Math.hypot(e.x - c.x, e.z - c.z) - e.r; e.m.visible = d < e.u * k + (e.m.visible ? 6 : 0); }
  }
}
