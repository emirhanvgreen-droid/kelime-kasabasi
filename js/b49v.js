// 49. bölümün bilgileri: Yağmur Şehri, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 49,
  bolge: { yagmur49g: {
    n: 49, ad: 'Yağmur Şehri', E: 46, R: 120, mini: '#3a4460', duvar: '#8a94b8', acik: 'liman49', cikYazi: 'Kasabaya dön', hosgeldin: ['Rain City', 'Burada hep yağmur yağar ve herkes biraz yalan söyler'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 47 ? 0 : -Math.min(3, (d - 47) * .5); },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); if (d < 47) c.set('#3a4258').offsetHSL(0, 0, (r - .5) * .04); else c.set('#1c2a48').offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['ygsky49', { top: '#141a30', bot: '#4a5478', fog: '#343e5c', sun: '#b8c8f0', si: 1.1, amb: '#b8c4ec', gr: '#56628c', ai: 2.6, el: .8, az: .4, night: .85, fn: 34, ff: 150 }],
    kapi: { x: 16, z: -21, r: 3.2, a: 0, on: 3.6, sabit: 1, yer: 'liman49y', en: 'The black phone box', yazi: 'Telefon kulübesine gir', yaz: 6, donus: ['The phone rings', 'Kasabadasın. Burası kupkuru'], kapali: ['The line is busy', 'Hat meşgul. Önce Müfettiş Moth ile konuş'], nerede: 'Kasabadaki siyah telefon kulübesinden ya da haritadan git.', post: [[-1.3, -.2, .5, 5], [1.3, -.2, .5, 5]] },
    yerler: { liman49y: ['The rainy harbour', 0, 37, 0], adliye49y: ['The courthouse', 16, 17, PI / 2], takip49y: ['The low roofs', -19, 15, -PI / 2], kanal49y: ['The TV station', 24, -8, PI / 2], tiyatro49y: ['The empty theatre', -24, -9, -PI / 2], muze49y: ['The dark museum', 0, -19, PI] },
    harita: { liman49y: [0, 6], adliye49y: [6, 3], takip49y: [-6, 3], kanal49y: [6, -2], tiyatro49y: [-6, -2], muze49y: [0, -5] },
    env: [['rain', 0, 2.2], ['wind', 0, .7]],
  } },
  nerede: { liman49y: 'yağmurlu limanda', adliye49y: 'adliyenin önünde', takip49y: 'alçak çatıların altında', kanal49y: 'televizyon istasyonunda', tiyatro49y: 'boş tiyatronun önünde', muze49y: 'karanlık müzede' },
  ik: { is49: '<path d="M4 9h6l3-3v12l-3-3H4z"/><path d="M17 12h5M16 7.6l4-2.4M16 16.4l4 2.4"/>', al49: '<path d="M5 20c0-8 1-13 7-13s7 5 7 13"/><path d="M4 8h16M8 8V4h8v4"/><path d="M9.5 13h.1M14.5 13h.1"/>' },
  sarki: [['yagmur', 'Islak Kaldırımlar', 'Ağır, gizemli bir gece caz ezgisi']], sarkiYer: { yagmur49g: 'yagmur' },
  sand: [[1186, 28216], [1216, 28186]],
  rozet: [['muze49', 'Dürüst Ayna', '49. bölümü tamamla, gerçeği ortaya çıkar', K => K.gorev.muze49], ['isik49', 'Yalan avcısı', 'Doğruluk ışığıyla 12 yalanı ortaya çıkar', K => Object.keys(K.isik49 || {}).length >= 12]],
  toyun: [['fener49', 'is49', 'Işığı tut', 'Karanlıktaki doğru resme ışığını tut', 'liman49'], ['yalan49', 'al49', 'Yalanlardan kaç', 'Gölgeler yaklaşmadan doğru kapıdan geç', 'adliye49']],
  yeni3: { fener49: ['liman49y', 'moth49'], yalan49: ['tiyatro49y', 'grin49'] },
  kisi: [
    ['moth49', 'liman49y', 'fener49', 'The rain is back. Only on Tuesdays, though. She missed it. I missed it.', 'Yağmur geri geldi. Ama yalnızca salı günleri. Onu özlemişti. Yani ben özlemişim.', 'Shine the lamp on the right picture!', 'Lambayı doğru resme tut!', 'Case closed, kid.', 'Dava kapandı evlat.'],
    ['grin49', 'tiyatro49y', 'yalan49', 'Call me Norman. I gave a show last night. Nine people came. Real ones!', 'Bana Norman de. Dün gece gösteri yaptım. Dokuz kişi geldi. Gerçek dokuz kişi!', 'Run through the right door before the lies come!', 'Yalanlar gelmeden doğru kapıdan geç!', 'Honestly? Wonderful.', 'Dürüst olayım mı? Harika.'],
    ['nilla48', 'vadi48y', 'sutun48', 'Basalt came to dinner again. He ate the bowl too. He said it was polite.', 'Basalt yine yemeğe geldi. Kaseyi de yedi. Kibarlık olduğunu söyledi.', 'Lift the ground under the right picture!', 'Doğru resmin altındaki yeri kaldır!', 'MMMF! That means well done.', 'MMMF! Bu aferin demek.'],
    ['basalt48', 'lav48y', 'lavkac48', 'My daughter planted a tree next to the volcano. It is brave. Like her.', 'Kızım yanardağın yanına ağaç dikti. Cesur bir ağaç. Kızım gibi.', 'Run to the right picture before the lava comes!', 'Lav gelmeden doğru resme koş!', 'Acceptable! That is a compliment.', 'Kabul edilebilir! Bu bir iltifattır.'],
  ],
  sapka: [['fotr49', 'Dedektif fötrü', 490], ['gulus49', 'Lastik gülümseme', 560]], arac: [['*kara49', 'Siyah dedektif arabası', 4100]],
  wear: {
    fotr49: b => { b.cyl(0, .02, 0, .56, .04, '#4a4038', 26).cyl(0, .05, 0, .33, .3, '#5a4e44', 22, .28).cyl(0, .06, 0, .345, .08, '#22201e', 22).sph(0, .35, 0, .27, .05, .2, '#4a4038', 14, 7); },
    gulus49: b => { b.sph(0, -.2, .3, .34, .3, .12, '#ffd8b8', 18, 12).sph(0, -.28, .41, .22, .12, .04, '#c8342a', 14, 8).sph(0, -.25, .43, .19, .07, .03, '#ffffff', 14, 7); for (const s of [-1, 1]) b.sph(s * .13, -.06, .4, .05, .07, .03, '#22262e', 8, 6).sph(s * .22, -.2, .38, .06, .05, .03, '#ff9a8a', 8, 6); b.add(G.tor(.05), 0, 0, 0, .36, .36, .4, '#22262e', 0, PI / 2); },
  },
  giysi: [['g_trenc49', 'ceket', 'trench coat', 'trençkot', 500, { c: '#a8906a', yaka: '#8a7450' }], ['g_yagmur49', 'ust', 'striped shirt', 'çizgili gömlek', 250, { c: '#4a5270' }], ['g_cizme49', 'ayak', 'rain boots', 'yağmur çizmesi', 240, { c: '#f4c02e' }]],
  esyaYap: {
    fener49e: b => { b.cyl(0, 0, 0, .4, .12, '#22262e', 18).cyl(0, .1, 0, .07, 1.6, '#3a4050', 10).add(G.cyl(16, 1), 0, 1.85, .1, .34, .6, .34, '#22262e', 0, PI / 2 - .3).add(G.cyl(16, 1), 0, 1.94, .4, .3, .06, .3, '#ffe9a0', 0, PI / 2 - .3); for (let i = 0; i < 3; i++) b.add(G.cyl(6, 1), Math.sin(i * 2.1) * .3, .2, Math.cos(i * 2.1) * .3, .04, .5, .04, '#3a4050', i * 2.1, .7); },
    pano49: b => { b.box(0, .5, 0, 1.9, 1.3, .1, '#a87a4a', 0, 0).box(0, .5, .03, 1.76, 1.16, .08, '#d8b078', 0, 0); for (const [x, y, c] of [[-.6, .9, '#ffffff'], [.1, 1.1, '#ffe9a0'], [.6, .8, '#ffffff'], [-.3, .6, '#a8d8f8'], [.4, .58, '#ffffff']]) b.box(x, y, .09, .36, .36, .03, c, .1, 0).sph(x, y + .32, .13, .03, .03, .03, '#e2352c', 6, 5); for (const [x, y, a] of [[-.25, 1.24, .3], [.34, 1.16, -.5], [-.44, .94, -.9], [.1, .9, .2]]) b.add(G.cyl(5, 1), x, y, .12, .012, .66, .012, '#e2352c', 0, 0, PI / 2 + a); for (const s of [-1, 1]) b.box(s * .8, 0, 0, .1, .6, .4, '#8a5a34', 0, 0); },
  },
  esya: [['fener49e', '*fener49e', 'detective lamp', 'dedektif lambası', 300, 42, 14, 0, 1, 0, .5, .5], ['pano49', '*pano49', 'clue board', 'ipucu panosu', 380, 45, 14, 0, 1, 0, 1, .4]],
  kadro: {
    moth49: { m: 'suit-woman', s: 1.1, skin: '#d8b49a', hair: '#2a2230', brow: '#2a2230', c: { Suit: '#8a7658', White: '#e8e0d0', Black: '#3a3230', Tie: '#7a2a2a' }, w: ['fotr49'], ad: 'Inspector Moth' },
    grin49: { m: 'business-man', s: 1.04, skin: '#f4cdb0', hair: '#f4c84a', brow: '#c89a2a', c: { Suit: '#c8342a', Tie: '#ffffff', Black: '#4a1a1a', White: '#fff4e0' }, w: ['gulus49'], ad: 'Felix Grin' },
    halk49a: { m: 'casual-man', s: 1, skin: '#c89a7a', hair: '#3a2a22', brow: '#3a2a22', c: { White: '#8a94b8', Blue: '#4a5478', Red: '#6a5a78', Black: '#2a3040' }, w: [], ad: 'A man in the rain' },
    halk49b: { m: 'woman-b', s: .98, skin: '#e8c4a8', hair: '#5a3a2a', brow: '#4a2a1a', c: { White: '#a8b0cc', Red: '#7a6a90', Blue: '#4a5478', Yellow: '#8a94b8' }, w: [], ad: 'A woman in the rain' },
  },
  ani: [],
  sahne(y, K1) { y('moth49', 'liman49y', 0, 0); if (K1.muze49) { y('halk49a', 'adliye49y', 2.6, 1); y('halk49b', 'muze49y', -2.6, 2); } },
};
