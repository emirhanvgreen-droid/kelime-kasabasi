// 30. bölümün bilgileri: Kumun Altındaki Şehir, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 30,
  bolge: { kum30g: {
    n: 30, ad: 'Kayıp Şehir', E: 48, R: 130, mini: '#e8c888', duvar: '#a87a4a', acik: 'kazi30', cikYazi: 'Kasabaya dön', hosgeldin: ['The Lost City', 'Kayıp Şehir. Camdan bakınca üç bin yıl öncesi görünür'], cikis: [0, -42], gel: [0, -35, 0],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, z); return d < 46 ? 0 : 13 * (1 - Math.exp((46 - d) / 22)) * (1 + Math.sin(a * 5 + d * .05) * .5 + Math.sin(a * 11) * .16); },
    renk(c, x, z, y, e, r) { c.set(y > 9 ? '#f0dcb0' : y > 3 ? '#e6cf9e' : '#dcc490'); c.offsetHSL(0, 0, (r - .5) * .04 + Math.sin(x * .3 + z * .1) * .012); },
    sky: ['kumsky30', { top: '#3a8ad8', bot: '#fce0b0', fog: '#f0d4a4', sun: '#fff6e4', si: 2.1, amb: '#f4f4ff', gr: '#c8b498', ai: 1.6, el: 1, az: .8, night: 0, fn: 70, ff: 230 }],
    kapi: { x: 118, z: 18, r: 3.6, a: -PI / 2, on: 3.8, sabit: 1, yer: 'kumkapi30', en: 'The door in the sand', yazi: 'Çöle geç', yaz: 5.6, donus: ['Back at the sea', 'Kasabadasın. Ayakkabılarında kum var'], kapali: ['Only sand', 'Burada yalnızca kum var. Önce Profesör Saba ile konuş'], nerede: 'Kasabanın doğu kumsalındaki yarısı gömülü kemerden ya da haritadan git.', post: [[-2.7, 0, 1, 5], [2.7, 0, 1, 5]] },
    yerler: { skap30: ['The door in the sand', 0, -39, PI], cadir30: ['The camp', -19, -20, -PI / 2], kopru30: ['The old bridge', 19, -20, PI / 2], kedi30: ['The big cat', -21, 10, -PI / 2], kuyu30: ['The old well', 20, 9, PI / 2], saray30k: ['The palace', 0, 27, 0] },
    harita: { skap30: [0, -6], cadir30: [-6, 0], kopru30: [6, 0], kedi30: [-6, 2], kuyu30: [6, 2], saray30k: [0, 6] },
    env: [['wind', 0, 0]],
  } },
  nerede: { kumkapi30: 'doğu kumsalındaki yarısı gömülü kemerin yanında', cadir30: 'Kayıp Şehir\'de, kazı çadırının önünde', kopru30: 'kırık köprünün başında', kedi30: 'dev kedi heykelinin önünde', kuyu30: 'eski kuyunun başında', saray30k: 'sarayın merdivenlerinde' },
  ik: { cag30: '<circle cx="11" cy="10" r="7"/><path d="M16 15l5 6M11 6v4l3 2M4 10h1M11 3v1"/>', kemik30: '<path d="M4 20l4-9 8 8-9 4zM12 7l5 5M14 4l6 6-3 3-6-6z"/>', vazo30: '<path d="M9 3h6M10 3v4c-4 2-5 5-5 8 0 3 3 6 7 6s7-3 7-6c0-3-1-6-5-8V3M6 13h12"/>' },
  sarki: [['kumsehir', 'Kayıp Şehir', 'Ney ve telli çalgılarla çöl ezgisi']], sarkiYer: { kum30g: 'kumsehir' },
  sand: [[1184, 16812], [1216, 16788]],
  rozet: [['saray30', 'Şehrin dostu', '30. bölümü tamamla', K => K.gorev.saray30], ['iz30', 'Geçmişin gözü', 'Yalnız geçmişte görünen 12 hazineyi bul', K => Object.keys(K.iz30 || {}).length >= 12]],
  toyun: [['kaz30', 'kemik30', 'Kumdaki resimler', 'Kumu süpür, doğru resmi bul', 'kazi30'], ['vazo30', 'vazo30', 'Eski vazolar', 'Dönen raftan doğru resimli vazoyu al', 'pazar30']],
  yeni3: { kaz30: ['cadir30', 'profsaba'], vazo30: ['kuyu30', 'tamo'] },
  kisi: [
    ['profsaba', 'cadir30', 'kaz30', 'The wind has covered my pictures again.', 'Rüzgar yine resimlerimin üstünü örttü.', 'Clean the sand yourself, and find the right one.', 'Kumu kendin temizle ve doğru olanı bul.', 'Excellent work! My camel is proud of you.', 'Mükemmel iş! Devem seninle gurur duyuyor.'],
    ['tamo', 'kuyu30', 'vazo30', 'I painted these vases myself. Do you like them?', 'Bu vazoları kendim boyadım. Beğendin mi?', 'Take the vase with the right picture, but be fast!', 'Doğru resimli vazoyu al ama hızlı ol!', 'You can keep it for three thousand years!', 'Onu üç bin yıl saklayabilirsin!'],
    ['solar', 'nehir29', 'erit29', 'My brother froze all of my pictures. Very funny!', 'Kardeşim bütün resimlerimi dondurmuş. Çok komik!', 'Keep your finger on the right one, and it will melt.', 'Parmağını doğru olanın üstünde tut, eriyecek.', 'Every picture is safe. Thank you!', 'Her resim güvende. Teşekkürler!'],
    ['frost', 'orman29', 'kardan29', 'Some of these snowmen are not very polite.', 'Bu kardan adamların bazıları pek kibar değil.', 'Throw a snowball at the right one!', 'Doğru olana kar topu at!', 'What a shot! Most people miss.', 'Ne atış! Çoğu insan ıskalar.'],
  ],
  sapka: [['kasif30', 'Kaşif şapkası', 340], ['firavun30', 'Kral başlığı', 560]], arac: [['*kumyel30', 'Yelkenli çöl arabası', 2050]],
  wear: {
    kasif30: b => { b.cyl(0, .02, 0, .38, .03, '#a8743a', 28).cyl(0, .04, 0, .23, .2, '#b8844a', 24, .86).sph(0, .24, 0, .195, .06, .195, '#b8844a', 16, 8).cyl(0, .05, 0, .235, .06, '#4a2f1a', 24).add(G.cone(4), .22, .14, .06, .03, .2, .02, '#e8e0d0', 0, 0, -.4); },
    firavun30: b => { b.sph(0, .1, -.02, .26, .2, .26, '#f0c23a', 18, 12); for (let i = 0; i < 7; i++) { const a = -1.5 + i * .5; b.add(G.box(), Math.sin(a) * .25, .13, Math.cos(a) * .25 - .02, .07, .2, .03, i % 2 ? '#2a5ac8' : '#f0c23a', a); } for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.box(s * (.25 + i * .006), -.32 + i * .09, .06, .1, .085, .16, i % 2 ? '#2a5ac8' : '#f0c23a', 0, 0); b.cyl(0, .02, 0, .265, .06, '#f8d860', 24).sph(0, .16, .26, .04, .08, .04, '#4fae52', 9, 7).sph(0, .25, .28, .045, .035, .05, '#4fae52', 8, 6); },
  },
  giysi: [['g_kasif30', 'ceket', 'explorer jacket', 'kaşif ceketi', 470, { c: '#c8a060', yaka: '#8a5a30' }], ['g_kral30', 'ust', 'royal shirt', 'kral gömleği', 230, { c: '#f8f0dc' }], ['g_sandal30', 'ayak', 'desert boots', 'çöl botu', 180, { c: '#a8743a' }]],
  esyaYap: {
    kedi30: b => { b.box(0, 0, 0, .7, .2, 1.1, '#e8c070').sph(0, .42, -.12, .26, .3, .38, '#22222e', 16, 11).sph(0, .56, .16, .18, .32, .18, '#22222e', 14, 10).sph(0, .96, .2, .2, .19, .19, '#22222e', 15, 11); for (const s of [-1, 1]) { b.add(G.cone(5), s * .12, 1.2, .18, .07, .2, .05, '#22222e').box(s * .1, .2, .42, .1, .1, .3, '#22222e').sph(s * .08, 1, .37, .035, .045, .02, '#f0c23a', 8, 6); } b.cyl(0, .74, .17, .17, .08, '#f0c23a', 18).add(G.tor(.14), .26, .28, -.32, .2, .2, .2, '#22222e', 0, PI / 2); },
    lahit30: b => { b.box(0, 0, 0, .9, .1, .7, '#8a5a30').box(0, .1, -.05, .8, 1.7, .5, '#f0c23a').sph(0, 1.86, -.05, .34, .3, .26, '#f0c23a', 16, 11).sph(0, 1.86, .1, .2, .24, .14, '#e8b88f', 14, 10); for (let i = 0; i < 6; i++) b.box(0, .2 + i * .22, .21, .7, .08, .03, i % 2 ? '#2a5ac8' : '#c8303a'); for (const s of [-1, 1]) b.sph(s * .08, 1.9, .23, .03, .03, .02, '#1a1a24', 7, 5).box(s * .3, 1.55, .06, .12, .5, .2, '#2a5ac8'); },
  },
  esya: [['kedi30', '*kedi30', 'cat statue', 'kedi heykeli', 420, 12.6, 11.4, PI, 1, 0, .4, .6], ['lahit30', '*lahit30', 'golden box', 'altın dolap', 690, 2.4, 6, PI / 2, 1, 0, .4, .5]],
  kadro: {
    profsaba: { m: 'suit-woman', s: 1, skin: '#b87a50', hair: '#3a2416', brow: '#2a1a10', c: { Black: '#c8a060', White: '#f4ead0', Hair_Blond: '#3a2416', Hair_Brown: '#2a1a10', 'Feet/Black': '#6a4428' }, w: ['kasif30', 'gozluk'], ad: 'Professor Saba' },
    tamo: { m: 'casual-man', s: .8, skin: '#a86a40', hair: '#1a1210', brow: '#1a1210', c: { Red_Dark: '#f8f0dc', LightBlue: '#f8f0dc', LightBrown: '#f0c23a', White: '#f0c23a' }, w: ['firavun30'], ad: 'Prince Tamo' },
    mrgrab: { m: 'business-man', s: 1.04, skin: '#f0c8a8', hair: '#8a5a2a', brow: '#6a4420', c: { Suit: '#f4f0e4', Black: '#e0dccc', Tie: '#c8303a', White: '#ffffff' }, w: ['biyik'], ad: 'Mr Grab' },
  },
  ani: [],
  sahne(y, K1) { if (K1.mercek30) y('profsaba', 'kopru30', 2.4, 0); if (K1.pazar30) y('tamo', 'kuyu30', -2.4, 0); },
};
