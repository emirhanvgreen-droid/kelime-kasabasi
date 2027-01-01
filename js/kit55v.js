// 55. bölümden sonraki bölüm bilgilerinin ortak düzeni: altı yer, kapı, harita, hayvanların yürüdüğü kum
const PI = Math.PI, P6 = [[0, 37, 0], [-19, 15, -PI / 2], [16, 17, PI / 2], [-24, -9, -PI / 2], [24, -8, PI / 2], [0, -19, PI]], H6 = [[0, 6], [-6, 3], [6, 3], [-6, -2], [6, -2], [0, -5]];
// o: { key, ad, mini, hos, id: 6 görev, yen: 6 İngilizce yer adı, ner: 6 tarif, y, renk, sky, kapi: [x, z], ken, kyazi, donus, kapali, knere, env, tekrar, kisi, ... }
export const V55 = (n, o) => {
  const Y = o.id.map(k => k + 'y'), z = 31816 + 600 * (n - 55), yer = {}, har = {}, ner = {}; Y.forEach((k, i) => { yer[k] = [o.yen[i], ...P6[i]]; har[k] = H6[i]; ner[k] = o.ner[i]; });
  const [kx, kz] = o.kapi, B = { n, ad: o.ad, E: 46, R: 120, mini: o.mini, duvar: '#ffffff', acik: o.id[0], cikYazi: 'Kasabaya dön', hosgeldin: o.hos, cikis: [0, 40], gel: [0, 33, PI], y: o.y, renk: o.renk, sky: [o.key + 'sky', { sun: '#fff4dc', si: 2.1, amb: '#ffffff', gr: '#a0a890', ai: 1.9, el: .8, az: .6, night: 0, fn: 55, ff: 200, ...o.sky }],
    kapi: { x: kx, z: kz, r: 3.4, a: kz > 0 ? PI : 0, on: 3.8, sabit: 1, yer: Y[0], en: o.ken, yazi: o.kyazi, yaz: 6, donus: o.donus, kapali: o.kapali, nerede: o.knere + ' ya da haritadan git.', post: [[-2.6, .2, .8, 5], [2.6, .2, .8, 5]] }, yerler: yer, harita: har, env: o.env };
  const r = { n, bolge: { [o.key]: B }, nerede: ner, sand: [[1186, z], [1216, z - 30]], ani: [], sarkiYer: { [o.key]: o.sarki[0][0] } };
  for (const k of ['ik', 'sarki', 'rozet', 'toyun', 'yeni3', 'kisi', 'sapka', 'arac', 'wear', 'giysi', 'esyaYap', 'esya', 'kadro', 'sahne', 'ani']) if (o[k]) r[k] = o[k];
  return r;
};
// bölge dışındaki arazi: duz, cukur (aşağı iner) ya da dag (yükselir)
export const arazi = { ada: (k = 1.1, t = -34, s = 7) => (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z); return d < 47 ? 0 : Math.max(t, -(d - 47) * k + Math.sin(a * s) * Math.min(2.4, (d - 47) * .3)); }, dag: (k = .8, t = 34, s = 5) => (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z); return d < 47 ? 0 : Math.min(t, (d - 47) * k) * (.7 + Math.sin(a * s) * .3) + Math.sin(a * 17) * Math.min(2.4, (d - 47) * .2); }, duz: (h = 0, s = 9) => (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z); return d < 47 ? 0 : h * Math.min(1, (d - 47) / 12) + Math.sin(a * s + d * .1) * Math.min(1.6, (d - 47) * .1); } };
// renk: içerisi, yakın kenar, uzak
export const boya = (ic, k1, k2, dd = 64) => (c, x, z, y, e, r) => { const d = Math.hypot(x, z); c.set(d < 47 ? ic : d < dd ? k1 : k2); c.offsetHSL(0, 0, (r - .5) * .05); };
