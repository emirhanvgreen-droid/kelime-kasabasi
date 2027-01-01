// 47. bölümün bilgileri: Gök Üssü, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 47,
  bolge: { gok47g: {
    n: 47, ad: 'Gök Üssü', E: 46, R: 120, mini: '#8ab8d8', duvar: '#ffffff', acik: 'hangar47', cikYazi: 'Kasabaya in', hosgeldin: ['Sky Base Kestrel', 'Gök Üssü. Bulutlar ayaklarının altında'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 45.6 ? 0 : -6 + Math.sin(a * 7 + d * .2) * 2.2 + Math.sin(a * 13) * 1.4; },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 46.4 ? '#b8c4d4' : '#ffffff'); c.offsetHSL(0, 0, (r - .5) * .03 - (y < -6 ? .03 : 0)); },
    sky: ['gosky47', { top: '#2a7ad8', bot: '#dcf0ff', fog: '#d4e8f8', sun: '#fff8e0', si: 2.5, amb: '#f0f8ff', gr: '#a8b8cc', ai: 1.7, el: 1, az: .5, night: 0, fn: 60, ff: 230 }],
    kapi: { x: 118, z: 0, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'hangar47y', en: 'The sky lift', yazi: 'Balonla yukarı çık', yaz: 6, donus: ['Back on the ground', 'Ayakların yerde. Yer çok sağlam geliyor'], kapali: ['The balloon is tied', 'Balon bağlı. Önce Kaptan Ada ile konuş'], nerede: 'Kasabanın doğusundaki balondan ya da haritadan git.', post: [[0, -.6, 1.6, 4]] },
    yerler: { hangar47y: ['The flight deck', 0, 37, 0], guc47y: ['The engine room', 16, 17, PI / 2], lab47y: ['Doctor Wren\'s lab', -19, 15, -PI / 2], firtina47y: ['The storm gate', 24, -8, PI / 2], sinyal47y: ['The radio tower', -24, -9, -PI / 2], yorunge47y: ['The space rocket', 0, -19, PI] },
    harita: { hangar47y: [0, 6], guc47y: [6, 3], lab47y: [-6, 3], firtina47y: [6, -2], sinyal47y: [-6, -2], yorunge47y: [0, -5] },
    env: [['wind', 0, 2.4]],
  } },
  nerede: { hangar47y: 'gök üssünün uçuş güvertesinde', guc47y: 'makine dairesinin önünde', lab47y: 'Doktor Wren\'in laboratuvarının önünde', firtina47y: 'fırtına kapısında', sinyal47y: 'radyo kulesinin dibinde', yorunge47y: 'uzay roketinin önünde' },
  ik: { kn47: '<path d="M12 7v10"/><path d="M12 9C8 5 4 6 2 10c3-1 5 0 7 3M12 9c4-4 8-3 10 1-3-1-5 0-7 3"/><path d="M9 20l3-3 3 3"/>', pk47: '<rect x="6" y="12" width="12" height="8" rx="1"/><path d="M12 12v8M4 8c2-5 14-5 16 0M6 9l3 3M18 9l-3 3"/>' },
  sarki: [['gokustu', 'Bulutların Üstü', 'Geniş, sakin ve umutlu']], sarkiYer: { gok47g: 'gokustu' },
  sand: [[1186, 27016], [1216, 26986]],
  rozet: [['yorunge47', 'Otuz yıllık cevap', '47. bölümü tamamla, Pip\'i bul', K => K.gorev.yorunge47], ['kanat47', 'Kartal', 'Süzülerek 12 kayıp hava balonunu yakala', K => Object.keys(K.kanat47 || {}).length >= 12]],
  toyun: [['halka47', 'kn47', 'Halkadan süzül', 'Doğru resimli halkadan geç', 'hangar47'], ['paket47', 'pk47', 'Paketi bırak', 'Uçarken doğru resmin üstüne paket bırak', 'firtina47']],
  yeni3: { halka47: ['hangar47y', 'ada47'], paket47: ['lab47y', 'wren47'] },
  kisi: [
    ['ada47', 'hangar47y', 'halka47', 'The plane flew yesterday! It only lost one piece, which we never liked.', 'Uçak dün uçtu! Yalnızca bir parçasını kaybetti, onu da hiç sevmezdik.', 'Glide through the ring with the right picture!', 'Doğru resimli halkadan süzül!', 'Beautiful! Tea?', 'Çok güzel! Çay?'],
    ['wren47', 'lab47y', 'paket47', 'Pip sends me a message every morning. Today he said "four more trees!"', 'Pip her sabah bana mesaj atıyor. Bugün "dört ağaç daha!" dedi.', 'Drop the parcel on the right picture!', 'Paketi doğru resmin üstüne bırak!', 'Very precise. I made a note.', 'Çok kesin. Not aldım.'],
    ['fizz46', 'merkez46y', 'ucus46', 'I sent a box of orange sweets to the sky base. The cook ate them on the way.', 'Gök üssüne bir kutu turuncu şeker yolladım. Aşçı yolda yemiş.', 'Fly to the pillow with the right picture!', 'Doğru resimli yastığa uç!', 'Up you go!', 'Haydi yukarı!'],
    ['bonbon46', 'makine46y', 'sakiz46', 'I talked to Pip on the radio. He likes numbers too. We counted together until midnight.', 'Pip ile telsizde konuştum. O da sayıları seviyor. Gece yarısına kadar birlikte saydık.', 'Hit the right picture with gum!', 'Doğru resmi sakızla vur!', 'Good. I am smiling inside.', 'Güzel. İçimden gülümsüyorum.'],
  ],
  sapka: [['pilot47s', 'Pilot gözlüğü', 450], ['uydu47s', 'Pip şapkası', 560]], arac: [['*ucak47', 'Kırlangıç uçağı', 3800]],
  wear: {
    pilot47s: b => { b.sph(0, .02, 0, .35, .3, .36, '#7a4a28', 18, 12).box(0, .02, .3, .5, .17, .06, '#3a2a1e', 0, 0); for (const s of [-1, 1]) b.add(G.cyl(16, 1), s * .13, .11, .34, .11, .05, .11, '#8ad8f8', 0, PI / 2).add(G.tor(.16), s * .13, .11, .36, .11, .11, .12, '#ffcf5a').box(s * .33, -.16, 0, .05, .24, .18, '#7a4a28', 0, 0); },
    uydu47s: b => { b.box(0, .06, 0, .34, .3, .34, '#e8ecf4', 0, 0).box(0, .1, .18, .24, .14, .03, '#22264a', 0, 0); for (const s of [-1, 1]) { b.box(s * .42, .12, 0, .44, .03, .24, '#3a6ad8', 0, .3).sph(s * .06, .18, .2, .03, .04, .02, '#7af0ff', 6, 5); for (let i = 0; i < 3; i++) b.box(s * (.28 + i * .14), .14, 0, .01, .035, .24, '#a8c8ff', 0, .3); } b.cyl(0, .36, 0, .015, .18, '#8a94a8', 6).sph(0, .57, 0, .05, .05, .05, '#ff5a5a', 8, 6); },
  },
  giysi: [['g_pilot47', 'ceket', 'flight jacket', 'pilot ceketi', 460, { c: '#7a4a28', yaka: '#f4e4c8' }], ['g_gok47', 'ust', 'cloud T-shirt', 'bulutlu tişört', 250, { c: '#8ac8f0' }], ['g_bot47', 'ayak', 'flight boots', 'uçuş botları', 220, { c: '#3a2a1e' }]],
  esyaYap: {
    pervane47: b => { b.cyl(0, 0, 0, .44, .1, '#5a6478', 22).cyl(0, .1, 0, .07, 1.1, '#c8985a', 10); for (let i = 0; i < 3; i++) { const a = i * 2.094; b.box(Math.sin(a) * .42, 1.5 + Math.cos(a) * .42 - .36, .06, .17, .72, .05, '#a86a3a', 0, 0, -a); } b.sph(0, 1.5, .08, .12, .12, .14, '#ffcf5a', 12, 9); },
    teleskop47: b => { for (let i = 0; i < 3; i++) { const a = i * 2.094; b.cyl(Math.sin(a) * .3, 0, Math.cos(a) * .3, .035, 1.1, '#8a5a34', 7); } b.cyl(0, 1.08, 0, .1, .1, '#ffcf5a', 12).add(G.cyl(16, 1), 0, 1.4, .1, .13, 1.1, .13, '#2a4a8a', 0, 1.1).add(G.cyl(16, 1), 0, 1.64, .58, .17, .2, .17, '#ffcf5a', 0, 1.1).add(G.cyl(14, 1), 0, 1.1, -.48, .07, .2, .07, '#ffcf5a', 0, 1.1); },
  },
  esya: [['pervane47', '*pervane47', 'propeller lamp', 'pervane lamba', 340, 30, 14, 0, 1, 0, .5, .5], ['teleskop47', '*teleskop47', 'telescope', 'teleskop', 380, 33, 14, 0, 1, 0, .5, .5]],
  kadro: {
    ada47: { m: 'worker-woman', s: 1, skin: '#c98f62', hair: '#c8c8d0', brow: '#8a8a94', c: { Yellow: '#7a4a28', Orange: '#7a4a28', Blue: '#3a4a6a', White: '#f4e4c8' }, w: ['pilot47s'], ad: 'Captain Ada' },
    wren47: { m: 'woman-a', s: .97, skin: '#f4d0b0', hair: '#b8502a', brow: '#8a3a1a', c: { White: '#ffffff', Red: '#ffffff', Blue: '#3a8a8a', Yellow: '#8ad8d0' }, w: [], ad: 'Doctor Wren' },
    pip47: { m: 'hoodie-man', s: .62, skin: '#d8e0ec', hair: '#8a94a8', brow: '#5a6478', c: { White: '#e8ecf4', Black: '#3a6ad8', Grey: '#c8d0dc', Blue: '#3a6ad8', Red: '#3a6ad8', Green: '#c8d0dc' }, w: ['uydu47s'], ad: 'Pip' },
  },
  ani: [],
  sahne(y, K1) { if (K1.yorunge47) { y('pip47', 'sinyal47y', 2.6, 0); y('ada47', 'yorunge47y', 2.6, 1); } },
};
