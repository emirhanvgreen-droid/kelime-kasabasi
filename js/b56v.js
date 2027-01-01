// 56. bölümün bilgileri: Yaşayan Heykeller, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(56, {
  key: 'heykel56g', ad: 'Yaşayan Heykeller', mini: '#8a94b0', hos: ['The Living Statues', 'Müzenin bahçesindesin. Heykellere fazla uzun bakma'],
  id: ['muze56', 'salon56', 'huy56', 'avlu56', 'beden56', 'klinik56'], yen: ['The night museum', 'The hall of the great', 'The corridor of characters', 'The giant\'s courtyard', 'Inside the giant', 'The stone clinic'], ner: ['müzenin kapısında', 'büyükler salonunda', 'huylar koridorunda', 'devin avlusunda', 'dev heykelin dibinde', 'taş klinikte'],
  y: arazi.duz(0, 7), renk: boya('#8a94b0', '#6a8a6a', '#4a6a5a', 62), sky: { top: '#10183c', bot: '#5a6aa0', fog: '#3a4878', sun: '#d8e4ff', si: 1.5, amb: '#c8d4f8', gr: '#5a6080', ai: 1.9, night: .8, fn: 45, ff: 175 },
  kapi: [-110, 74], ken: 'The museum gate', kyazi: 'Müzeye gir', donus: ['Good night!', 'Kasabadasın. Arkandan biri el salladı, sanki taştandı'], kapali: ['The museum is closed', 'Müze kapalı. Önce gece bekçisi Nina ile konuş'], knere: 'Kasabanın batısındaki mermer kapıdan', env: [['museum', 0, 1.6], ['statue', 0, .8]],
  ik: { yb56: '<path d="M7 3h6v6l5 2v3H7z"/><path d="M8 16h9M9 18h7M8 20h9M9 22h7"/>', zl56: '<path d="M4 3h16M12 3v3M7 16V11a5 5 0 0 1 10 0v5l1 2H6zM11 20h2"/>' },
  sarki: [['heykel', 'Gece Yarısı Heykelleri', 'Parmak ucunda yürüyen, muzip bir vals']],
  rozet: [['klinik56', 'Taş doktoru', '56. bölümü tamamla, dev heykel uyansın', K => K.gorev.klinik56], ['yayli56', 'Yaylı ayaklar', 'Yaylı botla 12 çanı çal', K => Object.keys(K.yayli56 || {}).length >= 12]],
  toyun: [['zipla56', 'zl56', 'Çana zıpla', 'Doğru resmin altında zıpla ve çanı çal', 'muze56'], ['ezme56', 'yb56', 'Yukarıdan in', 'Yüksekten doğru resmin üstüne in', 'avlu56']],
  yeni3: { zipla56: ['muze56y', 'nina56'], ezme56: ['salon56y', 'goldo56'] },
  kisi: [
    ['nina56', 'muze56y', 'zipla56', 'The statue who reads gave me a book. Inside it says: "Same time tomorrow?" I am so nervous.', 'Kitap okuyan heykel bana bir kitap verdi. İçinde "Yarın aynı saatte mi?" yazıyor. Çok heyecanlıyım.', 'Jump, and ring the bell with the right picture!', 'Zıpla ve doğru resmin çanını çal!', 'Good. Quietly next time.', 'Güzel. Bir dahakine sessizce.'],
    ['goldo56', 'salon56y', 'ezme56', 'I have no gold left on my nose. Everybody says hello to me now. It is a fair price.', 'Burnumda hiç altın kalmadı. Artık herkes bana selam veriyor. Değdi doğrusu.', 'Jump high, and come down on the right picture!', 'Yükseğe zıpla ve doğru resmin üstüne in!', 'Do it again! I do love it!', 'Bir daha yap! Gerçekten bayılıyorum!'],
    ['arlo55', 'kopuk55y', 'kopa55', 'The ninth bridge goes nowhere. I built it only because I like building.', 'Dokuzuncu köprü hiçbir yere gitmiyor. Yalnızca yapmayı sevdiğim için yaptım.', 'Build a bridge to the right picture!', 'Doğru resme köprü kur!', 'Straight and strong!', 'Dümdüz ve sağlam!'],
    ['bea55', 'mektup55y', 'fener55', 'The cat came home with a golden button. Do you know anything about that?', 'Kedi eve altın bir düğmeyle geldi. Bu konuda bir şey biliyor musun?', 'Look up, and build a bridge to the right tower!', 'Yukarı bak ve doğru kuleye köprü kur!', 'I knew it! I told Cora!', 'Biliyordum! Cora\'ya da söyledim!'],
  ],
  sapka: [['tac56', 'Goldo\'nun tacı', 760], ['gece56', 'Gece bekçisi şapkası', 520]], arac: [['*kaide56', 'Yürüyen kaide', 4900]],
  wear: {
    tac56: b => { b.cyl(0, .02, 0, .36, .2, '#f4c02e', 20).cyl(0, 0, 0, .39, .06, '#ffd94a', 22); for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; b.add(G.cone(6), Math.sin(a) * .34, .34, Math.cos(a) * .34, .08, .28, .08, '#f4c02e').sph(Math.sin(a) * .34, .5, Math.cos(a) * .34, .05, .05, .05, ['#e8483a', '#4a90e8', '#4ac86a'][i % 3], 7, 5); } },
    gece56: b => { b.cyl(0, 0, 0, .38, .16, '#22305a', 20).cyl(0, .14, 0, .46, .1, '#2a3a6a', 22).box(0, 0, .42, .48, .05, .26, '#141c38', 0, 0).sph(0, .1, .39, .08, .08, .04, '#ffe08a', 10, 7); },
  },
  giysi: [['g_mermer56', 'ust', 'marble T-shirt', 'mermer desenli tişört', 280, { c: '#dce0ea' }], ['g_kral56', 'ceket', 'golden coat', 'altın rengi ceket', 690, { c: '#e8b82e', yaka: '#ffffff' }], ['g_yay56', 'ayak', 'bouncy shoes', 'yaylı ayakkabı', 360, { c: '#e8483a' }]],
  esyaYap: {
    bust56: b => { b.box(0, 0, 0, .8, .7, .8, '#c8ccd8', 0, 0).box(0, .7, 0, .9, .08, .9, '#ffffff', 0, 0).sph(0, 1.02, 0, .38, .28, .26, '#e8eaf2', 14, 9).cyl(0, 1.18, 0, .12, .2, '#e8eaf2', 10).sph(0, 1.56, 0, .25, .3, .26, '#e8eaf2', 15, 11).sph(0, 1.72, -.04, .28, .2, .28, '#d8dce8', 12, 8).sph(0, 1.54, .26, .05, .07, .05, '#e8eaf2', 7, 5).box(0, 1.42, .24, .14, .03, .03, '#9aa0b4', 0, 0); },
    sandik56: b => { b.box(0, 0, 0, 1.3, .6, .8, '#8a5a34', 0, 0).box(0, .58, 0, 1.3, .1, .8, '#f4c02e', 0, 0); for (let i = 0; i < 16; i++) b.cyl(-.5 + (i % 6) * .2, .66 + Math.floor(i / 6) * .07, -.2 + (i % 3) * .2, .1, .04, '#ffd94a', 12); b.box(0, .7, -.4, 1.3, .6, .1, '#8a5a34', 0, 0); },
  },
  esya: [['bust56', '*bust56', 'the reading statue', 'okuyan heykel', 510, 78, 14, 0, 1, 0, .5, .5], ['sandik56', '*sandik56', 'Goldo\'s empty chest', 'Goldo\'nun sandığı', 470, 81, 14, 0, 1, 0, .7, .5]],
  kadro: {
    nina56: { m: 'worker-woman', s: .95, skin: '#c8986a', hair: '#1a1a24', c: { Orange: '#2a3a6a', Yellow: '#2a3a6a', DarkGrey: '#1a2444', Grey: '#22305a', White: '#ffe08a', LightBlue: '#22305a' }, w: ['gece56'], ad: 'Nina' },
    goldo56: { m: 'business-man', s: 1.12, skin: '#f0bc2e', hair: '#d89a1e', brow: '#b87a10', c: { Black: '#e8ac22', White: '#ffe08a', Red: '#ffd94a', DarkGrey: '#d89a1e', Grey: '#e8ac22', Brown: '#c8881a' }, w: ['tac56'], ad: 'Goldo' },
    tas56: { m: 'suit-woman', s: 1.08, skin: '#dce0ea', hair: '#c8ccd8', brow: '#a8aec0', c: { Black: '#c8ccd8', White: '#e8eaf2', Red: '#d8dce8', DarkGrey: '#b8bece', Grey: '#d0d4e0' }, w: [], ad: 'Statue' },
    tas56e: { m: 'casual-man', s: 1.08, skin: '#dce0ea', hair: '#c8ccd8', brow: '#a8aec0', c: { Red_Dark: '#c8ccd8', LightBlue: '#b8bece', LightBrown: '#d0d4e0', White: '#e8eaf2' }, w: [], ad: 'Statue' },
  },
  sahne(y, K1) { if (K1.klinik56) { y('tas56', 'muze56y', 2.4, 1); y('tas56e', 'klinik56y', 2.4, 0); } },
});
