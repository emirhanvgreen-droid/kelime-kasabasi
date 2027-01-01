// 67. bölümün bilgileri: Son Kelime, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(67, {
  key: 'kitap67g', ad: 'Büyük Kitap', mini: '#fff4d8', hos: ['The Great Book', 'Tanıştığın her kelime burada yaşıyor'],
  id: ['ilksayfa67', 'ruzgar67', 'kamp67', 'kule67', 'firtina67', 'sonsayfa67'], yen: ['The first page', 'The hill of flying letters', 'The camp of friends', 'The Word Tower', 'The gate of the storm', 'The last page'], ner: ['ilk sayfada', 'uçan harfler tepesinde', 'dostlar kampında', 'Kelime Kulesi\'nin dibinde', 'fırtına kapısında', 'son sayfada'],
  y: arazi.ada(1.6, -60, 8), renk: boya('#fff4d8', '#e8d4a0', '#c8a86a', 54), sky: { top: '#3a6ad8', bot: '#ffe8b8', fog: '#fff0d0', sun: '#fff4c8', si: 2.8, amb: '#fffaf0', gr: '#d8c090', ai: 2, night: 0 },
  kapi: [18, 104], ken: 'The open book', kyazi: 'Kitabın içine gir', donus: ['Welcome home, {ad}!', 'Kasabadasın. Artık her tabelayı okuyabiliyorsun'], kapali: ['The book is still closed', 'Kitap henüz kapalı. Önce ilk sayfada Abby ile konuş'], knere: 'Kasabanın güneyindeki dev kitaptan', env: [['wind', 0, .9]],
  ik: { kn67: '<path d="M12 12C9 5 4 4 2 5c0 5 3 9 7 9-2 2-2 4-1 5 2 0 4-2 4-5z"/><path d="M12 12c3-7 8-8 10-7 0 5-3 9-7 9 2 2 2 4 1 5-2 0-4-2-4-5z"/>', sk67: '<path d="M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14"/>' },
  sarki: [['sonkelime', 'Son Kelime', 'Bütün yolculuğun şarkısı']],
  rozet: [['sonsayfa67', 'Durmayan kişi', '67. bölümü tamamla, son kelimeyi yaz', K => K.gorev.sonsayfa67], ['kanat67', 'Uçan İngilizce', 'Kanatlarla 12 uçan kelime yakala', K => Object.keys(K.kanat67 || {}).length >= 12]],
  toyun: [['uc67', 'kn67', 'Doğru halkadan uç', 'Kanat çırp, doğru resmin halkasından geç', 'ilksayfa67'], ['konus67', 'sk67', 'Kitabın sayfaları', 'Açılan sayfadaki doğru resme atla', 'kule67']],
  yeni3: { uc67: ['ilksayfa67y', 'abby67'], konus67: ['kamp67y', 'zack67'] },
  kisi: [
    ['abby67', 'ilksayfa67y', 'uc67', 'I have visited every letter now. Q is very lonely. I told U about it, and they have moved in together.', 'Artık her harfi ziyaret ettim. Q çok yalnızdı. U\'ya söyledim, birlikte yaşamaya başladılar.', 'Fly through the ring with the right picture!', 'Doğru resmin halkasından uç!', 'You are flying in English!', 'İngilizce uçuyorsun!'],
    ['zack67', 'kamp67y', 'konus67', 'I slept for eleven hours. Nobody needed me. It was wonderful. Please need me a little tomorrow.', 'On bir saat uyudum. Kimseye lazım olmadım. Harikaydı. Yarın lütfen bana biraz ihtiyaç duy.', 'Jump onto the right picture in the book!', 'Kitaptaki doğru resme atla!', 'I wrote that one down!', 'Bunu da yazdım!'],
    ['nela66', 'inis66y', 'gizlen66', 'Number one came home! With milk! Thirty years old, but still. We are three now. It is very loud.', 'Bir numara eve geldi! Sütle! Otuz yıllık ama olsun. Artık üç kişiyiz. Çok gürültülü.', 'Put on the cloak, and go to the right picture!', 'Pelerini giy, doğru resmin yanına git!', 'I didn\'t see you at all!', 'Seni hiç görmedim!'],
    ['alen66', 'mahalle66y', 'bardak66', 'I am looking up my name in the Great Book. It says, "Alen: see also, himself." I have read it nine times.', 'Büyük Kitap\'ta adıma bakıyorum. "Alen: ayrıca bakınız, kendisi" yazıyor. Dokuz kez okudum.', 'Watch the cup with the right picture!', 'Doğru resmin bardağını takip et!', 'You have sharp eyes!', 'Gözlerin keskinmiş!'],
  ],
  sapka: [['defne67', 'Altın defne tacı', 1200], ['kitap67s', 'Açık kitap şapka', 680]], arac: [['*kitap67', 'Uçan kitap', 7500]],
  wear: {
    defne67: b => { b.add(G.tor(.06), 0, .1, 0, .37, .37, .6, '#d8a020', 0, PI / 2); for (let i = 0; i < 14; i++) { const a = -2.5 + i * .385; b.add(G.sph(7, 5), Math.sin(a) * .4, .16 + (i % 2) * .09, Math.cos(a) * .4, .05, .13, .03, i % 2 ? '#ffcf2e' : '#ffe27a', a, .5, .3); } b.sph(0, .2, .4, .06, .06, .04, '#e8483a', 9, 7); },
    kitap67s: b => { for (const s of [-1, 1]) b.add(G.box(), s * .24, .2, 0, .5, .05, .58, '#a8283a', 0, 0, s * .34).add(G.box(), s * .23, .25, 0, .46, .06, .52, '#fffaf0', 0, 0, s * .34); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) b.add(G.box(), s * .23, .29, -.18 + i * .12, .3, .01, .025, '#8a7a5a', 0, 0, s * .34); b.box(0, .08, 0, .08, .07, .58, '#a8283a', 0, 0).box(.04, .06, .32, .05, .02, .16, '#ffcf2e', 0, 0); },
  },
  giysi: [['g_yazar67', 'ceket', 'writer\'s coat', 'yazar paltosu', 980, { c: '#3a4a7a', yaka: '#ffcf2e' }], ['g_67', 'ust', '"I didn\'t stop" T-shirt', '"Durmadım" tişörtü', 340, { c: '#fff4d8' }], ['g_altin67', 'ayak', 'golden shoes', 'altın ayakkabı', 690, { c: '#ffcf2e' }]],
  esyaYap: {
    buyukkitap67: b => { b.cyl(0, 0, 0, .32, .06, '#5a3a24', 20).cyl(0, .06, 0, .07, .6, '#8a5a34', 10); for (const s of [-1, 1]) b.add(G.box(), s * .3, .8, 0, .62, .05, .74, '#a8283a', 0, 0, s * .2).add(G.box(), s * .29, .85, 0, .58, .07, .68, '#fffaf0', 0, 0, s * .2); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) b.add(G.box(), s * .29, .893, -.24 + i * .1, .42 - (i % 3) * .06, .01, .02, '#8a7a5a', 0, 0, s * .2); b.box(0, .7, 0, .1, .08, .76, '#a8283a', 0, 0); },
    kanat67e: b => { b.cyl(0, 0, 0, .26, .05, '#5a3a24', 18).cyl(0, .05, 0, .04, .7, '#8a5a34', 8); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.add(G.box(), s * (.16 + i * .1), .9 - i * .07, 0, .1, .5 - i * .05, .03, i % 2 ? '#fffaf0' : '#f4e8c8', 0, 0, -s * (.3 + i * .18)); b.sph(0, .84, .02, .08, .1, .06, '#ffcf2e', 9, 7); },
  },
  esya: [['buyukkitap67', '*buyukkitap67', 'Great Book on a stand', 'sehpada Büyük Kitap', 880, 78, 14, 0, 1, 0, .6, .6], ['kanat67e', '*kanat67e', 'paper wings on a stand', 'sehpada kağıt kanatlar', 640, 81, 14, 0, 1, 0, .6, .5]],
  kadro: {
    abby67: { m: 'woman-b', s: .74, skin: '#f4c8a0', hair: '#d8782a', c: {}, w: [], ad: 'Abby' },
    zack67: { m: 'business-man', s: .96, skin: '#f0c8a8', hair: '#f4f4f8', brow: '#e0e0e8', c: { Black: '#5a4a8a', DarkGrey: '#4a3a7a', Grey: '#6a5a9a', White: '#fff4d8' }, w: [], ad: 'Zack' },
  },
  sahne(y, K1) { if (K1.sonsayfa67) { y('abby67', 'sonsayfa67y', 2.4, 1); } },
});
