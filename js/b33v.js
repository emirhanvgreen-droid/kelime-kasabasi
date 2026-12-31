// 33. bölümün bilgileri: İpek Çarşısı, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 33,
  bolge: { ipek33g: {
    n: 33, ad: 'İpek Çarşısı', E: 46, R: 120, mini: '#e88a4a', duvar: '#8a3a5a', acik: 'terzi33', cikYazi: 'Kasabaya dön', hosgeldin: ['The Silk Market', 'İpek Çarşısı. Her yer kumaş ve baharat kokuyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 46 ? 0 : Math.min(14, (d - 46) * .42) * (.65 + .35 * Math.sin(x * .1 + 1) * Math.cos(z * .08)); },
    renk(c, x, z, y, e, r) { c.set(['#e8a04a', '#d8663a', '#e8c04a', '#b84a3a', '#8aa84a'][Math.floor((Math.atan2(x, z) + PI) / TAU * 10) % 5]); c.offsetHSL(0, 0, (r - .5) * .04 + (y > 8 ? .04 : 0)); },
    sky: ['ipsky33', { top: '#3a8ad8', bot: '#ffe0b0', fog: '#f8d8b0', sun: '#fff0d0', si: 2.3, amb: '#fff0e4', gr: '#c8986a', ai: 1.9, el: .8, az: 2.4, night: 0, fn: 60, ff: 220 }],
    kapi: { x: -59, z: -24, r: 3.4, a: PI / 2, on: 3.4, sabit: 1, yer: 'halka33', en: 'The silk ring', yazi: 'Halkadan geç', yaz: 6.6, donus: ['Back in town', 'Kasabadasın. Üstün hâlâ tarçın kokuyor'], kapali: ['Invitation only', 'Halka kapalı. Önce Madam Velour ile konuş'], nerede: 'Kasabanın batısındaki altın halkadan ya da haritadan git.', post: [[-2.3, 0, .5, 4], [2.3, 0, .5, 4]] },
    yerler: { bkap33: ['The silk ring', 0, 37, 0], cati33: ['The tailor\'s roof ladder', -17, 14, -PI / 2], ocak33: ['The spice kitchen', 17, 13, PI / 2], tarla33k: ['The field gate', 25, -12, PI / 2], ayna33k: ['The room of mirrors', -24, -9, -PI / 2], kule33k: ['The beige tower', 0, -20, PI] },
    harita: { bkap33: [0, 6], cati33: [-6, 2], ocak33: [6, 2], tarla33k: [6, -2], ayna33k: [-6, -2], kule33k: [0, -5] },
    env: [['birds', 0, 14]],
  } },
  nerede: { halka33: 'kasabanın batısındaki altın halkanın önünde', cati33: 'İpek Çarşısı\'nda, terzi dükkanının yanında', ocak33: 'baharat mutfağının önünde', tarla33k: 'tarla kapısında', ayna33k: 'ayna odasının önünde', kule33k: 'bej kulenin önünde' },
  ik: { iplik33: '<path d="M7 4h10M7 20h10M8 4v16M16 4v16M8 8l8 2M8 11l8 2M8 14l8 2"/><path d="M16 17c4 0 5-3 5-7"/>', cek33: '<path d="M4 12h12M11 7l5 5-5 5"/><circle cx="20" cy="12" r="1.5"/>', bag33: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><path d="M9 12h6"/>', aski33: '<path d="M12 8V6a2 2 0 112-2M12 8l9 8H3z"/>', tabak33: '<circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="3.5"/><path d="M3 4v5M21 4v5"/>' },
  sarki: [['ipekyol', 'İpek ve Baharat', 'Sıcak, kıvrak bir çarşı ezgisi']], sarkiYer: { ipek33g: 'ipekyol' },
  sand: [[1184, 18616], [1218, 18588]],
  rozet: [['defile33', 'Festivalin yıldızı', '33. bölümü tamamla', K => K.gorev.defile33], ['atki33', 'Atkı avcısı', 'İplikle direklerdeki 12 atkıyı topla', K => Object.keys(K.atki33 || {}).length >= 12]],
  toyun: [['aski33', 'aski33', 'Dönen askılar', 'Askılar dönüyor, doğru resmi ipinle çek', 'terzi33'], ['tabak33', 'tabak33', 'Lezzet bandı', 'Geçen tabaklardan doğru resimliyi al', 'mutfak33']],
  yeni3: { aski33: ['cati33', 'velour'], tabak33: ['ocak33', 'saffron'] },
  kisi: [
    ['velour', 'cati33', 'aski33', 'My clothes are dancing again! I am so proud of them.', 'Elbiselerim yine dans ediyor! Onlarla gurur duyuyorum.', 'Wait for the right picture, and pull it down.', 'Doğru resmi bekle ve onu aşağı çek.', 'You are very good at this, darling!', 'Bunda çok iyisin, canım!'],
    ['saffron', 'ocak33', 'tabak33', 'The kitchen is full of plates, and I have only two hands.', 'Mutfak tabaklarla dolu ve yalnızca iki elim var.', 'Take the plate with the right picture!', 'Doğru resimli tabağı al!', 'Well done. Now you can do the dishes.', 'Aferin. Şimdi bulaşıkları yıkayabilirsin.'],
    ['hinge', 'bkap32', 'pencere32', 'It learned to wink yesterday. It is very proud of itself.', 'Dün göz kırpmayı öğrendi. Kendisiyle çok gurur duyuyor.', 'Catch the right picture before it closes the window!', 'Pencereyi kapatmadan doğru resmi yakala!', 'It wants to play again. It always wants to play again.', 'Yine oynamak istiyor. Hep yine oynamak istiyor.'],
    ['mabel', 'oda32k', 'minder32', 'I was only making the bed, and look what happened!', 'Yalnızca yatağı yapıyordum, bak ne oldu!', 'Catch the cushion with the right picture!', 'Doğru resimli minderi yakala!', 'Thank you. I will wear my helmet tomorrow.', 'Teşekkürler. Yarın baretimi takacağım.'],
  ],
  sapka: [['asci33', 'Şef şapkası', 370], ['igne33', 'İğnelik şapka', 460]], arac: [['*topuk33', 'Topuklu ayakkabı araba', 2250]],
  wear: {
    asci33: b => { b.cyl(0, 0, 0, .255, .18, '#ffffff', 24); for (let i = 0; i < 7; i++) b.sph(Math.sin(i * .9) * .17, .27, Math.cos(i * .9) * .17, .15, .14, .15, '#ffffff', 11, 8); b.sph(0, .33, 0, .18, .15, .18, '#f4f6fa', 12, 9).cyl(0, .02, 0, .262, .04, '#e2352c', 24).sph(.1, .1, .25, .03, .05, .02, '#4fae52', 6, 5); },
    igne33: b => { b.sph(0, .1, 0, .27, .2, .27, '#d8304a', 20, 13); for (let i = 0; i < 6; i++) b.add(G.sph(9, 6), Math.sin(i * 1.047) * .15, .11, Math.cos(i * 1.047) * .15, .13, .205, .02, '#b8203a', i * 1.047 + PI / 2); b.sph(0, .3, 0, .05, .03, .05, '#4fae52', 8, 6); [['#ffcf2e', .1, .05], ['#3a8ae8', -.12, .08], ['#ffffff', .02, -.13], ['#4fe08a', -.05, .17], ['#ff8a4a', .16, -.06]].forEach(([c, x, z]) => b.cyl(x, .22, z, .008, .2, '#d8dce4', 5).sph(x, .43, z, .032, .032, .032, c, 8, 6)); },
  },
  giysi: [['g_kareli33', 'ust', 'checked shirt', 'kareli gömlek', 210, { c: '#e2574a' }], ['g_onluk33', 'ceket', 'chef\'s jacket', 'şef ceketi', 420, { c: '#ffffff', yaka: '#e2352c' }], ['g_sandalet33', 'ayak', 'sandals', 'sandalet', 180, { c: '#c8904a' }]],
  esyaYap: {
    dikis33: b => { b.box(0, .72, 0, 1.5, .08, .7, '#a8743f', 0, 0); for (const s of [-1, 1]) b.box(s * .64, 0, 0, .08, .72, .6, '#4a5468', 0, 0); b.box(-.06, .8, 0, 1, .1, .34, '#22242c', 0, 0).box(.34, .9, 0, .2, .44, .26, '#22242c', 0, 0).box(-.04, 1.26, 0, .84, .18, .24, '#22242c', 0, 0).box(-.4, 1, 0, .16, .3, .2, '#22242c', 0, 0).cyl(-.4, .9, 0, .015, .14, '#d8dce4', 6).add(G.cyl(18, 1), .5, 1.24, 0, .16, .06, .16, '#ffcf5a', 0, 0, PI / 2).cyl(.2, 1.44, 0, .06, .16, '#e2352c', 12).box(-.44, .905, .3, .5, .012, .4, '#7ab8f0', 0, 0); },
    baharat33: b => { b.box(0, 0, 0, 1.4, 1.7, .34, '#8a5a34', 0, 0).box(0, .06, .04, 1.26, 1.56, .3, '#6a4428', 0, 0); for (let j = 0; j < 3; j++) { b.box(0, .06 + j * .52, .06, 1.28, .05, .34, '#a8743f', 0, 0); for (let i = 0; i < 5; i++) b.cyl(-.5 + i * .25, .11 + j * .52, .1, .085, .24, ['#e2352c', '#ffb82e', '#8a5a2a', '#4fae52', '#d8662a', '#c88aff'][(i + j * 2) % 6], 12).cyl(-.5 + i * .25, .35 + j * .52, .1, .06, .06, '#ffffff', 10); } },
  },
  esya: [['dikis33', '*dikis33', 'sewing machine', 'dikiş makinesi', 420, 8, 12.4, PI, 1, 0, .7, .35], ['baharat33', '*baharat33', 'spice rack', 'baharat rafı', 340, 12.7, 9.4, -PI / 2, 1, 0, .3, .7]],
  kadro: {
    velour: { m: 'suit-woman', s: 1.1, skin: '#8a5a3e', hair: '#e8e4f0', brow: '#5a3a28', c: { Black: '#a82a6a', White: '#ffcf5a', Hair_Blond: '#e8e4f0', Hair_Brown: '#d8d0e8', 'Feet/Black': '#e2352c' }, w: ['igne33'], ad: 'Madame Velour' },
    saffron: { m: 'woman-b', s: 1.02, skin: '#8a5a3e', hair: '#22181a', brow: '#22181a', c: { White: '#ffffff', Grey: '#e88a2a', Hair_Blond: '#22181a', Hair_Brown: '#2a1e20', Orange: '#e8a83a' }, w: ['asci33'], ad: 'Chef Saffron' },
    beige: { m: 'business-man', s: 1.14, skin: '#e8d4bc', hair: '#d8c8a8', brow: '#b8a888', c: { Suit: '#d8c8a8', Black: '#c8b898', Tie: '#e8dcc4', White: '#f0e8d8' }, w: ['biyik'], ad: 'Count Beige' },
  },
  ani: [],
  sahne(y, K1) { if (K1.ip33) y('velour', 'cati33', 2.4, 0); if (K1.mutfak33) y('saffron', 'ocak33', -2.4, 1); },
};
