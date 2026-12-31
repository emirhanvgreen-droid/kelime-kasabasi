// 25. bölümün bilgileri: Saat Krallığı, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 25,
  bolge: { saat25g: {
    n: 25, ad: 'Saat Krallığı', E: 50, R: 120, mini: '#d8b48a', duvar: '#8a6a5a', acik: 'halk25', cikYazi: 'Kasabaya dön', hosgeldin: ['The Clock Kingdom', 'Saat Krallığı. Burada her şeyin bir zamanı var'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, z); return d < 47 ? 0 : 11 * (1 - Math.exp((47 - d) / 16)) * (1 + Math.sin(a * 7) * .3); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? y > 10 ? '#8a9a6a' : '#9ab072' : '#d8b48a'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['saatsky25', { top: '#4a7ac8', bot: '#ffd9a8', fog: '#f4cfa8', sun: '#ffe4b0', si: 2.1, amb: '#fff0dc', gr: '#c8a888', ai: 1.5, el: .6, az: -.8, night: 0, fn: 70, ff: 230 }],
    kapi: { x: 37, z: 57, r: 3.4, a: PI, on: 3.8, sabit: 1, yer: 'krallik25k', en: 'The clock door', yazi: 'Saat kapısından geç', yaz: 6.2, donus: ['Back in town', 'Kasabaya döndün. Saatler yine normal'], kapali: ['It is not time yet', 'Kapının saati henüz gelmedi. Önce Ruby ile konuş'], nerede: 'Ayların bahçesinin arkasındaki saat kapısından ya da haritadan git.', post: [[-2.4, 0, .9, 5], [2.4, 0, .9, 5]] },
    yerler: { skap25: ['The clock door', 0, -41, PI], meydan25: ['The Clock Square', -3, -12, PI], saray25: ['The palace', -20, 6, PI / 2], zindan25k: ['The prison', 20, -22, -PI / 2], mahkeme25k: ['The court', 20, 6, -PI / 2], kule25: ['The clock tower', 0, 22, PI] },
    harita: { skap25: [0, -6], meydan25: [0, 0], saray25: [-16, 0], zindan25k: [16, 0], mahkeme25k: [16, 0], kule25: [0, 14] },
    env: [['clock', 0, 34], ['house', -36, -20]],
  } },
  nerede: { krallik25k: 'ayların bahçesinin arkasındaki saat kapısında', meydan25: 'Saat Meydanı\'nda', saray25: 'sarayın önünde', zindan25k: 'hapishanenin önünde', mahkeme25k: 'mahkemenin önünde', kule25: 'saat kulesinin altında' },
  ik: { saat25: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M10 3h4M12 3v3M18 6l1.500 1.500"/>', oy25: '<path d="M4 11h16v9H4zM8 11l2-7h5l1 7M9 15h6"/>', canli25: '<path d="M4 7h12v11H4zM16 11l4-3v9l-4-3M8 4l3 3 3-3"/>' },
  sarki: [['saat', 'Saat Krallığı', 'Tik tak ritimli, meraklı bir saray ezgisi']], sarkiYer: { saat25g: 'saat' },
  sand: [[1168, 13816], [1232, 13792]],
  rozet: [['krallik25', 'Kralın dostu', '25. bölümü tamamla', K => K.gorev.baris25], ['kacak25', 'Zaman avcısı', 'Kasabadaki 12 kaçak saati yakala', K => Object.keys(K.kacak25 || {}).length >= 12]],
  toyun: [['oy25', 'oy25', 'Oy sandığı', 'Oyu doğru resimli sandığa at', 'secim25'], ['canli25', 'canli25', 'Canlı yayın', 'Kamerayı doğru resme çevir', 'haber25']],
  yeni3: { oy25: ['saray25', 'velvet'], canli25: ['mahkeme25k', 'ruby'] },
  kisi: [
    ['velvet', 'saray25', 'oy25', 'I only count votes now. It is my punishment.', 'Artık yalnızca oy sayıyorum. Cezam bu.', 'Put each vote in the box which has the right picture!', 'Her oyu doğru resimli sandığa at!', 'Correct. I hate honest people. Well done.', 'Doğru. Dürüst insanlardan nefret ederim. Aferin.'],
    ['ruby', 'mahkeme25k', 'canli25', 'We are live in ten seconds, and I need pictures!', 'On saniye sonra canlı yayındayız ve bana görüntü lazım!', 'Turn the camera to the thing that I say!', 'Kamerayı söylediğim şeye çevir!', 'And... cut! That was perfect.', 'Ve... kestik! Mükemmeldi.'],
    ['pearl', 'kiyi24', 'balik24', 'The sea is clean now, but some old words are still down there.', 'Deniz artık temiz ama bazı eski kelimeler hâlâ aşağıda.', 'Shine the light on the right fish, please!', 'Işığı doğru balığa tut lütfen!', 'Not bad for a person who can\'t breathe under water.', 'Su altında nefes alamayan biri için hiç fena değil.'],
    ['terra', 'bahce24', 'bahce24o', 'I have nine leaves now! Look!', 'Artık dokuz yaprağım var! Bak!', 'Help me with the pots. The words are thirsty.', 'Saksılarda bana yardım et. Kelimeler susamış.', 'They asked me who watered them. I told them it was you.', 'Onları kimin suladığını sordular. Sen olduğunu söyledim.'],
  ],
  sapka: [['peruk25', 'Hakim peruğu', 340], ['saatsapka25', 'Saatli şapka', 460]], arac: [['*saatarac25', 'Kurmalı araba', 1800]],
  wear: {
    peruk25: b => { b.add(G.sph(16, 11), 0, .02, -.02, .25, .2, .27, '#f4f0e6'); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b.add(G.cyl(9, 1), s * .23, -.04 - i * .075, -.02, .05, .12, .05, i % 2 ? '#ffffff' : '#e8e2d4', PI / 2, PI / 2); for (let i = 0; i < 5; i++) b.sph((i - 2) * .09, .13, .19, .055, .05, .05, i % 2 ? '#ffffff' : '#e8e2d4', 8, 6); },
    kask25: b => { b.add(G.sph(16, 11), 0, .01, 0, .25, .21, .26, '#ffcf5a').cyl(0, -.03, 0, .27, .05, '#d8a02a', 20).box(0, .1, 0, .04, .16, .34, '#c8404a', 0, 0).sph(0, .22, 0, .05, .12, .16, '#c8404a', 9, 7); },
    saatsapka25: b => { b.cyl(0, .02, 0, .36, .03, '#3a2a5a', 24).cyl(0, .04, 0, .23, .34, '#4a3a7a', 22, 1.08).cyl(0, .08, 0, .24, .07, '#ffcf5a', 22).add(G.cyl(22, 1), 0, .22, .24, .13, .03, .13, '#ffcf5a', 0, PI / 2).add(G.cyl(22, 1), 0, .22, .258, .11, .02, .11, '#ffffff', 0, PI / 2).box(0, .22, .272, .014, .08, .01, '#2a2f55').box(.03, .216, .272, .06, .014, .01, '#e2574a'); },
  },
  giysi: [['g_saat25', 'ceket', 'royal jacket', 'saray ceketi', 460, { c: '#5a2a7a', yaka: '#ffcf5a' }], ['g_basin25', 'ust', 'press shirt', 'muhabir gömleği', 190, { c: '#e2574a' }], ['g_saray25', 'ayak', 'royal shoes', 'saray ayakkabısı', 180, { c: '#ffcf5a' }]],
  esyaYap: {
    dedesaat25: b => { b.box(0, 0, 0, .7, .22, .42, '#5a3424').box(0, .22, 0, .54, 1.3, .34, '#7a4a30').box(0, 1.52, 0, .7, .66, .42, '#6a3e2a').add(G.gable(), 0, 2.18, 0, .82, .26, .5, '#5a3424').add(G.cyl(24, 1), 0, 1.86, .215, .26, .03, .26, '#ffcf5a', 0, PI / 2).add(G.cyl(24, 1), 0, 1.86, .232, .22, .02, .22, '#fff8e6', 0, PI / 2).box(0, 1.92, .25, .02, .14, .01, '#2a2f55').box(.05, 1.86, .25, .11, .02, .01, '#2a2f55').box(0, .44, .175, .34, .9, .02, '#2a1a14').box(0, .72, .19, .02, .6, .01, '#ffcf5a').sph(0, .66, .195, .09, .09, .03, '#ffcf5a', 12, 9); },
    taht25: b => { b.box(0, 0, 0, .9, .46, .8, '#8a2a3a').box(0, .46, .04, .76, .1, .66, '#c8404a').box(0, .46, -.36, .9, 1.3, .12, '#8a2a3a').box(0, .6, -.29, .66, .96, .06, '#c8404a'); for (const s of [-1, 1]) b.box(s * .42, .46, 0, .1, .34, .7, '#ffcf5a').sph(s * .42, .84, .34, .08, .08, .08, '#ffcf5a', 9, 7).add(G.cone(6), s * .36, 1.86, -.36, .07, .26, .07, '#ffcf5a'); b.add(G.cone(6), 0, 1.94, -.36, .1, .4, .1, '#ffcf5a').sph(0, 1.5, -.25, .1, .1, .04, '#6ae0ff', 9, 7); },
  },
  esya: [['dedesaat25', '*dedesaat25', 'grandfather clock', 'dolaplı saat', 340, 5.6, 9.7, PI, 1, 0, .4, .3], ['taht25', '*taht25', 'little throne', 'küçük taht', 420, -6.4, 9.4, PI, 1, 0, .5, .5]],
  kadro: {
    ruby: { m: 'suit-woman', s: 1, skin: '#c98f62', hair: '#c83a2a', brow: '#8a2418', c: { Black: '#e2574a', White: '#ffe9d0', Hair_Blond: '#c83a2a', Hair_Brown: '#a82e20', 'Feet/Black': '#3a2430' }, w: ['bere'], ad: 'Ruby' },
    velvet: { m: 'business-man', s: 1.08, skin: '#e8c8b0', hair: '#1a1420', brow: '#1a1420', c: { Suit: '#5a2a7a', Black: '#2a1038', Tie: '#ffcf2e', White: '#e8d8ff' }, w: ['karasilindir', 'biyik'], ad: 'Count Velvet' },
    tock: { m: 'suit-woman', s: 1.02, skin: '#e9b78f', hair: '#f4f0e6', brow: '#c8c0b0', c: { Black: '#22222e', White: '#ffffff', Hair_Blond: '#f4f0e6', Hair_Brown: '#e4dccc', 'Feet/Black': '#14141c' }, w: ['peruk25', 'gozluk'], ad: 'Judge Tock' },
    muhafiz25: { m: 'business-man', s: 1.04, skin: '#d8a47c', hair: '#3a2416', c: { Suit: '#c8404a', Black: '#22242c', Tie: '#ffcf2e', White: '#ffcf2e' }, w: ['kask25'], ad: 'Guard' },
    koylu25: { m: 'casual-man', s: 1, skin: '#c68e63', hair: '#2a1a10', c: { Red_Dark: '#7a9a4a', LightBlue: '#6a4a34', LightBrown: '#8a6a4a' }, ad: 'Man' },
  },
  ani: [],
  sahne(y, K1) { if (K1.halk25) y('kingo', 'meydan25', 2, 0); if (K1.mahkeme25) y('tock', 'mahkeme25k', 2.4, 2.4); if (K1.baris25) y('mittens', 'zindan25k', 2, 0); },
};
