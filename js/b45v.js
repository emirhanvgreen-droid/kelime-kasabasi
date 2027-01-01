// 45. bölümün bilgileri: Karınca İmparatorluğu, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 45,
  bolge: { yuva45g: {
    n: 45, ad: 'Karınca İmparatorluğu', E: 46, R: 120, mini: '#b07a48', duvar: '#ffe0b0', acik: 'ise45', cikYazi: 'Büyü ve kasabaya dön', hosgeldin: ['The Ant Empire', 'Karınca İmparatorluğu. Çimenler ağaç kadar uzun'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .3 + Math.sin(a * 11) * 1.8 * Math.min(1, (d - 46) / 8); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#b8824e' : '#9a6a3a'); c.offsetHSL(0, 0, (r - .5) * .07); },
    sky: ['yvsky45', { top: '#5ab0e8', bot: '#f0f8d8', fog: '#d4e8b8', sun: '#fff4d0', si: 2.3, amb: '#f8ffe8', gr: '#a89868', ai: 1.6, el: 1, az: .5, night: 0, fn: 55, ff: 200 }],
    kapi: { x: 94, z: 0, r: 3.4, a: 0, on: 3.6, sabit: 1, yer: 'ise45y', en: 'The ant hill', yazi: 'Küçül ve yuvaya gir', yaz: 6, donus: ['You are big again', 'Yine büyüksün. Yürürken yere dikkat ediyorsun'], kapali: ['A very small door', 'Kapı çok küçük. Önce karınca Dot ile konuş'], nerede: 'Kasabanın doğusundaki karınca tepesinden ya da haritadan git.', post: [[-1.9, -.4, 1.4, 3], [1.9, -.4, 1.4, 3]] },
    yerler: { ise45y: ['The staff entrance', 0, 37, 0], vardiya45y: ['The night tunnel', 16, 17, PI / 2], yatirim45y: ['The sugar cube', -19, 15, -PI / 2], pazar45y: ['The leaf market', 24, -8, PI / 2], kriz45y: ['The rain office', -24, -9, -PI / 2], ortak45y: ['The old wall', 0, -19, PI] },
    harita: { ise45y: [0, 6], vardiya45y: [6, 3], yatirim45y: [-6, 3], pazar45y: [6, -2], kriz45y: [-6, -2], ortak45y: [0, -5] },
    env: [['bird', 0, 1.2], ['wind', 0, 1]],
  } },
  nerede: { ise45y: 'yuvanın personel girişinde', vardiya45y: 'gece tünelinin ağzında', yatirim45y: 'dev küp şekerin yanında', pazar45y: 'yaprak pazarında', kriz45y: 'yağmur ofisinin önünde', ortak45y: 'eski duvarın dibinde' },
  ik: { kz45: '<path d="M5 19l9-9"/><path d="M12 5c4-1 7 2 7 6-2-1-3-1-5-1 0-2-1-3-2-5z"/><path d="M4 21h4"/>', ob45: '<path d="M3 18c2-6 5-9 9-9s7 3 9 9"/><path d="M12 9V3M9 6l3-3 3 3"/>' },
  sarki: [['mesai', 'Mesai Marşı', 'Hareketli, komik bir iş günü']], sarkiYer: { yuva45g: 'mesai' },
  sand: [[1186, 25816], [1216, 25786]],
  rozet: [['ortak45', 'İyi komşuluk', '45. bölümü tamamla, duvarı aş', K => K.gorev.ortak45], ['kazma45', 'Köstebek', 'Toprak yığınlarında 12 gömülü hazine bul', K => Object.keys(K.kazma45 || {}).length >= 12]],
  toyun: [['maden45', 'kz45', 'Kaz ve bul', 'Toprağı kazıp doğru resme ulaş', 'ise45'], ['kirinti45', 'ob45', 'Kırıntı yağmuru', 'Doğru resimli kırıntıyı yakala', 'vardiya45']],
  yeni3: { maden45: ['ise45y', 'dot45'], kirinti45: ['yatirim45y', 'kralice45'] },
  kisi: [
    ['dot45', 'ise45y', 'maden45', 'I learn ten names a day. Today I met Brian. Brian is lovely.', 'Günde on isim öğreniyorum. Bugün Brian ile tanıştım. Brian çok tatlı.', 'Dig to the right picture!', 'Doğru resme kadar kaz!', 'Great digging! Have a crumb.', 'Harika kazdın! Bir kırıntı al.'],
    ['kralice45', 'yatirim45y', 'kirinti45', 'The beetles invited me to dinner. I wore my small crown. They loved the shoes joke.', 'Böcekler beni yemeğe davet etti. Küçük tacımı taktım. Ayakkabı şakasına bayıldılar.', 'Catch the crumb with the right picture!', 'Doğru resimli kırıntıyı yakala!', 'Delicious work!', 'Nefis iş çıkardın!'],
    ['quill44', 'kayit44y', 'leke44', 'An ant asked me for a book today. I needed a magnifying glass to find the ant.', 'Bugün bir karınca benden kitap istedi. Karıncayı bulmak için büyüteç gerekti.', 'Throw ink at the right picture!', 'Doğru resme mürekkep at!', 'Very neat!', 'Çok düzgün!'],
    ['inky44', 'dipnot44y', 'kanal44', 'I have written my first sentence. It is "Hello." I think it is quite good.', 'İlk cümlemi yazdım. "Merhaba." Bence epey iyi.', 'Swim in the ink to the right picture!', 'Mürekkepte doğru resme yüz!', 'Splash! Like a true drop.', 'Şap! Gerçek bir damla gibi.'],
  ],
  sapka: [['anten45s', 'Karınca anteni', 430], ['baret45s', 'Kazıcı bareti', 500]], arac: [['*karinca45', 'Karınca jipi', 3500]],
  wear: {
    anten45s: b => { b.add(G.tor(.14), 0, .02, 0, .3, .3, .3, '#5a2a1e', 0, PI / 2); for (const s of [-1, 1]) b.add(G.cyl(6, 1), s * .16, .24, .06, .025, .44, .025, '#5a2a1e', 0, .2, -s * .4).sph(s * .25, .46, .11, .07, .07, .07, '#e8583a', 9, 7); },
    baret45s: b => { b.sph(0, .08, 0, .34, .26, .36, '#ffcf2e', 18, 12).cyl(0, .02, 0, .38, .05, '#ffcf2e', 20).box(0, .2, 0, .08, .16, .6, '#ffe07a', 0, 0).cyl(0, .14, .34, .09, .05, '#ffffff', 12).sph(0, .17, .38, .07, .07, .05, '#fff6c0', 9, 7); },
  },
  giysi: [['g_takim45', 'ceket', 'office jacket', 'ofis ceketi', 420, { c: '#5a4a6a', yaka: '#ffffff' }], ['g_tulum45', 'ust', 'digger shirt', 'kazıcı gömleği', 250, { c: '#e88a2a' }], ['g_cizme45', 'ayak', 'muddy boots', 'çamurlu çizmeler', 200, { c: '#7a5a34' }]],
  esyaYap: {
    dugmemasa45: b => { b.cyl(0, .62, 0, .9, .12, '#4a90e8', 28).add(G.tor(.08), 0, .72, 0, .84, .84, .9, '#3a78c8', 0, PI / 2); for (const [x, z] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) b.cyl(x, .735, z, .09, .012, '#2a4a7a', 12); b.cyl(0, 0, 0, .16, .62, '#e8c898', 14).cyl(0, 0, 0, .5, .08, '#e8c898', 20); for (const s of [-1, 1]) b.cyl(s * 1.15, .34, 0, .36, .1, s > 0 ? '#e8583a' : '#3ac88a', 22).cyl(s * 1.15, 0, 0, .1, .34, '#e8c898', 10); },
    seker45: b => { b.box(0, 0, 0, 1.1, 1.1, 1.1, '#ffffff', .2, 0); for (let i = 0; i < 16; i++) b.sph(Math.sin(i * 2.4) * .5, .2 + (i * 3 % 8) * .11, .5 * Math.cos(i * 2.4), .07, .07, .07, '#f0f4ff', 5, 4); b.sph(.1, 1.24, .1, .16, .12, .2, '#5a2a1e', 9, 7).sph(.1, 1.3, .32, .12, .11, .12, '#5a2a1e', 9, 7); },
  },
  esya: [['dugmemasa45', '*dugmemasa45', 'button table', 'düğme masa', 340, 18, 14, 0, 1, 0, 1.4, .9], ['seker45', '*seker45', 'sugar cube stool', 'küp şeker tabure', 260, 21, 14, 0, 1, 0, .6, .6]],
  kadro: {
    dot45: { m: 'worker-woman', s: .86, skin: '#a8543a', hair: '#5a2a1e', brow: '#3a1a12', c: { Yellow: '#ffcf2e', Orange: '#e88a2a', Blue: '#5a4a6a', White: '#fff0d8' }, w: ['anten45s'], ad: 'Dot' },
    kralice45: { m: 'suit-woman', s: 1.16, skin: '#8a3e2a', hair: '#3a1a12', brow: '#2a1008', c: { White: '#ffcf5a', Suit: '#a82a5a', Black: '#7a1a44', Grey: '#a82a5a' }, w: ['tac43'], ad: 'The Queen' },
    bocek45: { m: 'business-man', s: 1.06, skin: '#3a6a5a', hair: '#1a3a30', brow: '#102820', c: { Suit: '#1a5a4a', Tie: '#ffcf2e', Black: '#103a30', White: '#d8ffe8' }, w: ['anten45s'], ad: 'Mr Beetle' },
  },
  ani: [],
  sahne(y, K1) { if (K1.yatirim45) y('kralice45', 'pazar45y', 2.6, 0); if (K1.ortak45) { y('dot45', 'ortak45y', 2.6, 1); y('bocek45', 'ortak45y', -3.4, 2); } },
};
