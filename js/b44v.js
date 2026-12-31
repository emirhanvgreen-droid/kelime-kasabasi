// 44. bölümün bilgileri: Sonsuz Kütüphane, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 44,
  bolge: { kutup44g: {
    n: 44, ad: 'Sonsuz Kütüphane', E: 46, R: 120, mini: '#8a5a34', duvar: '#fff6e0', acik: 'kayit44', cikYazi: 'Kitabı kapat, kasabaya dön', hosgeldin: ['The Endless Library', 'Sonsuz Kütüphane. Raflar bulutlara kadar çıkıyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .28 + Math.sin(a * 12) * 1.2 * Math.min(1, (d - 46) / 8); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#d8b888' : (Math.floor(Math.atan2(z, x) * 14) + Math.floor(y / 3)) % 3 ? '#9a6a3c' : '#7a4a28'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['ktsky44', { top: '#3a2a5a', bot: '#ffd8a0', fog: '#e0b084', sun: '#ffe8c0', si: 2, amb: '#fff0dc', gr: '#a88058', ai: 1.8, el: .7, az: .6, night: .15, fn: 50, ff: 190 }],
    kapi: { x: -26, z: 60, r: 3.4, a: PI, on: 3.6, sabit: 1, yer: 'kayit44y', en: 'The giant book', yazi: 'Kitabın içine gir', yaz: 6, donus: ['The book closes softly', 'Kasabadasın. Cebinde minik bir kitap ayracı var'], kapali: ['The book is closed', 'Kitap kapalı. Önce Profesör Quill ile konuş'], nerede: 'Kasabanın kuzeyindeki dev kitaptan ya da haritadan git.', post: [[-2, .4, 1, 4], [2, .4, 1, 4]] },
    yerler: { kayit44y: ['The front desk', 0, 37, 0], hasta44y: ['The book hospital', 16, 17, PI / 2], lab44y: ['The paper laboratory', -19, 15, -PI / 2], dipnot44y: ['Footnote Village', 24, -8, PI / 2], dava44y: ['The dictionary court', -24, -9, -PI / 2], tez44y: ['The Great Pen', 0, -19, PI] },
    harita: { kayit44y: [0, 6], hasta44y: [6, 3], lab44y: [-6, 3], dipnot44y: [6, -2], dava44y: [-6, -2], tez44y: [0, -5] },
    env: [['wind', 0, 1.4]],
  } },
  nerede: { kayit44y: 'kütüphanenin giriş masasında', hasta44y: 'kitap hastanesinin önünde', lab44y: 'kağıt laboratuvarının önünde', dipnot44y: 'Dipnot Köyü\'nün girişinde', dava44y: 'sözlük mahkemesinin önünde', tez44y: 'Büyük Kalem\'in dibinde' },
  ik: { mu44: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>', da44: '<path d="M3 15c3-3 5-3 9 0s6 3 9 0"/><path d="M3 20c3-3 5-3 9 0s6 3 9 0"/><path d="M12 3v7M9 7l3 3 3-3"/>' },
  sarki: [['kitaplik', 'Son Raf', 'Sıcak, merak dolu bir gece okuması']], sarkiYer: { kutup44g: 'kitaplik' },
  sand: [[1186, 25216], [1216, 25186]],
  rozet: [['tez44', 'Son nokta', '44. bölümü tamamla, son sayfayı yaz', K => K.gorev.tez44], ['murek44', 'Boş tuvaller', 'Mürekkeple 12 boş resmi ortaya çıkar', K => Object.keys(K.murek44 || {}).length >= 12]],
  toyun: [['leke44', 'mu44', 'Mürekkep at', 'Doğru resmi boya', 'kayit44'], ['kanal44', 'da44', 'Mürekkep kanalı', 'Mürekkepte yüzüp doğru kapıdan geç', 'dipnot44']],
  yeni3: { leke44: ['kayit44y', 'quill44'], kanal44: ['dipnot44y', 'inky44'] },
  kisi: [
    ['quill44', 'kayit44y', 'leke44', 'We found the last shelf yesterday. It had one book, and the book was about us.', 'Dün son rafı bulduk. Üstünde tek bir kitap vardı ve kitap bizi anlatıyordu.', 'Throw ink at the right picture!', 'Doğru resme mürekkep at!', 'Splendid! Please wash your hands.', 'Harika! Lütfen ellerini yıka.'],
    ['inky44', 'dipnot44y', 'kanal44', 'I read a sad book last night. I stayed until the end. The end was not so bad.', 'Dün gece üzgün bir kitap okudum. Sonuna kadar kaldım. Son o kadar kötü değildi.', 'Swim in the ink to the right picture!', 'Mürekkepte doğru resme yüz!', 'You swim better than a comma!', 'Bir virgülden iyi yüzüyorsun!'],
    ['kaptan43', 'vet43y', 'hucre43', 'Max had a dream about you. You were a very big sausage.', 'Max seni rüyasında gördü. Kocaman bir sosistin.', 'Send my team to the right picture!', 'Ekibimi doğru resme gönder!', 'Perfect, team! No naps today.', 'Mükemmel ekip! Bugün uyumak yok.'],
    ['vet43', 'kalp43y', 'damar43', 'I got Max to eat an apple. He put it in my shoe later.', 'Max\'e bir elma yedirmeyi başardım. Sonra onu ayakkabıma koydu.', 'Swim to the right picture in the river!', 'Nehirde doğru resme yüz!', 'Good stroke! Mind the germs.', 'Güzel kulaç! Mikroplara dikkat.'],
  ],
  sapka: [['kitap44s', 'Kitap şapka', 420], ['damla44s', 'Mürekkep damlası', 520]], arac: [['*kitap44', 'Uçan kitap arabası', 3400]],
  wear: {
    kitap44s: b => { b.box(-.17, .12, 0, .36, .06, .46, '#c8403a', 0, 0, .3).box(.17, .12, 0, .36, .06, .46, '#c8403a', 0, 0, -.3).box(-.16, .16, 0, .32, .05, .42, '#fff8e8', 0, 0, .3).box(.16, .16, 0, .32, .05, .42, '#fff8e8', 0, 0, -.3).box(0, .06, .24, .04, .02, .3, '#ffcf2e', 0, .5); },
    damla44s: b => { b.sph(0, .14, 0, .3, .28, .3, '#1c2a78', 18, 13).add(G.cone(16), 0, .46, 0, .2, .5, .2, '#1c2a78').sph(-.12, .2, .22, .06, .1, .04, '#8ab0ff', 8, 6); },
  },
  giysi: [['g_cuppe44', 'ceket', 'graduation gown', 'mezuniyet cübbesi', 420, { c: '#2a2a4a', yaka: '#ffcf5a' }], ['g_kazak44', 'ust', 'book club jumper', 'kitap kulübü kazağı', 260, { c: '#8a3a4a' }], ['g_bot44', 'ayak', 'inky boots', 'mürekkepli botlar', 200, { c: '#1c2a78' }]],
  esyaYap: {
    merdiven44: b => { for (const s of [-1, 1]) b.box(s * .42, 0, -s * 0, .09, 2.3, .09, '#8a5a34', 0, -.14); for (let i = 0; i < 6; i++) b.box(0, .3 + i * .36, -.04 - i * .05, .84, .06, .12, '#c8985a', 0, 0); b.box(0, 0, -.62, 2, 2.5, .34, '#7a4a28', 0, 0); for (let i = 0; i < 4; i++) { b.box(0, .12 + i * .6, -.46, 1.86, .5, .06, '#5a3218', 0, 0); for (let k = 0; k < 9; k++) b.box(-.82 + k * .2, .14 + i * .6, -.42, .16, .34 + (k * 7 % 4) * .03, .16, ['#c8403a', '#3a6ab8', '#e8b83a', '#3a8a5a', '#8a4a9a'][(k + i * 2) % 5], 0, 0); } },
    hokka44: b => { b.box(0, .7, 0, 1.3, .1, .7, '#8a5a34', 0, 0); for (const x of [-.55, .55]) for (const z of [-.26, .26]) b.box(x, 0, z, .1, .7, .1, '#7a4a28', 0, 0); b.cyl(-.3, .8, 0, .2, .26, '#1c2a78', 18).cyl(-.3, 1.06, 0, .11, .1, '#1c2a78', 14).cyl(-.3, 1.15, 0, .14, .05, '#ffcf5a', 14).box(.25, .8, .02, .5, .03, .4, '#fff8e8', .2, 0).add(G.cone(8), -.2, 1.5, 0, .1, .8, .03, '#ffffff', 0, 0, -.5); },
  },
  esya: [['merdiven44', '*merdiven44', 'library shelf', 'kütüphane rafı', 380, 12, 14, 0, 1, 0, 1, .6], ['hokka44', '*hokka44', 'writing desk', 'yazı masası', 300, 15, 14, 0, 1, 0, .8, .5]],
  kadro: {
    quill44: { m: 'woman-b', s: 1, skin: '#e8b890', hair: '#f0f0f4', brow: '#c8c8d0', c: { White: '#8a3a4a', Red: '#8a3a4a', Blue: '#4a3a2a', Black: '#3a2a1e', Yellow: '#ffcf5a' }, w: ['kitap44s'], ad: 'Professor Quill' },
    inky44: { m: 'hoodie-man', s: .74, skin: '#2a3a98', hair: '#1c2a78', brow: '#101a50', c: { White: '#8ab0ff', Black: '#1c2a78', Grey: '#2a3a98', Blue: '#1c2a78', Red: '#3a4ab8', Green: '#1c2a78' }, w: ['damla44s'], ad: 'Inky' },
    koylu44a: { m: 'farmer-man', s: .8, skin: '#c98f62', hair: '#5a3a28', brow: '#3a2418', w: [], ad: 'The forgotten sailor' },
    koylu44b: { m: 'woman-a', s: .8, skin: '#f0c39d', hair: '#c86a3a', brow: '#8a4a2a', w: [], ad: 'The second sister' },
    koylu44c: { m: 'casual-man', s: .8, skin: '#8a5a3c', hair: '#1e1a1a', brow: '#1e1a1a', w: [], ad: 'The third guard' },
  },
  ani: [],
  sahne(y, K1) { if (K1.lab44) y('inky44', 'lab44y', 2.6, 0); if (K1.tez44) { y('inky44', 'kayit44y', 2.6, 1); y('quill44', 'dipnot44y', -2.6, 2); } },
};
