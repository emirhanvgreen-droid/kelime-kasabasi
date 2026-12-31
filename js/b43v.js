// 43. bölümün bilgileri: Max'in İçindeki Şehir, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 43,
  bolge: { beden43g: {
    n: 43, ad: 'Max\'in İçindeki Şehir', E: 46, R: 120, mini: '#c85a6a', duvar: '#ffffff', acik: 'agiz43', cikYazi: 'Büyü ve kasabaya dön', hosgeldin: ['The City Inside Max', 'Max\'in içindesin. Yer hafifçe nefes alıyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .34 + Math.sin(a * 9) * 1.6 * Math.min(1, (d - 46) / 8); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#e88a90' : '#d0606e'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['bdsky43', { top: '#a83a52', bot: '#ffb4a8', fog: '#e88a8c', sun: '#fff0e0', si: 1.9, amb: '#ffe4e0', gr: '#c87078', ai: 2, el: 1, az: .4, night: 0, fn: 45, ff: 170 }],
    kapi: { x: -38, z: -66, r: 3.6, a: 0, on: 4, sabit: 1, yer: 'vet43y', en: 'The shrinking machine', yazi: 'Küçülme makinesine gir', yaz: 6, donus: ['Back to your normal size', 'Kasabadasın ve yine büyüksün. Max kuyruğunu sallıyor'], kapali: ['The machine is off', 'Makine kapalı. Önce Doktor Paws ile konuş'], nerede: 'Kasabanın güneybatısındaki veteriner makinesinden ya da haritadan git.', post: [[-1.8, -.6, 1, 4], [1.8, -.6, 1, 4]] },
    yerler: { vet43y: ['The landing pad', 0, 37, 0], mide43y: ['The stomach gate', 16, 17, PI / 2], kemik43y: ['The bone road', -19, 15, -PI / 2], kalp43y: ['Heart Square', 24, -8, PI / 2], saray43y: ['The purple palace', -24, -9, -PI / 2], beyin43y: ['The brain lift', 0, -19, PI] },
    harita: { vet43y: [0, 6], mide43y: [6, 3], kemik43y: [-6, 3], kalp43y: [6, -2], saray43y: [-6, -2], beyin43y: [0, -5] },
    env: [['wind', 0, 2]],
  } },
  nerede: { vet43y: 'Max\'in içinde, iniş alanında', mide43y: 'mide kapısının önünde', kemik43y: 'kemik yolunun başında', kalp43y: 'Kalp Meydanı\'nda', saray43y: 'mor sarayın önünde', beyin43y: 'beyin asansörünün önünde' },
  ik: { ek43: '<circle cx="8" cy="9" r="4"/><circle cx="17" cy="8" r="3"/><circle cx="14" cy="16" r="4"/><path d="M7 9h.1M9 9h.1M13 16h.1M15 16h.1"/>', cg43: '<path d="M4 12h9M4 12l4-4M4 12l4 4"/><path d="M16 6c3 3 3 9 0 12M19 4c4 5 4 11 0 16"/>' },
  sarki: [['nabiz', 'Şehrin Nabzı', 'Kalp atışı gibi, neşeli ve sıcak']], sarkiYer: { beden43g: 'nabiz' },
  sand: [[1186, 24616], [1216, 24586]],
  rozet: [['beyin43', 'Uyan, Max!', '43. bölümü tamamla, Max\'i iyileştir', K => K.gorev.beyin43], ['ekip43', 'Küçük ekibin kaptanı', 'Hücre ekibiyle 12 ağır işi bitir', K => Object.keys(K.ekip43 || {}).length >= 12]],
  toyun: [['hucre43', 'ek43', 'Ekibi gönder', 'Hücreleri doğru resme gönder', 'agiz43'], ['damar43', 'cg43', 'Damar yolculuğu', 'Kan nehrinde doğru resme yüz', 'kalp43']],
  yeni3: { hucre43: ['vet43y', 'kaptan43'], damar43: ['kalp43y', 'vet43'] },
  kisi: [
    ['kaptan43', 'vet43y', 'hucre43', 'Number seven is my helper now. She talks loudly, and I listen.', 'Yedi numara artık yardımcım. Yüksek sesle konuşuyor, ben de dinliyorum.', 'Send my team to the right picture!', 'Ekibimi doğru resme gönder!', 'Well done, team! Dinner at six.', 'Aferin ekip! Yemek altıda.'],
    ['vet43', 'kalp43y', 'damar43', 'I came in to see it myself. I should have done this years ago!', 'Kendim görmek için geldim. Bunu yıllar önce yapmalıydım!', 'Swim to the right picture in the river!', 'Nehirde doğru resme yüz!', 'His blood is excellent. A bit chickeny.', 'Kanı mükemmel. Biraz tavuklu.'],
    ['mira42', 'konak42y', 'sise42o', 'Is Max better? I sent him a bottle of joy. He should have it after lunch.', 'Max iyileşti mi? Ona bir şişe neşe yolladım. Öğle yemeğinden sonra içsin.', 'Throw a bottle at the right picture!', 'Doğru resme bir şişe at!', 'Give Max a kiss from me!', 'Max\'i benim için öp!'],
    ['leydi42', 'sera42y', 'zipla42', 'Felix arrived yesterday. The beard is worse than I thought.', 'Felix dün geldi. Sakal sandığımdan da kötü.', 'Jump to the balloon with the right picture!', 'Doğru resimli balona zıpla!', 'He said you are welcome any time.', 'Ne zaman istersen gel dedi.'],
  ],
  sapka: [['hucre43s', 'Akyuvar şapkası', 460], ['tac43', 'Kral Viro\'nun tacı', 540]], arac: [['*hap43', 'Hap arabası', 3300]],
  wear: {
    hucre43s: b => { b.sph(0, .16, 0, .36, .32, .36, '#ffffff', 18, 13); for (let i = 0; i < 9; i++) b.sph(Math.sin(i * 2.4) * .3, .16 + ((i * 5) % 7) * .05 - .1, Math.cos(i * 2.4) * .3, .08, .08, .08, '#e8f0ff', 8, 6); for (const s of [-1, 1]) b.sph(s * .12, .2, .32, .07, .09, .04, '#22264a', 8, 6); b.box(0, .4, .1, .2, .08, .14, '#3a7ad8', 0, 0); },
    tac43: b => { b.cyl(0, .02, 0, .29, .16, '#8a4ac8', 20); for (let i = 0; i < 7; i++) { const a = i * .898; b.cyl(Math.sin(a) * .27, .16, Math.cos(a) * .27, .03, .18, '#a86ae0', 6).sph(Math.sin(a) * .27, .38, Math.cos(a) * .27, .06, .06, .06, i % 2 ? '#7ae08a' : '#ffcf2e', 8, 6); } },
  },
  giysi: [['g_doktor43', 'ceket', 'white coat', 'doktor önlüğü', 380, { c: '#f8fafc', yaka: '#4a90e8' }], ['g_kalp43', 'ust', 'heart T-shirt', 'kalpli tişört', 240, { c: '#f05a6a' }], ['g_terlik43', 'ayak', 'hospital slippers', 'hastane terliği', 180, { c: '#8ad8d0' }]],
  esyaYap: {
    ecza43: b => { b.box(0, .8, 0, 1.2, 1.2, .4, '#ffffff', 0, 0).box(0, .86, .19, 1.08, 1.08, .05, '#e8f0f4', 0, 0).box(0, 1.2, .23, .5, .16, .03, '#e8283a', 0, 0).box(0, 1.03, .23, .16, .5, .03, '#e8283a', 0, 0).sph(.46, 1.36, .24, .04, .04, .04, '#8a94a8', 7, 5); for (const s of [-1, 1]) b.box(s * .5, 0, 0, .1, .8, .34, '#c8d0dc', 0, 0); b.box(0, .4, 0, 1.1, .06, .36, '#c8d0dc', 0, 0).cyl(-.24, .46, 0, .1, .24, '#ff9a3a', 12).cyl(.2, .46, 0, .12, .18, '#4a90e8', 12); },
    maxyatak43: b => { b.box(0, 0, 0, 1.7, .24, 1.2, '#4a90e8', 0, 0).box(0, .24, 0, 1.56, .14, 1.06, '#f4f8ff', 0, 0); for (const z of [-.62, .62]) b.box(0, .2, z, 1.8, .3, .16, '#4a90e8', 0, 0); b.box(-.86, .2, 0, .16, .3, 1.3, '#4a90e8', 0, 0).sph(-.46, .44, 0, .3, .12, .4, '#ffffff', 12, 8).box(0, .22, .71, .7, .2, .02, '#ffffff', 0, 0); for (let i = 0; i < 3; i++) b.sph(-.2 + i * .2, .33, .73, .06, .06, .02, '#e8703a', 7, 5); },
  },
  esya: [['ecza43', '*ecza43', 'medicine cabinet', 'ecza dolabı', 320, 6, 14, 0, 1, 0, .7, .3], ['maxyatak43', '*maxyatak43', 'bed for Max', 'Max\'in yatağı', 360, 9, 14, 0, 1, 0, .9, .7]],
  kadro: {
    vet43: { m: 'worker-man', s: 1, skin: '#c98f62', hair: '#e8e8f0', brow: '#c8c8d4', c: { White: '#ffffff', Yellow: '#ffffff', Orange: '#4a90e8', Blue: '#8ad8d0' }, w: [], ad: 'Doctor Paws' },
    kaptan43: { m: 'suit-woman', s: .98, skin: '#f4f8ff', hair: '#c8d8f0', brow: '#a8b8d8', c: { White: '#4a90e8', Suit: '#ffffff', Black: '#e0e8f4', Grey: '#ffffff' }, w: ['hucre43s'], ad: 'Captain Lyra' },
    viro43: { m: 'business-man', s: 1.12, skin: '#a87ae0', hair: '#5a2a8a', brow: '#4a1f74', c: { Suit: '#5a2a8a', Tie: '#7ae08a', Black: '#4a1f74', White: '#e8d8ff' }, w: ['tac43'], ad: 'King Viro' },
  },
  ani: [],
  sahne(y, K1) { if (K1.kalp43) y('kaptan43', 'kalp43y', 2.6, 0); if (K1.beyin43) { y('kaptan43', 'vet43y', -2.6, 1); y('vet43', 'kalp43y', -2.6, 2); } },
};
void TAU;
