// Eski kelimeler: yeni bölümde önceki bölümlerin kelimeleri kendiliğinden geri gelir
import { YL } from './yeniler.js';
export const HAFTA_SAYI = { A1: 30, A2: 30, B1: 80, B2: 90 }, ESKI_HAFTA = 10;
const kay = K => { const E = K.eski ||= {}; E.b ||= {}; E.k ||= {}; return E; };
// kelime daha önce kaç bölümde geri geldi (n: şimdiki bölüm sayılmaz)
export function kacKez(K, n) { const E = kay(K), S = {}; for (const b in E.b) if (+b !== n) for (const w of E.b[b]) S[w] = (S[w] || 0) + 1; return S; }
export const eskiSecili = (K, n) => kay(K).b[n] || null;
// seçim: bu haftadan 30 (B1 80, B2 90), eski haftalardan 10; önce hiç geri gelmeyenler, onların içinde de en çok yanlış yapılanlar. Tekrar listesindekiler zaten her gün geliyor, atlanır
export function eskiOneri(K, B, L, n, secili) {
  const bu = B.find(b => b.n === n), S = kacKez(K, n), var1 = new Set(secili), once = B.filter(b => b.n < n), hs = HAFTA_SAYI[bu?.seviye] || 30; const havuz = f => { const P = [...new Set(once.filter(f).flatMap(b => L[b.n] || []))].filter(w => !K.tekrar[w] && !var1.has(w)); const Z = K.zor || {}; return P.map((w, i) => [S[w] || 0, -(Z[w] || 0), i, w]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).map(q => q[3]); };
  const H = havuz(b => b.hafta === bu.hafta), G = havuz(b => b.hafta !== bu.hafta), T = hs + ESKI_HAFTA; let R = H.slice(0, hs); R = R.concat(G.slice(0, T - R.length)); return R.concat(H.slice(hs, hs + T - R.length)).slice(0, T);
}
// seçimi saklar: oynanmış görevler olduğu gibi kalır, kalan kelimeler onarlı yeni görevlere bölünür
export function eskiKaydet(K, n, L) {
  const E = kay(K), P = (E.k[n] || []).filter(p => K.gorev[p.id]), bitti = new Set(P.flatMap(p => p.w)), k = L.filter(w => !bitti.has(w)); let no = 1 + Math.max(-1, ...(E.k[n] || []).map(p => +p.id.split('_')[1])); const say = Math.ceil(k.length / 10), Y = []; for (let i = 0; i < say; i++) Y.push({ id: `eski${n}_${no++}`, w: k.slice(Math.floor(i * k.length / say), Math.floor((i + 1) * k.length / say)) }); E.k[n] = [...P, ...Y]; E.b[n] = [...bitti, ...k];
}
const KISI = [
  ['gma', 'park', 'balon', 'Hello, dear! Do you remember the old words?', 'Merhaba canım! Eski kelimeleri hatırlıyor musun?', 'They are in the balloons. Pop the right one!', 'Balonların içindeler. Doğru olanı patlat!', 'Wonderful! You never forget!', 'Harika! Sen hiç unutmuyorsun!'],
  ['deniz', 'beach', 'baskin', 'Oh no! The old monsters are back!', 'Olamaz! Eski canavarlar geri döndü!', 'You know these words. Help me!', 'Bu kelimeleri biliyorsun. Bana yardım et!', 'Thank you! They are gone.', 'Teşekkürler! Gittiler.'],
  ['uncle', 'station', 'baskin', 'Hi! I need your help at the station.', 'Selam! İstasyonda yardımına ihtiyacım var.', 'These monsters have old words. Be quick!', 'Bu canavarlarda eski kelimeler var. Çabuk ol!', 'Great job! You are very good.', 'Harika iş! Çok iyisin.'],
  ['elif', 'garden', 'balon', 'Hi! Let\'s play a memory game!', 'Selam! Hadi hafıza oyunu oynayalım!', 'Look at the balloons. Find the old words!', 'Balonlara bak. Eski kelimeleri bul!', 'You win again!', 'Yine sen kazandın!'],
];
// 2. bölümden sonra eski kelimeler yeni yerlerde ve yeni oyunlarda gelir
const KISI2 = [
  ['uncle', 'station', 'baskin', 'Hi! I need your help at the station.', 'Selam! İstasyonda yardımına ihtiyacım var.', 'These monsters have old words. Be quick!', 'Bu canavarlarda eski kelimeler var. Çabuk ol!', 'Great job! You are very good.', 'Harika iş! Çok iyisin.'],
  ['iris', 'ada', 'baskin', 'Help! There are monsters on my island!', 'İmdat! Adamda canavarlar var!', 'They are carrying old words. Do you remember them?', 'Eski kelimeler taşıyorlar. Onları hatırlıyor musun?', 'Thank you! My island is safe now.', 'Teşekkürler! Adam artık güvende.'],
  ['efe', 'school', 'penalti', 'Hey! Do you want a second match?', 'Hey! İkinci maçı ister misin?', 'This time the goal is full of old words!', 'Bu sefer kale eski kelimelerle dolu!', 'You win again! You never forget.', 'Yine sen kazandın! Hiç unutmuyorsun.'],
  ['leo', 'kapi2', 'vagon', 'The old cart is waiting for us!', 'Eski vagon bizi bekliyor!', 'There are old words on the signs. Hold on!', 'Tabelalarda eski kelimeler var. Sıkı tutun!', 'Wow! You are a very good driver.', 'Vay! Çok iyi bir sürücüsün.'],
];
// 3. bölümden sonra: rüyada, uçakta, gazete dağıtırken ve yarışmada
const KISI3 = [
  ['elif', 'garden', 'devmasa', 'I had a strange dream. I was very small!', 'Tuhaf bir rüya gördüm. Çok küçüktüm!', 'There was a giant cat, and old words on the table. Come into my dream!', 'Dev bir kedi vardı, masada da eski kelimeler. Rüyama gel!', 'You are faster than the cat!', 'Kediden daha hızlısın!'],
  ['pilot', 'havaalani', 'ucak', 'Hello again! Do you want to fly?', 'Yine merhaba! Uçmak ister misin?', 'The clouds are full of old words today!', 'Bugün bulutlar eski kelimelerle dolu!', 'What a good pilot!', 'Ne kadar iyi bir pilot!'],
  ['efe', 'sehir', 'gazete', 'Hey! There are more newspapers.', 'Hey! Daha çok gazete var.', 'There are old words on the boxes. Take the bike!', 'Kutuların üstünde eski kelimeler var. Bisikleti al!', 'Great job! You are very good.', 'Harika iş! Çok iyisin.'],
  ['nova', 's_university', 'yarisma', 'There is one more quiz today.', 'Bugün bir yarışma daha var.', 'All the questions are about old words.', 'Bütün sorular eski kelimeler hakkında.', 'You win again! You never forget.', 'Yine sen kazandın! Hiç unutmuyorsun.'],
];
// 4. bölümden sonra: denizin altında, Ay'da ve Yıldız Gezegeni'nde
const KISI4 = [
  ['deniz', 'beach', 'dalis', 'Hey! The water is beautiful today.', 'Hey! Su bugün çok güzel.', 'There are old words in the bubbles. Swim and find them!', 'Kabarcıklarda eski kelimeler var. Yüz ve onları bul!', 'You are a fish now, ha ha!', 'Artık bir balıksın, ha ha!'],
  ['mia', 'aybaz', 'telsiz', 'Listen! Somebody is talking to us from the stars.', 'Dinle! Biri bizimle yıldızlardan konuşuyor.', 'They are saying old words. Turn the dish and find them!', 'Eski kelimeler söylüyorlar. Çanağı çevir ve onları bul!', 'Good ears, captain!', 'Kulakların iyi, kaptan!'],
  ['mia', 'garaj', 'golf', 'The balls are ready. Do you want to play golf again?', 'Toplar hazır. Yine golf oynamak ister misin?', 'There are old words on the flags today.', 'Bugün bayrakların üstünde eski kelimeler var.', 'You play better than me!', 'Benden iyi oynuyorsun!'],
  ['yogr', 'yuva', 'hafiza', 'We are playing a memory game at school.', 'Okulda hafıza oyunu oynuyoruz.', 'The words are old, but do you remember them?', 'Kelimeler eski ama onları hatırlıyor musun?', 'Wonderful! You never forget!', 'Harika! Sen hiç unutmuyorsun!'],
];
// 5. bölümden sonra: meydanda, eski istasyonda ve Eski Kasaba'da
const KISI5 = [
  ['bekci', 'plaza', 'baskin', 'Oh no! Yesterday\'s monsters are here again!', 'Olamaz! Dünkü canavarlar yine burada!', 'They have old words. You know them. Help me!', 'Onlarda eski kelimeler var. Sen onları biliyorsun. Bana yardım et!', 'Thank you! Now it is quiet again.', 'Teşekkürler! Şimdi yine sessiz.'],
  ['garsef', 'gar', 'hafiza', 'The next train is late. Do you want to play a game?', 'Sıradaki tren geç kaldı. Oyun oynamak ister misin?', 'These old tickets have old words. Find the pairs!', 'Bu eski biletlerde eski kelimeler var. Eşleri bul!', 'You remember everything!', 'Her şeyi hatırlıyorsun!'],
  ['fox', 'eski', 'kovala', 'Those kids are playing again. Quick!', 'O çocuklar yine oyun oynuyor. Çabuk!', 'They are under the old words. Read the signs and run!', 'Eski kelimelerin altındalar. Tabelaları oku ve koş!', 'You are the best detective here!', 'Buradaki en iyi dedektif sensin!'],
  ['mini', 'saha', 'pas', 'Beep! One more game, please!', 'Bip! Bir maç daha, lütfen!', 'My friends have old words. Pass the ball to the right one!', 'Arkadaşlarımda eski kelimeler var. Topu doğru olana at!', 'GOAL! I like playing with you.', 'GOL! Seninle oynamayı seviyorum.'],
];
// 6. bölümden sonra: mutfakta ve gelecekteki kasabada
const KISI6 = [
  ['mom', 'home', 'yuvarla', 'The shopping bag fell down again!', 'Alışveriş torbası yine düştü!', 'Old words are on the floor. Roll the ball to the right picture!', 'Yerde eski kelimeler var. Topu doğru resme yuvarla!', 'My kitchen is clean. Thank you!', 'Mutfağım temiz. Teşekkürler!'],
  ['bobo', 'pizza26', 'hafiza', 'My pizza is in the oven. Let\'s play a game!', 'Pizzam fırında. Hadi bir oyun oynayalım!', 'These cards have old words. Find the pairs!', 'Bu kartlarda eski kelimeler var. Eşlerini bul!', 'You remember everything! The pizza is ready.', 'Her şeyi hatırlıyorsun! Pizza hazır.'],
  ['zoe', 'pist26', 'ucak26', 'The wind is good today. Let\'s fly!', 'Bugün rüzgar güzel. Hadi uçalım!', 'The rings have old words. Fly into the right one!', 'Halkalarda eski kelimeler var. Doğru olandan geç!', 'You never forget a word!', 'Hiçbir kelimeyi unutmuyorsun!'],
  ['zoe', 'lab26', 'kural', 'The word blocks are awake again.', 'Kelime blokları yine uyandı.', 'Look at the picture. Push the right old word!', 'Resme bak. Doğru eski kelimeyi it!', 'Now the lab is quiet.', 'Şimdi laboratuvar sessiz.'],
];
// 7. bölümden sonra: Gece Sirki'nde
const KISI7 = [
  ['coco', 'yuz7', 'bardak', 'I found three old cups in my bag.', 'Çantamda üç eski bardak buldum.', 'There are old words under them. Watch carefully!', 'Altlarında eski kelimeler var. Dikkatle izle!', 'Your eyes are faster than my hands!', 'Gözlerin ellerimden hızlı!'],
  ['bruno', 'atlik7', 'zipzip', 'I made a new game for rabbits. Do you want to try it?', 'Tavşanlar için yeni bir oyun yaptım. Denemek ister misin?', 'Jump up on the old words. Don\'t look down!', 'Eski kelimelerin üstünde yukarı zıpla. Aşağı bakma!', 'You jump higher than my lion!', 'Aslanımdan daha yükseğe zıplıyorsun!'],
  ['tina', 'sirk', 'kalabalik', 'Some visitors have old pictures in their hands.', 'Bazı ziyaretçilerin elinde eski resimler var.', 'Bring me the right person every time!', 'Her seferinde bana doğru kişiyi getir!', 'Nobody got lost today. Thank you!', 'Bugün kimse kaybolmadı. Teşekkürler!'],
  ['grand', 'gise7', 'gise', 'Tonight the tickets are old pictures.', 'Bu gece biletler eski resimler.', 'Open the gate only for the right picture!', 'Kapıyı yalnız doğru resme aç!', 'Perfect! I can go home early.', 'Mükemmel! Eve erken gidebilirim.'],
];
// eski kelime görevlerini yeni görevlerin arasına eşit aralıkla yerleştirir
export function eskiGorev(K, D, n) {
  const P = kay(K).k[n] || [], Y = D.gorev.filter(g => !g.eski), say = P.length; if (!say) { D.gorev = Y; return; } const ara = Y.length / (say + 1), R = []; let k = 0;
  Y.forEach((g, i) => { while (k < say && i >= Math.round(ara * (k + 1))) { R.push(yap(P[k], k)); k++; } R.push(g); }); while (k < say) { R.splice(R.length - 1, 0, yap(P[k], k)); k++; } D.gorev = R;
  function yap(p, i) { const [kim, yer, t, a1, a2, b1, b2, z1, z2] = (YL.find(b => b.n === n)?.kisi || (n > 6 ? KISI7 : n > 5 ? KISI6 : n > 4 ? KISI5 : n > 3 ? KISI4 : n > 2 ? KISI3 : n > 1 ? KISI2 : KISI))[+p.id.split('_')[1] % 4]; return { id: p.id, ad: `Eski kelimeler ${i + 1}`, en: 'Old friends', kim, yer, sky: 'day', tekrar: 1, eski: 1, w: p.w, t, serbest: t === 'balon' ? 1 : 0, nerede: yer, genel: 1, gd: '', a: [{ k: kim, en: a1, tr: a2 }, { k: kim, en: b1, tr: b2 }], z: [{ k: kim, en: z1, tr: z2 }] }; }
}
