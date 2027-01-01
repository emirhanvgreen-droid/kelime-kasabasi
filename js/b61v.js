// 61. bölümün bilgileri: Bitmeyen Film, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(61, {
  key: 'film61g', ad: 'Film Stüdyosu', mini: '#b8a890', hos: ['The film studio', 'Otuz yıldır bitmeyen filmin setindesin'],
  id: ['sessiz61', 'dava61', 'kovboy61', 'gazete61', 'gala61', 'perde61'], yen: ['The black and white city', 'The courtroom set', 'The western town', 'The newspaper set', 'The red carpet', 'The big stage'], ner: ['siyah beyaz şehrin önünde', 'mahkeme setinde', 'kovboy kasabasında', 'gazete setinde', 'kırmızı halıda', 'büyük sahnenin önünde'],
  y: arazi.duz(5, 6), renk: boya('#b8a890', '#d8b078', '#c09a64', 60), sky: { top: '#3a88d8', bot: '#fff0d8', fog: '#e8dcc8' },
  kapi: [72, 94], ken: 'The giant clapperboard', kyazi: 'Filme gir', donus: ['And... action!', 'Kasabadasın. Arkanda küçük bir spot ışığı yürüyor'], kapali: ['QUIET! We are filming', 'SESSİZLİK! Çekim var. Önce dublör Dusty ile konuş'], knere: 'Kasabanın güneydoğusundaki dev klaketten', env: [['sehir', 0, .9], ['calisma', 0, .9]],
  ik: { km61: '<ellipse cx="9" cy="8" rx="6.500" ry="4"/><path d="M14 11c2 2 0 4 2 5s4-1 5 2-2 4-5 3"/>', kl61: '<path d="M4 10h16v10H4zM4 10l1-4 15-2 .500 3.500z"/><path d="M8.500 5.300l1.500 3.500M13.500 4.700l1.500 3.500"/>' },
  sarki: [['sinema', 'Otuz Yıllık Sahne', 'Perdesi hiç kapanmayan bir film müziği']],
  rozet: [['perde61', 'Kestik!', '61. bölümü tamamla, film bitsin', K => K.gorev.perde61], ['kement61', 'Kaktüs avcısı', 'Kementle 12 kaçak kaktüs yakala', K => Object.keys(K.kement61 || {}).length >= 12]],
  toyun: [['ipcek61', 'km61', 'İple çek', 'Doğru resmin sandığını kementle çek', 'sessiz61'], ['isik61', 'kl61', 'Spot ışığı', 'Işık sönmeden doğru resmin önüne geç', 'gala61']],
  yeni3: { ipcek61: ['sessiz61y', 'dusty61'], isik61: ['dava61y', 'vera61'] },
  kisi: [
    ['dusty61', 'sessiz61y', 'ipcek61', 'Last Friday I fell off Vera\'s chair. Nobody was filming. I have never been so happy.', 'Geçen cuma Vera\'nın sandalyesinden düştüm. Kimse çekmiyordu. Hiç bu kadar mutlu olmamıştım.', 'Pull the right box with your rope!', 'İpinle doğru kutuyu çek!', 'What a catch!', 'Ne yakalayış!'],
    ['vera61', 'dava61y', 'isik61', 'I am writing a new film. It is only nine minutes long. I want to practise endings.', 'Yeni bir film yazıyorum. Yalnızca dokuz dakika. Bitişlere alışmak istiyorum.', 'Stand in front of the right picture before the light goes out!', 'Işık sönmeden doğru resmin önüne geç!', 'And... cut! Beautiful.', 'Ve... kestik! Çok güzel.'],
    ['juno60', 'ciftlik60y', 'cicek60', 'The whole republic watched your film. The bear cried. I translated it as "He has a cold."', 'Bütün cumhuriyet filmini izledi. Ayı ağladı. Ben "Nezle olmuş" diye çevirdim.', 'Shine on the right flower!', 'Doğru çiçeğe ışık tut!', 'Good morning!', 'Günaydın!'],
    ['plum60', 'orman60y', 'golge60', 'The lion wishes he had been in the western. He has bought a very small hat.', 'Aslan keşke kovboy filminde oynasaydım diyor. Çok küçük bir şapka almış.', 'Find the sun, and light the right picture!', 'Güneşi bul, doğru resmi aydınlat!', 'Bright, sir. Very bright.', 'Parlak efendim. Çok parlak.'],
  ],
  sapka: [['kovboy61s', 'Kovboy şapkası', 690], ['bere61', 'Yönetmen beresi', 560]], arac: [['*kam61', 'Yürüyen kamera', 5400]],
  wear: {
    kovboy61s: b => { b.cyl(0, .1, 0, .62, .05, '#a8743a', 24).sph(-.5, .16, 0, .16, .08, .4, '#a8743a', 10, 6).sph(.5, .16, 0, .16, .08, .4, '#a8743a', 10, 6).cyl(0, .12, 0, .37, .34, '#b8844a', 20, .86).sph(0, .46, 0, .31, .09, .32, '#b8844a', 16, 8).box(0, .48, .05, .1, .06, .44, '#8a5a2a', 0, 0).add(G.tor(.07), 0, .17, 0, .37, .37, .5, '#5a2e1a', 0, PI / 2).sph(0, .2, .38, .06, .06, .03, '#f4c02e', 8, 6); },
    bere61: b => { b.sph(.1, .2, 0, .5, .15, .48, '#22242e', 20, 10).add(G.tor(.14), 0, .08, 0, .37, .37, .5, '#22242e', 0, PI / 2).cyl(.12, .33, 0, .03, .09, '#22242e', 7); },
  },
  giysi: [['g_trench61', 'ceket', 'film coat', 'film pardösüsü', 720, { c: '#c8a878', yaka: '#8a6a44' }], ['g_61', 'ust', 'CUT! T-shirt', 'KESTİK! tişörtü', 300, { c: '#2a2a34' }], ['g_cizme61', 'ayak', 'cowboy boots', 'kovboy çizmesi', 390, { c: '#8a5a34' }]],
  esyaYap: {
    proj61: b => { b.box(0, .5, 0, .5, .4, .7, '#3a3f54', 0, 0).add(G.cyl(18, 1), 0, .7, .44, .12, .24, .12, '#8a94a8', 0, PI / 2).add(G.cyl(16, 1), 0, .7, .57, .09, .03, .09, '#ffe8a0', 0, PI / 2); for (const z of [-.24, .2]) b.add(G.cyl(22, 1), 0, 1.12, z, .24, .1, .24, '#c8ccd8', 0, 0, PI / 2).add(G.cyl(12, 1), 0, 1.12, z, .06, .14, .06, '#e8483a', 0, 0, PI / 2); for (const [x, z] of [[-.2, .24], [.2, .24], [0, -.3]]) b.add(G.cyl(7, 1), x, .25, z, .03, .54, .03, '#8a5a34', x * .8, z * .4); },
    kaktus61: b => { b.cyl(0, 0, 0, .3, .36, '#c86a3a', 16, 1.1).cyl(0, .3, 0, .17, .8, '#4a9a4a', 12).sph(0, 1.1, 0, .17, .16, .17, '#4a9a4a', 12, 8); for (const s of [-1, 1]) b.add(G.cyl(9, 1), s * .26, .66 + s * .1, 0, .08, .3, .08, '#4a9a4a', 0, 0, PI / 2).cyl(s * .4, .62 + s * .1, 0, .08, .32, '#4a9a4a', 9).sph(s * .07, .96, .15, .035, .045, .03, '#16202e', 6, 5); b.add(G.tor(.16, PI), 0, .86, .16, .07, .06, .05, '#16202e', 0, 0, PI).cyl(0, 1.2, 0, .26, .03, '#a8743a', 16).cyl(0, 1.22, 0, .15, .16, '#a8743a', 14); },
  },
  esya: [['proj61', '*proj61', 'film projector', 'film makinesi', 560, 78, 14, 0, 1, 0, .6, .8], ['kaktus61', '*kaktus61', 'elegant cactus', 'şık kaktüs', 420, 81, 14, 0, 1, 0, .6, .6]],
  kadro: {
    dusty61: { m: 'casual-man', s: 1.02, skin: '#d89a6e', hair: '#6a4428', brow: '#5a3820', c: { Red_Dark: '#a8482a', LightBlue: '#4a5a7a', LightBrown: '#7a4a28', White: '#f4e8d0' }, w: ['kovboy61s'], ad: 'Dusty' },
    vera61: { m: 'suit-woman', s: .95, skin: '#f0c8b0', hair: '#c8c8d0', brow: '#a8a8b0', c: { Black: '#2a2a3a', White: '#e8e0d0', Red: '#c8283a', DarkGrey: '#3a3a4a', Grey: '#4a4a5a' }, w: ['bere61'], ad: 'Vera' },
  },
  sahne(y, K1) { if (K1.perde61) { y('dusty61', 'perde61y', 2.6, 1); } },
});
