// 12. bölümün bilgileri: Ejderha Vadisi, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 12,
  bolge: { vadi12: {
    n: 12, ad: 'Ejderha Vadisi', E: 52, R: 125, mini: '#e8a878', duvar: '#8a5a3a', acik: 'ucus12', cikYazi: 'Dağa dön', hosgeldin: ['Welcome to Dragon Valley!', 'Ejderha Vadisi\'ne hoş geldin!'], cikis: [0, -45], gel: [0, -37, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 46 ? 0 : Math.min(16, Math.pow((d - 46) * .42, 2)); },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); if (d > 48) c.set(d > 56 ? '#a8684a' : '#b87a54'); else c.set('#86b85c'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['vadisky', { top: '#5a7ad0', bot: '#ffd0a0', fog: '#f4c8a8', sun: '#ffdca0', si: 2.6, amb: '#ffe8d8', gr: '#b08a68', ai: 1.4, el: .55, az: -.8, night: .02, fn: 60, ff: 230 }],
    kapi: { x: 67, z: 237, sabit: 1, a: .7, on: 3.6, yer: 'kaya12', en: 'The dragon door', yazi: 'Vadiye gir', yaz: 7.6, donus: ['Back to the mountain', 'Dağa döndün'], kapali: ['The door is under ice', 'Kapı buzun altında, açacak bir ateş gerekiyor'], nerede: 'Karlı Dağ köyünün yanındaki ejderha kapısından ya da haritadan git.', post: [[-3, 0, 1.1, 6], [3, 0, 1.1, 6]] },
    yerler: { vkap12: ['The way home', 0, -41, PI], vadi12: ['Dragon Valley', 5, -27, PI], tas12: ['The stone table', -20, 6, PI / 2], yuva12: ['The old nests', 23, 8, -PI / 2], magara12: ['The dragon cave', 0, 28, PI] },
    harita: { vkap12: [0, -6], vadi12: [24, -2], tas12: [-20, 0], yuva12: [20, 0], magara12: [0, 14] },
    env: [['stone', 0, 40], ['fly', 26, 12], ['fire', -22, 6]],
  } },
  nerede: { kaya12: 'Karlı Dağ köyünün yanındaki ejderha kapısında', vadi12: 'Ejderha Vadisi\'nin girişinde', tas12: 'Ejderha Vadisi\'ndeki taş masada', yuva12: 'Ejderha Vadisi\'ndeki eski yuvalarda', magara12: 'Ejderha Vadisi\'ndeki mağaranın önünde', atolye: 'Gökkuşağı Adası\'ndaki atölyede' },
  ik: { ejder12: '<path d="M4 15c0-5 3-8 7-8 1-2 3-3 5-3l-1 3c3 .5 5 2.500 5 5l-4 1c-1 4-4 7-8 7-2.500 0-4-2-4-5zM15.500 9.500v.1M8 12c1 2 3 3 5 2"/>', ates12: '<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2 1.500 2C11 9 10.500 6 12 3z"/>', yumurta: '<path d="M12 3c3.500 0 6.500 5.500 6.500 10a6.500 6.500 0 0 1-13 0C5.500 8.500 8.500 3 12 3zM8 12l2.500-2 3 2.500L16 10.500"/>' },
  sarki: [['vadi', 'Ejderha Vadisi', 'Duygulu piyano, keman ve flüt']], sarkiYer: { vadi12: 'vadi' },
  sand: [[1168, 6032], [1233, 5976]],
  rozet: [['ejderdost', 'Ejderhanın dostu', '12. bölümü tamamla', K => K.gorev.veda12], ['atesci', 'Işık taşıyan', 'Ember ile 12 ejderha kandilini yak', K => Object.keys(K.kandil12 || {}).length >= 12], ['hazine9', 'Vadi hazinesi', '42 sandık bul', K => Object.keys(K.sandik).length >= 42]],
  toyun: [['posta12', 'ejder12', 'Ejderha postası', 'Ember\'le uç, doğru resme in', 'posta12'], ['bakim12', 'yumurta', 'Aç bebek', 'Doğru resmi yavru ejderhaya yedir', 'bakim12']],
  yeni3: { posta12: ['vadi12', 'mira'], bakim12: ['yuva12', 'tobi'] },
  kisi: [
    ['mira', 'vadi12', 'posta12', 'The old words fly over the valley.', 'Eski kelimeler vadinin üstünde uçuyor.', 'Ride with Ember and find them.', 'Ember\'le uç ve onları bul.', 'You two fly like one.', 'İkiniz tek vücut gibi uçuyorsunuz.'],
    ['tobi', 'yuva12', 'bakim12', 'This baby eats only old words!', 'Bu bebek yalnız eski kelimeleri yiyor!', 'Could you feed him, please?', 'Onu besler misin lütfen?', 'He has eaten everything!', 'Hepsini yedi!'],
    ['pixel', 'oyun11', 'retro11', 'I have made a new level for you.', 'Senin için yeni bir bölüm yaptım.', 'The boxes are full of old words.', 'Kutular eski kelimelerle dolu.', 'You have never played better!', 'Hiç bu kadar iyi oynamamıştın!'],
    ['lily', 'ekran0', 'kanal11', 'The screen has found old programmes.', 'Ekran eski programlar buldu.', 'Could you find the right channels?', 'Doğru kanalları bulur musun?', 'You have saved my evening!', 'Akşamımı kurtardın!'],
  ],
  sapka: [['boynuz12', 'Ejderha boynuzu', 240], ['cicek12', 'Vadi tacı', 200]], arac: [['*yumurta12', 'Yumurta araba', 900]],
  wear: {
    boynuz12: b => { b.sph(0, .04, -.01, .138, .115, .146, '#ff8a5a', 16, 11); for (const s of [-1, 1]) b.add(G.cone(7), s * .1, .19, -.02, .035, .18, .035, '#ffe9c0', 0, -.35, -s * .4).sph(s * .055, .1, .12, .026, .03, .016, '#ffffff', 8, 6).sph(s * .055, .1, .134, .013, .018, .01, '#22242c', 6, 5); for (let i = 0; i < 3; i++) b.add(G.cone(4), 0, .16 - i * .03, -.05 - i * .05, .02, .07, .03, '#ffcf2e', 0, -.6); },
    cicek12: b => { b.add(G.tor(.1), 0, .06, 0, .142, .15, .14, '#5a9a4a', 0, PI / 2); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; b.sph(Math.sin(a) * .145, .08, Math.cos(a) * .152, .03, .028, .03, ['#ff8ac0', '#ffe14a', '#ffffff'][i % 3], 7, 6).sph(Math.sin(a) * .165, .085, Math.cos(a) * .172, .011, .011, .011, '#ff8a2a', 5, 4); } },
  },
  giysi: [['g_pelerin12', 'ceket', 'green dragon rider coat', 'yeşil ejder binicisi ceketi', 360, { c: '#3a7a4a', yaka: '#ffcf8a', kalin: 1 }], ['g_ejder12', 'ust', 'dragon T-shirt', 'ejderha tişörtü', 140, { c: '#ff8a5a' }], ['g_bot12', 'ayak', 'brown mountain boots', 'kahverengi dağ botu', 150, { c: '#7a4a2f' }], ['g_kanat12', 'sirt', 'little dragon wings', 'küçük ejderha kanatları', 600, { kanat: '#ff8a5a', ej: 1 }]],
  esyaYap: {
    yuva12: b => { for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; b.add(G.cyl(5, 1), Math.sin(a) * .46, .1 + (i % 3) * .06, Math.cos(a) * .46, .035, .5, .035, i % 2 ? '#a87a4a' : '#8a5a34', a + PI / 2 + (i % 5) * .1, PI / 2); } for (const [x, z, c] of [[-.16, .06, '#8ad0ff'], [.17, .1, '#ff9a7a'], [0, -.18, '#b8e08a']]) { b.sph(x, .26, z, .16, .21, .16, c, 13, 10); for (let i = 0; i < 5; i++) b.sph(x + Math.sin(i * 2.4) * .13, .2 + i * .045, z + Math.cos(i * 2.4) * .13, .035, .035, .035, '#ffffff', 6, 5); } },
    kandil12: b => { b.box(0, 0, 0, .5, .12, .5, '#8a8f9c').cyl(0, .12, 0, .1, .6, '#a0a6b4', 12).sph(0, .82, 0, .2, .18, .24, '#a0a6b4', 12, 9).sph(0, .8, .22, .13, .1, .14, '#a0a6b4', 10, 8); for (const s of [-1, 1]) b.add(G.cone(5), s * .11, 1.02, -.06, .05, .2, .05, '#8a8f9c', 0, -.4).sph(s * .1, .88, .18, .035, .035, .025, '#ffcf2e', 6, 5); b.cone(0, .84, .4, .07, .2, '#ff9a3a', 7); },
    tablo12: b => { b.box(0, 0, 0, 1.5, 1.1, .07, '#7a4a2f').box(0, .06, .04, 1.36, .98, .01, '#ffd9a8'); b.sph(.05, .5, .05, .3, .2, .02, '#ff8a5a', 14, 9).sph(.4, .72, .06, .16, .13, .02, '#ff8a5a', 12, 8).sph(.45, .75, .08, .03, .035, .01, '#22242c', 6, 5); b.add(G.cone(3), -.1, .8, .05, .26, .4, .02, '#ffb08a').add(G.cone(3), -.42, .46, .05, .12, .4, .02, '#ff8a5a', 0, 0, 1.4).sph(-.42, .86, .05, .1, .1, .01, '#fff0a0', 12, 8); },
  },
  esya: [['yuva12', '*yuva12', 'dragon nest', 'ejderha yuvası', 360, -4.9, -2.3, 0, 1, 0, 1, 1], ['kandil12', '*kandil12', 'dragon lamp', 'ejderha kandili', 220, 1.2, 6.1, .4, 1, 0, .5, .5], ['tablo12', '*tablo12', 'dragon painting', 'ejderha tablosu', 260, 6.38, 7.6, -PI / 2, 1, 1.6]],
  kadro: {
    mira: { m: 'suit-woman', s: 1, skin: '#c98f62', hair: '#e9e4d8', c: { Black: '#3a7a4a', White: '#ffe0b0', Hair_Blond: '#f4f0e6', Hair_Brown: '#d8d2c4', 'Feet/Black': '#7a4a2f' }, w: ['cicek12'], ad: 'Mira' },
    tobi: { m: 'hoodie-man', s: .74, head: 1.16, skin: '#e8b88f', hair: '#c0502a', c: { Purple: '#ffb03a', LightBlue: '#6a4a2f', 'Feet/Purple': '#7a4a2f', White: '#fff3dc' }, w: ['boynuz12'], ad: 'Tobi' },
    grimm: { m: 'business-man', s: 1.14, skin: '#d8cfc4', hair: '#0f1014', c: { Suit: '#16171e', Black: '#0a0b10', Tie: '#6a1a2a', White: '#8a8f9c' }, w: ['biyik'], ad: 'Mr Grimm' },
  },
  ani: [{ id: 'veda12', x: 1219, z: 6016, gizle: () => false, kur: b => { for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; b.add(G.cyl(5, 1), 1219 + Math.sin(a) * 2.6, -399.8 + (i % 3) * .24, 6016 + Math.cos(a) * 2.6, .16, 2.4, .16, i % 2 ? '#a87a4a' : '#8a5a34', a + PI / 2 + (i % 5) * .1, PI / 2); } for (let i = 0; i < 5; i++) b.add(G.cone(4), 1219 + Math.sin(i * 1.26) * .7, -399.5, 6016 + Math.cos(i * 1.26) * .7, .5, .8, .16, '#ffc0a0', i, .8); } }],
  sahne(y, K1) { if (K1.posta12) y('mira', 'vadi12', 3, 2); if (K1.veda12) y('tobi', 'yuva12', -4, 2); },
};
