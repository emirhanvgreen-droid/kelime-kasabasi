// 53. bölümün bilgileri: Yankı Vadisi, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 53,
  bolge: { yanki53g: {
    n: 53, ad: 'Yankı Vadisi', E: 46, R: 120, mini: '#8ab878', duvar: '#ffffff', acik: 'vadi53', cikYazi: 'Kasabaya dön', hosgeldin: ['Echo Valley', 'Her sesin burada bir ikizi var'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z); return d < 47 ? 0 : Math.min(38, (d - 47) * .9) * (.75 + Math.sin(a * 5) * .25) + Math.sin(a * 17) * Math.min(3, (d - 47) * .2); },
    renk(c, x, z, y, e, r) { if (Math.hypot(x, z) < 47) c.set(x < 0 ? '#8ab878' : '#a88ac8'); else c.set(x < 0 ? (y > 14 ? '#8a9a8a' : '#6a9a68') : (y > 14 ? '#8a7aa8' : '#8a6ab0')); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['ynsky53', { top: '#6a8ac8', bot: '#f0e0f0', fog: '#d8d0e4', sun: '#fff0e0', si: 1.9, amb: '#f8f4ff', gr: '#a098b0', ai: 2, el: .7, az: -.4, night: 0, fn: 50, ff: 200 }],
    kapi: { x: 124, z: 84, r: 3.4, a: PI, on: 3.8, sabit: 1, yer: 'vadi53y', en: 'The listening stones', yazi: 'Vadiye gir', yaz: 6, donus: ['Goodbye! Goodbye!', 'Kasabadasın. Yankı senden önce vedalaştı'], kapali: ['The stones are silent', 'Taşlar susuyor. Önce postacı Ivo ile konuş'], nerede: 'Kasabanın kenarındaki dinleyen taşlardan ya da haritadan git.', post: [[-2.3, .2, .8, 5], [2.3, .2, .8, 5]] },
    yerler: { vadi53y: ['The empty valley', 0, 37, 0], ikiye53y: ['The divided village', 16, 17, PI / 2], ayna53y: ['The twin lake', -19, 15, -PI / 2], yol53y: ['The forked road', 24, -8, PI / 2], salon53y: ['The hall of voices', -24, -9, -PI / 2], cember53y: ['The stone circle', 0, -19, PI] },
    harita: { vadi53y: [0, 6], ikiye53y: [6, 3], ayna53y: [-6, 3], yol53y: [6, -2], salon53y: [-6, -2], cember53y: [0, -5] },
    env: [['valley', 0, 1.6], ['echo', 0, .8]],
  } },
  nerede: { vadi53y: 'vadinin girişinde', ayna53y: 'ikiz gölün kıyısında', salon53y: 'sesler salonunun kapısında', ikiye53y: 'ikiye bölünmüş köyde', yol53y: 'çatallı yolun başında', cember53y: 'taş çemberin önünde' },
  ik: { tk53: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/><path d="M2 8l2-3M22 8l-2-3"/>', ks53: '<path d="M3 12c4-7 7-7 9-3 2-4 5-4 9 3M12 9v9M10 20l2-2 2 2"/>' },
  sarki: [['yanki', 'Önce Cevap Veren Şarkı', 'Dingin, meraklı, kendi kendine cevap veren']], sarkiYer: { yanki53g: 'yanki' },
  sand: [[1186, 30616], [1216, 30586]],
  rozet: [['cember53', 'Kırk yıllık merhaba', '53. bölümü tamamla, Ona ile Ivo buluşsun', K => K.gorev.cember53], ['takas53', 'Takas ustası', 'Takas ziliyle 12 hayvanı direkten indir', K => Object.keys(K.takas53 || {}).length >= 12]],
  toyun: [['tasi53', 'tk53', 'Taşla takas', 'Doğru resmin taşıyla yer değiştir', 'vadi53'], ['kusla53', 'ks53', 'Kuşla takas', 'Doğru resmi taşıyan kuşla yer değiştir', 'ayna53']],
  yeni3: { tasi53: ['vadi53y', 'ivo53'], kusla53: ['ayna53y', 'ona53'] },
  kisi: [
    ['ivo53', 'vadi53y', 'tasi53', 'She read all my letters in one night. Fourteen thousand of them. She corrected my spelling.', 'Bütün mektuplarımı bir gecede okudu. On dört bin tane. Yazım yanlışlarımı düzeltti.', 'Ring the bell, and change places with the right picture!', 'Zili çal ve doğru resimle yer değiştir!', 'Good! Good! Oh, that was only me.', 'Güzel! Güzel! Ah, o sadece bendim.'],
    ['ona53', 'ayna53y', 'kusla53', 'School is strange. I have a phone in my bag, and it is not even attached to the wall!', 'Okul tuhaf. Çantamda telefon var ve duvara bağlı bile değil!', 'The birds have pictures. Change places with the right bird!', 'Kuşlarda resimler var. Doğru kuşla yer değiştir!', 'I knew you would do it. Really, I knew.', 'Yapacağını biliyordum. Gerçekten biliyordum.'],
    ['vega52', 'tepe52y', 'it52', 'The dam is quiet. I even slept on a Tuesday. But the water in my cup shakes at night. Boom. Boom.', 'Baraj sakin. Salı günü bile uyudum. Ama geceleri bardağımdaki su titriyor. Güm. Güm.', 'Push the ball onto the right picture with water!', 'Topu suyla doğru resmin üstüne it!', 'Good work! I am not shouting!', 'İyi iş! Bağırmıyorum!'],
    ['brook52', 'koy52y', 'yuksel52', 'Concrete can swim now. He swims backwards. Nobody has the heart to tell him.', 'Beton artık yüzebiliyor. Geri geri yüzüyor. Kimse ona söylemeye kıyamıyor.', 'Fly up with your jet, and land on the right picture!', 'Jetinle yüksel ve doğru resmin üstüne kon!', 'The ducks are impressed.', 'Ördekler etkilendi.'],
  ],
  sapka: [['posta53', 'Postacı şapkası', 540], ['can53', 'Çan şapka', 620]], arac: [['*korna53', 'Yankı arabası', 4500]],
  wear: {
    posta53: b => { b.cyl(0, .02, 0, .38, .26, '#3a5a9a', 24, 1.1).cyl(0, .28, 0, .43, .06, '#2a4478', 24).cyl(0, .06, 0, .39, .08, '#ffcf2e', 24).box(0, .02, .38, .46, .04, .22, '#22263a', 0, -.15).box(0, .14, .41, .2, .13, .03, '#ffffff', 0, 0).box(0, .17, .43, .14, .02, .02, '#e2352c', 0, 0); },
    can53: b => { b.cyl(0, .02, 0, .44, .08, '#e8b83a', 26).sph(0, .1, 0, .36, .44, .36, '#f4cc4e', 20, 13).cyl(0, .5, 0, .07, .14, '#c8902a', 10).add(G.tor(.1), 0, .7, 0, .12, .12, .12, '#c8902a', 0, 0); for (const s of [-1, 1]) b.sph(s * .36, .1, .1, .07, .07, .07, '#fff4c8', 8, 6); },
  },
  giysi: [['g_palto53', 'ceket', 'postman coat', 'postacı paltosu', 540, { c: '#3a5a9a', yaka: '#ffcf2e' }], ['g_ikiz53', 'ust', 'twin T-shirt', 'ikiz tişört', 260, { c: '#a88ad8' }], ['g_sessiz53', 'ayak', 'quiet slippers', 'sessiz terlik', 230, { c: '#8ab878' }]],
  esyaYap: {
    gramofon53: b => { b.box(0, 0, 0, 1, .5, .8, '#8a5a34', 0, 0).cyl(-.1, .5, .05, .34, .05, '#22222a', 24).cyl(-.1, .55, .05, .1, .02, '#e2352c', 14).add(G.cyl(20, .3), .2, 1.1, -.2, .6, 1, .6, '#e8b83a', .5, 2.3).cyl(.34, .5, -.26, .05, .5, '#c8902a', 8).sph(.5, .25, .42, .06, .06, .06, '#ffcf2e', 8, 6); },
    topon53: b => { b.cyl(0, 0, 0, .4, .5, '#f0e8f4', 24, .8).cyl(0, .5, 0, .46, .08, '#a88ad8', 24).sph(0, .92, 0, .36, .36, .36, '#e2352c', 20, 14).add(G.tor(.05), 0, .92, 0, .36, .36, .36, '#ffffff', .4, .5); },
  },
  esya: [['gramofon53', '*gramofon53', 'gramophone', 'gramofon', 430, 66, 14, 0, 1, 0, .6, .5], ['topon53', '*topon53', 'the red ball', 'Ona\'nın kırmızı topu', 380, 69, 14, 0, 1, 0, .5, .5]],
  kadro: {
    ivo53: { m: 'casual-man', s: 1.02, skin: '#e8c0a0', hair: '#c8b8a8', brow: '#a89888', c: { White: '#dce8f4', Blue: '#2a4478', Red: '#3a5a9a', Black: '#2a2a3a' }, w: ['posta53'], ad: 'Ivo' },
    ona53: { m: 'woman-b', s: .74, skin: '#f4d4bc', hair: '#e8b86a', brow: '#b8843a', c: { White: '#fff4f4', Red: '#a88ad8', Blue: '#6a5aa8', Yellow: '#ffd88a' }, w: [], ad: 'Ona' },
  },
  ani: [],
  sahne(y, K1) { if (K1.cember53) { y('ona53', 'cember53y', 2.4, 0); y('ona53', 'vadi53y', 2.4, 1); } },
};
