// 54. bölümün bilgileri: Yürüyen Dağ, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 54,
  bolge: { dag54g: {
    n: 54, ad: 'Yürüyen Dağ', E: 46, R: 120, mini: '#6a9a58', duvar: '#ffffff', acik: 'ayak54', cikYazi: 'Kasabaya dön', hosgeldin: ['The Walking Mountain', 'Yaşlı Yosun\'un sırtındasın. Her adımda manzara değişir'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z); return d < 47 ? 0 : Math.max(-34, -(d - 47) * 1.15 + Math.sin(a * 9) * Math.min(2.4, (d - 47) * .3)); },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); if (d < 47) c.set('#6f9e5a'); else c.set(y > -9 ? '#5f8a4e' : y > -24 ? '#7a8272' : '#5a8a9a'); c.offsetHSL(0, 0, (r - .5) * .06); },
    sky: ['dgsky54', { top: '#4a86d0', bot: '#e8f2fa', fog: '#c8dcec', sun: '#fff2d8', si: 2.2, amb: '#f4faff', gr: '#90a884', ai: 1.9, el: .8, az: .9, night: 0, fn: 55, ff: 190 }],
    kapi: { x: 112, z: -90, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'ayak54y', en: 'The giant footprint', yazi: 'Dağa çık', yaz: 6, donus: ['Boom... boom...', 'Kasabadasın. Yer bir daha sallandı'], kapali: ['The ground is shaking', 'Yer sallanıyor. Önce dağcı Hilda ile konuş'], nerede: 'Kasabanın kenarındaki dev ayak izinden ya da haritadan git.', post: [[-2.6, .2, .8, 5], [2.6, .2, .8, 5]] },
    yerler: { ayak54y: ['Between the feet', 0, 37, 0], sirt54y: ['The forest on its back', 16, 17, PI / 2], bacak54y: ['The long climb', -19, 15, -PI / 2], bas54y: ['The top of the head', 24, -8, PI / 2], kalp54y: ['The stone heart', -24, -9, -PI / 2], kiyi54y: ['The last step', 0, -19, PI] },
    harita: { ayak54y: [0, 6], sirt54y: [6, 3], bacak54y: [-6, 3], bas54y: [6, -2], kalp54y: [-6, -2], kiyi54y: [0, -5] },
    env: [['mountain', 0, 1.6], ['moss', 0, .8]],
  } },
  nerede: { ayak54y: 'dev ayakların yanında', bacak54y: 'dizin dibinde', sirt54y: 'sırttaki ormanda', kalp54y: 'kalbin kapısında', bas54y: 'başa çıkan yolda', kiyi54y: 'kıyıya inen merdivenin başında' },
  ik: { tr54: '<path d="M8 21v-6L5 11V7a1.4 1.4 0 0 1 2.8 0v3M7.800 10V4.400a1.400 1.400 0 0 1 2.800 0V10M10.600 10V3.600a1.400 1.400 0 0 1 2.800 0V10M13.400 10V5a1.400 1.400 0 0 1 2.800 0v8l-1.700 3v5"/><path d="M19.500 21V9M17.500 11l2-2.200 2 2.200"/>', ft54: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><path d="M12 10a3.400 3.400 0 1 0 0 6.800a3.400 3.400 0 0 0 0-6.800z"/>', dg54: '<path d="M3 20h18L14 7l-3 5-2-2z"/><path d="M12.400 10l1.600 1.400 1.400-1.600"/>' },
  sarki: [['devdag', 'Yaşlı Yosun\'un Adımları', 'Ağır, geniş, sonunda eve dönen']], sarkiYer: { dag54g: 'devdag' },
  sand: [[1186, 31216], [1216, 31186]],
  rozet: [['kiyi54', 'Dünyanın en büyük uykusu', '54. bölümü tamamla, Yaşlı Yosun evine dönsün', K => K.gorev.kiyi54], ['tirman54', 'Duvar ustası', 'Tırmanma eldiveniyle 12 bayrağa ulaş', K => Object.keys(K.tirman54 || {}).length >= 12]],
  toyun: [['tirma54', 'tr54', 'Duvara tırman', 'Doğru resmin duvarına tırman', 'ayak54'], ['zirve54', 'dg54', 'Zirveden zirveye', 'Doğru resmin kulesine tırman, su yükselmeden', 'bacak54']],
  yeni3: { tirma54: ['ayak54y', 'hilda54'], zirve54: ['sirt54y', 'theo54'] },
  kisi: [
    ['hilda54', 'ayak54y', 'tirma54', 'I have climbed every mountain now. So I asked Old Moss to stand up, just for one hour. He said "no."', 'Artık her dağa tırmandım. Yaşlı Yosun\'dan bir saatliğine kalkmasını istedim. "Hayır" dedi.', 'Climb the wall with the right picture!', 'Doğru resmin olduğu duvara tırman!', 'Like a young goat!', 'Genç bir keçi gibi!'],
    ['theo54', 'sirt54y', 'zirve54', 'I slept in your town last night. The bed didn\'t move. I fell out of it anyway.', 'Dün gece kasabanda uyudum. Yatak hiç kımıldamadı. Yine de düştüm.', 'The water is rising! Climb the tower with the right picture!', 'Su yükseliyor! Doğru resmin kulesine tırman!', 'You are higher than the birds!', 'Kuşlardan daha yüksektesin!'],
    ['ivo53', 'vadi53y', 'tasi53', 'Ona is in class three, with my grandson. She is his great aunt. The teacher needed a chair.', 'Ona üçüncü sınıfta, torunumla birlikte. Onun büyük halası oluyor. Öğretmenin oturması gerekti.', 'Ring the bell, and change places with the right picture!', 'Zili çal ve doğru resimle yer değiştir!', 'Good! Good! Oh, that was only me.', 'Güzel! Güzel! Ah, o sadece bendim.'],
    ['ona53', 'ayna53y', 'kusla53', 'Old Moss snores in F. I told my music teacher. She wants to write a song with him.', 'Yaşlı Yosun fa notasında horluyor. Müzik öğretmenime söyledim. Onunla şarkı yazmak istiyor.', 'The birds have pictures. Change places with the right bird!', 'Kuşlarda resimler var. Doğru kuşla yer değiştir!', 'I knew you would do it. Really, I knew.', 'Yapacağını biliyordum. Gerçekten biliyordum.'],
  ],
  sapka: [['yosun54', 'Yosun şapka', 640], ['dagci54', 'Dağcı kaskı', 580]], arac: [['*dag54a', 'Minik dağ arabası', 4700]],
  wear: {
    yosun54: b => { b.sph(0, .1, 0, .42, .3, .42, '#6a9a58', 18, 12).sph(.2, .3, .1, .16, .14, .16, '#7ab066', 9, 7).sph(-.2, .28, -.1, .18, .14, .18, '#5a8a4a', 9, 7).cyl(0, .32, 0, .05, .26, '#7a5234', 7).sph(0, .68, 0, .2, .19, .2, '#4a9a4a', 11, 8); for (let i = 0; i < 5; i++) b.sph(Math.sin(i * 1.26) * .36, .2, Math.cos(i * 1.26) * .36, .05, .05, .05, ['#ffd94a', '#ff8aa8', '#ffffff'][i % 3], 7, 5); },
    dagci54: b => { b.sph(0, .06, 0, .39, .36, .41, '#e8483a', 20, 13).cyl(0, .02, .02, .42, .05, '#c8342a', 24).cyl(0, .2, .36, .09, .08, '#5a6478', 12).sph(0, .24, .42, .08, .08, .05, '#fff4c8', 10, 7).box(0, .36, 0, .1, .05, .5, '#ffffff', 0, 0); },
  },
  giysi: [['g_dagci54', 'ceket', 'climbing jacket', 'dağcı ceketi', 560, { c: '#e8643a', yaka: '#3a4254' }], ['g_yosun54', 'ust', 'mossy T-shirt', 'yosunlu tişört', 270, { c: '#6a9a58' }], ['g_bot54', 'ayak', 'climbing boots', 'dağcı botu', 320, { c: '#7a5234' }]],
  esyaYap: {
    dev54: b => { b.sph(0, .5, 0, .8, .5, .6, '#8a8f80', 16, 11).sph(0, .82, 0, .74, .3, .54, '#6a9a58', 16, 10).sph(.84, .62, 0, .28, .28, .26, '#8a8f80', 12, 9).sph(.84, .82, 0, .26, .14, .24, '#6a9a58', 10, 7); for (const s of [-1, 1]) { b.sph(1.06, .68, s * .12, .04, .05, .04, '#22161c', 6, 5); for (const e of [-.5, .5]) b.cyl(e, 0, s * .36, .16, .4, '#7a7f72', 10); } for (const [x, z] of [[-.3, .1], [.1, -.16], [.34, .2], [-.5, -.1]]) b.cyl(x, 1, z, .03, .16, '#7a5234', 5).add(G.cone(7), x, 1.28, z, .11, .3, .11, '#3a7a4a'); },
    capa54: b => { b.cyl(0, 0, 0, .5, .14, '#8a5a34', 20).cyl(0, .3, 0, .07, 1.1, '#5a6478', 10).add(G.tor(.2), 0, 1.5, 0, .14, .14, .14, '#5a6478').box(0, 1.16, 0, .6, .09, .09, '#5a6478', 0, 0).add(G.tor(.14, PI), 0, .62, 0, .42, .42, .6, '#5a6478', 0, 0, PI); for (const s of [-1, 1]) b.add(G.cone(6), s * .44, .7, 0, .1, .24, .1, '#5a6478'); },
  },
  esya: [['dev54', '*dev54', 'little Old Moss', 'küçük Yaşlı Yosun', 480, 72, 14, 0, 1, 0, .8, .5], ['capa54', '*capa54', 'the old anchor', 'eski çapa', 420, 75, 14, 0, 1, 0, .5, .5]],
  kadro: {
    hilda54: { m: 'suit-woman', s: .98, skin: '#e8b898', hair: '#e8e8f0', brow: '#c8c8d0', c: { Black: '#3a4254', White: '#e8643a', Red: '#ffcf2e', DarkGrey: '#3a4254', Grey: '#e8643a' }, w: ['dagci54'], ad: 'Hilda' },
    theo54: { m: 'hoodie-man', s: .88, skin: '#a8704a', hair: '#2a1a1c', brow: '#2a1a1c', c: { White: '#e8d8b0', Blue: '#4a7a4a', Red: '#6a9a58', Black: '#5a4434', Orange: '#6a9a58', Yellow: '#8ab878' }, w: ['yosun54'], ad: 'Theo' },
  },
  ani: [],
  sahne(y, K1) { if (K1.kiyi54) { y('theo54', 'kiyi54y', 2.4, 0); y('hilda54', 'bas54y', 2.4, 1); } },
};
