// 36. bölümün bilgileri: Şarkı Söyleyen Ada, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 36,
  bolge: { sarki36g: {
    n: 36, ad: 'Şarkı Söyleyen Ada', E: 46, R: 120, mini: '#5ab88a', duvar: '#3a8a6a', acik: 'flut36', cikYazi: 'Kasabaya dön', hosgeldin: ['The Singing Island', 'Şarkı Söyleyen Ada. Yer ayağının altında nefes alıyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : -Math.min(6, (d - 46) * .55) + (Math.sin(a * 4 + .8) > .72 ? Math.max(0, d - 60) * .1 : 0); },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); c.set(d < 51 ? '#f4e0b0' : '#2f9ac8'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['skysky36', { top: '#3a9ad8', bot: '#fff0d8', fog: '#d8ecf0', sun: '#fff4d8', si: 2.2, amb: '#fffaf0', gr: '#a8c8a8', ai: 1.7, el: .8, az: 1.2, night: 0, fn: 60, ff: 230 }],
    kapi: { x: -56, z: 84, r: 3.2, a: PI, on: 3.6, sabit: 1, yer: 'kabuk36y', en: 'The singing shell', yazi: 'Kabuğun içine gir', yaz: 6.4, donus: ['Back in town', 'Kasabadasın. Kulağında hâlâ o melodi var'], kapali: ['It is only humming', 'Kabuk mırıldanıyor. Önce Melo ile konuş'], nerede: 'Kasabanın kuzeybatısındaki dev deniz kabuğundan ya da haritadan git.', post: [[-1.8, 0, 1.2, 4], [1.8, 0, 1.2, 4]] },
    yerler: { bkap36: ['The first shell', 0, 37, 0], sahne36y: ['The shell stage', 16, 17, PI / 2], harita36y: ['The four corners', -19, 15, -PI / 2], kitap36y: ['The tower of books', 25, -8, PI / 2], atolye36y: ['The workshop', -24, -9, -PI / 2], bas36y: ['The road to the head', 0, -19, PI] },
    harita: { bkap36: [0, 6], sahne36y: [6, 3], harita36y: [-6, 3], kitap36y: [6, -2], atolye36y: [-6, -2], bas36y: [0, -5] },
    env: [['wind', 0, 7]],
  } },
  nerede: { kabuk36y: 'kasabanın kuzeybatısındaki dev deniz kabuğunun önünde', sahne36y: 'Şarkı Söyleyen Ada\'da, kabuk sahnenin önünde', harita36y: 'adanın dört köşesine giden yolda', kitap36y: 'kitap kulesinin kapısında', atolye36y: 'atölyenin önünde', bas36y: 'adanın başına giden yolda' },
  ik: { fc36: '<path d="M3 17L18 4l3 3L6 20zM9 13l1.500 1.500M12 10.500l1.500 1.500M15 8l1.500 1.500"/>', fd36: '<path d="M8 21v-8L5 9M8 13h8l3-5M16 13v8M12 3.500a2 2 0 110 4 2 2 0 010-4zM12 8v5"/>', nota36: '<path d="M9 18V5l11-2v12"/><circle cx="6.500" cy="18" r="2.800"/><circle cx="17.500" cy="15" r="2.800"/>', kurb36: '<path d="M4 15c0-5 4-8 8-8s8 3 8 8c0 3-4 5-8 5s-8-2-8-5zM8 14c2 2 6 2 8 0"/><circle cx="8" cy="7" r="2"/><circle cx="16" cy="7" r="2"/>' },
  sarki: [['kaplumbaga', 'Dev Kaplumbağanın Şarkısı', 'Sallanan, sıcak bir festival ezgisi']], sarkiYer: { sarki36g: 'kaplumbaga' },
  sand: [[1186, 20416], [1216, 20386]],
  rozet: [['ada36', 'Adayı yürüten', '36. bölümü tamamla, kaplumbağayı uyandır', K => K.gorev.dev36], ['dans36', 'Orkestra şefi', 'Flütünle 12 utangaç hayvanı dans ettir', K => Object.keys(K.dans36 || {}).length >= 12]],
  toyun: [['kurbaga36', 'kurb36', 'Kurbağa korosu', 'Doğru resimli kurbağayı flütle sahneye getir', 'koro36'], ['nota36', 'nota36', 'Uçan notalar', 'Doğru resmi taşıyan notayı zıplayıp yakala', 'flut36']],
  yeni3: { kurbaga36: ['sahne36y', 'melo'], nota36: ['bkap36', 'ode'] },
  kisi: [
    ['melo', 'sahne36y', 'kurbaga36', 'The frogs have learned a new song. It has only one word.', 'Kurbağalar yeni bir şarkı öğrendi. Tek kelimesi var.', 'Bring me the frog with the right picture!', 'Bana doğru resimli kurbağayı getir!', 'Bravo, maestro! I mean you, not the frog.', 'Bravo maestro! Kurbağa değil, sen.'],
    ['ode', 'bkap36', 'nota36', 'When the wind blows, my old words turn into notes.', 'Rüzgar esince eski sözcüklerim notaya dönüşür.', 'Jump, and catch the note with the right picture.', 'Zıpla ve doğru resimli notayı yakala.', 'Lovely. You have young knees, dear.', 'Harika. Dizlerin genç, canım.'],
    ['tilda', 'bkap35', 'kuyruklu35', 'I have measured the turtle. My ruler asked for a holiday.', 'Kaplumbağayı ölçtüm. Cetvelim izin istedi.', 'Follow the star with the right picture, and don\'t blink!', 'Doğru resimli yıldızı izle, gözünü kırpma!', 'Excellent! Your eyes are the right size.', 'Mükemmel! Gözlerin doğru boyda.'],
    ['babil', 'dil35y', 'direk35', 'I am learning Turtle. Every word takes a week.', 'Kaplumbağaca öğreniyorum. Her kelime bir hafta sürüyor.', 'Make the pole taller, and reach the right picture.', 'Direği uzat ve doğru resme ulaş.', 'Bravo! In Turtle, that is a very long word.', 'Bravo! Kaplumbağacada bu çok uzun bir kelime.'],
  ],
  sapka: [['nota36', 'Nota tacı', 430], ['kaplum36', 'Kaplumbağa şapka', 700]], arac: [['*kaplum36', 'Yürüyen kaplumbağa', 2600]],
  wear: {
    nota36: b => { b.add(G.tor(.1), 0, .02, 0, .3, .3, .26, '#ffcf5a', 0, PI / 2); for (const [a, c] of [[0, '#ff5a7a'], [1.57, '#4ab0f0'], [3.14, '#6ad07a'], [4.71, '#b88af0']]) { const x = Math.sin(a) * .29, z = Math.cos(a) * .29; b.sph(x, .1, z, .06, .045, .05, c, 9, 7).box(x + .045, .1, z, .018, .22, .018, c, 0, 0).box(x + .08, .28, z, .08, .04, .018, c, 0, 0); } },
    kaplum36: b => { b.add(G.sph(20, 12, 0, PI / 2), 0, 0, -.02, .34, .26, .36, '#4a9a5a'); for (let i = 0; i < 6; i++) b.sph(Math.sin(i * 1.05) * .2, .17, Math.cos(i * 1.05) * .2, .08, .04, .08, '#2f7a42', 6, 5); b.sph(0, .25, 0, .1, .04, .1, '#2f7a42', 6, 5).sph(0, .06, .38, .1, .09, .12, '#9ad08a', 11, 8); for (const s of [-1, 1]) b.sph(s * .05, .1, .47, .02, .025, .015, '#16161e', 5, 4).sph(s * .32, .02, .18, .1, .03, .06, '#9ad08a', 8, 5); },
  },
  giysi: [['g_sef36', 'ceket', 'conductor jacket', 'orkestra şefi ceketi', 480, { c: '#22242c', yaka: '#ffffff' }], ['g_yaprak36', 'ust', 'leaf shirt', 'yapraklı tişört', 220, { c: '#4fae6a' }], ['g_orgu36', 'alt', 'knitted trousers', 'örgü pantolon', 260, { c: '#c86a4a' }]],
  esyaYap: {
    piyano36: b => { b.box(0, .5, -.1, 1.5, .5, .6, '#22242c', 0, 0).box(0, 1, -.28, 1.5, .5, .24, '#22242c', 0, 0).box(0, .72, .3, 1.36, .06, .24, '#ffffff', 0, 0); for (let i = 0; i < 10; i++) b.box(-.6 + i * .133, .78, .26, .06, .03, .14, i % 7 === 2 || i % 7 === 6 ? '#ffffff' : '#16161e', 0, 0); for (const s of [-1, 1]) b.box(s * .68, 0, .26, .1, .74, .1, '#22242c', 0, 0).box(s * .68, 0, -.3, .1, .6, .1, '#22242c', 0, 0); b.box(0, 1.5, -.2, .5, .34, .02, '#fff8e8', 0, -.2); },
    akvaryum36: b => { b.box(0, 0, 0, 1.2, .5, .5, '#8a5a34', 0, 0).box(0, .5, 0, 1.2, .06, .5, '#22242c', 0, 0).box(0, 1.24, 0, 1.2, .06, .5, '#22242c', 0, 0).box(0, .56, -.22, 1.16, .68, .02, '#4ab8e8', 0, 0).box(0, .56, 0, 1.14, .08, .44, '#f0dca8', 0, 0); for (const s of [-1, 1]) for (const k of [-1, 1]) b.box(s * .58, .56, k * .23, .03, .68, .03, '#22242c', 0, 0); b.sph(-.26, .94, .04, .12, .08, .05, '#ff8a3a', 9, 7).sph(.24, 1.04, .08, .1, .07, .04, '#ffe04a', 9, 7).sph(.3, .7, .08, .14, .08, .16, '#4a9a5a', 10, 7); for (let i = 0; i < 4; i++) b.box(-.46 + i * .06, .62, 0, .025, .36, .02, '#3aa85a', 0, 0); },
  },
  esya: [['piyano36', '*piyano36', 'piano', 'piyano', 520, 11.6, 5.2, PI, 1, 0, .8, .4], ['akvaryum36', '*akvaryum36', 'turtle aquarium', 'kaplumbağalı akvaryum', 380, 13.4, 5.2, PI, 1, 0, .6, .3]],
  kadro: {
    melo: { m: 'casual-man', s: .76, skin: '#8a5a3e', hair: '#22242c', brow: '#16161e', c: { Red_Dark: '#22242c', LightBlue: '#3a3a5a', LightBrown: '#ffffff', White: '#ffffff' }, w: ['nota36'], ad: 'Melo' },
    ode: { m: 'woman-b', s: .92, skin: '#e8b88f', hair: '#f4f4fa', brow: '#d0d0da', c: { White: '#8a5ac8', Grey: '#4a3a7a', Hair_Blond: '#f4f4fa', Hair_Brown: '#e4e4ee', Orange: '#ffcf5a' }, w: ['gozluk'], ad: 'Ode' },
  },
  ani: [],
  sahne(y, K1) { if (K1.koro36) y('melo', 'sahne36y', 2.6, 0); if (K1.sair36) y('ode', 'kitap36y', -2.6, 1); },
};
void TAU;
