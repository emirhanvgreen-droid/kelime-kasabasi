// 62. bölümün bilgileri: Paradoks Evi, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(62, {
  key: 'paradoks62g', ad: 'Paradoks Evi', mini: '#d8c8f0', hos: ['The Paradox House', 'Küçüğün büyük, uzağın yakın olduğu yer'],
  id: ['hol62', 'ayna62', 'masal62', 'oda62', 'dukkan62', 'cati62'], yen: ['The upside down stairs', 'The seven doors', 'The impossible arch', 'The giant bed', 'The heavy words', 'The blue trees'], ner: ['ters merdivenin dibinde', 'yedi kapının önünde', 'imkansız kemerde', 'dev yatağın yanında', 'ağır sözlerin odasında', 'mavi ağaçların altında'],
  y: arazi.ada(.7, -26, 4), renk: boya('#e4dcf4', '#c8b8e8', '#a8c8f0', 58), sky: { top: '#8a78d8', bot: '#ffe4ec', fog: '#e4d4f0' },
  kapi: [-124, -14], ken: 'The door in the air', kyazi: 'Eve gir', donus: ['Was it a dream?', 'Kasabadasın. Cebindeki fincan çok küçülmüş'], kapali: ['The door has no house', 'Kapının arkasında ev yok gibi. Önce postacı Theo ile konuş'], knere: 'Kasabanın batısındaki havada duran kapıdan', env: [['sihir', 0, 1.2], ['ruzgar', 0, .6]],
  ik: { bk62: '<path d="M4 12s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z"/><circle cx="12" cy="12" r="2.500"/><path d="M19 3h3v3M22 3l-4 4M5 21H2v-3M2 21l4-4"/>', kt62: '<rect x="3" y="13" width="6" height="7"/><rect x="11" y="6" width="10" height="14"/><path d="M5 9l2-2 2 2"/>' },
  sarki: [['paradoks', 'Tavana İnen Merdiven', 'Dönüp dolaşıp aynı yere gelen bir vals']],
  rozet: [['cati62', 'Son pencere', '62. bölümü tamamla, evin penceresi açılsın', K => K.gorev.cati62], ['bakis62', 'Büyük düşünen', 'Eldivenle 12 oyuncağı dev yap', K => Object.keys(K.bakis62 || {}).length >= 12]],
  toyun: [['boyut62', 'kt62', 'Küp büyüt', 'Doğru resmin önüne koca bir küp bırak', 'hol62'], ['yedi62', 'bk62', 'Yedi kapı', 'Doğru resmin kapısını bul, kapılar yer değiştirir', 'ayna62']],
  yeni3: { boyut62: ['hol62y', 'theo62'], yedi62: ['ayna62y', 'ines62'] },
  kisi: [
    ['theo62', 'hol62y', 'boyut62', 'I deliver letters here every day now. I always bring them by foot, and I always arrive yesterday.', 'Artık her gün buraya mektup getiriyorum. Hep yürüyerek geliyorum ve hep dün varıyorum.', 'Put a big cube in front of the right picture!', 'Doğru resmin önüne büyük bir küp koy!', 'Big enough to live in!', 'İçinde yaşanacak kadar büyük!'],
    ['ines62', 'ayna62y', 'yedi62', 'Today I am nine. Tomorrow I will be seventy again, because I have an appointment.', 'Bugün dokuz yaşındayım. Yarın yine yetmiş olacağım, çünkü randevum var.', 'Find the door with the right picture!', 'Doğru resmin olduğu kapıyı bul!', 'The house likes you!', 'Ev seni sevdi!'],
    ['dusty61', 'sessiz61y', 'ipcek61', 'I fell off the stairs in that house, and I landed on the roof. Best day of my life.', 'O evde merdivenden düştüm ve çatıya indim. Hayatımın en güzel günü.', 'Pull the right box with your rope!', 'İpinle doğru kutuyu çek!', 'What a catch!', 'Ne yakalayış!'],
    ['vera61', 'dava61y', 'isik61', 'Ines drew me a poster. Everybody in it has blue hair. I have never looked better.', 'Ines bana bir afiş çizdi. Herkesin saçı mavi. Hiç bu kadar güzel görünmemiştim.', 'Stand in front of the right picture before the light goes out!', 'Işık sönmeden doğru resmin önüne geç!', 'And... cut! Beautiful.', 'Ve... kestik! Çok güzel.'],
  ],
  sapka: [['fincan62', 'Fincan şapka', 660], ['merdiven62', 'Merdivenli şapka', 710]], arac: [['*ev62', 'Yürüyen küçük ev', 5500]],
  wear: {
    fincan62: b => { b.cyl(0, .02, 0, .4, .46, '#fffaf0', 24, 1.16).cyl(0, .46, 0, .43, .03, '#8a5a34', 24).add(G.tor(.18), .54, .26, 0, .17, .19, .17, '#fffaf0', 0, 0).add(G.tor(.06), 0, .1, 0, .42, .42, .5, '#8a78d8', 0, PI / 2).sph(-.06, .3, .46, .1, .09, .03, '#ffcf2e', 9, 7).sph(.05, .36, .46, .06, .06, .03, '#ffcf2e', 8, 6); },
    merdiven62: b => { b.cyl(0, .02, 0, .4, .2, '#8a78d8', 22); for (let i = 0; i < 9; i++) { const a = i * .7; b.box(Math.sin(a) * .24, .2 + i * .07, Math.cos(a) * .24, .2, .07, .14, i % 2 ? '#ffe4ec' : '#fffaf0', a, 0); } b.cyl(0, .2, 0, .05, .7, '#8a78d8', 8).sph(0, .94, 0, .08, .08, .08, '#ffcf2e', 9, 7); },
  },
  giysi: [['g_posta62', 'ceket', 'postman jacket', 'postacı ceketi', 680, { c: '#3a5a9a', yaka: '#ffcf2e' }], ['g_62', 'ust', 'blue trees T-shirt', 'mavi ağaçlı tişört', 295, { c: '#8a78d8' }], ['g_terlik62', 'ayak', 'house slippers', 'ev terliği', 240, { c: '#ffb0c8' }]],
  esyaYap: {
    ev62: b => { b.cyl(0, 0, 0, .5, .08, '#a8c8f0', 22).box(0, .08, 0, .6, .6, .5, '#ffe4ec', 0, 0).add(G.cone(4), 0, .86, 0, .52, .4, .46, '#8a78d8', PI / 4).box(0, .08, .26, .14, .28, .02, '#c8483a', 0, 0).box(-.18, .4, .26, .12, .12, .02, '#a8e0ff', 0, 0).box(.2, 1, 0, .1, .28, .1, '#c8483a', 0, 0); for (let i = 0; i < 5; i++) b.box(.34 + (i % 2) * .03, .1 + i * .13, .2 - i * .1, .14, .04, .1, '#fffaf0', 0, 0); for (const [x, z] of [[-.36, .2], [-.34, -.2]]) b.cyl(x, .08, z, .03, .2, '#8a5a34', 6).sph(x, .36, z, .12, .12, .12, '#4a90e8', 9, 7); },
    saat62: b => { b.box(0, 0, 0, .5, 1.5, .3, '#8a78d8', 0, 0).add(G.cyl(22, 1), 0, 1.2, .16, .2, .03, .2, '#fffaf0', 0, PI / 2).box(0, 1.24, .19, .02, .12, .01, '#22284a', 0, 0).box(.04, 1.2, .19, .1, .02, .01, '#22284a', 0, 0).box(0, .2, .16, .34, .7, .02, '#ffe4ec', 0, 0).sph(.05, .4, .18, .08, .08, .03, '#ffcf2e', 9, 7).box(.02, .46, .18, .02, .4, .01, '#ffcf2e', 0, 0).add(G.cone(4), 0, 1.62, 0, .36, .26, .24, '#6a58b8', PI / 4); },
  },
  esya: [['ev62', '*ev62', 'little Paradox House', 'küçük Paradoks Evi', 560, 78, 14, 0, 1, 0, .8, .8], ['saat62', '*saat62', '"maybe" clock', '"belki" saati', 450, 81, 14, 0, 1, 0, .5, .4]],
  kadro: {
    theo62: { m: 'hoodie-man', s: .97, skin: '#7a4a2e', hair: '#1a1214', c: { DarkGrey: '#3a5a9a', Grey: '#3a5a9a', White: '#ffcf2e', Black: '#22304e' }, w: [], ad: 'Theo' },
    ines62: { m: 'woman-a', s: .92, skin: '#f0d0b8', hair: '#f0f0f8', brow: '#d0d0dc', c: { Red: '#4a90e8', White: '#ffe4ec', Blue: '#8a78d8' }, w: [], ad: 'Ines' },
  },
  sahne(y, K1) { if (K1.cati62) { y('theo62', 'cati62y', 2.6, 1); } },
});
