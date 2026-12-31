// 32. bölümün bilgileri: Küskün Ev, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 32,
  bolge: { ev32g: {
    n: 32, ad: 'Küskün Ev', E: 44, R: 120, mini: '#7ab85a', duvar: '#4a6a3a', acik: 'misafir32', cikYazi: 'Kasabaya dön', hosgeldin: ['Number 32', 'Küskün Ev. Seni izliyor'], cikis: [0, 38], gel: [0, 31, PI],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 44 ? 0 : Math.min(16, (d - 44) * .5) * (.7 + .3 * Math.sin(x * .09) * Math.cos(z * .07)); },
    renk(c, x, z, y, e, r) { c.set(y > 9 ? '#5a9a4a' : '#78b85a'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['evsky32', { top: '#6a9ae0', bot: '#ffe8d0', fog: '#e8dcd0', sun: '#fff0d8', si: 2.1, amb: '#fff4ec', gr: '#8aa87a', ai: 1.9, el: .8, az: .6, night: 0, fn: 60, ff: 220 }],
    kapi: { x: -122, z: 39, r: 3.4, a: PI / 2, on: 3.4, sabit: 1, yer: 'kapi32', en: 'The crooked gate', yazi: 'Bahçeye gir', yaz: 6, donus: ['Back in town', 'Kasabadasın. Kapı arkandan sessizce kapandı'], kapali: ['Go away!', 'Kapı kilitli. Önce uşak Bay Hinge ile konuş'], nerede: 'Kasabanın batısındaki eğri bahçe kapısından ya da haritadan git.', post: [[-1.7, 0, .5, 4], [1.7, 0, .5, 4]] },
    yerler: { bkap32: ['The gate', 0, 35, 0], avlu32k: ['The yard', -19, 8, -PI / 2], oda32k: ['The guest room door', 0, -4, 0], kiler32k: ['The cellar door', 15, -18, PI / 2], buro32: ['The black car', 20, 22, 2.4], cati32k: ['The ladder', -13, -22, -PI / 2] },
    harita: { bkap32: [0, 6], avlu32k: [-6, 0], oda32k: [0, 3], kiler32k: [6, 0], buro32: [5, 4], cati32k: [-6, -3] },
    env: [['birds', 0, 14]],
  } },
  nerede: { kapi32: 'kasabanın batısındaki eğri bahçe kapısında', avlu32k: 'Küskün Ev\'in bahçesinde, tuğla yığınının yanında', oda32k: 'evin kapısının önünde', kiler32k: 'evin sağındaki kiler kapısında', buro32: 'bahçedeki siyah arabanın yanında', cati32k: 'evin solundaki merdivende' },
  ik: { onar32: '<path d="M14 4a5 5 0 00-5 6l-6 6 3 3 6-6a5 5 0 006-6l-3 2-2-2z"/><path d="M15 16h5v4h-5zM17 11h4v3h-4z"/>', blok32: '<path d="M4 9l8-4 8 4v8l-8 4-8-4zM4 9l8 4 8-4M12 13v8"/>', sok32: '<path d="M4 4h7v5H4zM14 15h6v5h-6zM13 4h7v5h-7zM4 15h7v5H4z"/>', ev32: '<path d="M3 11l9-8 9 8M5 10v10h14V10M9 14h.1M15 14h.1M9 18c1-1.5 5-1.5 6 0"/>', yastik32: '<path d="M5 6c4 1 10 1 14 0-1 4-1 8 0 12-4-1-10-1-14 0 1-4 1-8 0-12z"/>' },
  sarki: [['kuskunev', 'Küskün Ev', 'Mırıldanan, sıcak bir ev şarkısı']], sarkiYer: { ev32g: 'kuskunev' },
  sand: [[1184, 18014], [1216, 17986]],
  rozet: [['cati32', 'Evin en iyi dostu', '32. bölümü tamamla', K => K.gorev.cati32], ['onar32', 'Kasabanın tamircisi', 'Kasabadaki 12 kırık şeyi onar', K => Object.keys(K.onar32 || {}).length >= 12]],
  toyun: [['pencere32', 'ev32', 'Evin pencereleri', 'Ev pencereleri açıp kapatıyor, doğru resmi yakala', 'misafir32'], ['minder32', 'yastik32', 'Minder savaşı', 'Uçan minderlerden doğru resimliyi yakala', 'oda32']],
  yeni3: { pencere32: ['bkap32', 'hinge'], minder32: ['oda32k', 'mabel'] },
  kisi: [
    ['hinge', 'bkap32', 'pencere32', 'The house wants to play. It is opening and closing its windows.', 'Ev oynamak istiyor. Pencerelerini açıp kapatıyor.', 'Catch the right picture before it closes the window!', 'Pencereyi kapatmadan doğru resmi yakala!', 'It laughed so much that a tile fell off.', 'O kadar güldü ki bir kiremit düştü.'],
    ['mabel', 'oda32k', 'minder32', 'Help! It is throwing cushions again!', 'İmdat! Yine minder fırlatıyor!', 'Catch the cushion with the right picture!', 'Doğru resimli minderi yakala!', 'You catch better than I build!', 'Sen yakalamakta benden, ben yapmakta senden iyiyim!'],
    ['pip', 'top31k', 'gulle31', 'I have practised all week, and I hit a cloud!', 'Bütün hafta çalıştım ve bir bulutu vurdum!', 'Look for the ship with the right picture, and fire!', 'Doğru resimli gemiyi ara ve ateş et!', 'You hit it again! Please teach me.', 'Yine vurdun! Lütfen bana öğret.'],
    ['kapvera', 'hazine31', 'bicak31', 'The parrot has learned a new song. It is terrible.', 'Papağan yeni bir şarkı öğrendi. Korkunç.', 'Send him to the right picture.', 'Onu doğru resme gönder.', 'Silence! Quick, close the door.', 'Sessizlik! Çabuk, kapıyı kapat.'],
  ],
  sapka: [['baret32', 'Lambalı baret', 380], ['ev32', 'Ev şapka', 520]], arac: [['*kepce32', 'Sevimli kepçe', 2200]],
  wear: {
    baret32: b => { b.sph(0, .06, 0, .26, .22, .28, '#ffcf2e', 20, 13).add(G.sph(18, 8), 0, .05, .14, .24, .03, .2, '#ffcf2e').box(0, .1, 0, .06, .2, .5, '#ffe37a', 0, 0).cyl(0, .02, 0, .27, .05, '#e8b020', 22).add(G.cyl(16, 1), 0, .15, .27, .075, .07, .075, '#4a5468', 0, PI / 2).add(G.cyl(16, 1), 0, .15, .305, .06, .02, .06, '#fff8d0', 0, PI / 2); },
    ev32: b => { b.cyl(0, 0, 0, .28, .05, '#7ab85a', 24).box(0, .05, 0, .34, .22, .28, '#e88a5a', 0, 0).add(G.cone(4), 0, .37, 0, .32, .22, .28, '#8a3a3a', PI / 4).box(.1, .34, -.04, .06, .18, .06, '#c8584a', 0, 0).box(0, .05, .145, .08, .13, .01, '#5a3420', 0, 0); for (const s of [-1, 1]) b.box(s * .1, .15, .145, .08, .08, .01, '#ffffff', 0, 0).sph(s * .1 + .01, .185, .152, .02, .022, .01, '#16161e', 7, 5).box(s * .1, .24, .15, .1, .018, .014, '#5a3420', 0, 0, s * .25).sph(s * .22, .08, .1, .06, .06, .06, '#4a9a4a', 8, 6); },
  },
  giysi: [['g_usak32', 'ceket', 'butler\'s jacket', 'uşak ceketi', 430, { c: '#22242c', yaka: '#ffffff' }], ['g_tulum32', 'ust', 'builder\'s shirt', 'inşaatçı tişörtü', 190, { c: '#ff9a2a' }], ['g_bot32', 'ayak', 'work boots', 'iş botu', 220, { c: '#c8904a' }]],
  esyaYap: {
    alet32: b => { b.box(0, 0, 0, .9, .5, .45, '#e2352c').box(0, .5, 0, .96, .07, .5, '#b8241c').box(0, .68, 0, .5, .05, .06, '#4a5468', 0, 0); for (const s of [-1, 1]) b.box(s * .23, .56, 0, .05, .14, .06, '#4a5468', 0, 0); b.cyl(.62, 0, .1, .03, .7, '#a8743f', 8).box(.62, .7, .1, .3, .13, .12, '#5a6478', 0, 0); b.add(G.tor(.2), -.62, .24, .1, .13, .13, .13, '#8a94a8').box(-.62, .3, .1, .06, .5, .06, '#8a94a8', 0, 0); },
    evcik32: b => { b.box(0, 0, 0, 1.1, 1, .8, '#e88a5a', 0, 0).add(G.cone(4), 0, 1.36, 0, 1.02, .76, .82, '#8a3a3a', PI / 4).box(.32, 1.2, -.1, .16, .5, .16, '#c8584a', 0, 0).box(0, 0, .41, .26, .46, .04, '#5a3420', 0, 0); for (const s of [-1, 1]) b.box(s * .3, .5, .41, .28, .3, .03, '#ffffff', 0, 0).sph(s * .3 + .02, .65, .435, .07, .08, .03, '#16161e', 10, 8).box(s * .3, .84, .43, .34, .05, .04, '#5a3420', 0, 0, s * .2); },
  },
  esya: [['alet32', '*alet32', 'toolbox', 'alet çantası', 300, 4.4, 4.2, .5, .9, 0, .5, .3], ['evcik32', '*evcik32', 'little sulky house', 'minik küskün ev', 560, 12.4, 6.6, -PI / 2, 1, 0, .5, .4]],
  kadro: {
    hinge: { m: 'business-man', s: 1.12, skin: '#f0d8c0', hair: '#d8dce4', brow: '#a8acb8', c: { Suit: '#22242c', Black: '#16181f', Tie: '#ffffff', White: '#ffffff' }, w: [], ad: 'Mr Hinge' },
    mabel: { m: 'woman-b', s: 1, skin: '#c98f62', hair: '#6a3420', brow: '#4a2416', c: { White: '#ff9a2a', Grey: '#3a5a9a', Hair_Blond: '#6a3420', Hair_Brown: '#5a2c18', Orange: '#fff6e0' }, w: ['baret32'], ad: 'Mabel' },
    slate: { m: 'business-man', s: 1.02, skin: '#e0c0a8', hair: '#3a3e48', brow: '#22242c', c: { Suit: '#6a707c', Black: '#4a4e58', Tie: '#2a2e38', White: '#e8ecf4' }, w: ['gozluk'], ad: 'Mr Slate' },
  },
  ani: [],
  sahne(y, K1) { if (K1.avlu32) y('mabel', 'avlu32k', 2.4, 0); if (K1.misafir32) y('hinge', 'bkap32', -2.4, 1); },
};
void TAU;
