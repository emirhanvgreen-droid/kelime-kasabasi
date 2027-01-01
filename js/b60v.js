// 60. bölümün bilgileri: Hayvanlar Cumhuriyeti, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(60, {
  key: 'cumhur60g', ad: 'Hayvanlar Cumhuriyeti', mini: '#7ac05a', hos: ['The Republic of Animals', 'Burada her hayvanın bir oyu var'],
  id: ['ciftlik60', 'hava60', 'orman60', 'saray60', 'elci60', 'gece60'], yen: ['The garden of the republic', 'The weather room', 'The forest court', 'The old palace', 'Embassy street', 'The big oak'], ner: ['cumhuriyetin bahçesinde', 'hava odasının kapısında', 'ormandaki mahkemede', 'eski kralların sarayında', 'elçilikler sokağında', 'büyük meşenin altında'],
  y: arazi.dag(.5, 20, 4), renk: boya('#8ac864', '#6ab04a', '#4a8a4a', 62), sky: { top: '#3a9ae8', bot: '#fdf4d8', fog: '#d8ecd0' },
  kapi: [-128, -86], ken: 'The little gate for paws', kyazi: 'Cumhuriyete gir', donus: ['Your vote counts!', 'Kasabadasın. Cebinde bir fındık var'], kapali: ['The gate asks for a passport', 'Kapı pasaport istiyor. Önce tercüman Juno ile konuş'], knere: 'Kasabanın güneybatısındaki patili kapıdan', env: [['orman', 0, 1.4], ['ciftlik', 0, .8]],
  ik: { ay60: '<circle cx="12" cy="9" r="5.500"/><path d="M12 14.500V21M9 21h6M9.500 9l5-3M10.500 11.500l4-2.500"/>', cc60: '<circle cx="12" cy="8" r="2.500"/><path d="M12 5.500c-2-4 2-4 0 0M14.200 7c4-2 4 2 0 2M9.800 7c-4-2-4 2 0 2M13.500 10c3 3-1 4-1.500.500M10.500 10c-3 3 1 4 1.500.500M12 11v11M12 18c3 0 4-2 4-3"/>' },
  sarki: [['cumhur', 'Herkesin Bir Oyu Var', 'Neşeli, patili bir marş']],
  rozet: [['gece60', 'Büyük masa', '60. bölümü tamamla, misafirler yerleşsin', K => K.gorev.gece60], ['ayna60', 'Gün doğuran', 'Aynanla 12 ayçiçeği uyandır', K => Object.keys(K.ayna60 || {}).length >= 12]],
  toyun: [['cicek60', 'cc60', 'Ayçiçeği uyandır', 'Aynayı doğru resmin çiçeğine tut', 'ciftlik60'], ['golge60', 'ay60', 'Bulutlu hava', 'Güneşli yeri bul, ışığı doğru resme gönder', 'orman60']],
  yeni3: { cicek60: ['ciftlik60y', 'juno60'], golge60: ['orman60y', 'plum60'] },
  kisi: [
    ['juno60', 'ciftlik60y', 'cicek60', 'I have learned a thirteenth language, from the new birds. I am already rude in it.', 'Yeni kuşlardan on üçüncü dili öğrendim. Onda da kaba olmayı başardım.', 'Shine on the right flower!', 'Doğru çiçeğe ışık tut!', 'Good morning!', 'Günaydın!'],
    ['plum60', 'orman60y', 'golge60', 'The lion knocks on my door every evening. We play cards. He cheats, which is a good sign.', 'Aslan her akşam kapımı çalıyor. Kâğıt oynuyoruz. Hile yapıyor, bu iyiye işaret.', 'Find the sun, and light the right picture!', 'Güneşi bul, doğru resmi aydınlat!', 'Bright, sir. Very bright.', 'Parlak efendim. Çok parlak.'],
    ['runa59', 'depo59y', 'ruzgar59', 'The captain gave two hundred tired birds a lift. He counted them twice, to keep his eyes away from the window.', 'Kaptan iki yüz yorgun kuşu uçağa aldı. Gözünü pencereden uzak tutmak için onları iki kez saydı.', 'Be light, and fly up at the right picture!', 'Hafifle ve doğru resimde yüksel!', 'Up you go!', 'Yukarı!'],
    ['bolt59', 'tasarim59y', 'plaka59', 'A duck asked me how to land. Me! I said, "With your eyes open." I should try that.', 'Bir ördek bana nasıl inileceğini sordu. Bana! "Gözlerin açık" dedim. Bunu ben de denemeliyim.', 'Be heavy, and press the right picture!', 'Ağırlaş ve doğru resme bas!', 'Strong as an engine!', 'Motor gibi güçlü!'],
  ],
  sapka: [['boynuz60', 'Geyik boynuzu', 700], ['oyk60', 'Oy sandığı şapkası', 620]], arac: [['*kap60', 'Kaplumbağa arabası', 5300]],
  wear: {
    boynuz60: b => { b.add(G.tor(.14), 0, .06, 0, .4, .4, .5, '#7a5234', 0, PI / 2); for (const s of [-1, 1]) { b.add(G.cyl(8, .7), s * .3, .42, 0, .055, .6, .055, '#c8a070', 0, 0, -s * .5).add(G.cyl(8, .6), s * .5, .78, .08, .04, .36, .04, '#c8a070', .3, .3, -s * .1).add(G.cyl(8, .6), s * .56, .6, -.04, .035, .3, .035, '#c8a070', 0, 0, -s * 1.1).add(G.cyl(8, .6), s * .26, .56, .1, .035, .26, .035, '#c8a070', .5, .5, s * .2); } b.sph(0, .1, .4, .07, .07, .05, '#e8483a', 8, 6); },
    oyk60: b => { b.box(0, .02, 0, .74, .5, .6, '#4a90e8', 0, 0).box(0, .52, 0, .8, .06, .66, '#ffffff', 0, 0).box(0, .585, 0, .36, .01, .05, '#22284a', 0, 0).box(.02, .56, 0, .26, .26, .02, '#fffaf0', 0, 0).box(0, .18, .31, .3, .2, .01, '#ffffff', 0, 0).box(-.03, .24, .32, .1, .03, .01, '#4ac86a', 0, 0); },
  },
  giysi: [['g_yelek60', 'ceket', 'ranger jacket', 'bekçi ceketi', 640, { c: '#6a7a4a', yaka: '#e8d8a8' }], ['g_60', 'ust', 'Republic of Animals T-shirt', 'Hayvanlar Cumhuriyeti tişörtü', 295, { c: '#4a9a5a' }], ['g_bot60', 'ayak', 'rubber boots', 'lastik çizme', 310, { c: '#e8b83a' }]],
  esyaYap: {
    meclis60: b => { b.cyl(0, 0, 0, .6, .12, '#8a5a34', 24).cyl(0, .12, 0, .12, .8, '#7a4a28', 10); for (let i = 0; i < 7; i++) b.sph(Math.sin(i * .9) * .34, 1.06 + (i % 3) * .16, Math.cos(i * .9) * .34, .3, .24, .3, i % 2 ? '#5aa04a' : '#6ab85a', 10, 8); for (let i = 0; i < 6; i++) b.cyl(Math.sin(i * 1.05) * .46, .12, Math.cos(i * 1.05) * .46, .08, .14, '#c8a070', 9); b.box(0, .6, .14, .3, .2, .03, '#ffffff', 0, 0); },
    gunay60: b => { b.cyl(0, 0, 0, .3, .08, '#c8902a', 20).cyl(0, .08, 0, .05, .8, '#c8902a', 9).add(G.cyl(26, 1), 0, 1.2, 0, .42, .08, .42, '#ffcf2e', 0, PI / 2).add(G.cyl(26, 1), 0, 1.2, .03, .34, .06, .34, '#e0f4ff', 0, PI / 2); for (let i = 0; i < 10; i++) b.add(G.cone(4), Math.sin(i * .628) * .52, 1.2 + Math.cos(i * .628) * .52, 0, .08, .2, .05, '#ffb02e', 0, 0, -i * .628); },
  },
  esya: [['meclis60', '*meclis60', 'little oak parliament', 'küçük meşe meclisi', 540, 78, 14, 0, 1, 0, .8, .8], ['gunay60', '*gunay60', 'sun mirror', 'güneş aynası', 480, 81, 14, 0, 1, 0, .6, .5]],
  kadro: {
    juno60: { m: 'woman-b', s: .94, skin: '#8a5434', hair: '#3a1a14', c: { Red: '#e8a83a', White: '#fff4d8', Grey: '#6a8a4a', Black: '#4a5a34', DarkGrey: '#5a6a3a' }, w: ['boynuz60'], ad: 'Juno' },
    plum60: { m: 'casual-man', s: 1, skin: '#f0c8ac', hair: '#a8a8b0', brow: '#98989e', c: { Red_Dark: '#6a4a7a', LightBlue: '#5a6a4a', LightBrown: '#7a5a8a', White: '#e8e0d0' }, w: [], ad: 'Mr. Plum' },
  },
  sahne(y, K1) { if (K1.gece60) { y('plum60', 'gece60y', 2.6, 1); } },
});
