// 9. bölümün bilgileri: Büyük Mağaza'nın yeri, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 9,
  bolge: { magaza9: {
    n: 9, ad: 'Büyük Mağaza', E: 48, R: 120, mini: '#4a3f6a', duvar: '#c86a9a', acik: 'miknat9', cikYazi: 'Sokağa çık', hosgeldin: ['Welcome to the Big Store!', 'Büyük Mağaza\'ya hoş geldin!'], cikis: [0, -42.4], gel: [0, -34, 0],
    y: () => 0,
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z), k = (Math.floor((x + 100) / 2) + Math.floor((z + 100) / 2)) % 2; if (d < 9) c.set(k ? '#e9d8a8' : '#d8b86a'); else if (Math.abs(x) < 3.2 && z < 0 || Math.abs(d - 18) < 2.4) c.set('#a8324e'); else c.set(k ? '#e6e0ee' : '#cfc6de'); c.offsetHSL(0, 0, (r - .5) * .015); },
    sky: ['magazasky', { top: '#141033', bot: '#3a2f66', fog: '#2c2450', sun: '#fff0d8', si: 1.9, amb: '#d8d0f4', gr: '#7a6a8a', ai: 1.7, el: 1.05, az: .5, night: .5, fn: 60, ff: 200 }],
    kapi: { x: 48, z: -262, sabit: 1, a: PI, on: 8.8, yer: 'mag0', en: 'The Big Store', yazi: 'Mağazaya gir', yaz: 15.5, donus: ['Back to the street', 'Sokağa döndün'], kapali: ['The store is closed', 'Mağaza kapalı, önce Müfettiş Fox ile konuş'], nerede: 'Büyük Şehir\'deki mağaza kapısından ya da haritadan git.', kutu: [24, 11, 15] },
    yerler: { mkap9: ['The way out', 0, -38, PI], magaza9: ['The Big Store', 4, -22, PI], kasalar9: ['The cash desk', -9, -30, PI / 2], giyim9: ['Clothes', -27, -6, PI / 2], isik9: ['Lights', 27, -8, -PI / 2], yatak9: ['Beds', 22, 20, -PI * .75], oyuncak9: ['Toys', -22, 22, PI * .75], cesme9: ['The gold fountain', 0, -10, PI] },
    harita: { mkap9: [0, -6], magaza9: [22, 2], kasalar9: [-24, -4], giyim9: [-22, 2], isik9: [22, 2], yatak9: [22, 6], oyuncak9: [-22, 6], cesme9: [0, 14] },
    env: [['shop', 0, -20], ['shirt', -32, -6], ['bed', 27, 26], ['lamp', 33, -8], ['toy', -27, 27]],
  } },
  nerede: { mag0: 'Büyük Şehir\'deki dev mağazanın önünde', magaza9: 'mağazanın girişinde', kasalar9: 'mağazanın kasasında', giyim9: 'giyim bölümünde', isik9: 'aydınlatma bölümünde', yatak9: 'yatak bölümünde' },
  ik: { miknatis: '<path d="M5 4h4v8a3 3 0 0 0 6 0V4h4v8a7 7 0 0 1-14 0zM5 8h4M15 8h4"/>', firlat: '<path d="M4 18c2-8 8-11 15-11M14 3l5 4-5 4"/>' },
  sarki: [['magaza', 'Gece Mağazası', 'Parmak ucunda yürüyen caz']], sarkiYer: { magaza9: 'magaza' },
  sand: [[1168, 4176], [1231, 4236]],
  rozet: [['dedektif9', 'Usta dedektif', '9. bölümü tamamla', K => K.gorev.muzayede9], ['kayipci', 'Kayıp eşya bürosu', 'Mıknatıslı eldivenle 12 kayıp eşyayı bul', K => Object.keys(K.kayip9 || {}).length >= 12], ['hazine6', 'Mağaza hazinesi', '36 sandık bul', K => Object.keys(K.sandik).length >= 36]],
  toyun: [['raf9', 'miknatis', 'Mıknatıslı raf', 'Doğru resmi uzaktan çek', 'miknat9'], ['uyuyan9', 'el', 'Titremeyen el', 'Doğru resmi yoldan çıkarmadan götür', 'uyuyan9']],
  yeni3: { raf9: ['magaza9', 'vera'], uyuyan9: ['yatak9', 'vera'] },
  kisi: [
    ['vera', 'magaza9', 'raf9', 'Somebody put old words on the top shelves.', 'Biri en üst raflara eski kelimeler koymuş.', 'Use your gloves and pull the right one!', 'Eldivenlerini kullan, doğru olanı çek!', 'You are the best in the store!', 'Mağazanın en iyisi sensin!'],
    ['monty', 'kasalar9', 'gise', 'My cousins want to go out, but only the right ones can.', 'Kuzenlerim dışarı çıkmak istiyor ama yalnız doğru olanlar çıkabilir.', 'Look at the picture in their hands.', 'Ellerindeki resme bak.', 'Thank you, new boy!', 'Teşekkürler yeni çocuk!'],
    ['vera', 'yatak9', 'uyuyan9', 'Bob is sleeping again. Bring him his old words.', 'Bob yine uyuyor. Ona eski kelimelerini getir.', 'Slowly! Don\'t touch the walls.', 'Yavaşça! Kenarlara dokunma.', 'He is smiling in his sleep!', 'Uykusunda gülümsüyor!'],
    ['basil', 'gemi8', 'kova8', 'I bought old words at the store.', 'Mağazadan eski kelimeler aldım.', 'They are in my boxes. Turn on the lantern!', 'Sandıklarımdalar. Feneri yak!', 'Very good, my friend!', 'Çok iyi arkadaşım!'],
  ],
  sapka: [['bekci9', 'Bekçi şapkası', 170], ['monokl9', 'Tek gözlük ve silindir şapka', 300]], arac: [['*sepet9', 'Turbo alışveriş arabası', 580]],
  wear: {
    bekci9: b => { b.cyl(0, .055, 0, .137, .06, '#23408a', 16).add(G.cyl(16, 1.2), 0, .13, .006, .135, .055, .145, '#2f57b8', 0, .06).add(G.sph(14, 8), 0, .07, .11, .11, .014, .07, '#16233d').sph(0, .125, .14, .03, .032, .012, '#ffcf2e', 8, 6); },
    monokl9: b => { b.add(G.cyl(20, 1), 0, .088, 0, .18, .014, .19, '#3a1f4a').cyl(0, .092, 0, .115, .24, '#3a1f4a', 20, 1.08).cyl(0, .1, 0, .12, .045, '#c9a6ff', 20).add(G.tor(.16), .045, .028, .14, .03, .03, .03, '#ffcf2e').box(.075, -.04, .13, .004, .06, .004, '#ffcf2e'); },
  },
  giysi: [['g_velvet9', 'ceket', 'purple velvet jacket', 'mor kadife ceket', 440, { c: '#6a2f8f', yaka: '#ffcf2e', kalin: 1 }], ['g_kazak9', 'ust', 'striped red sweater', 'çizgili kırmızı kazak', 110, { c: '#d8404a' }], ['g_bot9', 'ayak', 'black leather boots', 'siyah deri bot', 150, { c: '#22242c' }], ['g_atki9', 'boyun', 'long purple scarf', 'uzun mor atkı', 120, { atki: ['#e9dcff', '#7a4ac0'] }]],
  esyaYap: {
    manken9: b => { b.cyl(0, 0, 0, .3, .05, '#3a3f4a', 18).cyl(0, .05, 0, .03, .8, '#c9ccd8', 8).cyl(0, .8, 0, .2, .26, '#f3ead8', 14, .8).cyl(0, 1.04, 0, .16, .42, '#d8404a', 14, 1.35).sph(0, 1.46, 0, .23, .1, .15, '#d8404a', 14, 9).cyl(0, 1.5, 0, .055, .12, '#f3ead8', 10).sph(0, 1.74, 0, .13, .16, .14, '#f3ead8', 14, 10); b.add(G.tor(.2), 0, 1.53, 0, .09, .09, .09, '#ffcf2e', 0, PI / 2); },
    kasa9: b => { b.box(0, 0, 0, .8, .5, .5, '#7a4a2f').box(0, .5, 0, .7, .3, .5, '#c9a04a').box(0, .8, -.05, .56, .26, .22, '#e0b85a').box(0, .84, .07, .44, .16, .02, '#16233d'); for (let i = 0; i < 9; i++) b.sph(-.2 + (i % 3) * .2, .62 + Math.floor(i / 3) * .07, .26 - Math.floor(i / 3) * .02, .035, .03, .02, '#fff8ea', 7, 5); b.box(.39, .62, .02, .06, .05, .05, '#c9ccd8').cyl(.45, .62, .02, .02, .3, '#c9ccd8', 7).sph(.45, .94, .02, .045, .045, .045, '#e2352c', 8, 6); },
    neon9: b => { b.box(0, 0, 0, 1.6, .7, .06, '#1a1433'); for (const [x, y, w, h] of [[-.55, .12, .06, .46], [-.38, .12, .06, .46], [-.55, .32, .2, .06], [-.12, .12, .06, .46], [-.12, .12, .24, .06], [-.12, .32, .2, .06], [-.12, .52, .24, .06], [.3, .12, .06, .46], [.3, .12, .24, .06], [.62, .12, .06, .46], [.62, .12, .1, .06]]) b.box(x, y, .04, w, h, .04, x < 0 ? '#ff6ba8' : '#7ffbe6', 0, 0); },
  },
  esya: [['manken9', '*manken9', 'shop mannequin', 'mağaza mankeni', 210, -5.7, 6.1, .5, 1, 0, .6, .6], ['kasa9', '*kasa9', 'old cash desk', 'eski yazar kasa', 260, 5.7, .9, 0, 1, 0, .9, .6], ['neon9', '*neon9', 'neon sign', 'neon tabela', 180, .6, 5.24, 0, 1, 2.1]],
  kadro: {
    vera: { m: 'suit-woman', s: 1.02, skin: '#8a5a3a', hair: '#1c120c', c: { Black: '#2f57b8', White: '#dfe8ff', Hair_Blond: '#1c120c', Hair_Brown: '#120b07', 'Feet/Black': '#16233d' }, w: ['bekci9'], ad: 'Vera' },
    monty: { m: 'business-man', s: 1.04, skin: '#f6f0e6', hair: '#e9e0d0', brow: '#d8ccb8', c: { Suit: '#d8404a', Black: '#f6f0e6', Tie: '#ffcf2e', White: '#ffffff' }, w: ['karasilindir'], ad: 'Monty' },
    velvet: { m: 'business-man', s: 1.08, skin: '#e8c4a0', hair: '#2a1a3a', c: { Suit: '#6a2f8f', Black: '#3a1f4a', Tie: '#ffcf2e', White: '#ffffff' }, w: ['monokl9', 'biyik'], ad: 'Mr Velvet' },
  },
  ani: [{ id: 'takas9', x: 34.5, z: -33.4, gizle: g => g.t === 'takas9', kur: b => { for (const s of [-1, 1]) b.box(34.5 + s * .22, 0, -33.4, .05, 1.7, .06, '#d9a35a'); for (let i = 0; i < 5; i++) b.box(34.5, .22 + i * .32, -33.4, .42, .05, .05, '#c08a4e'); } }],
  sahne(y, K9) { if (K9.miknat9) y('vera', 'magaza9', -3, 3); if (K9.kasa9) y('monty', K9.manken9 ? 'giyim9' : 'kasalar9', 2, 3); if (K9.muzayede9) y('velvet', 'oyuncak9', 3, -3); if (K9.supheli9 && !K9.muzayede9) y('fox', 'mag0', 3, -3); },
};
void TAU;
