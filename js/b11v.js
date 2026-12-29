// 11. bölümün bilgileri: ekranın içindeki dünya, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 11,
  bolge: { ekran11: {
    n: 11, ad: 'Ekranın İçi', E: 50, R: 120, mini: '#0d1a44', duvar: '#3ff0ff', acik: 'kanal11', cikYazi: 'Ekrandan çık', hosgeldin: ['Welcome inside the screen!', 'Ekranın içine hoş geldin!'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.max(Math.abs(x), Math.abs(z)); return d < 48 ? 0 : -Math.pow((d - 48) * 1.2, 1.8); },
    renk(c, x, z) { c.set((Math.floor(x / 4) + Math.floor(z / 4)) % 2 ? '#101f52' : '#0d1944'); },
    sky: ['ekransky', { top: '#090d2a', bot: '#2a2f78', fog: '#1a1f58', sun: '#c8d8ff', si: 1.7, amb: '#b8c8ff', gr: '#4a3a9a', ai: 1.7, el: 1.05, az: .5, night: .5, fn: 60, ff: 190 }],
    kapi: { x: 74, z: 52, r: 4, a: PI, on: 3.6, yer: 'ekran0', en: 'The old screen', yazi: 'Ekrana gir', yaz: 8.6, donus: ['Back in the real world', 'Gerçek dünyaya döndün'], kapali: ['There is only noise', 'Ekranda yalnız karıncalanma var'], nerede: 'Evlerin arkasındaki dev ekrandan ya da haritadan git.', post: [[-3.6, 0, .6, 6], [3.6, 0, .6, 6]] },
    yerler: { ekap11: ['The way home', 0, -40, PI], ekran11: ['File street', 5, -26, PI], cop11: ['The dark corner', -30, 6, PI / 2], oyun11: ['The flat world', 29, 6, -PI / 2], kalp11: ['The heart of the storm', 0, 18, PI] },
    harita: { ekap11: [0, -6], ekran11: [24, -2], cop11: [-20, 0], oyun11: [20, 0], kalp11: [0, 16] },
    env: [['file', -16, -22], ['screen', 0, 34], ['keyboard', 24, -20], ['insect', -36, 22], ['ball', 36, 18]],
  } },
  nerede: { ekran0: 'evlerin arkasındaki dev ekranın önünde', ekran11: 'ekranın içinde, dosyaların arasında', cop11: 'ekranın içindeki karanlık köşede', oyun11: 'ekranın içindeki oyun köşesinde', kalp11: 'ekranın içinde, fırtınanın önünde' },
  ik: {
    hvgen: '<path d="M7 15a4 4 0 1 1 .8-7.900A5 5 0 0 1 17 8.500a3.300 3.300 0 0 1 0 6.500zM12.500 11l-2.500 4h3.500L11 20"/>',
    hvbul: '<path d="M7 17a4.500 4.500 0 1 1 .9-8.900A5.600 5.600 0 0 1 18.300 9.700 3.700 3.700 0 0 1 18 17z"/>', hvsis: '<path d="M4 7h12M8 11h12M4 15h11M9 19h10"/>',
    hvyag: '<path d="M7 12a4 4 0 1 1 .8-7.900A5 5 0 0 1 17 5.500a3.300 3.300 0 0 1 0 6.500zM8 15l-1.500 4M12.500 15L11 19M17 15l-1.500 4"/>', hvgun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800"/>',
    hvruz: '<path d="M3 9h11a2.700 2.700 0 1 0-2.700-2.700M3 13h15.500a2.700 2.700 0 1 1-2.700 2.700M3 17h7.500a2 2 0 1 1-2 2"/>', hvkar: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>', tv11: '<rect x="3" y="7" width="18" height="13" rx="2.500"/><path d="M8 3l4 4 4-4M17 11v.1M17 15v.1"/>', piksel: '<path d="M8 4h8v3h3v8h-3v3H8v-3H5V7h3zM9 9v2M15 9v2M9 14h6"/>',
  },
  sarki: [['ekran', 'Ekranın İçi', 'Karanlık, tekrarlayan tuşlar']], sarkiYer: { ekran11: 'ekran' },
  sand: [[1168, 5428], [1236, 5366]],
  rozet: [['nimbus', 'Fırtınayı dindiren', '11. bölümü tamamla', K => K.gorev.firtina11], ['havaci', 'Havanın dostu', 'Doğru havayla 12 dileği yerine getir', K => Object.keys(K.hava11 || {}).length >= 12], ['hazine8', 'Piksel hazinesi', '40 sandık bul', K => Object.keys(K.sandik).length >= 40]],
  toyun: [['kanal11', 'tv11', 'Karlı ekran', 'Düğmeyi çevir, doğru kanalı bul', 'kanal11'], ['retro11', 'piksel', 'İki boyutlu oyun', 'Zıpla ve doğru kutuya vur', 'retro11']],
  yeni3: { kanal11: ['ekran0', 'lily'], retro11: ['oyun11', 'pixel'] },
  kisi: [
    ['lily', 'ekran0', 'kanal11', 'The screen shows old words today.', 'Ekran bugün eski kelimeler gösteriyor.', 'Find the right channels, please.', 'Doğru kanalları bul lütfen.', 'So clear! Thank you.', 'Ne kadar net! Teşekkürler.'],
    ['pixel', 'oyun11', 'retro11', 'Some old words fell into the flat world.', 'Bazı eski kelimeler düz dünyaya düştü.', 'Jump and hit the right boxes!', 'Zıpla ve doğru kutulara vur!', 'New high score!', 'Yeni rekor!'],
    ['carl', 'tren10', 'parasut10', 'The storm is over, so my train can fly again.', 'Fırtına bitti, trenim yine uçabilir.', 'Drop the old words on the right pictures.', 'Eski kelimeleri doğru resimlerin üstüne bırak.', 'You never miss!', 'Hiç kaçırmıyorsun!'],
    ['zoom', 'bitis10', 'kule10', 'My tower is dry again.', 'Kulem yine kuru.', 'Fly up to the old words with your hook.', 'Kancanla eski kelimelere uç.', 'What a climb!', 'Ne tırmanış ama!'],
  ],
  sapka: [['yagmur11', 'Yağmur şapkası', 160], ['piksel11', 'Piksel gözlük', 260]], arac: [['*bulut11', 'Bulut araba', 850]],
  wear: {
    yagmur11: b => { b.cyl(0, .04, 0, .225, .025, '#ffcf2e', 24, .8).sph(0, .075, 0, .132, .11, .138, '#ffcf2e', 18, 11).cyl(0, .07, 0, .137, .03, '#e8a81e', 22); },
    piksel11: b => { b.box(0, -.005, .128, .27, .055, .03, '#16182a').box(0, .05, .128, .27, .02, .03, '#16182a'); for (const s of [-1, 1]) b.box(s * .068, -.045, .128, .1, .05, .03, '#16182a').box(s * .085, .012, .145, .022, .022, .01, '#ffffff').box(s * .063, -.01, .145, .022, .022, .01, '#7ffbe6').box(s * .138, .015, .05, .014, .03, .17, '#16182a'); },
  },
  giysi: [['g_yagmur11', 'ceket', 'yellow raincoat', 'sarı yağmurluk', 320, { c: '#ffcf2e', yaka: '#e8a81e', kalin: 1 }], ['g_piksel11', 'ust', 'pixel T-shirt', 'piksel tişört', 150, { c: '#3ff0ff' }], ['g_cizme11', 'ayak', 'red rain boots', 'kırmızı yağmur çizmesi', 140, { c: '#e2352c' }], ['g_kanat11', 'sirt', 'neon wings', 'neon kanat', 580, { kanat: '#3ff0ff', ej: 1 }]],
  esyaYap: {
    tv11: b => { b.box(0, .3, 0, 1.1, .82, .6, '#ff9a4a').box(-.12, .4, .3, .76, .62, .03, '#0c1230').box(-.12, .44, .315, .7, .54, .02, '#3ff0ff'); for (const s of [-1, 1]) b.box(-.12 + s * .16, .74, .33, .08, .12, .01, '#0c1230', 0, 0).box(s * .4, 0, 0, .08, .32, .4, '#7a4a2f').add(G.cyl(6, 1), s * .16, 1.36, 0, .014, .56, .014, '#c9ccd8', 0, 0, -s * .5); b.box(-.12, .56, .33, .26, .05, .01, '#0c1230', 0, 0); for (let i = 0; i < 2; i++) b.add(G.cyl(12, 1), .41, .82 - i * .22, .31, .07, .06, .07, '#fff3dc', 0, PI / 2); },
    kurefirtina: b => { b.cyl(0, 0, 0, .3, .16, '#5a3a22', 22, .85).cyl(0, .16, 0, .25, .03, '#ffcf2e', 22).sph(0, .5, 0, .33, .33, .33, '#4a5a98', 20, 14); for (let i = 0; i < 5; i++) b.sph(Math.sin(i * 1.26) * .16, .66 + (i % 2) * .05, Math.cos(i * 1.26) * .16 + .05, .13, .08, .13, '#c8d0e8', 9, 7); b.add(G.cone(4), .06, .47, .32, .05, .24, .02, '#ffe14a', PI, 0, .3).box(-.12, .3, .3, .1, .1, .06, '#e2574a'); },
    lamba11: b => { const P = ['01110', '11111', '10101', '11111', '01010']; b.box(0, 0, 0, .5, .08, .3, '#22243a').cyl(0, .08, 0, .03, .24, '#8a96a8', 8); P.forEach((s, j) => [...s].forEach((c, i) => { if (c === '1') b.box(-.32 + i * .16, .92 - j * .16, 0, .15, .15, .12, '#ff5ad0'); else if (j === 2) b.box(-.32 + i * .16, .92 - j * .16, .01, .15, .15, .1, '#16182a'); })); },
  },
  esya: [['tv11', '*tv11', 'orange TV', 'turuncu televizyon', 330, -6.1, 4.9, PI / 2, 1, 0, 1.1, .7], ['kure11', '*kurefirtina', 'storm globe', 'fırtına küresi', 210, 1.7, 9.4, 0, 1, 0, .7, .7], ['lamba11', '*lamba11', 'pixel lamp', 'piksel lamba', 180, 5.9, 9.3, -.5, 1, 0, .7, .5]],
  kadro: {
    wren: { m: 'suit-woman', s: 1.0, skin: '#c98f62', hair: '#2b1b12', c: { Black: '#ffcf2e', White: '#ffffff', Hair_Blond: '#4a2f1c', Hair_Brown: '#2b1b12', 'Feet/Black': '#e2352c' }, w: ['yagmur11'], ad: 'Doctor Wren' },
    pixel: { m: 'hoodie-man', s: .8, head: 1.15, skin: '#7fe8ff', hair: '#ff5ad0', c: { Purple: '#3a2f9a', LightBlue: '#3ff0ff', 'Feet/Purple': '#ff5ad0', White: '#ffffff' }, w: ['piksel11'], ad: 'Pixel' },
    nimbus: { gemiyuz: 1, ad: 'Nimbus', w: [] },
  },
  ani: [{ id: 'firtina11', x: 1194, z: 5418, gizle: g => g.t === 'firtina11', kur: b => { b.sph(1194, -399.1, 5418, .75, .98, .75, '#ff9a7a', 20, 15); for (let i = 0; i < 9; i++) b.sph(1194 + Math.sin(i * 2.4) * .66, -399.5 + (i % 5) * .28, 5418 + Math.cos(i * 2.4) * .66, .17, .15, .17, '#ffe0c0', 8, 6); for (let i = 0; i < 12; i++) b.box(1194 + Math.sin(i * .524) * 1.05, -400, 5418 + Math.cos(i * .524) * 1.05, .5, .3, .5, i % 2 ? '#3ff0ff' : '#ff5ad0', i); } }],
  sahne(y, K1) { if (K1.hava11) y('wren', K1.firtina11 ? 'kalp11' : 'plaza', -5, -3); if (K1.imlec11) y('pixel', K1.firtina11 ? 'oyun11' : 'ekran11', 3, 2); if (K1.kanal11) y('lily', 'ekran0', 4, 2); },
};
