// 42. bölümün bilgileri: Duygular Konağı, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 42,
  bolge: { konak42g: {
    n: 42, ad: 'Duygular Konağı', E: 46, R: 120, mini: '#3a3a5a', duvar: '#b8863a', acik: 'konak42', cikYazi: 'Kasabaya dön', hosgeldin: ['The House of Feelings', 'Duygular Konağı. Rüzgar bile burada fısıldayarak eser'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .1 + Math.sin(a * 5) * 2 * Math.min(1, (d - 46) / 10); },
    renk(c, x, z, y, e, r) { c.set(r > .7 ? '#5a6a4a' : r > .35 ? '#4f6248' : '#8a6a3a'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['knsky42', { top: '#1a1a3e', bot: '#8a5a7a', fog: '#4a3e5e', sun: '#e8d8ff', si: 1.5, amb: '#d8ccf4', gr: '#5a5068', ai: 1.9, el: .6, az: -.8, night: .6, fn: 45, ff: 180 }],
    kapi: { x: 88, z: 42, r: 3.2, a: 0, on: 3.8, sabit: 1, yer: 'konak42y', en: 'The iron gate', yazi: 'Demir kapıdan gir', yaz: 5.6, donus: ['Back in the warm light', 'Kasabadasın. Ceketinde kuru bir yaprak var'], kapali: ['The gate is locked', 'Kapı kilitli. Önce Mira ile konuş'], nerede: 'Kasabanın doğusundaki demir kapıdan ya da haritadan git.', post: [[-2.2, 0, .7, 5], [2.2, 0, .7, 5]] },
    yerler: { konak42y: ['The front steps', 0, 37, 0], portre42y: ['The gallery wing', 16, 17, PI / 2], balo42y: ['The ballroom', -19, 15, -PI / 2], bahce42y: ['The maze gate', 24, -8, PI / 2], sera42y: ['The glass garden', -24, -9, -PI / 2], mahzen42y: ['The cellar door', 0, -19, PI] },
    harita: { konak42y: [0, 6], portre42y: [6, 3], balo42y: [-6, 3], bahce42y: [6, -2], sera42y: [-6, -2], mahzen42y: [0, -5] },
    env: [['wind', 0, 6]],
  } },
  nerede: { konak42y: 'Duygular Konağı\'nın ön merdivenlerinde', portre42y: 'galeri kanadının kapısında', balo42y: 'balo salonunun önünde', bahce42y: 'labirentin girişinde', sera42y: 'cam seranın önünde', mahzen42y: 'mahzen kapısının önünde' },
  ik: { si42: '<path d="M9 2h6M10 2v6l-4 7a5 5 0 004 7h4a5 5 0 004-7l-4-7V2"/><path d="M7 15h10"/>', de42: '<path d="M4 9a8 8 0 0114-3l2 2M20 4v4h-4M20 15a8 8 0 01-14 3l-2-2M4 20v-4h4"/>' },
  sarki: [['duygu', 'Şişelerin Valsi', 'Gizemli, zarif bir konak valsi']], sarkiYer: { konak42g: 'duygu' },
  sand: [[1186, 24016], [1216, 23986]],
  rozet: [['mahzen42', 'Pencereleri aç', '42. bölümü tamamla, Leydi Vesper\'i ağlat', K => K.gorev.mahzen42], ['sise42', 'Duygu ustası', 'Doğru şişeyle 12 hayvanı mutlu et', K => Object.keys(K.sise42 || {}).length >= 12]],
  toyun: [['sise42o', 'si42', 'Şişe atışı', 'Şişeyi doğru resimli çerçeveye at', 'konak42'], ['zipla42', 'de42', 'Neşe zıplayışı', 'Sarı lekeden doğru balona zıpla', 'sera42']],
  yeni3: { sise42o: ['konak42y', 'mira42'], zipla42: ['sera42y', 'leydi42'] },
  kisi: [
    ['mira42', 'konak42y', 'sise42o', 'I don\'t wash bottles any more. I open them! It must be the best job in the world.', 'Artık şişe yıkamıyorum. Onları açıyorum! Dünyanın en iyi işi olmalı.', 'Throw a bottle at the right picture!', 'Doğru resme bir şişe at!', 'Splash! The whole wall is happy.', 'Şap! Bütün duvar mutlu.'],
    ['leydi42', 'sera42y', 'zipla42', 'I laughed three times today. My face hurts. Is that normal?', 'Bugün üç kez güldüm. Yüzüm ağrıyor. Bu normal mi?', 'Jump to the balloon with the right picture!', 'Doğru resimli balona zıpla!', 'Felix would have loved that.', 'Felix buna bayılırdı.'],
    ['cin41', 'kuyu41y', 'tepsi41', 'My flat has a window, a door and no cork. Paradise!', 'Dairemin penceresi ve kapısı var, mantarı yok. Cennet!', 'Put the box with the right picture into the ring!', 'Doğru resimli kutuyu halkaya koy!', 'You could work in a circus!', 'Bir sirkte çalışabilirsin!'],
    ['ela41', 'ada41y', 'avuc41', 'I must have grown. My shoes are small!', 'Büyümüş olmalıyım. Ayakkabılarım küçük!', 'Fly through the ring with the right picture!', 'Doğru resimli halkadan uç!', 'Look! No hands! Well, one big hand.', 'Bak! Elsiz! Yani, tek bir dev elle.'],
  ],
  sapka: [['silindir42', 'Kadife silindir şapka', 480], ['sise42s', 'Köpüklü şişe şapka', 420]], arac: [['*araba42', 'Atsız fayton', 3200]],
  wear: {
    silindir42: b => { b.cyl(0, .02, 0, .48, .05, '#4a2458', 26).cyl(0, .05, 0, .3, .56, '#5a2c6a', 24, 1.06).cyl(0, .08, 0, .31, .12, '#ffcf5a', 24).sph(.28, .2, .14, .07, .07, .05, '#e8483a', 8, 6).add(G.cone(8), .3, .42, .1, .04, .5, .1, '#4ab0a0', 0, 0, -.3); },
    sise42s: b => { b.cyl(0, 0, 0, .24, .34, '#8ae0ff', 18).cyl(0, .34, 0, .24, .16, '#8ae0ff', 18, .4).cyl(0, .48, 0, .09, .16, '#8ae0ff', 12).cyl(0, .62, 0, .1, .1, '#c8985a', 10).cyl(0, .02, 0, .22, .2, '#ffcf2e', 18); for (const [x, y, z] of [[.1, .76, 0], [-.08, .84, .05], [.02, .94, -.03]]) b.sph(x, y, z, .05, .05, .05, '#fff0a0', 7, 5); },
  },
  giysi: [['g_kadife42', 'ceket', 'velvet jacket', 'kadife ceket', 520, { c: '#5a2c6a', yaka: '#ffcf5a' }], ['g_dantel42', 'ust', 'lace shirt', 'dantelli gömlek', 260, { c: '#f4ecf8' }], ['g_rugan42', 'ayak', 'ballroom shoes', 'balo ayakkabısı', 320, { c: '#1a1a26' }]],
  esyaYap: {
    siselik42: b => { b.box(0, 0, 0, 1.5, .1, .5, '#5a3420', 0, 0); for (const y of [.7, 1.4]) b.box(0, y, 0, 1.5, .06, .5, '#5a3420', 0, 0); for (const s of [-1, 1]) b.box(s * .74, 0, 0, .08, 2, .5, '#4a2a18', 0, 0); ['#ffcf2e', '#e8483a', '#4a90e8', '#4fae5a', '#c83a9a', '#ff9a3a'].forEach((c, i) => { const x = -.46 + (i % 3) * .46, y = i < 3 ? .1 : .76; b.sph(x, y + .17, 0, .15, .17, .15, c, 12, 9).cyl(x, y + .3, 0, .05, .14, c, 9).cyl(x, y + .43, 0, .06, .06, '#c8985a', 8); }); b.sph(0, 1.62, 0, .2, .2, .2, '#ffe8a0', 14, 10); },
    portre42e: b => { b.box(0, .4, 0, 1.3, 1.7, .1, '#d8a83a', 0, 0).box(0, .52, .03, 1.06, 1.46, .1, '#3a2a4a', 0, 0).sph(0, 1.38, .1, .26, .32, .05, '#f0d0b0', 14, 10).sph(0, 1.6, .09, .3, .2, .05, '#8a5a34', 12, 8).sph(0, 1.16, .11, .24, .16, .05, '#8a5a34', 12, 8).box(0, .54, .08, .7, .48, .05, '#4a6a9a', 0, 0); for (const s of [-1, 1]) b.sph(s * .1, 1.42, .15, .035, .045, .02, '#16161e', 6, 5).box(s * .5, 0, 0, .08, .4, .3, '#8a6a2a', 0, 0); b.add(G.tor(.16, PI), 0, 1.3, .15, .1, .07, .1, '#a83a3a', 0, 0, PI); },
  },
  esya: [['siselik42', '*siselik42', 'bottle shelf', 'duygu şişeleri rafı', 380, 0, 14, 0, 1, 0, .8, .3], ['portre42e', '*portre42e', 'portrait of Felix', 'Felix\'in portresi', 340, 3, 14, 0, 1, 0, .7, .2]],
  kadro: {
    mira42: { m: 'woman-b', s: .94, skin: '#c98f62', hair: '#b5502a', brow: '#8a3a1a', c: { White: '#6a8a5a', Orange: '#f4ecd8', Grey: '#4a5a3a' }, w: [], ad: 'Mira' },
    leydi42: { m: 'suit-woman', s: 1.1, skin: '#e8e0ec', hair: '#2a2234', brow: '#1a1422', c: { White: '#c8b0e0', Suit: '#4a2458', Black: '#3a1a48', Grey: '#4a2458' }, w: ['silindir42'], ad: 'Lady Vesper' },
  },
  ani: [],
  sahne(y, K1) { if (K1.sera42) y('mira42', 'sera42y', 2.6, 0); if (K1.mahzen42) { y('leydi42', 'balo42y', 2.6, 1); y('mira42', 'konak42y', -2.6, 2); } },
};
void TAU;
