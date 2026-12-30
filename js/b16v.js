// 16. bölümün bilgileri: Oyuncak Şehir, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI, OY = '#ffd34a';
export default {
  n: 16,
  bolge: { oyun16: {
    n: 16, ad: 'Oyuncak Şehir', E: 52, R: 120, mini: '#7fc8ff', duvar: '#8a5a34', acik: 'insa16', cikYazi: 'Kutudan çık', hosgeldin: ['Welcome to the Toy City!', 'Oyuncak Şehir\'e hoş geldin!'], cikis: [0, -45], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 48 ? 0 : Math.pow((d - 48) * .5, 1.4); },
    renk(c, x, z, y, e, r) { c.set('#c98f5a'); c.offsetHSL(0, 0, (Math.sin(x * 1.3) > .9 ? -.06 : 0) + (r - .5) * .02); },
    sky: ['oyunsky', { top: '#6a4a8a', bot: '#ffd8a0', fog: '#f0c490', sun: '#fff0d0', si: 2.1, amb: '#fff2e0', gr: '#c89a70', ai: 1.7, el: .8, az: .6, night: 0, fn: 60, ff: 190 }],
    kapi: { x: 96, z: -26, r: 4.4, a: -PI / 2, on: 4.6, sabit: 1, yer: 'oyun16k', en: 'The toy box', yazi: 'Oyuncak kutusuna gir', yaz: 5.6, donus: ['Big again!', 'Yine büyüksün!'], kapali: ['The box is locked', 'Kutu kilitli. Önce evinin önündeki Başkan Düğme ile konuş'], nerede: 'Evinin yanındaki oyuncak kutusundan ya da haritadan git.', post: [[0, 0, 4.6, 3.6]] },
    yerler: { kutu16: ['The toy box', 0, -42, PI], meydan16: ['The block square', 3, -4, PI], sokak16: ['The shop street', 27, -10, -PI / 2], gar16: ['The toy station', -28, -12, PI / 2], otel16: ['The doll house', -25, 20, PI / 2], fis16: ['The plug wall', 5, 34, PI], sahne16: ['The little stage', 25, 21, -PI / 2] },
    harita: { kutu16: [0, -6], meydan16: [22, 0], sokak16: [18, -6], gar16: [-18, -4], otel16: [-18, 6], fis16: [6, 14], sahne16: [18, 8] },
    env: [['tower', 0, 4], ['zoo', 31, 20]],
  } },
  nerede: { oyun16k: 'evinin yanındaki oyuncak kutusunda', meydan16: 'Oyuncak Şehir\'in meydanında', sokak16: 'Oyuncak Şehir\'in dükkânlar sokağında', gar16: 'Oyuncak Şehir\'in istasyonunda', otel16: 'Oyuncak Şehir\'deki bebek evinde', fis16: 'Oyuncak Şehir\'in arkasındaki duvarda', sahne16: 'Oyuncak Şehir\'in küçük sahnesinde' },
  ik: { blok16: '<path d="M4 9l8-4 8 4-8 4zM4 9v7l8 4 8-4V9M12 13v7"/>', kopru16: '<path d="M3 14h18M6 14v4M18 14v4M8 10h8"/>', damga16: '<path d="M9 4h6l-1 8h-4zM5 12h14v5H5zM4 20h16"/>' },
  sarki: [['oyuncak', 'Oyuncak Şehir', 'Kurmalı müzik kutusu, minik marş']], sarkiYer: { oyun16: 'oyuncak' },
  sand: [[1168, 8432], [1234, 8376]],
  rozet: [['mimar16', 'Şehir mimarı', '16. bölümü tamamla', K => K.gorev.son16], ['kus16', 'Çatı kâşifi', 'Çatılardaki 12 oyuncağı topla', K => Object.keys(K.cati16 || {}).length >= 12], ['hazine13', 'Oyuncak hazinesi', '50 sandık bul', K => Object.keys(K.sandik).length >= 50]],
  toyun: [['yol16', 'blok16', 'Yol çiz', 'Doğru resme giden yolu parmağınla çiz', 'yol16'], ['insa16', 'kopru16', 'Vinç', 'Doğru resmi seç, blokları bırak', 'insa16']],
  yeni3: { yol16: ['gar16', 'tin'], insa16: ['meydan16', 'dugme'] },
  kisi: [
    ['tin', 'gar16', 'yol16', 'Our roads are empty again.', 'Yollarımız yine boş.', 'Draw a road to the right picture!', 'Doğru resme bir yol çiz!', 'The cars say thank you!', 'Arabalar teşekkür ediyor!'],
    ['dugme', 'meydan16', 'insa16', 'I want one more tower. No, two!', 'Bir kule daha istiyorum. Yok, iki!', 'Choose the picture, then drop the blocks.', 'Resmi seç, sonra blokları bırak.', 'What a beautiful city!', 'Ne güzel bir şehir!'],
    ['tina', 'kiyi15', 'mide15', 'Old words are swimming in the green sea.', 'Eski kelimeler yeşil denizde yüzüyor.', 'Jump on the right one!', 'Doğru olanın üstüne zıpla!', 'You didn\'t get wet!', 'Hiç ıslanmadın!'],
    ['nano', 'burun15', 'kim15', 'It is dark in the nose today.', 'Bugün burnun içi karanlık.', 'Take the lamp and look for something.', 'Lambayı al ve bir şey ara.', 'You found everything!', 'Her şeyi buldun!'],
  ],
  sapka: [['tugla16', 'Blok şapka', 220], ['posta16', 'Postacı şapkası', 240]], arac: [['*kurmali16', 'Kurmalı araba', 1100]],
  wear: {
    tugla16: b => { b.box(0, .06, 0, .34, .13, .3, '#e2352c'); for (const x of [-.09, .09]) for (const z of [-.08, .08]) b.cyl(x, .19, z, .055, .04, '#e2352c', 12); },
    posta16: b => { b.cyl(0, .06, 0, .17, .09, '#2f5fc0', 20, 1.08).cyl(0, .15, 0, .185, .02, '#2f5fc0', 20).box(0, .06, .2, .22, .02, .12, '#16233d', 0, 0).box(0, .09, .172, .09, .05, .02, '#ffcf2e', 0, 0); },
  },
  giysi: [['g_robot16', 'ceket', 'robot jacket', 'robot ceketi', 330, { c: '#b8c2d6', yaka: '#e2352c' }], ['g_blok16', 'ust', 'block T-shirt', 'bloklu tişört', 150, { c: '#4fa3ff' }], ['g_ayi16', 'ayak', 'teddy slippers', 'ayıcıklı terlik', 130, { c: '#c98f5a' }]],
  esyaYap: {
    bebekev16: b => { b.box(0, 0, 0, 1.5, .08, .6, '#a8703c').box(0, .08, -.24, 1.4, 1.2, .06, '#ffe0ec').box(-.7, .08, 0, .06, 1.2, .54, '#ff8ab8').box(.7, .08, 0, .06, 1.2, .54, '#ff8ab8').box(0, .64, 0, 1.4, .05, .54, '#ffffff').box(0, .08, 0, .05, 1.2, .5, '#ffffff').add(G.gable(), 0, 1.28, 0, 1.7, .6, .7, '#e2574a'); b.box(-.35, .08, 0, .4, .2, .26, '#4fa3ff').box(.35, .08, 0, .22, .3, .22, '#ffcf2e').box(-.4, .69, 0, .5, .14, .26, '#b07aff').box(.38, .69, .05, .24, .24, .2, '#3bb87a'); },
    tren16: b => { b.box(0, 0, 0, 1.7, .06, .5, '#c98f5a'); [['#e2352c', -.55], ['#4fa3ff', 0], ['#3bb87a', .52]].forEach(([c, x], i) => { b.box(x, .14, 0, .44, i ? .24 : .3, .3, c); for (const s of [-1, 1]) for (const k of [-.13, .13]) b.add(G.cyl(12, 1), x + k, .12, s * .16, .08, .04, .08, '#22262e', 0, PI / 2); }); b.cyl(-.68, .44, 0, .06, .2, '#22262e', 9).box(-.42, .44, 0, .18, .2, .3, '#ffcf2e').sph(-.68, .74, 0, .1, .08, .1, '#ffffff', 8, 6).sph(-.6, .88, 0, .14, .1, .12, '#ffffff', 8, 6); },
    kule16: b => { ['#e2352c', OY, '#3bb87a', '#4fa3ff', '#b07aff'].forEach((c, i) => { const w = .74 - i * .1; b.box(0, i * .32, 0, w, .3, w, c, i * .16); for (const s of [-1, 1]) for (const k of [-1, 1]) b.cyl(s * w * .24, i * .32 + .3, k * w * .24, .07, .05, c, 9); }); },
  },
  esya: [['bebekev16', '*bebekev16', 'doll house', 'bebek evi', 390, 3.2, -6, 0, 1, 0, .8, .4], ['tren16', '*tren16', 'toy train', 'oyuncak tren', 260, 9.4, 5.9, 0, 1, 0, .9, .3], ['kule16', '*kule16', 'block tower', 'blok kule', 200, 11.6, -5.7, 0, 1, 0, .4, .4]],
  kadro: {
    dugme: { m: 'business-man', s: .62, head: 1.42, skin: OY, hair: '#8a4a1a', brow: '#5a3010', c: { Suit: '#e2352c', Black: '#2b3a78', Tie: '#ffffff', White: '#ffffff' }, w: ['silindir', 'biyik'], ad: 'Mayor Button' },
    tilly: { m: 'woman-b', s: .6, head: 1.42, skin: OY, hair: '#ff5a3a', c: { White: '#4fc0ff', Grey: '#3b4a8a', Hair_Blond: '#ff5a3a', Hair_Brown: '#e0402a', Orange: '#ffffff' }, w: ['gozluk'], ad: 'Tilly' },
    tin: { m: 'worker-man', s: .64, head: 1.36, skin: OY, hair: '#22262e', c: { Worker_Vest: '#c8303a', Worker_Yellow: '#c8303a', 'Head/Worker_Yellow': '#22262e', LightBrown: '#2b3a78', Brown: '#22262e', Brown2: '#22262e' }, w: ['biyik'], ad: 'Sergeant Tin' },
    dotty: { m: 'suit-woman', s: .6, head: 1.44, skin: '#fff0e0', hair: '#c83a5a', c: { Black: '#ff8ab8', White: '#ffffff', Hair_Blond: '#c83a5a', Hair_Brown: '#a82a48', 'Feet/Black': '#e2352c' }, w: ['kurdele'], ad: 'Dotty' },
  },
  ani: [{ id: 'son16', x: 1212, z: 8404, gizle: () => false, kur: b => { const X = 1212, Y = -400, Z = 8404; b.cyl(X, Y, Z, 1.8, .4, '#ffffff', 26).box(X, Y + .4, Z, 1.6, 1.5, .8, '#ffffff', 0, 0).cyl(X, Y + 1.9, Z, .3, .5, '#e2574a', 12); for (const s of [-1, 1]) b.box(X + s * .3, Y + 2.3, Z, .14, .8, .24, '#ffcf2e', 0, 0); } }],
  sahne(y, K1) { if (K1.yol16) y('dugme', 'meydan16', 2, 2); if (K1.insa16) y('tilly', 'sokak16', -2, 0); if (K1.is16) y('tin', 'gar16', 2, 0); if (K1.pasa16) y('dotty', 'otel16', 2, 0); },
};
void TAU;
