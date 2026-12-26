// Telefon için yük azaltma: uzaktaki küçük şeyler çizilmez, gölgeler seyrek yenilenir, gece ışıkları gündüz kapalıdır
import * as T from './three.module.min.js';

const KUCUK = new Set(['cicek', 'bitki', 'cimen', 'patika', 'mantar']), AGAC = new Set(['yaprak', 'yaprak2', 'yaprak3', 'kiraz', 'husyaprak', 'kabuk', 'hus']);
export class Hafif {
  constructor(O) {
    this.O = O; const q = this.q = O.K.kalite; this.n = 0; this.t = 0; this.L = []; const uz = { k: [55, 80, 110][q], a: [110, 150, 200][q], d: [150, 200, 270][q] };
    O.W.root.traverse(m => { const mt = m.userData.mat; if (!mt || !m.isMesh || !m.visible) return; let v = m; while (v) { if (v === O.W.ormanG) return; v = v.parent; } const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const s = g.boundingSphere; if (s.radius > 60) return; const c = s.center.clone().applyMatrix4(m.matrixWorld); this.L.push({ m, x: c.x, z: c.z, r: s.radius, u: KUCUK.has(mt) ? uz.k : AGAC.has(mt) ? uz.a : uz.d }); });
    this.gol = O.R.shadowMap.enabled ? [9, 3, 2][q] : 0; if (this.gol) { O.R.shadowMap.autoUpdate = false; O.R.shadowMap.needsUpdate = true; }
  }
  // iki ışık düzeni de açılışta hazırlanır, gece başlayınca takılma olmaz
  hazirla() { const O = this.O; O.W.root.updateMatrixWorld(true); for (const v of [true, false]) { this.isik(v); O.R.compile(O.sc, O.cam); } }
  isik(v) { if (this.iv === v) return; this.iv = v; const G = this.O.gece; for (const q of G.pl) q.l.visible = v; G.sp.visible = v; }
  update(dt) {
    const O = this.O; this.isik(O.sky.cur.night > .02); if (this.gol && ++this.n % this.gol === 0) O.R.shadowMap.needsUpdate = true;
    if ((this.t -= dt) > 0) return; this.t = .3; const c = O.cam.position, k = O.p.y > 8 ? 1.3 : 1; for (const e of this.L) { const d = Math.hypot(e.x - c.x, e.z - c.z) - e.r; e.m.visible = d < e.u * k + (e.m.visible ? 6 : 0); }
  }
}
