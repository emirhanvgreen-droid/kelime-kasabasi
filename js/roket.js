// Sırt roketi: istediğin yerden havalan, çatılara kon, ormana uç
import * as T from './three.module.min.js';
import { clamp, lerp, angDiff, G, Batch } from './temel.js';
import { S, jet } from './ses.js';
import { isleD } from './dunya.js';
import { ormanD, kopruda } from './orman.js';
import * as A from './ui.js';

export class Roket {
  constructor(O) {
    this.O = O; this.acik = false; this.turbo = false; this.yu = 0; const b = new Batch(); for (const x of [-.13, .13]) { b.add(G.cyl(12, 1), x, 0, 0, .1, .46, .1, '#e8432b'); b.sph(x, .24, 0, .1, .09, .1, '#ffc43d', 10, 7); b.add(G.cyl(10, .7), x, -.27, 0, .085, .1, .085, '#39424f'); b.box(x, .02, -.095, .06, .14, .02, '#ffe9c2'); } b.box(0, -.12, .02, .12, .24, .12, '#39424f'); this.m = new T.Mesh(b.geo(), new T.MeshLambertMaterial({ vertexColors: true })); this.m.castShadow = true; this.m.position.set(0, 1.3, -.24);
    this.al = [-.13, .13].map(x => { const m = new T.Mesh(new T.ConeGeometry(.09, .7, 10), new T.MeshBasicMaterial({ color: '#ffb52e', transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false })); m.position.set(x, .72, -.24); m.rotation.x = Math.PI; m.visible = false; return m; }); this.tak();
  }
  tak() { this.O.ben.g.add(this.m, ...this.al); }
  kalk() { const O = this.O, p = O.p; if (O.kilit || O.gorevde || p.mode !== 'yaya' || this.acik) return; O.silah.cek(false); O.ekstra.gozAc(false); this.acik = true; this.yu = 0; p.vy = 7; p.yer = false; O.ben.pose = 'fly'; O.ben.play('Idle_Neutral', .15); S.whoosh(); this.hed = p.y + 6; this.in = false; if (!O.K.uctu) { O.K.uctu = 1; O.kaydet(); A.ipucu('Yukarı ve aşağı oka basılı tut, soldan yön ver'); setTimeout(() => A.ipucu(''), 6000); } }
  dur() { if (!this.acik) return; const O = this.O; this.acik = false; this.turbo = false; this.yu = 0; this.al.forEach(m => { m.visible = false; }); if (O.ben.pose === 'fly') O.ben.pose = null; O.ben.g.rotation.set(0, O.p.a, 0); O.p.v = Math.min(O.p.v, 5); }
  fizik(dt, jx, jy, m) {
    const O = this.O, p = O.p, W = O.W, B = O.ben; if (O.gorevde || O.kilit && !O.durdu) return this.dur(); const ta = Math.atan2(-jx, -jy) + O.yaw, k = O.tus, d0 = p.a; if (m > .05) p.a += angDiff(p.a, ta) * (1 - Math.exp(-dt * 4.5)); p.v = lerp(p.v, m > .05 ? (this.turbo ? 38 : 17) * m : 0, 1 - Math.exp(-dt * (this.turbo ? 1.8 : 2.2))); p.x += Math.sin(p.a) * p.v * dt; p.z += Math.cos(p.a) * p.v * dt;
    let y = this.yu || (k.Space ? 1 : k.ShiftLeft ? -1 : 0); if (y) { this.hed = null; this.in = y < 0; } let vh = y * (this.turbo ? 16 : 9); if (this.hed !== null && this.hed !== undefined) { vh = clamp((this.hed - p.y) * 2.4, 0, 7); if (p.y > this.hed - .25) this.hed = null; } if (p.y > 52) vh = Math.min(vh, 0); p.vy = lerp(p.vy, vh, 1 - Math.exp(-dt * 5)); p.y += p.vy * dt; const su = isleD(p.x, p.z) > 1 && ormanD(p.x, p.z) > 1 && !kopruda(p.x, p.z) && !(p.x > 126 && Math.abs(p.z - 8) < 2.6); W.push(p, .4, su ? Math.max(p.y, 2.5) : p.y); const f = W.floorAt(p.x, p.z, p.y + .3);
    if (su) { if (p.y < 1.6) { p.y = 1.6; p.vy = Math.max(0, p.vy); if (y < 0 && !(this.sut > O.time)) { this.sut = O.time + 3; A.ucan('Denize inemezsin', 'no', 'Karaya doğru uç'); } } } else if (p.y <= f + .06 && p.vy <= .2) { p.y = f; p.vy = 0; p.yer = true; S.land(); this.dur(); O.silah.duman(p.x, f + .2, p.z, '#efe5d2', 1.4); return; }
    const don = clamp(angDiff(d0, p.a) / Math.max(dt, .001), -2.5, 2.5); this.yt = lerp(this.yt || 0, don * -.16, 1 - Math.exp(-dt * 5)); B.g.position.set(p.x, p.y + Math.sin(O.time * 2.6) * .07, p.z); B.g.rotation.set(Math.min(p.v * .026, .95), p.a, this.yt, 'YXZ'); jet(this.turbo ? 1.6 : 1); this.al.forEach(q => { q.visible = true; q.material.color.set(this.turbo ? '#7fd4ff' : '#ffb52e'); q.scale.y = (this.turbo ? 2.3 : y > 0 ? 1.5 : .8) + Math.random() * .6; }); this.yol = (this.yol || 0) + p.v * dt; if (this.yol > 100) { this.yol -= 100; O.olay('ucus'); }
  }
  dugmeler() { return [{ id: 'turbo' + this.turbo, ik: 'turbo', cls: this.turbo ? 'yanik' : '', f: () => { this.turbo = !this.turbo; S.whoosh(); } }, { id: 'yuk', ik: 'yukari', bas: v => { this.yu = v ? 1 : 0; } }, { id: 'asa', ik: 'asagi', bas: v => { this.yu = v ? -1 : 0; } }]; }
}
