// 24. bölümün bilgileri: Gezegenin Kalbi, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 24,
  bolge: { gezegen24: {
    n: 24, ad: 'Gezegenin Kalbi', E: 50, R: 120, mini: '#8a9a80', duvar: '#3a4a4a', acik: 'okyanus24', cikYazi: 'Yukarı çık', hosgeldin: ['The heart of the planet', 'Gezegenin kalbi. Yaptığın her iyilik burayı yeşertiyor'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, z); return d < 47 ? 0 : Math.pow((d - 47) * 1.05, 1.42) * (1 + Math.sin(a * 11) * .26); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? y > 12 ? '#4a4a5a' : '#5e6460' : '#7a7a70'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['gezsky24', { top: '#16243c', bot: '#7ab0a0', fog: '#5a8a88', sun: '#e8ffe8', si: 1.7, amb: '#d8f4f0', gr: '#7a8a7a', ai: 1.75, el: 1, az: .4, night: .35, fn: 50, ff: 150 }],
    kapi: { x: 60, z: 6, r: 3.4, a: -PI / 2, on: 3.8, sabit: 1, yer: 'gezegen24k', en: 'The old root', yazi: 'Kökten aşağı in', yaz: 5.8, donus: ['Back under the sun', 'Yeniden güneşin altındasın'], kapali: ['The root is asleep', 'Kök uyuyor. Önce Echo ile konuş'], nerede: 'Parkın yanındaki dev kök kapısından ya da haritadan git.', post: [[-2.3, -.3, 1, 5], [2.3, -.3, 1, 5]] },
    yerler: { gkap24: ['The old root', 0, -41, PI], kiyi24: ['The dark shore', 25, -8, -PI / 2], bahce24: ['The last garden', -24, -8, PI / 2], col24: ['The angry land', -20, 18, PI * .7], kalp24: ['The heart', 0, 20, PI] },
    harita: { gkap24: [0, -6], kiyi24: [18, 0], bahce24: [-18, 0], col24: [-18, 4], kalp24: [0, 14] },
    env: [['tree', 14, -28]],
  } },
  nerede: { gezegen24k: 'parkın yanındaki dev kök kapısında', kiyi24: 'karanlık kıyıda', bahce24: 'son bahçede', col24: 'kızgın topraklarda', kalp24: 'gezegenin kalbinde' },
  ik: { tohum24: '<path d="M12 21v-9M12 12C12 8 9 5 4 5c0 5 3 7 8 7zM12 10c0-3 2-6 7-6 0 5-3 7-7 7M7 21h10"/>', tirman24: '<path d="M12 20V5M6 11l6-6 6 6M7 16c3 0 3 3 5 3M17 13c-3 0-3 3-5 3"/>', balik24: '<path d="M3 12c4-6 10-6 14 0-4 6-10 6-14 0zM17 12l4-4v8zM7.500 11h.010"/>' },
  sarki: [['gezegen', 'Gezegenin Kalbi', 'Yavaş başlayan, umutla büyüyen bir ezgi']], sarkiYer: { gezegen24: 'gezegen' },
  sand: [[1170, 13224], [1230, 13182]],
  rozet: [['gezegen24', 'Gezegenin dostu', '24. bölümü tamamla', K => K.gorev.son24], ['cicek24', 'Yeşil parmak', 'Kasabadaki 12 kuru saksıya tohum ek', K => Object.keys(K.cicek24 || {}).length >= 12], ['hazine21', 'Kalp hazinesi', '72 sandık bul', K => Object.keys(K.sandik).length >= 72]],
  toyun: [['balik24', 'balik24', 'Derin deniz', 'Işığı doğru resimli balığa tut', 'okyanus24'], ['bahce24o', 'tohum24', 'Büyüyen bahçe', 'Doğru resimli saksıya tohum ek', 'tohum24']],
  yeni3: { balik24: ['kiyi24', 'pearl'], bahce24o: ['bahce24', 'terra'] },
  kisi: [
    ['pearl', 'kiyi24', 'balik24', 'Your words are swimming down there in the dark.', 'Kelimelerin aşağıda, karanlıkta yüzüyor.', 'Shine the light on the right fish!', 'Işığı doğru balığa tut!', 'Good eyes, sailor!', 'Gözlerin keskinmiş denizci!'],
    ['terra', 'bahce24', 'bahce24o', 'Every word is a seed. Did you know that?', 'Her kelime bir tohumdur. Biliyor muydun?', 'Plant yours in the right pot, and watch it grow!', 'Seninkini doğru saksıya ek ve büyümesini izle!', 'It has grown! Just like you.', 'Büyüdü! Tıpkı senin gibi.'],
    ['atlas', 'meydan23', 'posta23', 'My bag is full of letters with your words on them.', 'Çantam üstünde senin kelimelerin yazan mektuplarla dolu.', 'Send every parcel through the right door!', 'Her paketi doğru kapıdan geçir!', 'Delivered! The world is small, isn\'t it?', 'Teslim edildi! Dünya küçük, değil mi?'],
    ['bagci', 'gumruk23y', 'bant23', 'So many suitcases, and all of them look the same!', 'Bir sürü bavul var ve hepsi birbirine benziyor!', 'Take the one with the right picture before it goes away!', 'Doğru resimli olanı gitmeden al!', 'Everything is in order. You may go.', 'Her şey yolunda. Geçebilirsin.'],
  ],
  sapka: [['yaprak24', 'Yaprak taç', 300], ['dalgic24', 'Dalgıç başlığı', 420]], arac: [['*salyangoz24', 'Dev salyangoz', 1700]],
  wear: {
    yaprak24: b => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.add(G.sph(8, 5), Math.sin(a) * .19, .07 + (i % 2) * .03, Math.cos(a) * .19, .035, .085, .02, i % 2 ? '#4fae52' : '#8ad05a', a, .2); } for (let i = 0; i < 4; i++) b.sph(Math.sin(i * 1.57 + .4) * .2, .06, Math.cos(i * 1.57 + .4) * .2, .03, .03, .03, ['#ff8ab0', '#ffd95a', '#ffffff', '#8ad0ff'][i], 7, 5); },
    dalgic24: b => { b.add(G.sph(18, 13), 0, -.02, 0, .27, .28, .27, '#d89a3a').add(G.tor(.14), 0, -.03, .22, .15, .15, .16, '#a8702a').sph(0, -.03, .2, .13, .13, .08, '#bfe8ff', 12, 9).cyl(0, -.3, 0, .24, .07, '#a8702a', 20); for (const s of [-1, 1]) b.add(G.tor(.2), s * .25, -.02, 0, .07, .07, .1, '#a8702a', PI / 2); b.cyl(0, .24, 0, .04, .07, '#a8702a', 9); },
  },
  giysi: [['g_yaprak24', 'ceket', 'leaf jacket', 'yaprak ceket', 440, { c: '#3f8a4a', yaka: '#8ad05a' }], ['g_dalga24', 'ust', 'wave shirt', 'dalga gömleği', 190, { c: '#2f9ac0' }], ['g_toprak24', 'ayak', 'garden boots', 'bahçe çizmesi', 170, { c: '#6a8a3a' }]],
  esyaYap: {
    fidan24: b => { b.cyl(0, 0, 0, .3, .42, '#c8703a', 18, 1.25).cyl(0, .4, 0, .39, .08, '#d8844a', 18).cyl(0, .44, 0, .33, .04, '#4a3020', 16); let x = 0; for (let i = 0; i < 6; i++) { b.add(G.cyl(8, .9), x, .6 + i * .17, 0, .05, .2, .05, '#4fae52', 0, 0, Math.sin(i) * .3); x -= Math.sin(i) * .05; b.add(G.sph(9, 5), x + (i % 2 ? .18 : -.18), .66 + i * .17, 0, .2, .04, .11, i % 2 ? '#5fc062' : '#8ad05a', 0, 0, i % 2 ? .4 : -.4); } b.sph(x, 1.66, 0, .14, .14, .14, '#ffcf5a', 11, 8); for (let i = 0; i < 6; i++) b.sph(x + Math.sin(i * 1.05) * .17, 1.66 + Math.cos(i * 1.05) * .17, .02, .09, .09, .05, '#ff8ab0', 8, 6); },
    akvar24: b => { b.box(0, 0, 0, 1.2, .5, .5, '#6a4a34').box(0, .5, 0, 1.16, .06, .46, '#2a3a4a').box(0, .56, 0, 1.12, .62, .42, '#6ac8e8').box(0, 1.18, 0, 1.18, .06, .48, '#2a3a4a'); for (const [x, y, c] of [[-.3, .9, '#ff8a2a'], [.2, .78, '#ffd95a'], [.34, 1.02, '#ff6a8a']]) b.sph(x, y, .215, .09, .06, .02, c, 9, 7).add(G.cone(3), x - .11, y, .215, .05, .07, .02, c, 0, 0, -PI / 2); for (let i = 0; i < 4; i++) b.box(-.44 + i * .3, .58, .215, .04, .2 + (i % 2) * .14, .01, '#4fae52', 0, 0); },
  },
  esya: [['fidan24', '*fidan24', 'planet flower', 'gezegen çiçeği', 310, 2.2, 9.8, 0, 1, 0, .4, .4], ['akvar24', '*akvar24', 'aquarium', 'akvaryum', 380, -10.2, 9.9, PI, 1, 0, .6, .35]],
  kadro: {
    terra: { m: 'woman-b', s: .7, head: 1.26, skin: '#b8d8a0', hair: '#4fae52', brow: '#3a8a40', c: { White: '#8ad05a', Grey: '#6a4a34', Hair_Blond: '#5fc062', Hair_Brown: '#3f8a4a', Orange: '#6a4a34' }, w: ['yaprak24'], ad: 'Terra' },
    pearl: { m: 'suit-woman', s: .98, skin: '#8a5a3e', hair: '#e8e8f0', brow: '#c8c8d8', c: { Black: '#22408a', White: '#ffcf5a', Hair_Blond: '#e8e8f0', Hair_Brown: '#d0d0e0', 'Feet/Black': '#1a2a4a' }, w: ['kaptan8'], ad: 'Captain Pearl' },
  },
  ani: [],
  sahne(y, K1) { if (K1.okyanus24) y('pearl', 'kiyi24', 2, 0); if (K1.tohum24) y('terra', 'bahce24', 2, 0); if (K1.son24) y('echo', 'kalp24', 3, -3); },
};
