// Sırt roketi: istediğin yerden havalan, çatılara kon, ormana uç
import { yeniKara, dagY, DG, ZIRVE } from './yerler.js';
import * as T from './three.module.min.js';
import { clamp, lerp, angDiff, G, Batch } from './temel.js';
import { S, jet } from './ses.js';
import { isleD } from './dunya.js';
import { ormanD, kopruda } from './orman.js';
import { adaD, iskelede } from './ada.js';
import * as A from './ui.js';

// eğri boyunca yassı şerit
function serit(e, en, kal, renk) {
  const n = 44, P = [], C = [], I = [], c = new T.Color(renk), L = e.getPoints(n), t = new T.Vector3(), d = new T.Vector3(), y = new T.Vector3(), m = new T.Vector3(L[0].x * .4, 0, -.02);
  L.forEach((p, i) => { t.copy(L[Math.min(n, i + 1)]).sub(L[Math.max(0, i - 1)]).normalize(); d.set(p.x - m.x, p.y > .1 ? p.y : 0, p.z - m.z); d.addScaledVector(t, -d.dot(t)).normalize(); y.crossVectors(t, d); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(p.x + y.x * a * en + d.x * b * kal, p.y + y.y * a * en + d.y * b * kal, p.z + y.z * a * en + d.z * b * kal); C.push(c.r, c.g, c.b); } });
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4; I.push(a, b, a + 4, b, b + 4, a + 4); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
export class Roket {
  constructor(O) {
    this.O = O; this.acik = false; if (this.ejder) { this.ejder = 0; this.m.visible = true; const E = O.dag.ej; E.ucus = 0; E.g.position.set(DG.x + ZIRVE[0], O.dag.zy, DG.z + ZIRVE[1] + 4.4); E.g.rotation.set(0, Math.PI, 0); } this.turbo = false; this.yu = 0; const b = new Batch(), Z = -.215, Y = -.06;
    for (const x of [-.105, .105]) { b.add(G.cyl(14, 1), x, Y, Z, .088, .44, .088, '#e8432b'); b.sph(x, Y + .22, Z, .088, .085, .088, '#ffc43d', 12, 8); b.add(G.cyl(14, 1), x, Y + .12, Z, .093, .035, .093, '#ffe9c2'); b.add(G.cyl(14, 1), x, Y - .13, Z, .093, .035, .093, '#ffe9c2'); b.add(G.cyl(12, .7), x, Y - .27, Z, .078, .1, .078, '#39424f'); }
    b.box(0, Y - .17, Z + .055, .27, .34, .045, '#39424f'); // sırt plakası gövdeye yaslanır
    // omuz askıları: plakanın üstünden omuza, göğse, koltuk altından tekrar plakaya
    const kay = [b.geo()]; for (const s of [-1, 1]) { const e = new T.CatmullRomCurve3([[.1, .1, -.17], [.108, .185, -.1], [.112, .212, -.02], [.112, .185, .07], [.112, .09, .135], [.118, -.04, .145], [.14, -.15, .115], [.178, -.2, .03], [.165, -.2, -.07], [.11, -.17, -.17]].map(([x, y, z]) => new T.Vector3(x * s, y, z))); kay.push(serit(e, .024, .011, '#2b3442')); }
    const t = new Batch(); t.box(0, .02, .148, .22, .032, .018, '#2b3442'); t.box(0, .012, .157, .05, .048, .016, '#ffc43d'); kay.push(t.geo());
    this.m = new T.Group(); const mt = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); for (const g of kay) { const m = new T.Mesh(g, mt); m.castShadow = true; this.m.add(m); }
    this.al = [-.105, .105].map(x => { const m = new T.Mesh(new T.ConeGeometry(.075, .66, 10), new T.MeshBasicMaterial({ color: '#ffb52e', transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false })); m.position.set(x, Y - .62, Z); m.rotation.x = Math.PI; m.visible = false; this.m.add(m); return m; }); this.tak();
  }
  tak() { this.O.ben.sirt(this.m); }
  kalk() { const O = this.O, p = O.p; if (O.kilit || O.gorevde || p.mode !== 'yaya' || this.acik || O.ev.ic || p.y < -20 && !O.uzay.yer) return; O.silah.cek(false); O.ekstra.gozAc(false); this.acik = true; this.yu = 0; p.vy = 7; p.yer = false; O.ben.pose = this.ejder ? 'drive' : 'fly'; if (this.ejder) { this.m.visible = false; S.kukre(1); O.dag.ej.uyku = 0; } O.ben.play('Idle_Neutral', .15); S.whoosh(); this.hed = p.y + 6; this.in = false; if (!O.K.uctu) { O.K.uctu = 1; O.kaydet(); A.ipucu('Yukarı ve aşağı oka basılı tut, soldan yön ver'); setTimeout(() => A.ipucu(''), 6000); } }
  dur() { if (!this.acik) return; const O = this.O; this.acik = false; this.turbo = false; this.yu = 0; this.al.forEach(m => { m.visible = false; }); if (O.ben.pose === 'fly' || O.ben.pose === 'drive') O.ben.pose = null; O.ben.g.rotation.set(0, O.p.a, 0); O.p.v = Math.min(O.p.v, 5); }
  fizik(dt, jx, jy, m) {
    const O = this.O, p = O.p, W = O.W, B = O.ben; if (O.gorevde || O.kilit && !O.durdu) return this.dur(); const ta = Math.atan2(-jx, -jy) + O.yaw, k = O.tus, d0 = p.a; if (m > .05) p.a += angDiff(p.a, ta) * (1 - Math.exp(-dt * 4.5)); p.v = lerp(p.v, m > .05 ? (this.turbo ? 38 : 17) * m : 0, 1 - Math.exp(-dt * (this.turbo ? 1.8 : 2.2))); p.x += Math.sin(p.a) * p.v * dt; p.z += Math.cos(p.a) * p.v * dt;
    let y = this.yu || (k.Space ? 1 : k.ShiftLeft ? -1 : 0); if (y) { this.hed = null; this.in = y < 0; } let vh = y * (this.turbo ? 16 : 9); if (this.hed !== null && this.hed !== undefined) { vh = clamp((this.hed - p.y) * 2.4, 0, 7); if (p.y > this.hed - .25) this.hed = null; } if (p.y > (O.uzay?.yer ? -355 : 66)) vh = Math.min(vh, 0); p.vy = lerp(p.vy, vh, 1 - Math.exp(-dt * 5)); p.y += p.vy * dt; const su = p.y > -20 && !yeniKara(p.x, p.z) && isleD(p.x, p.z) > 1 && ormanD(p.x, p.z) > 1 && adaD(p.x, p.z) > .97 && !iskelede(p.x, p.z) && !kopruda(p.x, p.z) && !(p.x > 126 && Math.abs(p.z - 8) < 2.6); W.push(p, .4, su ? Math.max(p.y, 2.5) : p.y); const f = W.floorAt(p.x, p.z, p.y + .3);
    if (su) { if (p.y < 1.6) { p.y = 1.6; p.vy = Math.max(0, p.vy); if (y < 0 && !(this.sut > O.time)) { this.sut = O.time + 3; A.ucan('Denize inemezsin', 'no', 'Karaya doğru uç'); } } } else if (p.y <= f + .06 && p.vy <= .2) { p.y = f; p.vy = 0; p.yer = true; S.land(); this.dur(); O.silah.duman(p.x, f + .2, p.z, '#efe5d2', 1.4); return; }
    const don = clamp(angDiff(d0, p.a) / Math.max(dt, .001), -2.5, 2.5); this.yt = lerp(this.yt || 0, don * -.16, 1 - Math.exp(-dt * 5)); B.g.position.set(p.x, p.y + Math.sin(O.time * 2.6) * .07, p.z); B.g.rotation.set(Math.min(p.v * .026, .95), p.a, this.yt, 'YXZ'); if (this.ejder) { const E = O.dag.ej; E.ucus = lerp(E.ucus, 1, 1 - Math.exp(-dt * 4)); E.hiz = this.turbo ? 1.7 : y > 0 ? 1.4 : 1; E.g.visible = true; E.g.position.set(p.x, p.y - 2.1, p.z); E.g.rotation.set(Math.min(p.v * .008, .3), p.a, this.yt * 1.6, 'YXZ'); B.g.position.y = p.y + .2 + E.in.position.y; B.g.rotation.set(Math.min(p.v * .008, .3), p.a, this.yt * 1.6, 'YXZ'); if ((this.kn = (this.kn || 0) - dt * E.hiz) < 0) { this.kn = 1.16; S.esinti(); } } else jet(this.turbo ? 1 : y > 0 ? .7 : .45); this.al.forEach(q => { q.visible = !this.ejder; q.material.color.set(this.turbo ? '#7fd4ff' : '#ffb52e'); q.scale.y = (this.turbo ? 2.3 : y > 0 ? 1.5 : .8) + Math.random() * .6; }); this.yol = (this.yol || 0) + p.v * dt; if (this.yol > 100) { this.yol -= 100; O.olay('ucus'); }
  }
  dugmeler() { return [{ id: 'turbo' + this.turbo, ik: 'turbo', cls: this.turbo ? 'yanik' : '', f: () => { this.turbo = !this.turbo; S.whoosh(); } }, { id: 'asa', ik: 'asagi', bas: v => { this.yu = v ? -1 : 0; } }, { id: 'yuk', ik: 'yukari', bas: v => { this.yu = v ? 1 : 0; } }]; }
}
