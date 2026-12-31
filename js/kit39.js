// 39. bölümden sonra ortak: zemin döşeme, sayaç, kaçan, kovalayan ve yol izleyen kişiler, tekrar oyunu düzeni
import * as T from './three.module.min.js';
import { clamp, G, angDiff } from './temel.js';
import { S } from './ses.js';
import { sirayla, dogru, kar } from './gorev.js';
import { secenek } from './oyun3.js';
import { emir } from './oyun6.js';
import { yanB } from './oyun8.js';
import { bos } from './ortak.js';
import { bitis } from './kit25.js';

const PI = Math.PI;
export const R7 = ['#ff5a6a', '#ff9a3a', '#ffd94a', '#4fd07a', '#4ab0f0', '#8a6af0', '#ff7ac0'];
// sayaç: her çağrıda bir artar
export const say3 = (M, n) => { let v = 0; M.say1(0, n); return () => { v++; M.say1(v, n); S.ding?.(); return v; }; };
// iki renkli karo zemin. k: karo boyu (0: düz)
export const zem = (M, x, z, w, d, y = 0, c1 = '#e8dcc8', c2 = '#d8c8b0', { k = 2, yan = '#8a7a68', h = 2.4 } = {}) => M.nes(b => { b.box(0, -h, 0, w, h - .03, d, yan, 0, 0); if (!k) return b.box(0, -.04, 0, w, .04, d, c1, 0, 0); const a = Math.max(1, Math.round(w / k)), e = Math.max(1, Math.round(d / k)); for (let i = 0; i < a; i++) for (let j = 0; j < e; j++) b.box((i + .5) * w / a - w / 2, -.04, (j + .5) * d / e - d / 2, w / a, .04, d / e, (i + j) % 2 ? c1 : c2, 0, 0); }, x, y, z);
const koyK = (M, q) => { const { X, Z, y0 } = M; if (q.k) { Object.assign(q.k, { x: X(q.x), z: Z(q.z), y: y0 + (q.y || 0), a: q.a }); q.k.play?.(q.git ? (q.hizli ? 'Run' : 'Walk') : 'Idle', .2); } else { q.m.position.set(X(q.x), y0 + (q.y || 0) + (q.git && q.zip !== 0 ? Math.abs(Math.sin(q.t * 9)) * .16 : 0), Z(q.z)); q.m.rotation.y = q.a; } };
// kaçan: yaklaşınca kaçar, yakalanınca yaka(q). al: [x0, x1, z0, z1]
export const kacan = (O, M, d) => { const q = { a: Math.random() * 6, t: Math.random() * 9, hiz: 4.6, men: 6, r: 1.5, d: 0, hizli: 1, ...d }, [x0, x1, z0, z1] = q.al, p = O.p, { X, Z } = M; O.is(dt => { q.t += dt; if (q.d || O.kilit) return; const on = !q.gor || q.gor(), dx = X(q.x) - p.x, dz = Z(q.z) - p.z, l = Math.hypot(dx, dz) || 1; if (on) { let h = q.yavas || 1.2; if (l < q.men) { const h1 = Math.atan2(dx, dz), kx = q.x < x0 + 1.4 ? 1 : q.x > x1 - 1.4 ? -1 : 0, kz = q.z < z0 + 1.4 ? 1 : q.z > z1 - 1.4 ? -1 : 0, vx = Math.sin(h1) + kx * 1.5, vz = Math.cos(h1) + kz * 1.5; q.a += clamp(angDiff(q.a, Math.atan2(vx, vz)), -dt * 7, dt * 7); h = q.hiz; } else q.a += Math.sin(q.t * .8) * dt * 1.4; q.x = clamp(q.x + Math.sin(q.a) * h * dt, x0, x1); q.z = clamp(q.z + Math.cos(q.a) * h * dt, z0, z1); if (l >= q.men && (q.x === x0 || q.x === x1 || q.z === z0 || q.z === z1)) q.a += dt * 5; q.git = 1; if (l < q.r) { q.d = 1; q.git = 0; q.yaka?.(q); } } else q.git = 0; koyK(M, q); }); return q; };
// kovalayan: sana doğru koşar, değince yaka(q) ve başa döner
export const kovan = (O, M, d) => { const q = { t: 0, a: 0, hiz: 4, r: 1.3, hizli: 1, ...d }, p = O.p, { X, Z } = M; q.x0 = q.x; q.z0 = q.z; q.don = () => { q.x = q.x0; q.z = q.z0; }; O.is(dt => { q.t += dt; const g = q.k ? q.k.g : q.m, on = !q.gor || q.gor(); if (q.sakla && g) g.visible = on; if (!on || O.kilit || q.d) { if (q.git) { q.git = 0; koyK(M, q); } return; } const h = q.hedef ? q.hedef() : [p.x - X(0), p.z - Z(0)], dx = h[0] - q.x, dz = h[1] - q.z, l = Math.hypot(dx, dz) || 1; q.a += clamp(angDiff(q.a, Math.atan2(dx, dz)), -dt * (q.don1 || 5), dt * (q.don1 || 5)); if (l > .3) { q.x += Math.sin(q.a) * q.hiz * dt; q.z += Math.cos(q.a) * q.hiz * dt; q.git = 1; } koyK(M, q); if (M.uz(q.x, q.z) < q.r && Math.abs(p.y - M.y0 - (q.y || 0)) < 1.6) { q.yaka?.(q); } }); return q; };
// yol izleyen: P noktalarını sırayla gezer. dur: işlev doğruysa bekler; vardi(i)
export const izci = (O, M, d) => { const q = { t: 0, a: 0, i: 0, hiz: 3, ...d }; [q.x, q.z, q.y = 0] = q.P[0]; O.is(dt => { q.t += dt; if (O.kilit) return; const h = q.P[q.i + 1]; if (!h || q.dur?.(q)) { q.git = 0; return koyK(M, q); } const dx = h[0] - q.x, dz = h[1] - q.z, l = Math.hypot(dx, dz), v = q.hiz * dt; q.a += clamp(angDiff(q.a, Math.atan2(dx, dz)), -dt * 8, dt * 8); q.git = 1; if (l <= v) { q.i++; [q.x, q.z] = h; q.y = h[2] || 0; q.vardi?.(q.i, q); } else { q.x += dx / l * v; q.z += dz / l * v; q.y += ((h[2] || 0) - q.y) * Math.min(1, v / l); } koyK(M, q); }); koyK(M, q); return q; };
// açık alan tekrar oyunu: kur(w, secenekler) dünyayı kurar; sec(k) seçilince çağrılır
export const tekrarO = async (O, g, o, M, { n = 4, s, tr, ust, kur, bot, son, sn = .9 }) => { let api = null, q0 = null, me = 0, i = 0; const sec = async (k, h) => { if (!api || me) return 0; if (k !== q0.w) { S.no(); api.no('Bunun resmi başka'); return 0; } me = 1; const b = api; api = null; dogru(O, q0.w); h?.(); await M.sure(sn); me = 0; b.ok(); return 1; }; O.bot = () => { if (!api || me || ++i % 2) return; bot(k => yanB() ? k !== q0.w : k === q0.w); }; await sirayla(O, o, g.w.slice(0, 8).map(w => ({ w, s: s(w), tr })), (x, b) => { q0 = x; me = 0; kur(x.w, kar(secenek(O, x.w, n)), (k, h) => sec(k, h).catch(bos)); api = b; emir(x.s, x.tr, { bakti: b.bakti, ust }); }); son?.(); await bitis(O, M.Q, g); };
// yere yatırılmış halka, disk
export const halka = (M, x, z, r, c, y = .05) => { const m = M.nes(new T.Mesh(new T.RingGeometry(r - .22, r, 40), new T.MeshBasicMaterial({ color: c, side: T.DoubleSide, transparent: true, opacity: .9, depthWrite: false })), x, y, z); m.rotation.x = -PI / 2; return m; };
export const disk = (M, x, z, r, c, y = .02) => M.nes(b => b.add(G.cyl(34, 1), 0, 0, 0, r, .03, r, c), x, y, z);
