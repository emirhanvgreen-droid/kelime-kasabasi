// 46. bölümün bilgileri: Şeker Fabrikası, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 46,
  bolge: { seker46g: {
    n: 46, ad: 'Şeker Fabrikası', E: 46, R: 120, mini: '#f0a8c8', duvar: '#ffffff', acik: 'merkez46', cikYazi: 'Kasabaya dön', hosgeldin: ['The Sweet Factory', 'Şeker Fabrikası. Hava vanilya kokuyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .34 + Math.sin(a * 8) * 2.4 * Math.min(1, (d - 46) / 8); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#f8c8dc' : (Math.floor(y / 4) % 2 ? '#fff0f6' : '#f4a8c4')); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['sksky46', { top: '#6ac8f0', bot: '#ffe4f0', fog: '#ffd4e4', sun: '#fff8e0', si: 2.3, amb: '#fff4fa', gr: '#e0a0b8', ai: 1.7, el: 1, az: .4, night: 0, fn: 55, ff: 210 }],
    kapi: { x: 25, z: 42, r: 3.4, a: PI, on: 3.6, sabit: 1, yer: 'merkez46y', en: 'The sweet machine', yazi: 'Şeker makinesine gir', yaz: 6, donus: ['You smell of vanilla', 'Kasabadasın. Ellerin hâlâ yapış yapış'], kapali: ['The machine is asleep', 'Makine çalışmıyor. Önce Bay Fizz ile konuş'], nerede: 'Kasabanın kuzeyindeki sakız makinesinden ya da haritadan git.', post: [[0, -1.4, 2, 5]] },
    yerler: { merkez46y: ['The cake gate', 0, 37, 0], makine46y: ['The grey machines', 16, 17, PI / 2], beyin46y: ['The robot brain', -19, 15, -PI / 2], pazar46y: ['The sweet harbour', 24, -8, PI / 2], masa46y: ['The grey office', -24, -9, -PI / 2], roket46y: ['The rocket pad', 0, -19, PI] },
    harita: { merkez46y: [0, 6], makine46y: [6, 3], beyin46y: [-6, 3], pazar46y: [6, -2], masa46y: [-6, -2], roket46y: [0, -5] },
    env: [['bird', 0, 1], ['wind', 0, 1]],
  } },
  nerede: { merkez46y: 'pasta kapısının önünde', makine46y: 'gri makinelerin önünde', beyin46y: 'robot beyninin önünde', pazar46y: 'şeker limanında', masa46y: 'gri ofisin önünde', roket46y: 'roket pistinde' },
  ik: { sp46: '<path d="M6 21l3-9M18 21l-3-9"/><path d="M5 5l4 7h6l4-7"/><circle cx="12" cy="9" r="2.6"/>', sk46: '<circle cx="10" cy="13" r="6"/><path d="M15 9l5-5M17 4h3v3"/><path d="M8 11a3 3 0 0 1 2-2"/>' },
  sarki: [['pamuk', 'Pamuk Şeker Valsi', 'Neşeli, uçarı ve tatlı']], sarkiYer: { seker46g: 'pamuk' },
  sand: [[1186, 26416], [1216, 26386]],
  rozet: [['roket46', 'Turuncu', '46. bölümü tamamla, şeker roketini fırlat', K => K.gorev.roket46], ['sapan46', 'Sapan ustası', 'Kaçan 12 balonlu şekeri sakızla düşür', K => Object.keys(K.sapan46 || {}).length >= 12]],
  toyun: [['sakiz46', 'sk46', 'Sakız at', 'Dönen doğru resmi vur', 'merkez46'], ['ucus46', 'sp46', 'Sapanla uç', 'Doğru resimli yastığa in', 'pazar46']],
  yeni3: { sakiz46: ['makine46y', 'bonbon46'], ucus46: ['merkez46y', 'fizz46'] },
  kisi: [
    ['fizz46', 'merkez46y', 'ucus46', 'The lift is back! It is made of steel now. I licked it, just to be sure.', 'Asansör geri geldi! Artık çelikten. Emin olmak için yaladım.', 'Fly to the pillow with the right picture!', 'Doğru resimli yastığa uç!', 'Grandmother would be proud!', 'Büyükannem gurur duyardı!'],
    ['bonbon46', 'makine46y', 'sakiz46', 'I took a break today. It lasted eleven minutes. I want another one.', 'Bugün mola verdim. On bir dakika sürdü. Bir tane daha istiyorum.', 'Hit the right picture with gum!', 'Doğru resmi sakızla vur!', 'You laughed six times. Good.', 'Altı kez güldün. Güzel.'],
    ['dot45', 'ise45y', 'maden45', 'A whole sweet fell on us! The Queen is dancing. Nobody has ever seen that.', 'Üstümüze koca bir şeker düştü! Kraliçe dans ediyor. Bunu gören olmamıştı.', 'Dig to the right picture!', 'Doğru resme kadar kaz!', 'You dig like an ant!', 'Karınca gibi kazıyorsun!'],
    ['kralice45', 'yatirim45y', 'kirinti45', 'Orange rain! I have ordered nine umbrellas, upside down.', 'Turuncu yağmur! Dokuz şemsiye sipariş ettim, ters çevrilmiş.', 'Catch the crumb with the right picture!', 'Doğru resimli kırıntıyı yakala!', 'Well caught!', 'İyi yakaladın!'],
  ],
  sapka: [['lolipop46s', 'Lolipop taç', 440], ['asci46s', 'Şekerci kepi', 480]], arac: [['*seker46', 'Şeker treni', 3600]],
  wear: {
    lolipop46s: b => { b.add(G.tor(.16), 0, .02, 0, .3, .3, .3, '#ffffff', 0, PI / 2); for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * PI / 4, x = Math.sin(a) * .26, z = Math.cos(a) * .2; b.cyl(x, .04, z, .018, .24, '#ffffff', 6).add(G.cyl(18, 1), x, .36, z, .12, .05, .12, ['#ff5a8a', '#ffb02e', '#4fd07a', '#4ab0f0', '#a86af0'][i], a, PI / 2).add(G.tor(.2), x, .36, z + .02, .06, .06, .1, '#ffffff'); } },
    robot46s: b => { b.sph(0, .1, 0, .34, .3, .34, '#dce6f2', 18, 12).cyl(0, .38, 0, .025, .22, '#8a98ac', 7).sph(0, .64, 0, .08, .08, .08, '#ff5a8a', 10, 8).box(0, .02, .3, .46, .14, .08, '#2a3448', 0, 0); for (const s of [-1, 1]) b.sph(s * .12, .09, .35, .045, .045, .03, '#7af0ff', 8, 6).cyl(s * .36, .06, 0, .09, .1, '#8a98ac', 12); },
    asci46s: b => { b.cyl(0, 0, 0, .3, .2, '#ffffff', 20); for (let i = 0; i < 6; i++) b.sph(Math.sin(i * 1.05) * .2, .34, Math.cos(i * 1.05) * .2, .2, .17, .2, '#fff0f6', 11, 8); b.sph(0, .42, 0, .22, .17, .22, '#ffffff', 12, 9).box(0, .04, .3, .2, .1, .04, '#ff5a8a', 0, 0); },
  },
  giysi: [['g_cizgili46', 'ceket', 'striped jacket', 'çizgili ceket', 430, { c: '#f05a8a', yaka: '#ffffff' }], ['g_seker46', 'ust', 'candy T-shirt', 'şekerli tişört', 250, { c: '#ffb0d0' }], ['g_sakiz46', 'ayak', 'bubblegum shoes', 'sakız ayakkabı', 210, { c: '#ff8ac0' }]],
  esyaYap: {
    sakizmak46: b => { b.cyl(0, 0, 0, .46, .7, '#e8283a', 22, .36).cyl(0, .7, 0, .5, .1, '#ffcf5a', 22).sph(0, 1.28, 0, .52, .52, .52, '#d8f0ff', 22, 15).cyl(0, 1.76, 0, .24, .12, '#e8283a', 18).box(0, .3, .42, .24, .2, .1, '#ffcf5a', 0, 0); for (let i = 0; i < 26; i++) { const a = i * 2.4, u = -.8 + (i % 7) * .16, q = Math.sqrt(1 - u * u) * .5; b.sph(Math.sin(a) * q, 1.26 + u * .5, Math.cos(a) * q, .1, .1, .1, ['#ff5a8a', '#ffb02e', '#4fd07a', '#4ab0f0', '#a86af0'][i % 5], 8, 6); } },
    donutkol46: b => { b.add(G.tor(.36), 0, .5, 0, .74, .74, .8, '#e8b070', 0, PI / 2).add(G.tor(.3), 0, .62, 0, .74, .74, .7, '#ff8ac0', 0, PI / 2).sph(0, .36, 0, .5, .2, .5, '#ffe0ec', 16, 9); for (let i = 0; i < 22; i++) { const a = i * 2.4, R = .6 + (i % 4) * .1; b.box(Math.sin(a) * R, .84, Math.cos(a) * R, .05, .04, .13, ['#ffffff', '#ffcf2e', '#4ab0f0', '#4fd07a'][i % 4], a, 0); } for (let i = 0; i < 4; i++) b.cyl(Math.sin(i * 1.57 + .78) * .6, 0, Math.cos(i * 1.57 + .78) * .6, .08, .3, '#ffffff', 8); },
  },
  esya: [['sakizmak46', '*sakizmak46', 'gumball machine', 'sakız makinesi', 360, 24, 14, 0, 1, 0, .6, .6], ['donutkol46', '*donutkol46', 'doughnut chair', 'donut koltuk', 340, 27, 14, 0, 1, 0, 1, 1]],
  kadro: {
    fizz46: { m: 'business-man', s: .96, skin: '#f0c0a0', hair: '#f4f4f8', brow: '#d8d8e0', c: { Suit: '#f05a8a', Tie: '#4fd07a', Black: '#7a2a4a', White: '#fff8e8' }, w: ['lolipop46s'], ad: 'Mr Fizz' },
    bonbon46: { m: 'suit-woman', s: 1.06, skin: '#c8d4e4', hair: '#8a98ac', brow: '#5a6880', c: { White: '#dce6f2', Suit: '#a8b6c8', Black: '#6a7890', Grey: '#a8b6c8' }, w: ['robot46s'], ad: 'Bonbon' },
    grey46: { m: 'suit-woman', s: 1.04, skin: '#e8d8d0', hair: '#5a5a64', brow: '#3a3a44', c: { White: '#c8c8d0', Suit: '#6a6a74', Black: '#3a3a44', Grey: '#6a6a74' }, w: [], ad: 'Ms Greyson' },
    isci46: { m: 'worker-man', s: .96, skin: '#c98f62', hair: '#3a2a1e', brow: '#2a1e14', c: { White: '#ffffff', Yellow: '#ffffff', Orange: '#ff8ac0', Blue: '#ffb0d0' }, w: ['asci46s'], ad: 'The sweet maker' },
  },
  ani: [],
  sahne(y, K1) { if (K1.roket46) { y('bonbon46', 'roket46y', 2.6, 0); y('grey46', 'merkez46y', 2.6, 1); y('isci46', 'makine46y', -2.6, 2); } },
};
