// 57. bölümün bilgileri: Neredeyse Üniversitesi, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(57, {
  key: 'uni57g', ad: 'Neredeyse Üniversitesi', mini: '#7ab868', hos: ['The University of Nearly Everything', 'Neredeyse her şeyin öğretildiği yerdesin'],
  id: ['revir57', 'kogus57', 'lab57', 'kursu57', 'arsiv57', 'kopya57'], yen: ['The student clinic', 'The ward of numbers', 'The laboratory', 'The lecture hall', 'The archive of shadows', 'The great stage'], ner: ['öğrenci revirinde', 'sayılar koğuşunda', 'laboratuvarın önünde', 'büyük anfinin kapısında', 'arşivin girişinde', 'büyük sahnenin önünde'],
  y: arazi.dag(.35, 16, 6), renk: boya('#7ab868', '#8ac07a', '#6a9a6a', 66), sky: { top: '#4a90e0', bot: '#f4f0e0', fog: '#e0e8e8' },
  kapi: [-6, 90], ken: 'The university gate', kyazi: 'Üniversiteye gir', donus: ['Class is over!', 'Kasabadasın. Zil çaldı, ders bitti'], kapali: ['The gate says: nearly open', 'Kapı neredeyse açık. Önce öğrenci Lottie ile konuş'], knere: 'Kasabanın güneyindeki tuğla kapıdan', env: [['university', 0, 1.6], ['campus', 0, .8]],
  ik: { rg57: '<path d="M2 11h3M19 11h3M10 12c1-1.400 3-1.400 4 0"/><circle cx="7.500" cy="12.500" r="3.500" fill="#e8483a" stroke="none"/><circle cx="16.500" cy="12.500" r="3.500" fill="#4a90e8" stroke="none"/><circle cx="7.500" cy="12.500" r="3.500"/><circle cx="16.500" cy="12.500" r="3.500"/>', kp57: '<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 3 9 3 12 0v-4.500M22 9v6"/>' },
  sarki: [['universite', 'Neredeyse Marşı', 'Neşeli, aceleci, hep son notayı unutan']],
  rozet: [['kopya57', 'Neredeyse profesör', '57. bölümü tamamla, kayıp sayfa bulunsun', K => K.gorev.kopya57], ['renk57', 'İki renkli bakış', 'Renkli merdivenlerden 12 kepe ulaş', K => Object.keys(K.renk57 || {}).length >= 12]],
  toyun: [['basam57', 'rg57', 'Renkli yol', 'Renk değiştirerek doğru resme ulaş', 'revir57'], ['perde57', 'kp57', 'Saklı resimler', 'Gözlüğün rengini değiştir, doğru resmi bul', 'arsiv57']],
  yeni3: { basam57: ['revir57y', 'lottie57'], perde57: ['kogus57y', 'hum57'] },
  kisi: [
    ['lottie57', 'revir57y', 'basam57', 'I slept for three days! I missed two exams and a birthday. It was mine.', 'Üç gün uyudum! İki sınav ve bir doğum günü kaçırdım. Benimkiydi.', 'Change the colour, and jump to the right picture!', 'Rengi değiştir ve doğru resme zıpla!', 'Full marks! Nearly.', 'Tam puan! Neredeyse.'],
    ['hum57', 'kogus57y', 'perde57', 'Copp and I write together now. He asks the questions. He is surprisingly good at not knowing things.', 'Artık Copp ile birlikte yazıyoruz. Soruları o soruyor. Bir şeyleri bilmemekte şaşırtıcı derecede iyi.', 'Look with both colours, and find the right picture!', 'İki renkle de bak ve doğru resmi bul!', 'Correct! Write it down!', 'Doğru! Yaz bunu!'],
    ['nina56', 'muze56y', 'zipla56', 'The reading statue wants to go to university. I told him that the chairs are small.', 'Okuyan heykel üniversiteye gitmek istiyor. Sandalyelerin küçük olduğunu söyledim.', 'Jump, and ring the bell with the right picture!', 'Zıpla ve doğru resmin çanını çal!', 'Good. Quietly next time.', 'Güzel. Bir dahakine sessizce.'],
    ['goldo56', 'salon56y', 'ezme56', 'Professor Hum wants to study me. He says that I am "an interesting case." I have never been so happy.', 'Profesör Hum beni incelemek istiyor. "İlginç bir vaka" olduğumu söylüyor. Hiç bu kadar mutlu olmamıştım.', 'Jump high, and come down on the right picture!', 'Yükseğe zıpla ve doğru resmin üstüne in!', 'Do it again! I do love it!', 'Bir daha yap! Gerçekten bayılıyorum!'],
  ],
  sapka: [['kep57', 'Mezuniyet kepi', 620], ['gozluk57', 'Renkli gözlüklü bere', 580]], arac: [['*kitap57', 'Kitap arabası', 4900]],
  wear: {
    kep57: b => { b.cyl(0, 0, 0, .36, .22, '#22284a', 20).box(0, .22, 0, .96, .05, .96, '#2a3260', PI / 4, 0).sph(0, .28, 0, .05, .04, .05, '#ffcf2e', 8, 6).box(.3, .26, .3, .5, .02, .03, '#ffcf2e', -PI / 4, 0).cyl(.48, .02, .48, .04, .24, '#ffcf2e', 7); },
    gozluk57: b => { b.sph(0, .08, 0, .4, .32, .4, '#e8e0f4', 18, 11).cyl(0, -.02, 0, .41, .1, '#9a6af0', 20).sph(0, .42, 0, .09, .09, .09, '#9a6af0', 9, 7); for (const s of [-1, 1]) b.add(G.cyl(18, 1), s * .17, .16, .38, .13, .05, .13, s < 0 ? '#e8483a' : '#4a90e8', 0, PI / 2 - .2).add(G.tor(.16), s * .17, .16, .4, .13, .13, .13, '#22284a', 0, -.2); },
  },
  giysi: [['g_onluk57', 'ceket', 'white lab coat', 'beyaz önlük', 610, { c: '#ffffff', yaka: '#4a90e8' }], ['g_uni57', 'ust', 'university T-shirt', 'üniversite tişörtü', 290, { c: '#3a4a8a' }], ['g_cift57', 'ayak', 'red and blue shoes', 'kırmızı mavi ayakkabı', 350, { c: '#9a4ab0' }]],
  esyaYap: {
    masa57: b => { b.box(0, .72, 0, 1.3, .08, .8, '#a8744a', 0, 0); for (const [x, z] of [[-.56, -.3], [.56, -.3], [-.56, .3], [.56, .3]]) b.box(x, 0, z, .09, .74, .09, '#7a5234', 0, 0); b.box(-.34, .8, 0, .36, .3, .44, '#e8483a', .2, 0).box(-.34, 1.1, 0, .34, .1, .42, '#4a90e8', -.1, 0).add(G.cone(14), .3, .96, 0, .18, .32, .18, '#8ae0c0').cyl(.3, 1.08, 0, .05, .18, '#dff6ff', 9).sph(.3, 1.34, 0, .06, .06, .06, '#8ae0c0', 7, 5); },
    fotok57: b => { b.box(0, 0, 0, 1, .9, .7, '#e8ecf4', 0, 0).box(0, .9, 0, 1.04, .12, .74, '#8a94a8', 0, 0).box(0, .56, .36, .7, .06, .12, '#3a4254', 0, 0).box(0, .5, .5, .5, .02, .34, '#ffffff', 0, 0).box(.34, 1, .24, .24, .05, .16, '#6ad05a', 0, 0); },
  },
  esya: [['masa57', '*masa57', 'Lottie\'s desk', 'Lottie\'nin masası', 460, 78, 14, 0, 1, 0, .7, .5], ['fotok57', '*fotok57', 'Copp\'s photocopier', 'Copp\'un fotokopi makinesi', 520, 81, 14, 0, 1, 0, .6, .5]],
  kadro: {
    lottie57: { m: 'woman-a', s: .93, skin: '#f0cdb4', hair: '#8a4ab0', brow: '#5a2a7a', c: { White: '#ffffff', Blue: '#4a90e8', Purple: '#e8483a', LightBlue: '#4a90e8', Black: '#3a3a5a', Red: '#e8483a', Grey: '#dce4f0' }, w: [], ad: 'Lottie' },
    hum57: { m: 'business-man', s: .98, skin: '#e8c0a4', hair: '#f4f4f8', brow: '#d8d8e0', c: { Black: '#7a5a3a', White: '#fff6e0', Red: '#3a8a5a', DarkGrey: '#5a4430', Grey: '#8a6a48', Brown: '#4a3424' }, w: [], ad: 'Professor Hum' },
    copp57: { m: 'business-man', s: 1.04, skin: '#d8a888', hair: '#2a2a34', c: { Black: '#4a4a58', White: '#dce0e8', Red: '#9a9aa8', DarkGrey: '#3a3a48', Grey: '#5a5a68', Brown: '#22222a' }, w: [], ad: 'Professor Copp' },
  },
  sahne(y, K1) { if (K1.kopya57) { y('copp57', 'kogus57y', 2.4, 1); y('lottie57', 'kopya57y', 2.4, 0); } },
});
