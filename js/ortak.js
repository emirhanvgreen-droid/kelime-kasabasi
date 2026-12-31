// 8. bölümden sonraki görevlerin ortak parçaları: gezerek yapılan işler ve parmakla oynanan küçük oyunlar
import * as T from './three.module.min.js';
import { clamp, TAU } from './temel.js';
import { S, say } from './ses.js';
import * as A from './ui.js';
import { Kisi } from './insan.js';
import { sirayla, dogru } from './gorev.js';
import { yuk, GZ } from './yerler.js';
import { sure } from './oyun3.js';
import { emir, eller, git } from './oyun6.js';
import { yanB } from './oyun8.js';

const { $ } = A;
export const bos = () => {};
export const panel = (O, h, c = '') => { const e = document.createElement('div'); e.className = 'mik ' + c; e.innerHTML = h; $('#hud').append(e); let s = 0; const sil = () => { if (!s) { s = 1; e.remove(); O.mbot = null; } }; O.at(sil); return { e, sil, q: k => e.querySelector(k) }; };
const cubuk = '<div class="cb"><i></i></div>';
// düğmeyi basılı tut
export const tut = (O, { yazi = 'Basılı tut', sn = 2, her } = {}) => new Promise(r => { const P = panel(O, `<b>${yazi}</b>${cubuk}<button class="btn">Tut</button>`), i = P.q('i'); let v = 0, b = 0; A.basili(P.q('button'), { bas: x => { b = x; if (x) S.tap(); } }); O.mbot = () => { b = 1; }; const s = O.is(dt => { v = clamp(v + (b ? dt / sn : -dt * .35), 0, 1); i.style.width = v * 100 + '%'; her?.(v, b); if (v >= 1) { s(); P.sil(); S.ding?.(); r(); } }); });
// hızlı dokun
export const hizliBas = (O, { yazi = 'Hızlı dokun', n = 8, ad = 'Bas', her } = {}) => new Promise(r => { const P = panel(O, `<b>${yazi}</b>${cubuk}<button class="btn">${ad}</button>`), i = P.q('i'); let v = 0; const f = () => { if (v >= n) return; v++; S.tik(1); i.style.width = v / n * 100 + '%'; her?.(v); if (v >= n) { P.sil(); S.ding?.(); r(); } }; A.basili(P.q('button'), { f }); let bt = 0; O.mbot = () => { if (++bt % 3 === 0) f(); }; });
// ibre yeşile gelince bas
export const zamanla = (O, { yazi = 'İbre yeşile gelince bas', n = 3, hiz = .55, en = .26, ad = 'Şimdi', her } = {}) => new Promise(r => { const P = panel(O, `<b>${yazi}</b><div class="cb zm"><u></u><i class="ib"></i></div><button class="btn">${ad}</button>`), i = P.q('i'), u = P.q('u'); let t = 0, k = 0, m = .5; const yer = () => { m = .2 + Math.random() * .6; u.style.left = (m - en / 2) * 100 + '%'; u.style.width = en * 100 + '%'; }, x = () => (1 - Math.cos(t * TAU * hiz)) / 2, f = () => { if (k >= n) return; if (Math.abs(x() - m) < en / 2 + .02) { k++; S.pick(); her?.(k); if (k >= n) { s(); P.sil(); S.ding?.(); r(); } else yer(); } else { S.no(); her?.(k, 1); } }; yer(); A.basili(P.q('button'), { f }); O.mbot = () => { if (Math.abs(x() - m) < en / 2) f(); }; const s = O.is(dt => { t += dt; i.style.left = x() * 100 + '%'; }); });
// sayı seç
export const kadran = (O, { yazi = 'Sayıyı seç', a = 1, b = 9, v = 1, dogru: d, birim = '', adim = 1, yanlis } = {}) => new Promise(r => { const P = panel(O, `<b>${yazi}</b><div class="kd"><button class="btn" data-e>−</button><strong></strong><button class="btn" data-a>+</button></div><button class="btn tm">Tamam</button>`), y = P.q('strong'), z = () => { y.textContent = v + birim; }; z(); const k = q => { v = clamp(v + q * adim, a, b); S.tik(1); z(); }, ok = () => { if (v === d) { P.sil(); r(v); } else { S.no(); yanlis?.(v); } }; A.basili(P.q('[data-e]'), { f: () => k(-1) }); A.basili(P.q('[data-a]'), { f: () => k(1) }); A.basili(P.q('.tm'), { f: ok }); let bt = 0; O.mbot = () => { if (++bt % 2) return; v < d ? k(1) : v > d ? k(-1) : ok(); }; });
// parmağı kaydır: yon 'x' (yana), 'y' (yukarı), 'o' (daire)
export const parmak = (O, { yazi, yon = 'x', n = 5, her } = {}) => new Promise(r => { const P = panel(O, `<b>${yazi}</b>${cubuk}<span class="el ${yon}">👆</span>`, 'ps'), i = P.q('i'); let v = 0, q = 0, a0 = null, bt = 0; const bit = () => { delete O.bak; if (O.dokun === bos) O.dokun = null; s(); P.sil(); S.ding?.(); r(); }, art = k => { v += k; i.style.width = clamp(v / n, 0, 1) * 100 + '%'; her?.(v, k); if (v >= n) bit(); }; O.dokun ||= bos; O.bak = (dx, dy, x, y) => { if (v >= n) return; if (yon === 'o') { const a = Math.atan2(y - O.EK.h / 2, x - O.EK.w / 2); if (a0 !== null) { let d = a - a0; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; art(Math.abs(d) / TAU); } a0 = a; } else { q += yon === 'x' ? Math.abs(dx) : Math.max(0, -dy); if (q > 110) { q = 0; S.tik(1); art(1); } } }; O.at(() => { delete O.bak; }); const s = O.is(() => {}); O.mbot = () => { if (++bt % 2 === 0) { S.tik(1); art(yon === 'o' ? .25 : 1); } }; });

