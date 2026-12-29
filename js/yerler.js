// Üçüncü bölümün yeni kara parçaları: Büyük Şehir, havaalanı ve Karlı Dağ. Sınırlar, yollar ve dağın yüksekliği burada
import { clamp, lerp, rng } from './temel.js';
import { gelY } from './gelecek.js';
import { sirkY } from './sirk.js';
import { BOLGE, BSIRA } from './yeniler.js';
// zaman kapısından gidilen, havası olan yerler
export const kapili = k => k === 'eski' || k === 'gelecek' || k === 'sirkg' || !!BOLGE[k];

export const CT = { x: 0, z: -330, rx: 96, rz: 84 }, DG = { x: 100, z: 306, rx: 84, rz: 84 }, HA = { x0: -132, x1: -8, z0: 160, z1: 198 }, HK = { x: -70, w: 2.6, z0: 108, z1: 163 };
export const sehirD = (x, z) => Math.pow(Math.abs((x - CT.x) / CT.rx), 5) + Math.pow(Math.abs((z - CT.z) / CT.rz), 5);
export const dagD = (x, z) => Math.pow(Math.abs((x - DG.x) / DG.rx), 2.6) + Math.pow(Math.abs((z - DG.z) / DG.rz), 2.6);
export const alanda = (x, z, m = 0) => x > HA.x0 + m && x < HA.x1 - m && z > HA.z0 + m && z < HA.z1 - m;
export const alanKopru = (x, z, m = 0) => Math.abs(x - HK.x) < HK.w - m && z > HK.z0 && z < HK.z1;
// şehrin yolları (şehrin ortasına göre): [x0, z0, x1, z1]
export const SY = [[-84, 30, 84, 30], [-84, -26, 84, -26], [0, 30, 0, -60], [-50, 30, -50, -60], [50, 30, 50, -60]], SYW = 4.6;
export const sehirYol = (x, z, m = 0) => { x -= CT.x; z -= CT.z; return SY.some(([a, b, c, d]) => a === c ? Math.abs(x - a) < SYW + m && z > Math.min(b, d) - SYW - m && z < Math.max(b, d) + SYW + m : Math.abs(z - b) < SYW + m && x > a - m && x < c + m); };
// yeni yerlerden biri mi (deniz değil)
export const yeniKara = (x, z) => sehirD(x, z) < 1 || dagD(x, z) < 1 || alanda(x, z) || alanKopru(x, z);
export const hangi = (x, z) => x > 800 ? (z < 300 ? 'ay' : z < 900 ? 'yildizg' : z < 1500 ? 'robotg' : z < 2100 ? 'eski' : z < 2700 ? 'gelecek' : z < 3300 ? 'sirkg' : BSIRA[Math.min(BSIRA.length - 1, Math.round((z - 3600) / 600))]) : z < -200 ? 'sehir' : z > 150 && x > 6 ? 'dag' : z > 152 ? 'alan' : x < -166 ? 'orman' : x > 190 ? 'ada' : 'kasaba';

