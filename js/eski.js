// Eski kelimeler: yeni bölümde önceki günlerin kelimeleri de sırayla geri gelir
export const HAFTA_SAYI = { A1: 30, A2: 30, B1: 80, B2: 90 }, ESKI_HAFTA = 10;
// B: bölüm listesi [{n, hafta, seviye}], L: {bölüm no: [kelime...]}, K: kayıt. Seçim bölüm başına bir kez yapılır ve saklanır.
export function eskiSec(K, B, L, n) {
  K.eski ||= { b: {}, p: {} }; const E = K.eski, bu = B.find(b => b.n === n); if (E.b[n]) return E.b[n]; if (!bu) return [];
  const once = B.filter(b => b.n < n), H = [...new Set(once.filter(b => b.hafta === bu.hafta).flatMap(b => L[b.n] || []))], G = [...new Set(once.filter(b => b.hafta !== bu.hafta).flatMap(b => L[b.n] || []))], R = [];
  // kaldığı yerden devam eder, sona gelince başa döner; tekrar listesindekiler zaten her gün geldiği için atlanır
  const al = (P, k, say) => { let i = E.p[k] || 0, son = i, d = 0; for (let t = 0; t < P.length && d < say; t++, i++) { const w = P[i % P.length]; if (K.tekrar[w] || R.includes(w)) continue; R.push(w); d++; son = i + 1; } if (P.length) E.p[k] = son >= P.length * 2 ? son % P.length : son; return d; };
  const hs = HAFTA_SAYI[bu.seviye] || 30, a = al(H, 'h' + bu.hafta, hs), b = al(G, 'g', ESKI_HAFTA + hs - a); if (b < ESKI_HAFTA && H.length) al(H, 'h' + bu.hafta, ESKI_HAFTA - b);
  return E.b[n] = R;
}
const KISI = [
  ['gma', 'park', 'balon', 'Hello, dear! Do you remember the old words?', 'Merhaba canım! Eski kelimeleri hatırlıyor musun?', 'They are in the balloons. Pop the right one!', 'Balonların içindeler. Doğru olanı patlat!', 'Wonderful! You never forget!', 'Harika! Sen hiç unutmuyorsun!'],
  ['deniz', 'beach', 'baskin', 'Oh no! The old monsters are back!', 'Olamaz! Eski canavarlar geri döndü!', 'You know these words. Help me!', 'Bu kelimeleri biliyorsun. Bana yardım et!', 'Thank you! They are gone.', 'Teşekkürler! Gittiler.'],
  ['uncle', 'station', 'baskin', 'Hi! I need your help at the station.', 'Selam! İstasyonda yardımına ihtiyacım var.', 'These monsters have old words. Be quick!', 'Bu canavarlarda eski kelimeler var. Çabuk ol!', 'Great job! You are very good.', 'Harika iş! Çok iyisin.'],
  ['elif', 'garden', 'balon', 'Hi! Let\'s play a memory game!', 'Selam! Hadi hafıza oyunu oynayalım!', 'Look at the balloons. Find the old words!', 'Balonlara bak. Eski kelimeleri bul!', 'You win again!', 'Yine sen kazandın!'],
];
// seçilen eski kelimelerden onar kelimelik görevler yapıp yeni görevlerin arasına eşit aralıkla yerleştirir
export function eskiGorev(D, L, n) {
  if (!L.length) return; const P = []; const say = Math.max(1, Math.round(L.length / 10)); for (let i = 0; i < say; i++) P.push(L.slice(Math.floor(i * L.length / say), Math.floor((i + 1) * L.length / say))); const Y = D.gorev.slice(), ara = Y.length / (say + 1), R = []; let k = 0;
  Y.forEach((g, i) => { while (k < say && i >= Math.round(ara * (k + 1))) R.push(yap(k++)); R.push(g); }); if (k < say) R.splice(R.length - 1, 0, ...P.slice(k).map(() => yap(k++))); D.gorev = R;
  function yap(i) { const [kim, yer, t, a1, a2, b1, b2, z1, z2] = KISI[i % KISI.length]; return { id: `eski${n}_${i}`, ad: `Eski kelimeler ${i + 1}`, en: 'Old friends', kim, yer, sky: 'day', tekrar: 1, eski: 1, w: P[i], t, serbest: t === 'balon' ? 1 : 0, nerede: yer, gd: '', a: [{ k: kim, en: a1, tr: a2 }, { k: kim, en: b1, tr: b2 }], z: [{ k: kim, en: z1, tr: z2 }] }; }
}