// ışıktan bir kişi: geçmişten kalan görüntü
export const yankiKis = (O, look, c = '#7ffbe6') => { const k = new Kisi({ ...look, w: look.w || [] }), m = k.mat = new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false }); k.g.traverse(o => { if (o.isMesh) { o.material = m; o.castShadow = false; } }); O.sc.add(k.g); return k; };
export const zeminde = (O, x, z) => O.W.ozel?.zemin ? O.W.ozel.zemin(x, z, O.p.y) : yuk(x, z);
export const bol = (k, x, z) => [GZ[k].x + x, GZ[k].z + z, GZ[k].y];

// gezerek yapılan görev: her adımda ya doğru şeye git (T) ya da bir koşulu sağla (kos)
export async function gezGorev(O, o, L, h = {}) {
  let api = null, q0 = null, me = 0; const p = O.p, H = { get mesgul() { return me; }, get q() { return q0; }, get api() { return api; }, hata: m => { if (api && !me) api.no(m); } };
  const hedef = () => q0?.T ? q0.T() : [];
  const sec = async t => { if (!api || me) return; if (t.ara) { me = 1; try { await t.f?.(); } finally { me = 0; } return; } if (!t.ok) { t.f?.(); return api.no(t.msg || 'Bu değil, cümleyi yeniden oku'); } me = 1; const b = api; api = null; await t.f?.(); if (q0.w && !q0.sessiz) dogru(O, q0.w); await q0.son?.(); me = 0; b.ok(); };
  const yakin = t => t.y === undefined || Math.abs(p.y - t.y) < 2;
  eller(O, () => api && !me ? hedef().filter(yakin).map((t, i) => ({ id: t.id ?? 't' + i, x: t.x, z: t.z, ik: t.ik || 'el', yazi: t.yazi || 'Al', f: () => sec(t).catch(bos) })) : [], h.r || 2.3);
  O.is(dt => { if (api && !me && q0.kos && q0.kos(dt, H)) sec({ ok: 1 }).catch(bos); h.her?.(dt, H); });
  O.bot = () => { if (O.mbot) return O.mbot(); if (!api || me) return; if (q0.bot) return q0.bot(H); if (h.bot?.(H)) return; const T1 = hedef(), y = yanB() && T1.find(t => !t.ok && !t.ara), t = y || T1.find(t => t.ok) || T1.find(t => t.ara && !t.yap); if (!t) return; const d = Math.hypot(t.x - p.x, t.z - p.z); if (d < (h.r || 2.3) * .8) O.eylem?.f?.(); else git(O, t.x + .5, t.z + .5, t.y ?? zeminde(O, t.x, t.z)); };
  await sirayla(O, o, L, (x, b) => { q0 = x; api = null; me = 0; const s = typeof x.s === 'function' ? x.s() : x.s; Promise.resolve(x.once?.()).then(() => { api = b; emir(s, x.tr, { bakti: b.bakti, ust: x.ust }); }).catch(bos); });
  return H;
}
export const bekle = (O, sn) => sure(O, sn, bos);
export const soyle = (O, en, tr) => { A.ucan(en, '', tr); say(en); };
// bölge zemini: net görünsün diye tek resim olarak çizilir. f(g, s): g merkezde, s bir metrenin piksel karşılığı
export const zeminCiz = (g, R, f, o = {}) => { const n = o.n || 1024, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), s = n / (R * 2); x.translate(n / 2, n / 2); f(x, s); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = new T.Mesh(new T.CircleGeometry(R, 64), new T.MeshLambertMaterial({ map: t, transparent: !!o.saydam })); m.rotation.x = -Math.PI / 2; m.position.y = o.y || .02; m.receiveShadow = true; g.add(m); return m; };

// önü açık yön: kameradan bakılan noktalara giden yolda bir ağaç ya da bina varsa başka yöne döner
// kur(a) -> [kamera, [nokta, nokta, ...]]
export const acikYon = (O, a, kur, n = 12) => {
  const R = new T.Raycaster(), M = [], c = new T.Vector3(), v = new T.Vector3(); O.sc.updateMatrixWorld(); O.sc.traverseVisible(m => { if (m.isMesh && m.geometry?.attributes.position && !m.isSkinnedMesh && m.material?.depthWrite !== false) M.push(m); });
  let iy = a, en = 1e9; for (let i = 0; i < n; i++) { const b = a + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * TAU / n, [k, P] = kur(b); let e = 0; c.set(...k); for (const q of P) { v.set(...q).sub(c); R.far = v.length() - .2; R.near = 0; R.set(c, v.normalize()); if (R.intersectObjects(M, false).length) e++; } if (e < en) { en = e; iy = b; } if (!e) break; } return iy;
};
