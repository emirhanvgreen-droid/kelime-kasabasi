// 17. bölümün bilgileri: Olimpiyat Ormanı, hayvan arkadaşlar, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 17,
  bolge: { orman17: {
    n: 17, ad: 'Olimpiyat Ormanı', E: 54, R: 130, mini: '#5fae5a', duvar: '#3f7a4a', acik: 'ag17', cikYazi: 'Kasabaya dön', hosgeldin: ['Welcome to the Forest Olympics!', 'Orman Olimpiyatları\'na hoş geldin!'], cikis: [0, -47], gel: [0, -38, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 48 ? 0 : Math.pow((d - 48) * .8, 1.25) * (1 + Math.sin(Math.atan2(x, z) * 7) * .25); },
    renk(c, x, z, y, e, r) { c.set(y > 16 ? '#8a9a8a' : y > 1 ? '#4a8a4a' : '#6ab85a'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['ormansky17', { top: '#6ab4e8', bot: '#fff0c8', fog: '#e8eec0', sun: '#fff0c0', si: 2.3, amb: '#f4ffe8', gr: '#8ab070', ai: 1.55, el: .7, az: .8, night: 0, fn: 60, ff: 200 }],
    kapi: { x: -124, z: 22, r: 5, a: PI / 2, on: 4.6, sabit: 1, yer: 'orman17k', en: 'The forest gate', yazi: 'Orman kapısından geç', yaz: 7.6, donus: ['Back in the town', 'Kasabaya döndün'], kapali: ['The gate is closed', 'Kapı kapalı. Önce kaplumbağa Shelly ile konuş'], nerede: 'Kasabanın batısındaki halkalı orman kapısından ya da haritadan git.', post: [[-3.6, 0, 1.6, 1.6], [3.6, 0, 1.6, 1.6]] },
    yerler: { okap17: ['The forest gate', 0, -44, PI], agac17: ['The old tree', -25, -18, PI / 2], pist17: ['The race track', 5, -17, PI], depo17: ['The sports room', 28, -14, -PI / 2], kamp17: ['The camp', -27, 17, PI / 2], sahne17: ['The festival stage', 2, 31, PI], selale17: ['The waterfall', 28, 20, -PI / 2] },
    harita: { okap17: [0, -6], agac17: [-20, -6], pist17: [20, 0], depo17: [18, 6], kamp17: [-18, 4], sahne17: [0, 14], selale17: [18, 6] },
    env: [['waterfall', 34, 24], ['rock', 24, 27]],
  } },
  nerede: { orman17k: 'kasabanın batısındaki halkalı orman kapısında', agac17: 'Olimpiyat Ormanı\'ndaki yaşlı ağaçta', pist17: 'Olimpiyat Ormanı\'ndaki koşu pistinde', depo17: 'Olimpiyat Ormanı\'ndaki spor odasında', kamp17: 'Olimpiyat Ormanı\'ndaki kampta', sahne17: 'Olimpiyat Ormanı\'ndaki festival sahnesinde', selale17: 'Olimpiyat Ormanı\'ndaki şelalede' },
  ik: { hayvan17: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6.500" r="2"/><circle cx="17" cy="9" r="2"/><path d="M12 11.500c-3.500 0-6 3-6 5.500 0 2 2 2.500 3.500 2 1.700-.5 3.300-.5 5 0 1.500.5 3.500 0 3.500-2 0-2.500-2.500-5.500-6-5.500z"/>', ag17: '<path d="M12 3v18M3 12h18M5.500 5.500l13 13M18.500 5.500l-13 13M12 7l3.500 1.500L17 12l-1.500 3.500L12 17l-3.500-1.500L7 12l1.500-3.500z"/>' },
  sarki: [['olimpiyat', 'Orman Olimpiyatları', 'Davullu, neşeli orman marşı']], sarkiYer: { orman17: 'olimpiyat' },
  sand: [[1166, 9030], [1236, 8972]],
  rozet: [['olimpik17', 'Olimpiyat şampiyonu', '17. bölümü tamamla', K => K.gorev.son17], ['madalya17', 'Madalya avcısı', 'Hayvan olarak 12 madalyayı topla', K => Object.keys(K.madalya17 || {}).length >= 12], ['hazine14', 'Orman hazinesi', '52 sandık bul', K => Object.keys(K.sandik).length >= 52]],
  toyun: [['ag17', 'ag17', 'Örümcek ağı', 'Doğru resmi ağınla yakala', 'ag17'], ['raf17', 'hayvan17', 'Dönen raf', 'Rafı çevir, doğru resmi öne getir', 'raf17']],
  yeni3: { ag17: ['agac17', 'shelly'], raf17: ['depo17', 'buzz'] },
  kisi: [
    ['shelly', 'agac17', 'ag17', 'Old words are flying around the old tree.', 'Eski kelimeler yaşlı ağacın çevresinde uçuyor.', 'Be a spider and catch the right one!', 'Örümcek ol ve doğru olanı yakala!', 'Eight good legs!', 'Sekiz iyi bacak!'],
    ['buzz', 'depo17', 'raf17', 'Bzz! The shelf is a mess again.', 'Bzz! Raf yine karışmış.', 'Turn it and find the right picture!', 'Onu çevir ve doğru resmi bul!', 'Everything is in its place!', 'Her şey yerinde!'],
    ['tin', 'gar16', 'yol16', 'Our roads are empty again.', 'Yollarımız yine boş.', 'Draw a road to the right picture!', 'Doğru resme bir yol çiz!', 'The cars say thank you!', 'Arabalar teşekkür ediyor!'],
    ['dugme', 'meydan16', 'insa16', 'I want one more tower. No, two!', 'Bir kule daha istiyorum. Yok, iki!', 'Choose the picture, then drop the blocks.', 'Resmi seç, sonra blokları bırak.', 'What a beautiful city!', 'Ne güzel bir şehir!'],
  ],
  sapka: [['boynuz17', 'Geyik boynuzu', 250], ['kurbaga17', 'Kurbağa şapkası', 230]], arac: [['*kaplum17', 'Kaplumbağa araba', 1150]],
  wear: {
    boynuz17: b => { for (const s of [-1, 1]) { b.add(G.cyl(6, 1), s * .13, .16, 0, .018, .24, .018, '#8a5a34', 0, 0, -s * .5).add(G.cyl(6, 1), s * .22, .32, 0, .015, .16, .015, '#8a5a34', 0, 0, s * .2).add(G.cyl(6, 1), s * .27, .26, 0, .014, .12, .014, '#8a5a34', 0, 0, -s * 1).add(G.cyl(6, 1), s * .13, .22, .06, .013, .12, .013, '#8a5a34', 0, .8); } b.add(G.tor(.08), 0, .06, 0, .145, .15, .2, '#c07a3e', 0, PI / 2); },
    kurbaga17: b => { b.sph(0, .07, 0, .175, .1, .185, '#4fbf4a', 16, 9); for (const s of [-1, 1]) b.sph(s * .085, .17, .07, .055, .055, .055, '#4fbf4a', 10, 7).sph(s * .085, .18, .105, .042, .042, .03, '#ffffff', 9, 6).sph(s * .085, .18, .13, .02, .025, .012, '#1b1e2a', 6, 5); },
  },
  giysi: [['g_spor17', 'ust', 'team shirt', 'takım forması', 170, { c: '#ffcf2e' }], ['g_ceket17', 'ceket', 'tracksuit jacket', 'eşofman üstü', 320, { c: '#2f8fe6', yaka: '#ffffff' }], ['g_kosu17', 'ayak', 'running shoes', 'koşu ayakkabısı', 150, { c: '#3bd06a' }]],
  esyaYap: {
    kupa17: b => { b.cyl(0, 0, 0, .3, .16, '#5a3a20', 18).cyl(0, .16, 0, .1, .3, '#ffcf2e', 12).cyl(0, .44, 0, .2, .46, '#ffcf2e', 18, 1.6); for (const s of [-1, 1]) b.add(G.tor(.2), s * .36, .7, 0, .15, .18, .15, '#ffe27a'); b.box(0, .03, .3, .3, .1, .02, '#ffe27a', 0, 0); },
    yuva17: b => { b.cyl(0, 0, 0, .1, .9, '#8a5a34', 8); for (let i = 0; i < 14; i++) b.add(G.cyl(5, 1), Math.sin(i * .9) * .24, .95 + (i % 3) * .05, Math.cos(i * .9) * .24, .03, .5, .03, i % 2 ? '#a8703c' : '#8a5a34', i * .9 + PI / 2, PI / 2); for (let i = 0; i < 3; i++) b.sph(Math.sin(i * 2.1) * .11, 1.08, Math.cos(i * 2.1) * .11, .09, .12, .09, '#bfe8f4', 9, 7); },
    halat17: b => { b.box(0, 0, 0, 1.2, .1, .8, '#6ab85a'); for (const s of [-1, 1]) b.cyl(s * .52, .1, 0, .05, 1, '#c98f4a', 7); for (let i = 0; i < 9; i++) b.sph(-.48 + i * .12, .95 - Math.sin(i / 8 * PI) * .24, 0, .06, .06, .06, i === 4 ? '#e2352c' : '#e8d8b0', 7, 5); },
  },
  esya: [['kupa17', '*kupa17', 'golden cup', 'altın kupa', 320, 1.2, -3, 0, 1, 0, .4, .4], ['yuva17', '*yuva17', 'bird nest lamp', 'kuş yuvası lamba', 230, 12.2, 1.2, 0, 1, 0, .4, .4]],
  kadro: {
    shelly: { hayvan: 'turtle', s: 1.05, boy: 1.2, ad: 'Shelly', w: [], ek: b => { for (const s of [-1, 1]) b.add(G.tor(.14), s * .13, .87, 1.4, .1, .1, .1, '#c98f4a'); b.box(0, .87, 1.42, .08, .025, .025, '#c98f4a', 0, 0); } },
    swift: { hayvan: 'deer', s: .82, boy: 2.6, ad: 'Swift', w: [], ek: b => { b.add(G.tor(.2), 0, 1.5, .56, .2, .2, .26, '#2f8fe6', 0, PI / 2 + .4); } },
    rusty: { hayvan: 'fox', s: 1.15, boy: 1.4, ad: 'Rusty', w: [], ek: b => { b.add(G.tor(.24), 0, .82, .36, .24, .22, .26, '#22222c', 0, PI / 2 + .5).box(.14, .7, .56, .1, .3, .04, '#22222c', .2, 0); } },
    buzz: { hayvan: 'bee', s: .95, boy: 1.5, ad: 'Buzz', w: [], ek: b => { b.cyl(0, 1.08, .56, .16, .1, '#e2352c', 12).box(0, 1.08, .74, .2, .02, .14, '#e2352c', 0, 0).cyl(.36, .5, .5, .03, .3, '#5a6480', 6).sph(.36, .86, .5, .08, .1, .08, '#22222c', 8, 6); } },
  },
  ani: [{ id: 'son17', x: 1190, z: 9006, gizle: () => false, kur: b => { const X = 1190, Y = -400, Z = 9006; b.box(X, Y, Z, 2, 1.6, 2, '#ffcf2e').box(X - 2, Y, Z, 2, 1.1, 2, '#dfe4ee').box(X + 2, Y, Z, 2, .7, 2, '#d8904a'); b.sph(X, Y + 2.1, Z, .5, .36, .56, '#8a5a34', 14, 9).sph(X, Y + 2.3, Z - .7, .2, .2, .2, '#7ab86a', 10, 7); } }],
  sahne(y, K1) { if (K1.safak17) y('shelly', 'agac17', 0, 2); if (K1.ag17) y('swift', 'pist17', 3, 0); if (K1.donus17) y('buzz', 'depo17', 0, 2); if (K1.firtina17) y('rusty', 'kamp17', 3, 3); },
};
void TAU;