// ---------------------------------------------------------------- dağın yükseklik haritası
export const ZIRVE = [10, 28, 7.5], KOY = [-4, -52, 25], GOL = [46, -40, 15], N = 112, YA = 90;
const TEPE = 47, KP = [[8, 20], [32, 10], [36, -4], [8, -8], [-22, -6], [-34, -20], [-20, -34], [-6, -40]], NH = [[-26, 18], [-40, 6], [-52, -12], [-56, -34], [-60, -58], [-62, -74]];
let H = null, YL = null; const yum = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const egri = (P, n) => { const R = [], k = P.length - 1; for (let i = 0; i <= n; i++) { const t = i / n * k, j = Math.min(k - 1, Math.floor(t)), f = t - j, a = P[Math.max(0, j - 1)], b = P[j], c = P[j + 1], d = P[Math.min(k, j + 2)], q = m => .5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f * f * f); R.push([q(0), q(1)]); } return R; };
const gur = (x, z) => Math.sin(x * .17 + 1.3) * Math.cos(z * .15 + .4) + .5 * Math.sin(x * .37 + z * .21) + .3 * Math.sin(z * .52 - x * .3);
function ham(x, z) { // yerel konum
  const e = Math.pow(Math.abs(x / DG.rx), 2.6) + Math.pow(Math.abs(z / DG.rz), 2.6), ky = yum((1 - e) / .22); let h = .9 * ky + gur(x, z) * .45 * ky; const d = Math.hypot((x - ZIRVE[0]) / 60, (z - ZIRVE[1]) / 50), m = Math.max(0, 1 - d); h += TEPE * Math.pow(m, 1.25) + gur(x * 1.1, z * 1.1) * 3.4 * m * (1 - m) * 1.6; const d2 = Math.hypot((x + 44) / 22, (z - 30) / 24), m2 = Math.max(0, 1 - d2); h += 13 * m2 * m2 * (3 - 2 * m2);
  const du = (P, y, k) => { const q = Math.hypot(x - P[0], z - P[1]), t = yum((P[2] + k - q) / k); h = lerp(h, y, t); }; du(ZIRVE, TEPE - 6, 5); du(KOY, .9, 12); du(GOL, .75, 9); return h * ky + (1 - ky) * 0;
}
export function dagHazir() {
  if (H) return H; H = new Float32Array((N + 1) * (N + 1)); const n = 220, P = egri(KP, n), h = P.map(p => ham(p[0], p[1])); h[0] = TEPE - 6.4; h[n] = 1; for (let k = 0; k < 900; k++) for (let i = 1; i < n; i++) h[i] = (h[i - 1] + h[i + 1]) / 2 * .5 + h[i] * .5; for (let i = 1; i <= n; i++) h[i] = Math.min(h[i], h[i - 1] - .02); YL = P.map((p, i) => [p[0], p[1], h[i]]); let L = 0; YL.forEach((p, i) => { if (i) L += Math.hypot(p[0] - YL[i - 1][0], p[1] - YL[i - 1][1]); p[3] = L; }); YL.boy = L; const NP = egri(NH, 60);
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = (i / N * 2 - 1) * YA, z = (j / N * 2 - 1) * YA; let y = ham(x, z), bd = 1e9, by = 0; for (const p of YL) { const d = Math.hypot(p[0] - x, p[1] - z); if (d < bd) { bd = d; by = p[2]; } } if (bd < 13) y = lerp(y, by, yum((13 - bd) / 8)); let nd = 1e9; for (const p of NP) nd = Math.min(nd, Math.hypot(p[0] - x, p[1] - z)); if (nd < 6 && y > .4) y -= .55 * yum((6 - nd) / 3.4) * Math.min(1, y / 2); H[j * (N + 1) + i] = y; }
  return H;
}
export const pist = () => { dagHazir(); return YL; };
export const nehir = () => egri(NH, 60);
// kızak pistinin s metresindeki yer: dünya konumu, yön ve yükseklik
export function pistYer(s, u = 0) { const L = pist(); s = clamp(s, 0, L.boy - .01); let a = 0, b = L.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (L[m][3] <= s) a = m; else b = m; } const p = L[a], q = L[b], f = (s - p[3]) / Math.max(.001, q[3] - p[3]), dx = q[0] - p[0], dz = q[1] - p[1], d = Math.hypot(dx, dz) || 1, x = lerp(p[0], q[0], f) - dz / d * u, z = lerp(p[1], q[1], f) + dx / d * u; return { x: DG.x + x, z: DG.z + z, a: Math.atan2(dx, dz), y: Math.max(dagY(DG.x + x, DG.z + z), lerp(p[2], q[2], f) - .3) }; }
export function dagY(x, z) { x = (x - DG.x + YA) / (YA * 2) * N; z = (z - DG.z + YA) / (YA * 2) * N; if (x < 0 || z < 0 || x >= N || z >= N) return 0; dagHazir(); const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j, W = N + 1, p = H[j * W + i], q = H[j * W + i + 1], r = H[(j + 1) * W + i], s = H[(j + 1) * W + i + 1]; return Math.max(0, a + b < 1 ? p + (q - p) * a + (r - p) * b : s + (r - s) * (1 - a) + (q - s) * (1 - b)); }

