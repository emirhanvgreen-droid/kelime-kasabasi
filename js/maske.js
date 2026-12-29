// Sihirli maske: hayvana dönüş ve onun gücünü kullan. Kumsaldaki çadırdan Gece Sirki'ne geçiş, sirkin gezilebilen oyuncakları ve kayıp gülüş kavanozları
import * as T from './three.module.min.js';
import { clamp, lerp, TAU, G, Batch, angDiff } from './temel.js';
import { model } from './paket.js';
import { S, say } from './ses.js';
import * as A from './ui.js';
import { emoji, sac } from './oyun4.js';
import { yuk, GZ } from './yerler.js';
import { kumCadiri, rayYer, RAYL } from './sirk.js';

const { $ } = A, PI = Math.PI, C = GZ.sirkg, MB = (f, o) => { const b = new Batch(); f(b); const m = new T.Mesh(b.geo(), new T.MeshLambertMaterial({ vertexColors: true, ...o })); m.castShadow = true; return m; };
export const HAY = {
  lion: { en: 'You are a lion!', tr: 'Aslan oldun! Çok hızlı koş, tuşa basıp kükre', em: '🦁', s: 1.02, hiz: 1.7, zip: 1.12, cek: 1, ek: ['Kükre', 'kukre'] },
  bunny: { en: 'You are a rabbit!', tr: 'Tavşan oldun! Zıpla tuşuyla çok yükseğe zıpla', em: '🐰', s: .92, hiz: 1.15, zip: 2.1, cek: 1 },
  monkey: { en: 'You are a monkey!', tr: 'Maymun oldun! Duvara doğru yürü, tırman', em: '🐵', s: .95, hiz: 1.05, zip: 1.25, cek: 1, tirman: 1 },
  parrot: { en: 'You are a parrot!', tr: 'Papağan oldun! Zıpla tuşuna bastıkça uçarsın', em: '🦜', s: .95, hiz: 1.15, zip: 1.05, cek: .4, uc: 1 },
  penguin: { en: 'You are a penguin!', tr: 'Penguen oldun! Denizin üstünde yürü, tuşla kay', em: '🐧', s: .95, hiz: 1, zip: .9, cek: 1, su: 1, ek: ['Kay', 'kay'] },
};
export const HSIRA = ['lion', 'bunny', 'monkey', 'parrot', 'penguin'];
// papağan ve penguen sirkte bulunur
const BEK = [['parrot', -31, -21, 'Hello! Do you want to fly?', 'Merhaba! Uçmak ister misin?'], ['penguin', 10, -25, 'Hello! Can you walk on water?', 'Merhaba! Suyun üstünde yürüyebilir misin?']];
// kayıp gülüşler: çatılarda ve yüksek yerlerde duran kavanozlar
export const KAVANOZ = [[-14.5, -13.5], [-30, -13.5], [-63, -13.5], [16, -44.5], [0, -286], [18, -373.4], [-20, -313.5], [16, -341], [-96, 168], [1246.6, 3009], [1180, 3038], [1227, 2965.3]];
const CUMLE = [['I can smile again!', 'Yeniden gülümseyebiliyorum!'], ['My smile is back!', 'Gülüşüm geri geldi!'], ['I feel happy now!', 'Şimdi mutlu hissediyorum!'], ['Thank you, brave friend!', 'Teşekkürler cesur arkadaş!'], ['Ha ha! I am laughing!', 'Ha ha! Gülüyorum!'], ['Life is good again!', 'Hayat yeniden güzel!']];

