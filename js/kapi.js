// Yeni bölgelerin kasabadaki kapıları: gemi, mağaza ve benzeri yerlere giriş ve çıkış
import { S, say } from './ses.js';
import * as A from './ui.js';
import { hangi, yuk, GZ } from './yerler.js';
import { YL, BOLGE, BSIRA, KAPIY } from './yeniler.js';

export class Kapilar {
  constructor(O) {
    this.O = O; const W = O.W; for (const b of YL) for (const k in b.dunyaYer || {}) { const [ad, x, z, a, r] = b.dunyaYer[k], f = r === 0 ? { x, z } : W.free(x, z, r || 1.2, false); W.place(k, ad, f.x, f.z, a); const y = yuk(f.x, f.z); if (y) W.places[k].y = y; } this.L = BSIRA.map(k => { const b = BOLGE[k], d = b.kapi, f = d.sabit ? d : W.free(d.x, d.z, d.r || 3, !!d.kum), m = KAPIY[k](O), y = yuk(f.x, f.z); m.position.set(f.x, y, f.z); m.rotation.y = d.a; O.sc.add(m); m.visible = false; const gx = f.x + Math.sin(d.a) * (d.on || 3), gz = f.z + Math.cos(d.a) * (d.on || 3), ps = (d.post || []).map(([x, z, r, h]) => { const c = Math.cos(d.a), s = Math.sin(d.a), X = f.x + x * c + z * s, Z = f.z - x * s + z * c; return W.reg({ c: 1, x: X, z: Z, r, h: y + h, y0: y - 2 }, X - r, X + r, Z - r, Z + r); }); if (d.kutu) ps.push(W.solid(f.x, f.z, d.kutu[0], d.kutu[1], y + d.kutu[2], y - 2)); W.place(d.yer, d.en, gx, gz, d.a); if (y) W.places[d.yer].y = y; O.etiket(d.en, () => O.gorevde || O.uzay.yer || O.p.y < -20 || !m.visible ? null : [f.x, y + (d.yaz || 6), f.z, 46]); return { k, b, d, m, ps, x: f.x, z: f.z, gx, gz, C: [GZ[k].x + b.cikis[0], GZ[k].z + b.cikis[1]] }; });
  }
  bul(k) { return this.L.find(q => q.k === k); }
  acik(k) { const O = this.O, g = O.siradaki(), y = g && O.W.places[g.yer]; return !!O.K.gorev[BOLGE[k].acik] || !!y && y.x > 800 && hangi(y.x, y.z) === k; }
  giris(k) { const q = this.bul(k); return [q.gx, q.gz]; } cikis(k) { return this.bul(k).C; }
  gec(q) { const O = this.O, e = O.uzay.yer === q.k; S.sihir(); O.magara.perde(() => { if (e) O.isinla(q.gx, q.gz, q.d.a); else { const g = q.b.gel; O.isinla(GZ[q.k].x + g[0], GZ[q.k].z + g[1], g[2]); } const t = e ? q.d.donus : q.b.hosgeldin; A.ucan(t[0], '', t[1]); if (!e) say(t[0]); O.akis(); }); }
  update(dt) { const O = this.O, p = O.p; for (const q of this.L) { const v = (O.K.acik || 1) >= q.b.n && !O.uzay.yer && O.W.root.visible && Math.hypot(q.x - p.x, q.z - p.z) < 230; q.m.visible = v; q.ps.forEach(c => { c.off = !((O.K.acik || 1) >= q.b.n); }); if (v) q.m.don?.(O.time, dt); } }
  eylem() { const O = this.O, p = O.p; for (const q of this.L) { if (O.uzay.yer === q.k) { if (Math.hypot(p.x - q.C[0], p.z - q.C[1]) < 3) return { id: 'kc' + q.k, ik: 'in', yazi: q.b.cikYazi, f: () => this.gec(q) }; } else if (q.m.visible && Math.hypot(p.x - q.gx, p.z - q.gz) < 4) return { id: 'kg' + q.k, ik: 'in', yazi: q.d.yazi, f: () => this.acik(q.k) ? this.gec(q) : (S.no(), A.ucan(q.d.kapali[0], '', q.d.kapali[1])) }; } return null; }
}
