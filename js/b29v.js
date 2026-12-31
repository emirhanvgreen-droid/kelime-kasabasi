// 29. bölümün bilgileri: Kırık Kalp Vadisi (yarısı buz, yarısı ateş), eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 29,
  bolge: { buz29g: {
    n: 29, ad: 'Kırık Kalp Vadisi', E: 48, R: 120, mini: '#8ab8d8', duvar: '#5a4a5a', acik: 'kamp29', cikYazi: 'Kasabaya dön', hosgeldin: ['The Broken Heart Valley', 'Kırık Kalp Vadisi. Bir yanı buz, bir yanı ateş'], cikis: [0, -42], gel: [0, -35, 0],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, z); return d < 46 ? 0 : 24 * (1 - Math.exp((46 - d) / 20)) * (1 + Math.sin(a * 9) * .3 + Math.sin(a * 4 + 1) * .2); },
    renk(c, x, z, y, e, r) { const s = x + Math.sin(z * .14) * 3; c.set(s < 0 ? y > 14 ? '#ffffff' : '#c8e4f6' : y > 14 ? '#6a2a20' : '#4a3436'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['buzsky29', { top: '#1c2a5a', bot: '#e89878', fog: '#9a8aa0', sun: '#ffd0a0', si: 1.9, amb: '#d8e0ff', gr: '#8a6a6a', ai: 1.9, el: .5, az: 1.6, night: .3, fn: 55, ff: 200 }],
    kapi: { x: 124, z: -75, r: 3.6, a: -PI / 4, on: 3.8, sabit: 1, yer: 'sinir29', en: 'The gate of two sides', yazi: 'Vadiye gir', yaz: 6.2, donus: ['Back in the town', 'Kasabadasın. Hava ne sıcak ne soğuk'], kapali: ['Too cold, too hot', 'Hazırlıksız girilmez. Önce Kaptan Frost ile konuş'], nerede: 'Kasabanın doğusundaki yarısı buz yarısı ateş kapıdan ya da haritadan git.', post: [[-2.6, 0, 1, 5], [2.6, 0, 1, 5]] },
    yerler: { bkap29: ['The gate of two sides', 0, -39, PI], nehir29: ['The two bridges', 6, -16, PI / 2], kulube29: ['The radio hut', -20, -20, -PI / 2], orman29: ['The white forest', -26, 8, -PI / 2], ates29: ['The three fires', 20, 6, PI / 2], kalp29k: ['The broken heart', 0, 26, 0] },
    harita: { bkap29: [0, -6], nehir29: [6, 0], kulube29: [-6, 0], orman29: [-6, 2], ates29: [6, 2], kalp29k: [0, 6] },
    env: [['wind', -20, 0], ['fire', 22, 6]],
  } },
  nerede: { sinir29: 'kasabanın doğusundaki yarısı buz yarısı ateş kapının önünde', nehir29: 'Kırık Kalp Vadisi\'nde, nehrin kıyısında', kulube29: 'telsiz kulübesinin önünde', orman29: 'beyaz ormanın girişinde', ates29: 'üç ateşin yanında', kalp29k: 'dağın kalbinin altında' },
  ik: { buzates29: '<path d="M7 3v18M3 7l8 10M11 7L3 17"/><path d="M17 3c3 4 5 7 3 11-1 3-6 3-6-1 0-2 1-3 2-4 0 2 1 2 1 2 1-3 0-5 0-8z"/>', don29: '<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 4l3 2 3-2M9 20l3-2 3 2"/>', yak29: '<path d="M12 2c4 5 7 8 6 13-1 4-4 7-6 7s-6-2-6-7c0-3 2-5 3-6 0 3 2 3 2 3 1-4 1-6 1-10z"/>', karda29: '<circle cx="12" cy="8" r="4"/><circle cx="12" cy="16" r="6"/><path d="M10.500 7.500h.1M13.500 7.500h.1M12 9l2 .5M8 3h8"/>' },
  sarki: [['buzates', 'Buz ve Ateş', 'Yaylılar ve flütle büyük bir yolculuk ezgisi']], sarkiYer: { buz29g: 'buzates' },
  sand: [[1174, 16218], [1229, 16188]],
  rozet: [['kalp29', 'Kalp onarıcı', '29. bölümü tamamla', K => K.gorev.kalp29], ['donuk29', 'Buz kırıcı', 'Buzun içinde kalan 12 hayvanı kurtar', K => Object.keys(K.donuk29 || {}).length >= 12]],
  toyun: [['erit29', 'yak29', 'Buzdaki resimler', 'Doğru resimli buzu parmağını basılı tutarak erit', 'guc29'], ['kardan29', 'karda29', 'Kardan adamlar', 'Doğru resimli kardan adam çıkınca kar topu at', 'kamp29']],
  yeni3: { erit29: ['nehir29', 'solar'], kardan29: ['orman29', 'frost'] },
  kisi: [
    ['solar', 'nehir29', 'erit29', 'My brother froze all of my pictures. Very funny!', 'Kardeşim bütün resimlerimi dondurmuş. Çok komik!', 'Keep your finger on the right one, and it will melt.', 'Parmağını doğru olanın üstünde tut, eriyecek.', 'Every picture is safe. Thank you!', 'Her resim güvende. Teşekkürler!'],
    ['frost', 'orman29', 'kardan29', 'Some of these snowmen are not very polite.', 'Bu kardan adamların bazıları pek kibar değil.', 'Throw a snowball at the right one!', 'Doğru olana kar topu at!', 'What a shot! Most people miss.', 'Ne atış! Çoğu insan ıskalar.'],
    ['opal', 'resim28', 'ciz28', 'The stars fall down here, and they can\'t find the way home.', 'Yıldızlar buraya düşüyor ve eve giden yolu bulamıyorlar.', 'Draw a line from the star to the right picture.', 'Yıldızdan doğru resme bir çizgi çek.', 'You draw so well!', 'O kadar güzel çiziyorsun ki!'],
    ['doze', 'iskele28', 'istir28', 'I am so sleepy that I forgot what is in my shells.', 'O kadar uykuluyum ki kabuklarımda ne olduğunu unuttum.', 'Look at them carefully. They will close soon!', 'Onlara dikkatle bak. Birazdan kapanacaklar!', 'Such a good memory! Mine is asleep.', 'Ne güzel bir hafıza! Benimki uyuyor.'],
  ],
  sapka: [['kurk29', 'Kutup kalpağı', 340], ['alevt29', 'Alev tacı', 520]], arac: [['*karmot29', 'Buz ve ateş motoru', 1950]],
  wear: {
    kurk29: b => { b.cyl(0, .06, 0, .25, .2, '#6a4a34', 22, .9).sph(0, .26, 0, .225, .09, .225, '#6a4a34', 16, 9); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; b.sph(Math.sin(a) * .25, .08, Math.cos(a) * .25, .075, .085, .06, i % 2 ? '#f4ead8' : '#e8dcc4', 8, 6); } for (const s of [-1, 1]) b.sph(s * .26, -.06, 0, .06, .14, .1, '#f4ead8', 9, 7); b.add(G.cyl(14, 1), 0, .2, .235, .05, .02, .05, '#ffcf5a', 0, PI / 2); },
    alevt29: b => { b.add(G.tor(.07), 0, .1, 0, .25, .25, .25, '#8a2a1a', 0, PI / 2); for (let i = 0; i < 11; i++) { const a = i / 11 * TAU, h = .2 + (i % 3) * .07; b.add(G.cone(7), Math.sin(a) * .24, .1 + h / 2, Math.cos(a) * .24, .06, h, .05, ['#ff5a2a', '#ff9a2a', '#ffd94a'][i % 3], a, .12); } },
  },
  giysi: [['g_parka29', 'ceket', 'polar parka', 'kutup montu', 480, { c: '#e8762a', yaka: '#f4ead8' }], ['g_alev29', 'ust', 'flame shirt', 'alevli tişört', 210, { c: '#c8302a' }], ['g_karbot29', 'ayak', 'snow boots', 'kar botu', 190, { c: '#8ab8d8' }]],
  esyaYap: {
    somine29: b => { b.box(0, 0, 0, 1.7, 1.2, .5, '#8a5a4a').box(0, 1.2, 0, 1.9, .12, .62, '#5a3420').box(0, 1.3, -.06, 1.1, .9, .36, '#7a4e40').box(0, .08, .2, 1, .78, .16, '#1a1214').box(0, 0, .34, 1.4, .1, .3, '#6a6a74'); for (let i = 0; i < 3; i++) b.add(G.cyl(8, 1), (i - 1) * .22, .18, .32, .07, .5, .07, '#6a4428', .4 * (i - 1), PI / 2, PI / 2); for (let i = 0; i < 6; i++) b.add(G.cone(6), (i - 2.5) * .13, .4 + (i % 2) * .06, .31, .08, .34 + (i % 3) * .1, .05, ['#ff5a2a', '#ffb02a', '#ffd94a'][i % 3]); for (let i = 0; i < 8; i++) b.box(-.72 + (i % 2) * .16 + (i > 3 ? 1.28 : 0), .15 + (i % 4) * .26, .26, .26, .16, .03, i % 2 ? '#9a6a5a' : '#7a4a3c'); },
    karkure29: b => { b.cyl(0, 0, 0, .34, .2, '#5a3a6a', 26, .86).cyl(0, .19, 0, .28, .06, '#ffffff', 24).add(G.cone(9), .08, .46, 0, .11, .36, .11, '#3f8e6a').sph(-.1, .3, .06, .08, .08, .08, '#ffffff', 10, 8).sph(-.1, .42, .06, .06, .06, .06, '#ffffff', 9, 7); for (let i = 0; i < 16; i++) b.sph(Math.sin(i * 2.4) * .2, .32 + (i % 7) * .06, Math.cos(i * 2.4) * .2, .014, .014, .014, '#ffffff', 5, 4); for (let i = 0; i < 4; i++) b.add(G.tor(.03), 0, .5, 0, .3, .3, .3, '#c8ecff', i * .785); },
  },
  esya: [['somine29', '*somine29', 'fireplace', 'şömine', 680, 7.2, 3.2, 0, 1, 0, .9, .3], ['karkure29', '*karkure29', 'snow globe', 'kar küresi', 240, 3.6, 8.6, 0, 1, 0, .35, .35]],
  kadro: {
    frost: { m: 'casual-man', s: 1.06, skin: '#e0b090', hair: '#dfe6f0', brow: '#c8d0dc', c: { Red_Dark: '#e8762a', LightBlue: '#3a4a6a', LightBrown: '#f4ead8', White: '#f4ead8' }, w: ['kurk29', 'biyik'], ad: 'Captain Frost' },
    solar: { m: 'woman-b', s: 1.02, skin: '#a8643e', hair: '#ff7a2a', brow: '#c8502a', c: { White: '#c8302a', Grey: '#5a2a24', Hair_Blond: '#ff7a2a', Hair_Brown: '#e85a1a', Orange: '#ffd94a' }, w: ['alevt29'], ad: 'Sol' },
    neve: { m: 'business-man', s: 1.02, skin: '#c8dcec', hair: '#ffffff', brow: '#e8f4ff', c: { Suit: '#6ab0e0', Black: '#4a90c8', Tie: '#ffffff', White: '#e8f8ff' }, w: [], ad: 'Neve' },
  },
  ani: [],
  sahne(y, K1) { if (K1.guc29) y('solar', 'nehir29', 2.4, 0); if (K1.telsiz29) y('frost', 'kulube29', -2.4, 1); if (K1.kalp29) y('neve', 'kalp29k', -3, .6); },
};
