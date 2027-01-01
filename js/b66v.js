// 66. bölümün bilgileri: Kopya Gezegen, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(66, {
  key: 'kopya66g', ad: 'Kopya Gezegen', mini: '#b8a0d8', hos: ['The Copy Planet', 'Dünya\'ya hoş geldin! Yani, neredeyse'],
  id: ['inis66', 'mahalle66', 'makine66', 'depo66', 'gosteri66', 'ilk66'], yen: ['The landing field', 'The copied street', 'The copying machine', 'The storehouse', 'The copied art square', 'The hill of first things'], ner: ['iniş alanında', 'kopya mahallede', 'kopya makinesinin yanında', 'fazlalıklar deposunda', 'kopya sanat meydanında', 'ilk şeyler tepesinde'],
  y: arazi.dag(.5, 22, 7), renk: boya('#b8d8a0', '#b8a0d8', '#8a7ac0', 62), sky: { top: '#7a5ac8', bot: '#ffc8d8', fog: '#d8b8e0', sun: '#ffe8f0', si: 2.3, amb: '#f4e8ff', gr: '#9a8ab8', ai: 2.1, night: .1 },
  kapi: [-92, 100], ken: 'The twin doors', kyazi: 'Kopya kapıdan gir', donus: ['The real town! Or is it?', 'Kasabadasın. Elmalar yine yuvarlak, rahat ol'], kapali: ['The twin doors are copying each other', 'İkiz kapılar kapalı. Önce iniş alanındaki Nela ile konuş'], knere: 'Kasabanın güneybatısındaki ikiz kapılardan', env: [['wind', 0, .8]],
  ik: { pl66: '<path d="M12 4a3 3 0 0 1 3 3v1l4 12H5L9 8V7a3 3 0 0 1 3-3z" stroke-dasharray="3 2"/><path d="M12 9v11"/>', kp66: '<rect x="4" y="4" width="11" height="11" rx="2"/><rect x="9" y="9" width="11" height="11" rx="2" stroke-dasharray="3 2"/>' },
  sarki: [['kopyagez', 'İki Kere Aynı Şarkı', 'Kendini taklit eden uzaylı bir melodi']],
  rozet: [['ilk66', 'Bir numara', '66. bölümü tamamla, kimsenin yapmadığını yap', K => K.gorev.ilk66], ['pelerin66', 'Görünmez dost', 'Pelerinle 12 utangaç kopyayı şaşırt', K => Object.keys(K.pelerin66 || {}).length >= 12]],
  toyun: [['gizlen66', 'pl66', 'Görünmeden yaklaş', 'Pelerinle doğru resmin yanına git', 'inis66'], ['bardak66', 'kp66', 'Bardak karıştırma', 'Doğru resmin bardağını gözünle takip et', 'gosteri66']],
  yeni3: { gizlen66: ['inis66y', 'nela66'], bardak66: ['mahalle66y', 'alen66'] },
  kisi: [
    ['nela66', 'inis66y', 'gizlen66', 'A postcard has arrived! "The milk was very far away. I am coming home. N. number one." Should I clean the house?', 'Bir kartpostal geldi! "Süt çok uzaktaymış. Eve geliyorum. Bir numaralı N." Evi toplasam mı?', 'Put on the cloak, and go to the right picture!', 'Pelerini giy, doğru resmin yanına git!', 'I didn\'t see you at all!', 'Seni hiç görmedim!'],
    ['alen66', 'mahalle66y', 'bardak66', 'I have written a song. It is terrible. Nobody has ever heard anything like it. I am so proud.', 'Bir şarkı yazdım. Korkunç. Kimse böyle bir şey duymadı. Çok gururluyum.', 'Watch the cup with the right picture!', 'Doğru resmin bardağını takip et!', 'You have sharp eyes!', 'Gözlerin keskinmiş!'],
    ['pim65', 'tahta65y', 'daire65', 'They copied me on that planet. There are forty of me now. We have a club. I am the secretary.', 'O gezegende beni kopyalamışlar. Artık kırk taneyim. Kulübümüz var. Sekreteri benim.', 'Draw a circle around the right picture!', 'Doğru resmin çevresine daire çiz!', 'A perfect circle!', 'Kusursuz bir daire!'],
    ['margo65', 'kart65y', 'gecit65', 'I played against my own copy. We both lost. It was the best afternoon of my life.', 'Kendi kopyama karşı oynadım. İkimiz de kaybettik. Hayatımın en güzel öğleden sonrasıydı.', 'Run through the door with the right picture!', 'Doğru resmin kapısından koşarak geç!', 'Brilliant move!', 'Parlak bir hamle!'],
  ],
  sapka: [['elma66', 'Kare elma şapka', 620], ['anten66', 'Uzaylı antenleri', 580]], arac: [['*ikiz66', 'İki önlü araba', 5900]],
  wear: {
    elma66: b => { b.box(0, .06, 0, .62, .56, .62, '#e8483a', 0, 0).box(0, .6, 0, .5, .05, .5, '#f0685a', 0, 0).cyl(0, .62, 0, .035, .2, '#6a4428', 7).add(G.sph(8, 5), .13, .78, 0, .16, .04, .09, '#4aa85a', .3, 0, .4).box(-.14, .3, .31, .1, .14, .02, '#ffb0a8', 0, 0); },
    anten66: b => { b.add(G.tor(.14), 0, .04, 0, .37, .37, .6, '#8a5ae0', 0, PI / 2); for (const s of [-1, 1]) b.add(G.cyl(7, 1), s * .2, .28, 0, .025, .5, .025, '#8a5ae0', 0, 0, -s * .3).sph(s * .28, .56, 0, .11, .11, .11, '#8aff9a', 11, 8).sph(s * .28, .56, .09, .05, .05, .03, '#22304a', 7, 5); },
  },
  giysi: [['g_uzay66', 'ceket', 'silver space coat', 'gümüş uzay paltosu', 760, { c: '#c0c8d8', yaka: '#8a5ae0' }], ['g_66', 'ust', '"WELCOMB" T-shirt', '"WELCOMB" yazılı tişört', 320, { c: '#b8a0d8' }], ['g_ikiz66', 'ayak', 'two left shoes', 'iki sol ayakkabı', 290, { c: '#8aff9a' }]],
  esyaYap: {
    kopya66e: b => { b.box(0, 0, 0, .8, .7, .6, '#d8dce8', 0, 0).box(0, .7, 0, .84, .07, .64, '#8a94b0', 0, 0).box(0, .78, -.06, .7, .04, .46, '#5a6480', -0, 0).box(.28, .78, .24, .14, .04, .1, '#8aff9a', 0, 0).box(-.5, .36, 0, .24, .04, .4, '#8a94b0', 0, 0).box(-.5, .41, 0, .2, .02, .32, '#fffaf0', 0, 0).box(0, .2, .305, .6, .2, .02, '#b0b8c8', 0, 0); },
    elma66e: b => { b.box(0, .04, 0, .56, .5, .56, '#ff6a5a', 0, 0).cyl(0, .54, 0, .03, .16, '#6a4428', 7).add(G.sph(8, 5), .11, .66, 0, .14, .035, .08, '#4aa85a', .3, 0, .4).box(-.12, .28, .285, .1, .12, .02, '#ffd0c8', 0, 0); },
  },
  esya: [['kopya66e', '*kopya66e', 'little copying machine', 'minik kopya makinesi', 610, 78, 14, 0, 1, 0, .6, .5], ['elma66e', '*elma66e', 'square apple stool', 'kare elma tabure', 360, 81, 14, 0, 1, 0, .5, .5]],
  kadro: {
    nela66: { m: 'woman-a', s: .92, skin: '#e8b894', hair: '#7a4ac0', c: {}, w: [], ad: 'Nela' },
    alen66: { m: 'hoodie-man', s: 1.05, skin: '#e8b894', hair: '#7a4ac0', brow: '#5a3490', c: { DarkGrey: '#b8a0d8', Grey: '#c8b4e4', White: '#8aff9a', Black: '#6a5a90' }, w: [], ad: 'Alen' },
  },
  sahne(y, K1) { if (K1.ilk66) { y('nela66', 'ilk66y', 2.4, 1); } },
});
