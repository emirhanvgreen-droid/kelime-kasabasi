// 48. bölümün bilgileri: Ateş ile Buz, eşyalar, rozetler ve tekrar oyunları
import { Color } from './three.module.min.js';
import { G } from './temel.js';

const CR = {}, _r = h => CR[h] ||= new Color(h);

const PI = Math.PI;
export default {
  n: 48,
  bolge: { ates48g: {
    n: 48, ad: 'Ateş ile Buz', E: 46, R: 120, mini: '#8aa85a', duvar: '#ffffff', acik: 'vadi48', cikYazi: 'Kasabaya dön', hosgeldin: ['Fire and Ice', 'Bir yanda yanardağ, bir yanda buzul. Ortası sessiz'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .42 + Math.sin(a * 9) * 2.6 * Math.min(1, (d - 46) / 8); },
    renk(c, x, z, y, e, r) { const u = Math.max(0, Math.min(1, x / 26 + .5)); if (Math.hypot(x, z) < 47) c.set('#8ab85a'); else c.set('#6a4a44'); c.lerp(_r(Math.hypot(x, z) < 47 ? (x < 0 ? '#e8f4ff' : '#5a4440') : (x < 0 ? '#d8ecff' : '#4a3430')), Math.min(1, Math.abs(u - .5) * 2)); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['absky48', { top: '#4a8ad0', bot: '#ffe0c0', fog: '#e8d4cc', sun: '#fff0d8', si: 2.2, amb: '#f4f4ff', gr: '#a89888', ai: 1.7, el: .9, az: .3, night: 0, fn: 55, ff: 210 }],
    kapi: { x: -131, z: -51, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'vadi48y', en: 'The stone gate', yazi: 'Taş kapıdan geç', yaz: 6, donus: ['The stones are quiet', 'Kasabadasın. Yer burada kımıldamıyor'], kapali: ['The stones are cold', 'Taşlar soğuk. Önce Nilla ile konuş'], nerede: 'Kasabanın batısındaki taş kapıdan ya da haritadan git.', post: [[-2.2, -.2, 1, 5], [2.2, -.2, 1, 5]] },
    yerler: { vadi48y: ['The quiet valley', 0, 37, 0], lav48y: ['The smoke factory', 16, 17, PI / 2], buz48y: ['The ice village', -19, 15, -PI / 2], meclis48y: ['The parliament', 24, -8, PI / 2], sokak48y: ['The street of voices', -24, -9, -PI / 2], orman48y: ['Small\'s forest', 0, -19, PI] },
    harita: { vadi48y: [0, 6], lav48y: [6, 3], buz48y: [-6, 3], meclis48y: [6, -2], sokak48y: [-6, -2], orman48y: [0, -5] },
    env: [['wind', 0, 1.6], ['bird', 0, .8]],
  } },
  nerede: { vadi48y: 'iki dağın arasındaki vadide', lav48y: 'duman fabrikasının önünde', buz48y: 'buz köyünün girişinde', meclis48y: 'meclisin önünde', sokak48y: 'Sesler Sokağı\'nda', orman48y: 'Minik\'in ormanında' },
  ik: { yu48: '<path d="M3 20h18"/><path d="M8 20v-7h8v7"/><path d="M12 10V3M8.5 6L12 2.6 15.5 6"/>', al48: '<path d="M3 11h5v8h8v-8h5"/><path d="M12 3v9M8.5 9l3.5 3.5L15.5 9"/>' },
  sarki: [['ikidag', 'İki Dağ', 'Davullu, geniş ve sıcak bir yolculuk']], sarkiYer: { ates48g: 'ikidag' },
  sand: [[1186, 27616], [1216, 27586]],
  rozet: [['orman48', 'Taş masa', '48. bölümü tamamla, iki halkı barıştır', K => K.gorev.orman48], ['yer48', 'Yerin efendisi', 'Yeri kaldırıp 12 yavru kuşu yuvasına ulaştır', K => Object.keys(K.yer48 || {}).length >= 12]],
  toyun: [['sutun48', 'yu48', 'Yeri kaldır', 'Doğru resmin altındaki yeri kaldır', 'vadi48'], ['lavkac48', 'al48', 'Lavdan kaç', 'Lav gelmeden doğru resme ulaş', 'lav48']],
  yeni3: { sutun48: ['vadi48y', 'nilla48'], lavkac48: ['lav48y', 'basalt48'] },
  kisi: [
    ['nilla48', 'vadi48y', 'sutun48', 'Small has a friend now! She is smaller than him, and she is called Tall.', 'Minik\'in artık bir arkadaşı var! Ondan küçük ve adı Uzun.', 'Lift the ground under the right picture!', 'Doğru resmin altındaki yeri kaldır!', 'MMMF! That means well done.', 'MMMF! Bu aferin demek.'],
    ['basalt48', 'lav48y', 'lavkac48', 'I am learning to make soup. I burned the water. I am told this is unusual.', 'Çorba yapmayı öğreniyorum. Suyu yaktım. Bunun pek olağan olmadığı söylendi.', 'Run to the right picture before the lava comes!', 'Lav gelmeden doğru resme koş!', 'Acceptable! That is a compliment.', 'Kabul edilebilir! Bu bir iltifattır.'],
    ['ada47', 'hangar47y', 'halka47', 'From up here, the two mountains look like one. I thought you should know.', 'Buradan iki dağ tek dağ gibi görünüyor. Bilmen gerekir diye düşündüm.', 'Glide through the ring with the right picture!', 'Doğru resimli halkadan süzül!', 'Smooth as butter!', 'Tereyağı gibi!'],
    ['wren47', 'lab47y', 'paket47', 'Pip counted nine new trees in the valley. He counted them twice, for fun.', 'Pip vadide dokuz yeni ağaç saydı. Eğlence olsun diye iki kez saydı.', 'Drop the parcel on the right picture!', 'Paketi doğru resmin üstüne bırak!', 'Accurate to the centimetre!', 'Santimetresine kadar isabetli!'],
  ],
  sapka: [['mamut48s', 'Mamut kulaklık', 470], ['lavtac48s', 'Yanardağ şapkası', 540]], arac: [['*mamut48', 'Mamut arabası', 3900]],
  wear: {
    mamut48s: b => { b.sph(0, .08, 0, .36, .3, .36, '#7a4a30', 18, 12); for (const s of [-1, 1]) b.sph(s * .38, -.04, .02, .1, .24, .2, '#8a5a3c', 12, 9).add(G.cone(9), s * .16, -.1, .38, .045, .3, .045, '#fff8e8', 0, 2, 0); for (let i = 0; i < 7; i++) b.sph(-.18 + i * .06, .34 + (i % 2) * .05, .1, .07, .12, .1, '#5a3420', 7, 5); },
    lavtac48s: b => { b.cyl(0, 0, 0, .34, .34, '#4a3430', 18, .16).sph(0, .34, 0, .16, .06, .16, '#ff7a1e', 12, 7); for (let i = 0; i < 5; i++) { const a = i * 1.26; b.sph(Math.sin(a) * .2, .2 - (i % 2) * .05, Math.cos(a) * .2, .05, .16, .05, '#ff5a1e', 8, 6); } for (let i = 0; i < 3; i++) b.sph(-.06 + i * .06, .5 + i * .1, 0, .09 - i * .015, .08, .09, '#d8d8e0', 9, 7); },
  },
  giysi: [['g_kurk48', 'ceket', 'ice coat', 'buz halkı paltosu', 480, { c: '#d8ecff', yaka: '#ffffff' }], ['g_lav48', 'ust', 'lava T-shirt', 'lavlı tişört', 260, { c: '#e85a2a' }], ['g_cizme48', 'ayak', 'fur boots', 'kürklü çizmeler', 230, { c: '#8a5a3c' }]],
  esyaYap: {
    somine48: b => { b.box(0, 0, 0, 1.5, 1.3, .6, '#6a4a44', 0, 0).box(0, .1, .14, .9, .8, .5, '#2a1814', 0, 0).box(0, 1.3, .04, 1.7, .12, .74, '#8a6a5a', 0, 0); for (let i = 0; i < 5; i++) b.add(G.cone(8), -.28 + i * .14, .36, .2, .11, .4 + (i % 2) * .18, .11, i % 2 ? '#ffcf2e' : '#ff7a1e'); b.add(G.cyl(8, 1), 0, .14, .24, .07, .7, .07, '#7a4a28', 0, 0, PI / 2); b.cyl(-.5, 1.42, .04, .1, .2, '#8ad0f8', 12).sph(.5, 1.52, .04, .13, .12, .13, '#ff8a3a', 12, 9); },
    pelusmamut48: b => mamut(b, 0, 0, 0, .42),
  },
  esya: [['somine48', '*somine48', 'stone fireplace', 'taş şömine', 420, 36, 14, 0, 1, 0, .9, .4], ['pelusmamut48', '*pelusmamut48', 'toy mammoth', 'peluş mamut', 280, 39, 14, 0, 1, 0, .6, .7]],
  kadro: {
    nilla48: { m: 'woman-a', s: .76, skin: '#f4e0d4', hair: '#e8f0ff', brow: '#a8b8d0', c: { White: '#d8ecff', Red: '#8ac8f0', Blue: '#5a8ac8', Yellow: '#ffffff' }, w: ['mamut48s'], ad: 'Nilla' },
    basalt48: { m: 'business-man', s: 1.14, skin: '#8a4a3a', hair: '#ff7a1e', brow: '#ffb02e', c: { Suit: '#4a3034', Tie: '#ff8a1e', Black: '#2a1a1c', White: '#ffe0c0' }, w: ['lavtac48s'], ad: 'Minister Basalt' },
    buzlu48: { m: 'hoodie-man', s: .96, skin: '#e8dcd8', hair: '#d8e8ff', brow: '#8aa0c0', c: { White: '#ffffff', Black: '#5a8ac8', Grey: '#a8c8e8', Blue: '#5a8ac8', Red: '#8ac8f0', Green: '#a8c8e8' }, w: [], ad: 'An ice man' },
    atesli48: { m: 'woman-b', s: .98, skin: '#9a5a44', hair: '#e8501e', brow: '#a8341a', c: { White: '#ffb02e', Red: '#e8501e', Blue: '#4a3034', Black: '#2a1a1c', Yellow: '#ffcf2e' }, w: [], ad: 'A fire woman' },
  },
  ani: [],
  sahne(y, K1) { if (K1.meclis48) y('nilla48', 'meclis48y', 2.6, 0); if (K1.orman48) { y('basalt48', 'orman48y', 2.6, 1); y('buzlu48', 'lav48y', -2.6, 2); y('atesli48', 'buz48y', 2.6, 3); } },
};
// tüylü mamut, yüzü +z
export const mamut = (b, x, y, z, s = 1) => { const q = (u, v, w) => [x + u * s, y + v * s, z + w * s]; b.sph(...q(0, 1.7, -.3), 1.1 * s, 1.1 * s, 1.5 * s, '#8a5636', 20, 14).sph(...q(0, 2.5, .1), .8 * s, .7 * s, .8 * s, '#7a4a2e', 16, 11).sph(...q(0, 2.3, 1.1), .74 * s, .8 * s, .7 * s, '#8a5636', 18, 13).sph(...q(0, 3, 1), .44 * s, .36 * s, .44 * s, '#5a3420', 12, 9); for (const e of [-1, 1]) { for (const w of [-1.1, .5]) b.cyl(...q(e * .6, 0, w), .34 * s, 1.1 * s, '#7a4a2e', 12).cyl(...q(e * .6, 0, w), .37 * s, .2 * s, '#5a3420', 12); b.sph(...q(e * .8, 2.3, .9), .16 * s, .46 * s, .36 * s, '#7a4a2e', 12, 9).sph(...q(e * .3, 2.5, 1.68), .11 * s, .14 * s, .08 * s, '#ffffff', 8, 6).sph(...q(e * .3, 2.49, 1.75), .05 * s, .07 * s, .04 * s, '#22160e', 6, 5); for (let i = 0; i < 6; i++) b.sph(...q(e * (.36 + Math.sin(i * .5) * .22), 1.75 - Math.sin(i * .6) * .55, 1.6 + i * .2), (.13 - i * .014) * s, (.13 - i * .014) * s, .17 * s, '#fff8e8', 8, 6); } for (let i = 0; i < 7; i++) b.sph(...q(0, 2 - i * .27, 1.76 + Math.sin(i * .7) * .2), (.2 - i * .014) * s, .2 * s, (.2 - i * .014) * s, '#7a4a2e', 10, 7); for (let i = 0; i < 14; i++) { const a = i * .45; b.sph(...q(Math.sin(a) * .98, 1.05 + (i % 3) * .1, -.3 + Math.cos(a) * 1.3), .22 * s, .42 * s, .22 * s, i % 2 ? '#7a4a2e' : '#6a3e26', 7, 5); } };
