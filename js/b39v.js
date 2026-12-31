// 39. bölümün bilgileri: Başka Hayatlar Apartmanı, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 39,
  bolge: { apart39g: {
    n: 39, ad: 'Başka Hayatlar Apartmanı', E: 46, R: 120, mini: '#6a4a8a', duvar: '#8a5ac8', acik: 'lobi39', cikYazi: 'Kasabaya dön', hosgeldin: ['The House of Other Lives', 'Başka Hayatlar Apartmanı. Her kapının arkasında başka bir sen var'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * -.1 + Math.sin(a * 5) * 1.4 * Math.min(1, (d - 46) / 10); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#a894c0' : '#8a7ab0'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['apsky39', { top: '#4a3a86', bot: '#ffc8b0', fog: '#cba6c0', sun: '#ffdcb8', si: 2, amb: '#ffe8f0', gr: '#8a7aa0', ai: 1.8, el: .55, az: -.6, night: .12, fn: 60, ff: 210 }],
    kapi: { x: 82, z: -90, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'apart39y', en: 'Your name on the bell', yazi: 'Kendi ziline bas', yaz: 7.4, donus: ['Back in your own life', 'Kendi hayatındasın. Işık hâlâ yanıyor'], kapali: ['Nobody answers', 'Kimse açmıyor. Önce Otto ile konuş'], nerede: 'Kasabanın güneydoğusundaki dar mor binadan ya da haritadan git.', post: [[0, -1.4, 2.6, 8]] },
    yerler: { apart39y: ['The doorman\'s desk', 0, 37, 0], asci39y: ['Behind the fridge', 16, 17, PI / 2], yildiz39y: ['The stage door', -18, 15, -PI / 2], kasif39y: ['The sand room', 23, -8, PI / 2], cocuk39y: ['The garden door', -23, -9, -PI / 2], bos39y: ['The blank door', 0, -19, PI] },
    harita: { apart39y: [0, 6], asci39y: [6, 3], yildiz39y: [-6, 3], kasif39y: [6, -2], cocuk39y: [-6, -2], bos39y: [0, -5] },
    env: [['wind', 0, 4]],
  } },
  nerede: { apart39y: 'Başka Hayatlar Apartmanı\'nın girişinde', asci39y: 'dev buzdolabının önünde', yildiz39y: 'sahne kapısının önünde', kasif39y: 'kum odasının önünde', cocuk39y: 'bahçe kapısının önünde', bos39y: 'boş kapının önünde' },
  ik: { an39: '<circle cx="7.5" cy="8" r="4.6"/><path d="M11 11l9 9M16 16l3-3M18.5 18.5l2-2"/>', kp39: '<path d="M5 21V4h11v17M3 21h18M13 12v1"/><path d="M19 7l-3-3"/>' },
  sarki: [['baskahayat', 'Aynı İsim, Yedi Kapı', 'Hafif hüzünlü, meraklı bir vals']], sarkiYer: { apart39g: 'baskahayat' },
  sand: [[1186, 22216], [1216, 22186]],
  rozet: [['bos39', 'Kendi hayatım', '39. bölümü tamamla, boş kapıdan geri dön', K => K.gorev.bos39], ['anahtar39', 'Her şeyin kapısı', 'Sihirli anahtarla 12 gizli kapı aç', K => Object.keys(K.anahtar39 || {}).length >= 12]],
  toyun: [['kapi39', 'an39', 'Eşyaların kapısı', 'Doğru resimli eşyayı anahtarla aç', 'lobi39'], ['asan39', 'kp39', 'Açık asansör', 'Yükselirken doğru kapıyı yakala', 'asci39']],
  yeni3: { kapi39: ['apart39y', 'otto'], asan39: ['cocuk39y', 'kucuk39'] },
  kisi: [
    ['otto', 'apart39y', 'kapi39', 'Good evening. Somebody in the building is always you. It is very confusing for the postman.', 'İyi akşamlar. Binada biri hep sizsiniz. Postacı için çok kafa karıştırıcı.', 'Open the thing with the right picture, please.', 'Doğru resimli eşyayı açın lütfen.', 'Thank you. I had lost my glasses in there.', 'Teşekkürler. Gözlüğümü orada kaybetmiştim.'],
    ['kucuk39', 'cocuk39y', 'asan39', 'The lift has no walls! Grandma says no. I say yes!', 'Asansörün duvarı yok! Büyükannem hayır diyor. Ben evet diyorum!', 'Open the door with the right picture while we go up!', 'Yukarı çıkarken doğru resimli kapıyı aç!', 'Again! Again!', 'Bir daha! Bir daha!'],
    ['karala', 'vadi38y', 'bow38', 'I drew a door yesterday. Somebody opened it. Was it you?', 'Dün bir kapı çizdim. Biri onu açtı. Sen miydin?', 'Roll into the tower with the right picture!', 'Doğru resimli kuleye yuvarlan!', 'Ha! Paper everywhere!', 'Ha! Her yer kağıt!'],
    ['murekkep', 'otel38y', 'serit38', 'My hotel has one hundred rooms. If I had drawn more, I would have been richer.', 'Otelimin yüz odası var. Daha çok çizseydim daha zengin olurdum.', 'Roll through the gate with the right picture.', 'Doğru resimli kapıdan yuvarlanarak geç.', 'Beautiful. Not a single drop spilled.', 'Çok güzel. Tek damla dökülmedi.'],
  ],
  sapka: [['kapici39', 'Kapıcı şapkası', 420], ['asci39', 'Aşçı başlığı', 360]], arac: [['*firin39', 'Tekerlekli kapı', 2850]],
  wear: {
    kapici39: b => { b.cyl(0, .02, 0, .31, .26, '#5a2a7a', 22).cyl(0, .28, 0, .32, .04, '#ffcf5a', 22).cyl(0, .02, 0, .32, .05, '#ffcf5a', 22).box(0, .0, .3, .4, .03, .2, '#2a1a3a', 0, .2).add(G.tor(.2), 0, .18, .31, .06, .07, .08, '#ffcf5a').box(0, .06, .32, .025, .1, .02, '#ffcf5a', 0, 0); },
    asci39: b => { b.cyl(0, 0, 0, .3, .26, '#ffffff', 22); for (let i = 0; i < 7; i++) b.sph(Math.sin(i * .9) * .2, .4, Math.cos(i * .9) * .2, .19, .2, .19, '#ffffff', 11, 8); b.sph(0, .5, 0, .24, .2, .24, '#fbfbff', 12, 9).cyl(0, 0, 0, .305, .05, '#e8483a', 22); },
  },
  giysi: [['g_yildiz39', 'ceket', 'star\'s jacket', 'yıldız ceketi', 460, { c: '#c83a9a', yaka: '#ffcf5a' }], ['g_kasif39', 'ust', 'explorer\'s shirt', 'kaşif gömleği', 260, { c: '#c8a468' }], ['g_cizme39', 'ayak', 'desert boots', 'çöl çizmeleri', 280, { c: '#8a5a34' }]],
  esyaYap: {
    kapi39e: b => { b.box(0, 0, 0, 1.5, 2.6, .24, '#8a5ac8', 0, 0).box(0, .06, .06, 1.2, 2.36, .22, '#e8d0ff', 0, 0); for (const y of [.3, 1.36]) b.box(0, y, .17, .84, .84, .06, '#c8a8f0', 0, 0); b.sph(.44, 1.24, .22, .08, .08, .08, '#ffcf5a', 10, 8).box(0, 2.6, 0, 1.7, .14, .34, '#ffcf5a', 0, 0).box(0, 2.06, .2, .3, .2, .03, '#ffffff', 0, 0); },
    anahtarlik39: b => { b.box(0, 1, 0, 1.6, 1, .12, '#8a5a34', 0, 0).box(0, 1.05, .04, 1.46, .9, .1, '#e8d8c0', 0, 0); for (let i = 0; i < 6; i++) { const x = -.55 + (i % 3) * .55, y = 1.72 - (i > 2 ? .42 : 0), c = ['#ffcf5a', '#e8483a', '#4a90e8', '#4fae5a', '#c83a9a', '#8a94a8'][i]; b.sph(x, y, .12, .03, .03, .05, '#5a3a24', 6, 5).add(G.tor(.2), x, y - .07, .13, .06, .06, .08, c).box(x, y - .3, .13, .03, .18, .03, c, 0, 0).box(x + .03, y - .3, .13, .06, .03, .03, c, 0, 0); } for (const s of [-1, 1]) b.box(s * .7, 0, 0, .1, 1, .1, '#8a5a34', 0, 0); b.box(0, 0, 0, 1.6, .1, .5, '#6a4024', 0, 0); },
  },
  esya: [['kapi39e', '*kapi39e', 'magic door', 'sihirli kapı', 420, 15.4, -8.4, 0, 1, 0, .8, .2], ['anahtarlik39', '*anahtarlik39', 'key board', 'anahtar panosu', 260, 17.4, -8.4, 0, 1, 0, .8, .3]],
  kadro: {
    otto: { m: 'business-man', s: 1.04, skin: '#f0c8a8', hair: '#e8e8f0', brow: '#c8c8d4', c: { Suit: '#5a2a7a', Tie: '#ffcf5a', Black: '#4a2268' }, w: ['kapici39'], ad: 'Otto' },
    kucuk39: { m: 'casual-man', s: .62, skin: '#f0c39d', hair: '#4a2c18', brow: '#3a2012', c: { Red_Dark: '#ff9a3a', LightBlue: '#4a90e8', LightBrown: '#ffffff' }, w: [], ad: 'Little You' },
    oteki39: { m: 'casual-man', s: 1, skin: '#f4f4fa', hair: '#dcdce8', brow: '#b8b8c8', c: { Red_Dark: '#ffffff', LightBlue: '#e8e8f2', LightBrown: '#f0f0f8', White: '#ffffff' }, w: [], ad: 'The Quiet One' },
  },
  ani: [],
  sahne(y, K1) { if (K1.asci39) y('otto', 'apart39y', 2.6, 0); if (K1.cocuk39) y('kucuk39', 'cocuk39y', 2.6, 1); if (K1.bos39) y('oteki39', 'bos39y', -2.6, 2); },
};
void TAU;
