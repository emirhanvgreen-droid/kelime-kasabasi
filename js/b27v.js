// 27. bölümün bilgileri: Gece Garı, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 27,
  bolge: { gece27g: {
    n: 27, ad: 'Gece Garı', E: 48, R: 120, mini: '#5a5f7a', duvar: '#2a2f4a', acik: 'vagon27', cikYazi: 'Kasabaya dön', hosgeldin: ['The Midnight Station', 'Gece Garı. Burada saat hep on iki'], cikis: [-18, -40], gel: [-14, -33, 0],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, z); return d < 45 ? 0 : 14 * (1 - Math.exp((45 - d) / 18)) * (1 + Math.sin(a * 6) * .35); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? y > 9 ? '#dfe6f6' : '#b8c2dc' : '#8a90ac'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['gecesky27', { top: '#0c1130', bot: '#3a4478', fog: '#2c3560', sun: '#cdd8ff', si: 1.6, amb: '#c4d0ff', gr: '#6a7098', ai: 2.2, el: .8, az: 2.4, night: .85, fn: 50, ff: 190 }],
    kapi: { x: 19, z: -57, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'gar27k', en: 'Platform zero', yazi: 'Gece perona geç', yaz: 5.6, donus: ['Morning again', 'Kasabadasın. Saat yeniden ilerliyor'], kapali: ['No trains today', 'Bugün tren yok. Önce Müfettiş Fox ile konuş'], nerede: 'Kasaba istasyonunun yanındaki sıfırıncı perondan ya da haritadan git.', post: [[-2.6, 0, .8, 5], [2.6, 0, .8, 5]] },
    yerler: { gkap27: ['Platform zero', -18, -37, PI], vagon27k: ['The dining car', 1, -16, PI / 2], yuk27: ['The luggage car', 1, 1, PI / 2], cati27k: ['The iron ladder', 1, 12, PI / 2], loko27: ['The engine', 1, 26, PI / 2] },
    harita: { gkap27: [0, -6], vagon27k: [-6, 0], yuk27: [-6, 0], cati27k: [-6, 0], loko27: [-6, 4] },
    env: [['train', 9, 0], ['clock', -14, 10]],
  } },
  nerede: { gar27k: 'kasaba istasyonunun yanındaki sıfırıncı peronda', vagon27k: 'Gece Garı\'nda, yemekli vagonun kapısında', yuk27: 'yük vagonunun önünde', cati27k: 'demir merdivenin yanında', loko27: 'lokomotifin önünde' },
  ik: { zihin27: '<path d="M8 12V6a1.500 1.500 0 0 1 3 0v4M11 10V4.500a1.500 1.500 0 0 1 3 0V10M14 10V6a1.500 1.500 0 0 1 3 0v8c0 4-2 7-6 7-3 0-4.500-1.500-6-5l-1.500-3c-.5-1.500 1.500-2.500 2.500-1L8 14M3 5l1.500 1M21 4l-1.500 1M12 1v1"/>', birak27: '<path d="M12 3v11M7 10l5 5 5-5M4 20h16"/>', firlat27: '<path d="M3 17c4-8 9-10 17-10M15 3l5 4-4 5"/>', bavul27: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M8 8v12M16 8v12"/>', bilet27: '<path d="M3 8h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 8v10"/>' },
  sarki: [['gecetren', 'Gece Treni', 'Tekerlek ritmi üstünde gizemli bir ezgi']], sarkiYer: { gece27g: 'gecetren' },
  sand: [[1172, 15014], [1184, 14974]],
  rozet: [['tren27', 'Son yolcu', '27. bölümü tamamla', K => K.gorev.son27], ['satranc27', 'Büyük usta', 'Kasabadaki 12 dev satranç taşını yerine koy', K => Object.keys(K.satranc27 || {}).length >= 12]],
  toyun: [['bavul27', 'bavul27', 'Uçan bavullar', 'Aklınla doğru resimli bavulu kaldır', 'eldiven27'], ['bilet27o', 'bilet27', 'Bilet kontrol', 'Treni doğru resimli perona yanaştır', 'bilet27']],
  yeni3: { bavul27: ['yuk27', 'igor'], bilet27o: ['vagon27k', 'sable'] },
  kisi: [
    ['igor', 'yuk27', 'bavul27', 'My suitcases are full of old words. They are very heavy.', 'Bavullarım eski kelimelerle dolu. Çok ağırlar.', 'Lift the right one with your mind, won\'t you?', 'Doğru olanı aklınla kaldır, olur mu?', 'Bravo! I can still only move a spoon.', 'Bravo! Ben hâlâ yalnızca bir kaşığı oynatabiliyorum.'],
    ['sable', 'vagon27k', 'bilet27o', 'The train stops everywhere now, but the signs are missing.', 'Tren artık her yerde duruyor ama tabelalar kayıp.', 'Stop at the platform with the right picture, please.', 'Doğru resimli peronda dur lütfen.', 'On time! It feels wonderful, doesn\'t it?', 'Tam zamanında! Harika bir duygu, değil mi?'],
    ['volt', 'masa26', 'tup26', 'I have a new experiment. It is almost safe!', 'Yeni bir deneyim var. Neredeyse güvenli!', 'Pour only the right one, please.', 'Yalnız doğru olanı dök lütfen.', 'My eyebrows are still here. A good day!', 'Kaşlarım hâlâ yerinde. Güzel bir gün!'],
    ['beep', 'kutu26', 'pence26', 'Beep! I am forty days old now. Almost an adult!', 'Bip! Artık kırk günlüğüm. Neredeyse yetişkin!', 'Stop me over the right picture!', 'Beni doğru resmin üstünde durdur!', 'You never drop anything, do you?', 'Hiçbir şeyi düşürmüyorsun, değil mi?'],
  ],
  sapka: [['kondsapka27', 'Kondüktör şapkası', 380], ['sihirbaz27', 'Sihirbaz silindiri', 420]], arac: [['*vagonet27', 'Pompalı vagonet', 1750]],
  wear: {
    kondsapka27: b => { b.cyl(0, .03, 0, .25, .14, '#2a3a6a', 24, 1.06).cyl(0, .16, 0, .27, .03, '#1f2c54', 24).cyl(0, .03, 0, .255, .045, '#ffcf5a', 24).add(G.sph(16, 6, 0, PI), 0, .03, .16, .2, .03, .16, '#14182c').sph(0, .1, .25, .045, .05, .02, '#ffcf5a', 9, 7); },
    sihirbaz27: b => { b.cyl(0, .02, 0, .34, .025, '#16161e', 26).cyl(0, .03, 0, .21, .4, '#1e1e2a', 24, 1.1).cyl(0, .05, 0, .218, .08, '#b88aff', 24).sph(.12, .5, .02, .07, .1, .07, '#ffffff', 9, 7); for (const s of [-1, 1]) b.add(G.sph(8, 5), .12 + s * .035, .62, .02, .022, .1, .02, '#ffffff', 0, 0, -s * .15); },
  },
  giysi: [['g_kond27', 'ceket', 'conductor jacket', 'kondüktör ceketi', 460, { c: '#2a3a6a', yaka: '#ffcf5a' }], ['g_yildiz27', 'ust', 'starry shirt', 'yıldızlı gömlek', 200, { c: '#3a3f7a' }], ['g_gece27', 'ayak', 'midnight boots', 'gece botu', 180, { c: '#22263e' }]],
  esyaYap: {
    minitren27: b => { b.add(G.tor(.03), 0, .04, 0, .62, .62, .62, '#8a5a34', 0, PI / 2).cyl(0, 0, 0, .74, .03, '#4f8a5a', 30); const p = (a, f) => f(Math.sin(a) * .62, Math.cos(a) * .62, a + PI / 2); p(0, (x, z, a) => b.box(x, .07, z, .14, .16, .3, '#c8303a', a).add(G.cyl(10, 1), x + .06, .17, z, .06, .14, .06, '#2a2f4a')); p(-.6, (x, z, a) => b.box(x, .07, z, .13, .15, .26, '#2a5aa8', a)); p(-1.15, (x, z, a) => b.box(x, .07, z, .13, .15, .26, '#ffcf2e', a)); for (let i = 0; i < 4; i++) b.add(G.cone(7), Math.sin(i * 1.7) * .25, .14, Math.cos(i * 1.7) * .25, .09, .26, .09, '#3f9e5a'); },
    piyano27: b => { b.box(0, .5, 0, 1.5, .24, .7, '#1a1a24').box(0, .74, -.24, 1.5, .5, .22, '#22222e').box(0, .72, .2, 1.36, .05, .26, '#ffffff'); for (let i = 0; i < 9; i++) if (i % 4 !== 3) b.box(-.58 + i * .145, .75, .15, .05, .04, .15, '#14141c'); for (const s of [-1, 1]) b.box(s * .66, 0, .2, .1, .5, .1, '#1a1a24').box(s * .66, 0, -.24, .1, .5, .1, '#1a1a24').cyl(s * .6, 1.24, -.24, .04, .16, '#fff4d0', 8).add(G.cone(6), s * .6, 1.46, -.24, .025, .08, .025, '#ffb03a'); },
  },
  esya: [['minitren27', '*minitren27', 'toy railway', 'oyuncak tren', 330, 3.4, 6.2, 0, 1, 0, .6, .6], ['piyano27', '*piyano27', 'little piano', 'küçük piyano', 450, 11.2, 9.6, PI, 1, 0, .7, .4]],
  kadro: {
    sable: { m: 'suit-woman', s: 1.04, skin: '#e8d8d0', hair: '#1a1a28', brow: '#1a1a28', c: { Black: '#2a3a6a', White: '#ffffff', Hair_Blond: '#1a1a28', Hair_Brown: '#12121c', 'Feet/Black': '#14182c' }, w: ['kondsapka27'], ad: 'Miss Sable' },
    igor: { m: 'business-man', s: 1, skin: '#e8c0a0', hair: '#5a4a6a', brow: '#4a3a5a', c: { Suit: '#2a1e3a', Black: '#1a1226', Tie: '#b88aff', White: '#ffffff' }, w: ['sihirbaz27', 'biyik'], ad: 'Igor' },
    fern: { m: 'woman-b', s: .96, skin: '#f0c9a6', hair: '#d8d8e0', c: { White: '#7ab88a', Grey: '#3a5a4a', Hair_Blond: '#d8d8e0', Hair_Brown: '#c0c0cc', Orange: '#3a5a4a' }, w: ['gozluk'], ad: 'Miss Fern' },
  },
  ani: [],
  sahne(y, K1) { if (K1.vagon27) y('fox', 'vagon27k', -3, 1); if (K1.eldiven27) y('igor', 'yuk27', 2, 0); if (K1.son27) y('sable', 'loko27', 2, 0); },
};
