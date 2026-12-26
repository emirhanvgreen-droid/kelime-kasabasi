// Eski kelimeler: yeni bölümde önceki bölümlerden hangi kelimelerin geri geleceğini oyuncu seçer
export const HAFTA_SAYI = { A1: 30, A2: 30, B1: 80, B2: 90 }, ESKI_HAFTA = 10;
const kay = K => { const E = K.eski ||= {}; E.b ||= {}; E.k ||= {}; return E; };
// kelime daha önce kaç bölümde geri geldi (n: şimdiki bölüm sayılmaz)
export function kacKez(K, n) { const E = kay(K), S = {}; for (const b in E.b) if (+b !== n) for (const w of E.b[b]) S[w] = (S[w] || 0) + 1; return S; }
export const eskiSecili = (K, n) => kay(K).b[n] || null;
// sıradan öneri: bu haftadan 30 (B1 80, B2 90), eski haftalardan 10; önce hiç geri gelmeyenler. Tekrar listesindekiler zaten her gün geliyor, atlanır
export function eskiOneri(K, B, L, n, secili) {
  const bu = B.find(b => b.n === n), S = kacKez(K, n), var1 = new Set(secili), once = B.filter(b => b.n < n), hs = HAFTA_SAYI[bu?.seviye] || 30; const havuz = f => { const P = [...new Set(once.filter(f).flatMap(b => L[b.n] || []))].filter(w => !K.tekrar[w] && !var1.has(w)); return P.map((w, i) => [S[w] || 0, i, w]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(q => q[2]); };
  const H = havuz(b => b.hafta === bu.hafta), G = havuz(b => b.hafta !== bu.hafta), T = hs + ESKI_HAFTA; let R = H.slice(0, hs); R = R.concat(G.slice(0, T - R.length)); return R.concat(H.slice(hs, hs + T - R.length)).slice(0, T);
}
// seçimi saklar: oynanmış görevler olduğu gibi kalır, kalan kelimeler onarlı yeni görevlere bölünür
export function eskiKaydet(K, n, L) {
  const E = kay(K), P = (E.k[n] || []).filter(p => K.gorev[p.id]), bitti = new Set(P.flatMap(p => p.w)), k = L.filter(w => !bitti.has(w)); let no = 1 + Math.max(-1, ...(E.k[n] || []).map(p => +p.id.split('_')[1])); const say = Math.ceil(k.length / 10), Y = []; for (let i = 0; i < say; i++) Y.push({ id: `eski${n}_${no++}`, w: k.slice(Math.floor(i * k.length / say), Math.floor((i + 1) * k.length / say)) }); E.k[n] = [...P, ...Y]; E.b[n] = [...bitti, ...k];
}
export const eskiOynanan = (K, n) => new Set((kay(K).k[n] || []).filter(p => K.gorev[p.id]).flatMap(p => p.w));
const KISI = [
  ['gma', 'park', 'balon', 'Hello, dear! Do you remember the old words?', 'Merhaba canım! Eski kelimeleri hatırlıyor musun?', 'They are in the balloons. Pop the right one!', 'Balonların içindeler. Doğru olanı patlat!', 'Wonderful! You never forget!', 'Harika! Sen hiç unutmuyorsun!'],
  ['deniz', 'beach', 'baskin', 'Oh no! The old monsters are back!', 'Olamaz! Eski canavarlar geri döndü!', 'You know these words. Help me!', 'Bu kelimeleri biliyorsun. Bana yardım et!', 'Thank you! They are gone.', 'Teşekkürler! Gittiler.'],
  ['uncle', 'station', 'baskin', 'Hi! I need your help at the station.', 'Selam! İstasyonda yardımına ihtiyacım var.', 'These monsters have old words. Be quick!', 'Bu canavarlarda eski kelimeler var. Çabuk ol!', 'Great job! You are very good.', 'Harika iş! Çok iyisin.'],
  ['elif', 'garden', 'balon', 'Hi! Let\'s play a memory game!', 'Selam! Hadi hafıza oyunu oynayalım!', 'Look at the balloons. Find the old words!', 'Balonlara bak. Eski kelimeleri bul!', 'You win again!', 'Yine sen kazandın!'],
];
// eski kelime görevlerini yeni görevlerin arasına eşit aralıkla yerleştirir
export function eskiGorev(K, D, n) {
  const P = kay(K).k[n] || [], Y = D.gorev.filter(g => !g.eski), say = P.length; if (!say) { D.gorev = Y; return; } const ara = Y.length / (say + 1), R = []; let k = 0;
  Y.forEach((g, i) => { while (k < say && i >= Math.round(ara * (k + 1))) { R.push(yap(P[k], k)); k++; } R.push(g); }); while (k < say) { R.splice(R.length - 1, 0, yap(P[k], k)); k++; } D.gorev = R;
  function yap(p, i) { const [kim, yer, t, a1, a2, b1, b2, z1, z2] = KISI[+p.id.split('_')[1] % KISI.length]; return { id: p.id, ad: `Eski kelimeler ${i + 1}`, en: 'Old friends', kim, yer, sky: 'day', tekrar: 1, eski: 1, w: p.w, t, serbest: t === 'balon' ? 1 : 0, nerede: yer, gd: '', a: [{ k: kim, en: a1, tr: a2 }, { k: kim, en: b1, tr: b2 }], z: [{ k: kim, en: z1, tr: z2 }] }; }
}