export class Maske {
  constructor(O) {
    this.O = O; this.k = null; this.oyun = null; this.t = 0; this.m = {}; const d = this.d = document.createElement('div'); d.id = 'msk'; d.className = 'gizli'; d.innerHTML = `<button class="b" aria-label="Maske">${A.ik('maske')}<em></em></button><div class="l"></div>`; $('#hud').append(d); A.basili(d.querySelector('.b'), { f: () => this.menu() }); this.l = d.querySelector('.l');
    const c4 = this.kc = kumCadiri(), W = O.W, f = W.free(107, -24, 5, true); this.K4 = [f.x, f.z]; c4.position.set(f.x, 0, f.z); c4.rotation.y = -PI / 2; O.sc.add(c4); this.kp = W.reg({ c: 1, x: f.x, z: f.z, r: 3.5, h: 6, y0: -1 }, f.x - 3.6, f.x + 3.6, f.z - 3.6, f.z + 3.6); W.place('sirk0', 'The striped tent', f.x - 6, f.z, -PI / 2);
    this.CK = [C.x, C.z - 49]; O.etiket('Night Circus', () => O.gorevde || O.uzay.yer || O.p.y < -20 || !this.kc.visible ? null : [f.x, 7.4, f.z, 40]);
    this.hy = BEK.map(([k, x, z, en, tr]) => { const g = new T.Group(); g.add(MB(b => b.cyl(0, 0, 0, .95, .28, '#a8265a', 20).cyl(0, .28, 0, .88, .06, '#ffcf2e', 20))); const m = model('animal-' + k, { s: .95, noglow: 1 }); m.position.y = .34; g.add(m); g.position.set(C.x + x, yuk(C.x + x, C.z + z), C.z + z); g.visible = false; O.sc.add(g); return { k, x: C.x + x, z: C.z + z, en, tr, g, m }; });
    this.hy.forEach(q => O.etiket('Try the mask!', () => q.g.visible && !this.biliyor(q.k) ? [q.x, q.g.position.y + 2.7, q.z, 30] : null));
    this.kv = KAVANOZ.map(([x, z], i) => { const g = new T.Group(), c = new T.Mesh(new T.CylinderGeometry(.34, .34, .72, 16), new T.MeshLambertMaterial({ color: '#cfeaff', transparent: true, opacity: .38, depthWrite: false })); c.position.y = .4; const y = emoji('😊', .52); y.position.y = .42; const l = new T.Sprite(new T.SpriteMaterial({ map: W.glowTex, color: '#ffe08a', transparent: true, blending: T.AdditiveBlending, depthWrite: false })); l.scale.setScalar(2.2); l.position.y = .3; g.add(MB(b => b.cyl(0, .76, 0, .27, .14, '#b5753e', 14).cyl(0, 0, 0, .36, .06, '#ffcf2e', 16)), y, c, l); g.visible = false; O.sc.add(g); return { i, x, z, g, y, l }; });
  }
  var_() { return !!this.O.K.gorev.maske; } biliyor(k) { return HSIRA.indexOf(k) < 3 || !!this.O.K.maske?.[k]; } bul(q) { return !!this.O.K.gulus?.[q.i]; }
  sirkAcik() { const O = this.O, g = O.siradaki(), y = g && O.W.places[g.yer]; return !!O.K.gorev.maske || !!y && y.z > 2700 && y.x > 800; }
  // yürüyüşe karışan ölçüler
  get f() { return this.k ? HAY[this.k] : BOS; }
  serbest() { const O = this.O; return !O.gorevde && !O.kilit && !O.girista && this.var_() && O.p.mode === 'yaya' && !O.silah.elde && !O.ev.ic && !O.roket.acik && !O.magara.ic && !this.bi; }
  menu(ac = !this.acik) { this.acik = ac; S.tap(); if (ac) { this.l.innerHTML = ''; const L = (this.oyun?.L || HSIRA.filter(k => this.biliyor(k))); for (const k of L) { const b = document.createElement('button'); b.innerHTML = `<em>${HAY[k].em}</em>`; b.setAttribute('aria-label', HAY[k].tr); b.className = k === this.k ? 'on' : ''; A.basili(b, { f: () => { this.menu(false); this.tak(k === this.k ? null : k); } }); this.l.append(b); } if (this.k) { const b = document.createElement('button'); b.className = 'x'; b.innerHTML = A.ik('kapat'); b.setAttribute('aria-label', 'Maskeyi çıkar'); A.basili(b, { f: () => { this.menu(false); this.tak(null); } }); this.l.append(b); } } this.d.classList.toggle('ac', ac); }
  tak(k, sus) {
    const O = this.O, p = O.p; if (k === this.k) return; if (this.g) { this.g.removeFromParent(); this.g = null; } if (O.ben?.in) O.ben.in.visible = true; const e = this.k; this.k = k; O.W.suda = !!(k && HAY[k].su); this.kay = 0; if (e && HAY[e].su && p.y > -20 && !O.W.kara(p.x, p.z) && O.W.push({ x: p.x, z: p.z }, .4, 0) > .04) { const f = O.W.free(p.x * .97, p.z * .97, .5, false); O.isinla(f.x, f.z, p.a); }
    const b = this.d.querySelector('.b em'); b.textContent = k ? HAY[k].em : ''; this.d.classList.toggle('dolu', !!k); if (k) { this.g = new T.Group(); const m = this.m[k] ||= model('animal-' + k, { s: HAY[k].s, noglow: 1 }); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); this.g.add(m); this.gm = m; O.ben.g.add(this.g); O.ben.in.visible = false; } if (sus) return; S.maske?.(); O.silah.duman(p.x, p.y + .8, p.z, k ? '#ffd84a' : '#d9c8ff', 1.6); if (k && !this.oyun) { A.ucan(HAY[k].en, '', HAY[k].tr); say(HAY[k].en); }
  }
  // yürüyüşte her adım: tırmanma ve süzülme
  adim(dt, m) {
    const O = this.O, p = O.p, h = this.f; if (!this.k) return; this.tr = 0; if (h.tirman && m > .3) { const fx = p.x + Math.sin(p.a) * .55, fz = p.z + Math.cos(p.a) * .55; for (const o of O.W.near(fx, fz, .6)) { if (o.off || p.y > o.h - (o.c ? .7 : .1) || p.y + 1.6 < o.y0) continue; const ic = o.c ? Math.hypot(fx - o.x, fz - o.z) < o.r + .25 : fx > o.x0 - .25 && fx < o.x1 + .25 && fz > o.z0 - .25 && fz < o.z1 + .25; if (ic) { this.tr = 1; break; } } if (this.tr) { p.vy = 4.6; p.yer = false; } }
    if (h.uc) { const z = O.W.ozel?.zemin ? O.W.ozel.zemin(p.x, p.z, p.y) : yuk(p.x, p.z); if (p.vy < -2.4) p.vy = -2.4; if (p.y > z + 24 && p.vy > 0) p.vy = 0; } if (this.kay > 0) this.kay -= dt;
  }
  get hiz() { const p = this.O.p; return this.f.hiz * (this.f.uc && !p.yer ? 1.55 : 1) * (this.kay > 0 ? 2.1 : 1); }
  zipla() { const p = this.O.p; if (this.f.uc && !p.yer) { p.vy = 5.6; this.kn = 1; S.kanat?.(); return 1; } return 0; }
  ozel() { const O = this.O, p = O.p; if (this.k === 'lion') { S.kukre?.(); O.kamSars = .25; this.ku = .7; this.oyun?.kukre?.(); if (!O.gorevde) { let n = 0; for (const id in O.kisiler) { const k = O.kisiler[id]; if (!k.g.visible || Math.hypot(k.x - p.x, k.z - p.z) > 13) continue; k.once?.('Wave'); if (n++ < 3) sac(O, ['😮', '😱', '👏'][n % 3], k.x, (k.y || 0) + k.h + .3, k.z, 2, .8); } } } else if (this.k === 'penguin' && p.yer) { this.kay = 1.3; S.kay?.(); this.oyun?.kay?.(); } }
  dugmeler() { const h = this.f; return h.ek ? [{ id: 'msk_' + h.ek[1], ik: h.ek[1], yazi: '', f: () => this.ozel() }] : []; }
  gorev(L, o = {}) { this.oyun = { L, ...o }; this.menu0(); this.O.at(() => { this.oyun = null; this.tak(null, 1); this.menu0(); }); return this; } menu0() { this.acik = false; this.d.classList.remove('ac'); }

  // ------------------------------------------------ sirkteki binilecek şeyler
  bin(t) { const O = this.O, p = O.p, u = O.uzay.g.sirkg.userData; if (this.k) this.tak(null, 1); this.bi = { t, s: 0, u }; O.zaman.B.length = 0; p.mode = 'ray'; p.v = 0; O.dokun = () => {}; O.arabaYok = O.kisitli = true; O.kamN = 1; O.kamK = .3; if (t === 'dolap') this.bi.i = u.kabin.map((m, i) => [m.position.y, i]).sort((a, b) => a[0] - b[0])[0][1]; if (t === 'at') this.bi.i = u.at.map((m, i) => [Math.hypot(C.x + m.position.x - p.x, C.z + m.position.z - p.z), i]).sort((a, b) => a[0] - b[0])[0][1]; if (t === 'tren') { u.bin = 1; u.ts = 4; u.tv = 0; u.trenKoy(4); S.trenZil?.(); } O.yaw = t === 'dolap' ? PI / 2 : t === 'at' ? u.at[this.bi.i].rotation.y + PI / 2 - .5 : O.yaw; O.pitch = t === 'dolap' ? .22 : .3; O.kam = () => { const q = this.kn3 || [p.x, p.y + 1.4, p.z], cp = Math.cos(O.pitch), D = (t === 'dolap' ? 1.5 : t === 'tren' ? 5.4 : 5.6) * (O.EK.h > O.EK.w ? 1.25 : 1); return [q[0] - Math.sin(O.yaw) * cp * D, q[1] + Math.sin(O.pitch) * D + .5, q[2] - Math.cos(O.yaw) * cp * D, q[0], q[1] + .2, q[2]]; }; O.eylemF = () => this.bi ? { id: 'inb', ik: 'in', yazi: 'İn', f: () => this.inB() } : null; const e = { dolap: ['What a view!', 'Ne manzara!'], at: ['Round and round!', 'Döne döne!'], tren: ['Hold on tight!', 'Sıkı tutun!'] }[t]; A.ucan(e[0], '', e[1]); say(e[0]); (O.K.bindi ||= {})[t] = 1; O.kaydet(); O.ekstra?.rozetBak?.(); }
  inB() { const O = this.O, p = O.p, b = this.bi; if (!b) return; this.bi = null; this.kn3 = null; O.eylemF = null; O.dokun = null; O.arabaYok = O.kisitli = false; p.mode = 'yaya'; O.ben.pose = null; O.ben.g.rotation.set(0, 0, 0); if (b.t === 'tren') { b.u.bin = 0; b.u.ts = 4; b.u.tv = 0; b.u.bk = 9; b.u.trenKoy(4); } const y = O.W.places[{ dolap: 'dolap7', at: 'atlik7', tren: 'hizli7' }[b.t]]; O.isinla(y.x, y.z, y.a); }
  binis(dt) {
    const O = this.O, p = O.p, b = this.bi, u = b.u, B = O.ben; b.s += dt; let x, y, z, a, e = 0; if (O.gorevde || O.uzay.yer !== 'sirkg') return this.inB(); if (b.t === 'dolap') { const m = u.kabin[b.i].position; x = m.x; y = m.y - 1.98; z = m.z; a = PI / 2; if (b.s > TAU / .16) return this.inB(); } else if (b.t === 'at') { const m = u.at[b.i]; x = m.position.x; y = m.position.y + .72; z = m.position.z; a = m.rotation.y; O.yaw += dt * .42; if (b.s > 34) return this.inB(); } else { const q0 = rayYer(u.ts); u.tv = lerp(u.tv, clamp(8 + (19 - q0.y) * .95, 7, 27), dt * 1.5); u.ts += u.tv * dt; u.trenKoy(u.ts); const q = rayYer(u.ts); x = q.x; y = q.y + .35; z = q.z; a = q.a; e = q.e; O.yaw += angDiff(O.yaw, a) * (1 - Math.exp(-dt * 3)); O.pitch = lerp(O.pitch, .26 - e * -.35, dt * 3); if ((b.r = (b.r || 0) - dt) < 0) { b.r = .22; S.ray?.(u.tv / 27); } if (u.ts > RAYL + 3) return this.inB(); }
    Object.assign(p, { x: C.x + x, y: C.y + y, z: C.z + z, a, v: 0, vy: 0 }); B.pose = b.t === 'tren' && u.tv > 17 ? 'cheer' : 'sit'; B.g.position.set(p.x, p.y - .1, p.z); B.g.rotation.set(e, a, 0, 'YXZ'); this.kn3 = [p.x, p.y + 1.1, p.z];
  }
  gec() { const O = this.O, e = O.uzay.yer === 'sirkg'; S.sihir(); O.magara.perde(() => { if (e) { const y = O.W.places.sirk0; O.isinla(y.x, y.z, -PI / 2); } else O.isinla(C.x, C.z - 35, 0); A.ucan(e ? 'Back to the beach' : 'Welcome to the Night Circus!', '', e ? 'Kumsala döndün' : 'Gece Sirki\'ne hoş geldin!'); if (!e) say('Welcome to the Night Circus!'); O.akis(); }); }

  update(dt) {
    const O = this.O, p = O.p, sr = this.serbest(), T0 = O.time; if (this.bi && !O.durdu) this.binis(dt); if (this.k && !this.oyun && !sr && !O.zaman.geri && !O.durdu) this.tak(null, 1); this.d.classList.toggle('gizli', !(this.oyun && !this.oyun.gizli || sr)); if (this.acik && !sr && !this.oyun) this.menu0();
    if (this.k && this.g && !O.durdu) {
      if (this.g.parent !== O.ben.g) { O.ben.g.add(this.g); } O.ben.in.visible = false; const v = p.v, h = p.yer && v > .4, m = this.gm; this.t += dt * (h ? 5 + v * .75 : 2); const s = Math.sin(this.t); let y = 0, rx = 0, rz = 0; this.ku = Math.max(0, (this.ku || 0) - dt); this.kn = Math.max(0, (this.kn || 0) - dt * 3); if (this.k === 'bunny') { y = h ? Math.abs(s) * .42 : 0; rx = h ? -Math.cos(this.t) * .22 : 0; } else if (this.k === 'lion') { y = h ? Math.abs(s) * .16 : 0; rx = (h ? s * .13 : 0) - this.ku * .5; } else if (this.k === 'monkey') { y = h ? Math.abs(s) * .2 : 0; rz = h ? s * .13 : 0; if (this.tr) { rx = -1.25; rz = Math.sin(T0 * 11) * .22; y = .3; } } else if (this.k === 'parrot') { y = h ? Math.abs(s) * .14 : 0; rx = p.yer ? 0 : .32 - this.kn * .5; rz = p.yer ? 0 : Math.sin(T0 * 9) * (.08 + this.kn * .2); } else { rz = h ? s * .2 : 0; if (this.kay > 0) { rx = 1.35; rz = 0; y = .42; } } if (!p.yer && this.k !== 'parrot' && !this.tr) rx = clamp(-p.vy * .05, -.5, .5);
      m.position.y = lerp(m.position.y, y, .5); m.rotation.x = lerp(m.rotation.x, rx, .3); m.rotation.z = lerp(m.rotation.z, rz, .4); const q = this.ku > 0 ? 1 + Math.sin(this.ku * 22) * .06 : 1; m.scale.setScalar(m.userData.s0 ||= m.scale.x); m.scale.multiplyScalar(q);
    }
    const kd = Math.hypot(p.x - this.K4[0], p.z - this.K4[1]), ka = (O.K.acik || 1) > 6; this.kc.visible = ka && !O.uzay.yer && O.W.root.visible && kd < 170; this.kp.off = !ka; if (this.kc.visible && kd < 60) this.kc.don(T0);
    const si = O.uzay.yer === 'sirkg'; for (const q of this.hy) { q.g.visible = si && !O.gorevde; if (q.g.visible) { q.m.position.y = .34 + Math.abs(Math.sin(T0 * 3)) * .12; const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < 9) q.m.rotation.y += angDiff(q.m.rotation.y, Math.atan2(p.x - q.x, p.z - q.z)) * .1; } }
    const vr = this.var_() && !O.gorevde && !O.magara.ic; for (const q of this.kv) { const d = Math.hypot(q.x - p.x, q.z - p.z), yr = q.x > 800 ? si : !O.uzay.yer && O.W.root.visible; q.g.visible = vr && yr && d < 80 && !this.bul(q); if (!q.g.visible) continue; if (q.h === undefined) { q.h = O.W.floorAt(q.x, q.z, q.x > 800 ? -300 : 900); q.g.position.set(q.x, q.h, q.z); } q.y.position.y = .42 + Math.sin(T0 * 2.4 + q.i) * .05; q.l.material.opacity = .26 + Math.sin(T0 * 3 + q.i) * .12; }
  }
  eylem() {
    const O = this.O, p = O.p, K = O.K; if (p.mode !== 'yaya' || O.gorevde || O.kilit) return null; const si = O.uzay.yer === 'sirkg';
    if (si && Math.hypot(p.x - this.CK[0], p.z - this.CK[1]) < 2.6) return { id: 'skc', ik: 'cadir', yazi: 'Kumsala dön', f: () => this.gec() }; if (this.kc.visible && Math.hypot(p.x - this.K4[0], p.z - this.K4[1]) < 5.6) return { id: 'skg', ik: 'cadir', yazi: 'Çadıra gir', f: () => this.sirkAcik() ? this.gec() : (S.no(), A.ucan('The tent is closed', '', 'Çadır kapalı, önce Coco ile konuş')) };
    if (!this.serbest() && !si) return null; for (const q of this.hy) if (q.g.visible && Math.hypot(q.x - p.x, q.z - p.z) < 2.4 && this.var_() && this.k !== q.k) return { id: 'hy' + q.k, ik: 'maske', yazi: 'Maskeyi tak', f: () => { const y = !this.biliyor(q.k); (K.maske ||= {})[q.k] = 1; O.kaydet(); if (y) { A.ucan(q.en, '', q.tr); say(q.en); setTimeout(() => this.tak(q.k), 1900); } else this.tak(q.k); } };
    for (const q of this.kv) if (q.g.visible && Math.hypot(q.x - p.x, q.z - p.z) < 1.7 && Math.abs(q.h - p.y) < 1.4) return { id: 'kv' + q.i, ik: 'el', yazi: 'Gülüşü serbest bırak', f: () => this.ac(q) };
    if (si && this.serbest()) { const u = O.uzay.g.sirkg?.userData, y = k => Math.hypot(p.x - O.W.places[k].x, p.z - O.W.places[k].z); if (u) { if (y('dolap7') < 4.5) return { id: 'bd', ik: 'bin', yazi: 'Dönme dolaba bin', f: () => this.bin('dolap') }; if (y('atlik7') < 4) return { id: 'ba', ik: 'bin', yazi: 'Ata bin', f: () => this.bin('at') }; if (y('hizli7') < 4.5 || Math.hypot(p.x - C.x - 44, p.z - C.z + 16) < 4.4) return { id: 'bt', ik: 'bin', yazi: 'Hız trenine bin', f: () => this.bin('tren') }; } } return null;
  }
  ac(q) { const O = this.O, K = O.K; (K.gulus ||= {})[q.i] = 1; q.g.visible = false; S.kir?.(); S.sihir(); sac(O, '😊', q.x, q.h + .4, q.z, 6, .9); O.paraVer(15); const [en, tr] = CUMLE[q.i % CUMLE.length], n = Object.keys(K.gulus).length; A.ucan(en, '', `${tr}  ${n} / ${KAVANOZ.length}`); say(en); O.kaydet(); O.ekstra?.rozetBak?.(); }
}
const BOS = { hiz: 1, zip: 1, cek: 1 };
