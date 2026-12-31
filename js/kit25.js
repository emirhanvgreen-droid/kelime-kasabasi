// 25. bölümden sonraki görevlerin ortak kurulumu: duran sahne, yürünen alan ve sıralı resim düzeni
import * as T from './three.module.min.js';
import { clamp, lerp, TAU, G, rng } from './temel.js';
import { S } from './ses.js';
import * as A from './ui.js';
import { koy, batch, bitir } from './oyun2.js';
import { salon, sure } from './oyun3.js';
import { serbestYuru } from './oyun6.js';
import { konuk } from './oyun10.js';
import { KADRO } from './kadro.js';
import { gezGorev, bos } from './ortak.js';
import { adimlar, dokunBul } from './b12o.js';
import { isin, tuval } from './b13o.js';
import { gok, sahne } from './b15o.js';
import { yanPanel } from './b17o.js';
import { yardim } from './b21o.js';

const PI = Math.PI;
export const emo = (e, s = 1, o = {}) => { const m = tuval(128, 128, x => { if (o.bg) { x.fillStyle = o.bg; if (o.kare) x.fillRect(2, 2, 124, 124); else { x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); } } x.font = `${o.fs || (o.bg ? 76 : 96)}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#22264a'; x.fillText(e, 64, 70); }).yap(s, s); m.material.transparent = true; return m; };
export const bitis = async (O, Q, g) => { S.win(); await sure(O, .4, bos); Q.kapat(); bitir(O); O.yanina(g); };
// sıradan bir kasabalı: her çağrıda başka saç, ten ve kıyafet
export const sakin = i => { const t = ['#f0c39d', '#c98f62', '#e8b88f', '#8a5a3e', '#d99a6c'][i % 5], h = ['#3a2416', '#b5602a', '#22242c', '#e8bd4e', '#8c5a2b', '#c9ccd2'][(i * 5 + 1) % 6], c = ['#5a7ae0', '#e2574a', '#4fae52', '#e8a83a', '#8a5ac8', '#2f9ac0'][(i * 3) % 6]; return i % 2 ? { m: 'woman-b', skin: t, hair: h, c: { White: c, Grey: '#5a5a7a', Hair_Blond: h, Hair_Brown: h, Orange: '#fff6e0' }, w: [], ad: 'Woman' } : { m: 'casual-man', skin: t, hair: h, c: { Red_Dark: c, LightBlue: '#4a4a6a', LightBrown: c, White: '#ffffff' }, w: [], ad: 'Man' }; };
// n şeyi ekrana düzgün dizer: [x, y] listesi. alt: en alttaki sıranın yüksekliği, sut: sütun
export const dizi = (D, n, { sut = D ? 2 : n > 5 ? Math.ceil(n / 2) : n, ax = D ? 2.7 : 3.2, ay = D ? 2.4 : 2.3, ust = D ? 6 : n > 5 ? 3.6 : 2.3, cx = 0 } = {}) => Array.from({ length: n }, (_, i) => { const s = Math.floor(i / sut), k = Math.min(sut, n - s * sut); return [cx + (i % sut - (k - 1) / 2) * ax, ust - s * ay]; });
// duran sahne: önce kurulur, sonra adımlar sırayla oynanır
export const duran = (O, ad, renk, o = {}) => { yanPanel(O); const R = sahne(O, (O1, a) => gok(O1, a, renk), { ad, en: 60, boy: 54, tavan: 44, ...o }), { D, y0, X, Z } = R, Y = yardim(O, y0, X, Z), gk = r => { gok(O, ad, { ...renk, ...r }); O.sky.zorla(ad); O.sky.set(O.sky.ist, true); }; gk({}); O.kam = () => D ? [X(0), y0 + 5.9, Z(13), X(0), y0 + 5.5, Z(0)] : [X(0), y0 + 4.5, Z(9), X(0), y0 + 3.9, Z(0)];
  // L: [çizim ya da mesh, doğru mu, uyarı] listesi; dizer, dokundurur, seçileni oynatır
  const sec = async (b, L, d = {}) => { const P = dizi(D, L.length, d), H = L.map(([f, ok, msg], i) => { const s = d.s ? d.s[D ? 0 : 1] : 1, m = Y.nes(f, P[i][0], P[i][1], d.z || 0, s); if (d.oyna !== 0) O.is(() => { if (m.parent) { m.rotation.y = (d.a || 0) + Math.sin(O.time * .9 + i) * .18; m.position.y = y0 + P[i][1] + Math.sin(O.time * 1.6 + i * 2) * .05; } }); return { m, i, ok, msg, s, p: [X(P[i][0]), y0 + P[i][1] + (d.oy || 0), Z(d.z || 0)], r: d.r || 80 }; }); const q = await dokunBul(O, b, H, d.n || 1); await sure(O, .7, u => q.m.scale.setScalar(q.s * (1 + Math.sin(u * PI) * .25))); if (!d.kal) Y.sil(H.map(e => e.m)); return { q, H }; };
  return { ...R, ...Y, gk, sec, oyna: (o1, L) => adimlar(O, o1, L) }; };
// yürünen alan. zemin(x, z): yükseklik ya da null (boşluk). dip: düşünce sayılan derinlik
export const alan = (O, ad, renk, { en = 80, boy = 200, tavan = 80, zemin, dip = 9, derin = 40, bas = [0, 0], pitch = .16 } = {}) => {
  gok(O, ad, renk); O.kaldir(() => true); const Q = salon(O, { en, boy, tavan, sky: ad }), y0 = Q.y, X = x => Q.x + x, Z = z => Q.z + z, p = O.p, PL = [], R = { gv: null }; const Y = yardim(O, y0, X, Z);
  O.W.ozel.zemin = (x, z) => { const h = zemin ? zemin(x - Q.x, z - Q.z) : null; return h === null || h === undefined ? y0 - derin : y0 + h; }; O.W.ozel.taban = y0 - derin; const d0 = O.W.ozel.duvar; O.W.ozel.duvar = (a, b, c) => d0(a, b, c) && !(b < y0 - 2);
  const gk = r => { gok(O, ad, { ...renk, ...r }); O.sky.zorla(ad); O.sky.set(O.sky.ist, true); };
  const nes = (f, x, y = 0, z = 0, a = 0, s = 1) => { const m = f.isObject3D ? f : batch(f); if (s !== 1) m.scale.setScalar(s); return koy(O, m, X(x), y0 + y, Z(z), a); };
  const kati = (x, z, w, d, h, y = 0) => { const k = O.W.solid(X(x), Z(z), w, d, y0 + h, y0 + y - .5); O.at(() => { k.off = 1; }); return k; };
  const ada = (id, x, z, y, w, d, o = {}) => { const h = o.h || 3, m = nes(b => { b.box(0, -h, 0, w, h, d, o.yan || '#6a5a50', 0, 0).box(0, -.12, 0, w + .1, .13, d + .1, o.ust || '#8a8a78', 0, 0); if (!o.duz) { const r = rng(Math.abs(Math.round(x * 3 + z)) + 1); for (let i = 0; i < 8; i++) b.sph((r() - .5) * w, -r() * h, (r() > .5 ? .5 : -.5) * d, .6, .5, .4, o.yan2 || '#5a4c44', 7, 5); } o.ek?.(b); }, x, y, z), k = kati(x, z, w, d, y, y - h + .5), q = { id, m, k, x, z, y, w, d, h }; PL.push(q); R.gv ||= q; return q; };
  const us = q => p.yer && Math.abs(p.x - X(q.x)) < q.w / 2 + .3 && Math.abs(p.z - Z(q.z)) < q.d / 2 + .3 && Math.abs(p.y - y0 - q.y) < 1;
  const yk = (x, z, y = 0) => isin(O, X(x), Z(z), y0 + y), uz = (x, z) => Math.hypot(p.x - X(x), p.z - Z(z));
  isin(O, X(bas[0]), Z(bas[1]), y0 + (bas[2] || 0)); serbestYuru(O); O.serbest(); O.pitch = pitch; let ds = 0, sn = [bas[0], bas[1], bas[2] || 0], st = 0;
  O.is(dt => { if (O.kilit || R.uc) return; for (const q of PL) if (us(q)) R.gv = q; if (p.yer && p.y > y0 - derin + .5 && (st += dt) > .5) { const a = O.W.floorAt(p.x + 1, p.z, p.y + .5), b = O.W.floorAt(p.x - 1, p.z, p.y + .5), c = O.W.floorAt(p.x, p.z + 1, p.y + .5), e = O.W.floorAt(p.x, p.z - 1, p.y + .5); if (Math.min(a, b, c, e) > p.y - 1) { st = 0; sn = [p.x - Q.x, p.z - Q.z, p.y - y0]; } } if (p.y < y0 + Math.min(sn[2], 0) - dip && !ds) { ds = 1; S.no(); A.ucan('Oops!', '', 'Düştün. Yeniden dene'); if (R.don) R.don(); else yk(...sn); setTimeout(() => { ds = 0; }, 300); } });
  // hareket eden zemin: koy(x, y, z) ile taşınır, üstündekini de taşır. y: üst yüzey
  const oynar = (w, d, h, x0, x1, z0, z1) => { const k = O.W.reg({ x0: 0, x1: 0, z0: 0, z1: 0, h: y0 - 90, y0: y0 - 91 }, X(x0) - w, X(x1) + w, Z(z0) - d, Z(z1) + d), q = { k, x: 0, y: -90, z: 0, koy(x, y, z, w1 = w, d1 = d) { const ust = p.yer && Math.abs(p.x - X(q.x)) < w1 / 2 + .25 && Math.abs(p.z - Z(q.z)) < d1 / 2 + .25 && Math.abs(p.y - y0 - q.y) < .35; if (ust && q.y > -80) { p.x += x - q.x; p.z += z - q.z; p.y += y - q.y; } Object.assign(k, { x0: X(x) - w1 / 2, x1: X(x) + w1 / 2, z0: Z(z) - d1 / 2, z1: Z(z) + d1 / 2, h: y0 + y, y0: y0 + y - h }); q.x = x; q.y = y; q.z = z; q.ust = ust; return q; } }; O.at(() => { k.off = 1; }); return q; };
  let hs = 0; const kisi = (id, x, z, a = 0, y = 0, look) => konuk(O, 'k25' + id, look ? (typeof look === 'string' ? KADRO[look] : look) : KADRO[id] || sakin(hs++), X(x), y0 + y, Z(z), a);
  return Object.assign(R, { Q, y0, X, Z, p, PL, gk, nes, sil: Y.sil, kati, oynar, ada, us, yk, uz, kisi, oyna: (o1, L, h) => gezGorev(O, o1, L, { r: 2.6, ...h }) }); };
// sıradan bir bot düzeni: tek sayıda ışınlan, çift sayıda düğmeye bas
export const botla = O => { let n = 0; return f => () => { if (++n % 2 === 0) return O.eylem?.f?.(); f(); }; };
void clamp; void lerp; void TAU; void G; void T;