// ---------------------------------------------------------------- gezegenler: her biri küçük bir küre, ufuk çizgisi kıvrılır
export const GZ = { ay: { x: 1200, z: 0, y: -400, R: 112, E: 55, cek: 5.4, duz: [[0, -36, 9], [0, 10, 17], [18, 2, 8]] }, yildizg: { x: 1200, z: 600, y: -400, R: 100, E: 50, cek: 10, duz: [[0, -34, 8], [-18, 6, 9], [18, 4, 10]] }, robotg: { x: 1200, z: 1200, y: -400, R: 125, E: 55, cek: 14, duz: [] }, eski: { x: 1200, z: 1800, y: -400, R: 120, E: 59, cek: 17, duz: [] }, gelecek: { x: 1200, z: 2400, y: -400, R: 120, E: 64, cek: 17, duz: [] }, sirkg: { x: 1200, z: 3000, y: -400, R: 120, E: 64, cek: 17, duz: [] } };
BSIRA.forEach((k, i) => { GZ[k] = { x: 1200, z: 3600 + i * 600, y: -400, R: BOLGE[k].R || 120, E: BOLGE[k].E || 64, cek: 17, duz: [] }; });
const KRT = (() => { const r = rng(41), L = []; for (let i = 0; i < 400 && L.length < 17; i++) { const a = r() * 6.28, d = 12 + r() * 40, k = [Math.cos(a) * d, Math.sin(a) * d, 2.6 + r() * 5.4]; if (L.every(q => Math.hypot(q[0] - k[0], q[1] - k[1]) > q[2] + k[2] + 1) && GZ.ay.duz.every(q => Math.hypot(q[0] - k[0], q[1] - k[1]) > q[2] + k[2] * .8)) L.push(k); } return L; })(); export const KRATER = KRT;
export function gezYerel(k, x, z) { const G1 = GZ[k], d = Math.hypot(x, z); if (k === 'gelecek') return gelY(x, z); if (k === 'sirkg') return sirkY(x, z); if (BOLGE[k]) return BOLGE[k].y(x, z); if (k === 'eski') { const a = Math.atan2(z, x); return d < 57 ? 0 : (8 + 5 * Math.sin(a * 5 + 1) + 3 * Math.sin(a * 11)) * yum((d - 57) / 34); } const y = d < G1.R ? Math.sqrt(G1.R * G1.R - d * d) - G1.R : -G1.R; let b = 0, f = 1; for (const [a, c, r] of G1.duz) f = Math.min(f, yum((Math.hypot(x - a, z - c) - r) / 6)); if (k === 'ay') { b = gur(x * .8, z * .8) * .42 * f; for (const [a, c, r] of KRT) { const q = Math.hypot(x - a, z - c) / r; if (q < 1.9) b += q < 1 ? -r * .2 * (1 - q * q) + r * .11 * Math.exp(-((q - 1) ** 2) / .05) : r * .11 * Math.exp(-((q - 1) ** 2) / .09); } } else if (k === 'yildizg') b = gur(x * .55 + 4, z * .55) * 1.05 * f + 6.5 * yum((17 - Math.hypot(x, z - 30)) / 11); else b = 2.4 * yum((14.5 - Math.hypot(x, z - 33)) / 2.4); return y + b; }
export const gezY = (x, z) => { const k = hangi(x, z), G1 = GZ[k]; return G1.y + gezYerel(k, x - G1.x, z - G1.z); };
export const gezD = (x, z) => { const G1 = GZ[hangi(x, z)]; return G1 ? Math.hypot(x - G1.x, z - G1.z) / G1.E : 9; };
// bir yerin zemin yüksekliği
export const yuk = (x, z) => x > 800 ? gezY(x, z) : z > 200 ? dagY(x, z) : 0;

// ---------------------------------------------------------------- yürürken sınırlar
export function yeniIt(p, r) { // yeni kara parçalarındaysa sınırda tutar; değilse null
  const y = hangi(p.x, p.z); if (y === 'sehir') { const e = sehirD(p.x, p.z), m = .93; if (e > m) { const k = Math.pow(m / e, 1 / 5); p.x = CT.x + (p.x - CT.x) * k; p.z = CT.z + (p.z - CT.z) * k; return .05; } return 0; }
  if (y === 'dag') { const e = dagD(p.x, p.z), m = .95; if (e > m) { const k = Math.pow(m / e, 1 / 2.6); p.x = DG.x + (p.x - DG.x) * k; p.z = DG.z + (p.z - DG.z) * k; return .05; } return 0; }
  if (p.z > 124 && p.x < 6) { if (r > 1.2 && p.z < 160) return null; if (alanda(p.x, p.z, r + .2)) return 0; if (alanKopru(p.x, p.z, -.6) && p.z < HA.z0 + 1.5) { p.x = clamp(p.x, HK.x - HK.w + .3, HK.x + HK.w - .3); return 0; } if (p.z < 156) return null; const X = clamp(p.x, HA.x0 + r + .2, HA.x1 - r - .2), Z = clamp(p.z, HA.z0 + r + .2, HA.z1 - r - .2), h = Math.hypot(X - p.x, Z - p.z); p.x = X; p.z = Z; return h; } return null;
}
export const denizGLSL = `e=min(e,pow(pow(abs((p.x-(${CT.x.toFixed(1)}))/${CT.rx.toFixed(1)}),5.)+pow(abs((p.y-(${CT.z.toFixed(1)}))/${CT.rz.toFixed(1)}),5.),.2));e=min(e,pow(pow(abs((p.x-(${DG.x.toFixed(1)}))/${DG.rx.toFixed(1)}),2.6)+pow(abs((p.y-(${DG.z.toFixed(1)}))/${DG.rz.toFixed(1)}),2.6),.3846));{vec2 hq=abs(p-vec2(${((HA.x0 + HA.x1) / 2).toFixed(1)},${((HA.z0 + HA.z1) / 2).toFixed(1)}))-vec2(${((HA.x1 - HA.x0) / 2).toFixed(1)},${((HA.z1 - HA.z0) / 2).toFixed(1)});e=min(e,1.+max(max(hq.x,hq.y),0.)/60.);}`;
