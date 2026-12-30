// 20. bölümün bilgileri: Gece Hastanesi, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 20,
  bolge: { gece20: {
    n: 20, ad: 'Gece Hastanesi', E: 50, R: 120, mini: '#3a5a6a', duvar: '#2a4452', acik: 'nabiz20', cikYazi: 'Hastaneden çık', hosgeldin: ['The Night Hospital', 'Gece Hastanesi. Yalnız gece yarısından sonra açılır'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 47 ? 0 : Math.pow((d - 47) * 1.6, 1.4); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? '#22384a' : '#3a5a68'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['gecsky20', { top: '#0a1424', bot: '#24405a', fog: '#1a3044', sun: '#d8e8ff', si: 1.6, amb: '#c8e0f8', gr: '#4a6a7a', ai: 1.9, el: .9, az: .7, night: .6, fn: 26, ff: 105 }],
    kapi: { x: -91, z: -20, r: 4, a: PI, on: 4, sabit: 1, yer: 'gece20k', en: 'The night door', yazi: 'Gece kapısı', yaz: 5.8, donus: ['Good morning', 'Günaydın, gündüze döndün'], kapali: ['Closed until midnight', 'Gece yarısına kadar kapalı. Önce Nora ile konuş'], nerede: 'Hastanenin arkasındaki kırmızı ışıklı kapıdan ya da haritadan git.', post: [[0, 0, 3, 1]] },
    yerler: { gkap20: ['The night door', 0, -41, PI], giris20: ['The reception', 0, -14, PI], eczane20: ['The night pharmacy', 27, 0, -PI / 2], ameliyat20y: ['The operating room', -27, 2, PI / 2], kalp20: ['The music room', 0, 30, PI] },
    harita: { gkap20: [0, -6], giris20: [18, 0], eczane20: [18, 2], ameliyat20y: [-18, 2], kalp20: [0, 13] },
    env: [['tree', 0, 0]],
  } },
  nerede: { gece20k: 'hastanenin arkasındaki kırmızı ışıklı gece kapısında', giris20: 'Gece Hastanesi\'nin girişinde', eczane20: 'gece eczanesinde', ameliyat20y: 'Gece Hastanesi\'nin ameliyathanesinde', kalp20: 'eski müzik odasının önünde' },
  ik: { nabiz20: '<path d="M2 12h5l2-6 4 13 3-9 2 2h4"/>', lamba20: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6M10 7v6M7 10h6"/>', hap20: '<path d="M10 4a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7zM7 7l7 7"/>' },
  sarki: [['gecehast', 'Gece Hastanesi', 'Yavaş bir kalp atışı ve uzak bir piyano']], sarkiYer: { gece20: 'gecehast' },
  sand: [[1172, 10826], [1228, 10822]],
  rozet: [['gece20', 'Gece nöbetçisi', '20. bölümü tamamla', K => K.gorev.son20], ['kirpi20', 'Kirpi dostu', 'Çalılarda uyuyan 12 kirpiyi kalbinden bul', K => Object.keys(K.kirpi20 || {}).length >= 12], ['hazine17', 'Gece hazinesi', '60 sandık bul', K => Object.keys(K.sandik).length >= 60]],
  toyun: [['rontgen20', 'lamba20', 'Röntgen lambası', 'Karanlıkta lambayı gezdir, doğru resmi bul', 'rontgen20'], ['hap20', 'hap20', 'Dev haplar', 'Doğru resimli hapı şişeyle yakala', 'recete20']],
  yeni3: { rontgen20: ['giris20', 'nora'], hap20: ['eczane20', 'vesper'] },
  kisi: [
    ['nora', 'giris20', 'rontgen20', 'It is dark again, and your words are hiding.', 'Yine karanlık ve kelimelerin saklanıyor.', 'Take the lamp and find the right picture!', 'Lambayı al ve doğru resmi bul!', 'You have night eyes!', 'Gece gözlerin var!'],
    ['vesper', 'eczane20', 'hap20', 'Giant pills are falling from the shelf!', 'Raftan dev haplar düşüyor!', 'Catch the one with the right picture, please.', 'Doğru resimli olanı yakala lütfen.', 'Correct. As always.', 'Doğru. Her zamanki gibi.'],
    ['mary', 'okul19y', 'banyo19', 'I\'ve been collecting your old words.', 'Eski kelimelerini topluyorum.', 'They are on white paper. Can you make them appear?', 'Beyaz kâğıtların üstündeler. Onları ortaya çıkarır mısın?', 'Every picture is back!', 'Bütün resimler geri geldi!'],
    ['henry', 'sokak19', 'tren19', 'The old train has come back.', 'Eski tren geri geldi.', 'Your words are in the windows. Stop the right one!', 'Kelimelerin pencerelerde. Doğru olanı durdur!', 'What a good eye!', 'Ne keskin göz!'],
  ],
  sapka: [['ayna20', 'Doktor aynası', 260], ['bone20', 'Ameliyat bonesi', 210]], arac: [['*ambulans20', 'Gece ambulansı', 1400]],
  wear: {
    ayna20: b => { b.add(G.tor(.08), 0, .06, 0, .17, .172, .16, '#22262e', 0, PI / 2).cyl(0, 0, 0, .01, .01, '#22262e', 5).add(G.cyl(18, 1), 0, .12, .19, .075, .02, .075, '#dfe8f4', 0, PI / 2).add(G.cyl(10, 1), 0, .12, .2, .02, .022, .02, '#22262e', 0, PI / 2); },
    bone20: b => { b.sph(0, .07, -.02, .2, .15, .2, '#5ac0b0', 16, 9); for (let i = 0; i < 7; i++) b.sph(Math.sin(i * .9) * .17, .1 + (i % 2) * .06, Math.cos(i * .9) * .17, .025, .025, .02, '#ffffff', 6, 5); },
  },
  giysi: [['g_onluk20', 'ceket', 'white doctor coat', 'beyaz doktor önlüğü', 380, { c: '#f4f8fc', yaka: '#5ac0b0' }], ['g_yesil20', 'ust', 'green hospital shirt', 'yeşil hastane gömleği', 140, { c: '#5ac0b0' }], ['g_terlik20', 'ayak', 'white slippers', 'beyaz terlik', 110, { c: '#f4f8fc' }]],
  esyaYap: {
    kalplamba20: b => { b.cyl(0, 0, 0, .34, .08, '#2a4452', 18).cyl(0, .08, 0, .04, .7, '#8aa8b8', 7).sph(-.16, 1.06, 0, .24, .24, .18, '#ff4a5a', 14, 10).sph(.16, 1.06, 0, .24, .24, .18, '#ff4a5a', 14, 10).add(G.cone(14), 0, .84, 0, .36, -.5, .2, '#ff4a5a'); },
    iskelet20: b => { b.cyl(0, 0, 0, .3, .06, '#2a4452', 16).cyl(0, .06, -.12, .025, 1.9, '#8aa8b8', 6).sph(0, 1.72, 0, .16, .19, .17, '#f8f4e8', 13, 10).box(0, 1.5, .05, .16, .08, .14, '#f8f4e8'); for (const s of [-1, 1]) { b.sph(s * .06, 1.74, .14, .04, .05, .04, '#22262e', 7, 6).cyl(s * .1, .12, 0, .03, .72, '#f8f4e8', 6).cyl(s * .24, .74, 0, .025, .6, '#f8f4e8', 6); } b.cyl(0, .8, 0, .03, .7, '#f8f4e8', 6); for (let i = 0; i < 5; i++) b.add(G.tor(.12), 0, 1.4 - i * .1, 0, .16 - i * .012, .1, .2, '#f8f4e8', 0, PI / 2); b.sph(0, .82, 0, .16, .08, .1, '#f8f4e8', 9, 6); },
  },
  esya: [['kalplamba20', '*kalplamba20', 'heart lamp', 'kalp lamba', 230, -5.6, 9.8, 0, 1, 0, .4, .4], ['iskelet20', '*iskelet20', 'funny skeleton', 'komik iskelet', 270, 13, 5.6, -PI / 2, 1, 0, .4, .4]],
  kadro: {
    nora: { m: 'suit-woman', s: .94, skin: '#c88a5a', hair: '#22202a', brow: '#1a1820', c: { Black: '#5ac0b0', White: '#ffffff', Hair_Blond: '#22202a', Hair_Brown: '#1a1820', 'Feet/Black': '#f4f8fc' }, w: ['hemsire'], ad: 'Nora' },
    vesper: { m: 'suit-woman', s: 1.02, skin: '#f0dcd0', hair: '#8a94a8', brow: '#6a7488', c: { Black: '#f0f4fa', White: '#4a6a9a', Hair_Blond: '#8a94a8', Hair_Brown: '#7a8498', 'Feet/Black': '#2a3a5a' }, w: ['gozluk'], ad: 'Doctor Vesper' },
    hush: { m: 'casual-man', s: 1.08, skin: '#c8ccd8', hair: '#14141c', brow: '#14141c', c: { Red_Dark: '#14141c', LightBlue: '#14141c', LightBrown: '#1e1e2a', White: '#2a2a38' }, w: ['karasilindir'], ad: 'The Hush' },
  },
  ani: [{ id: 'son20', x: 1200, z: 10828, gizle: () => false, kur: b => { const X = 1200, Y = -400, Z = 10828; b.box(X, Y, Z, 2.6, 1.1, 1.3, '#1a1a24').box(X, Y + 1.1, Z - .2, 2.7, .7, .9, '#1a1a24').box(X, Y + .8, Z + .86, 2.4, .12, .5, '#ffffff'); for (let i = 0; i < 9; i++) b.box(X - 1 + i * .25, Y + .92, Z + .76, .1, .06, .28, '#1a1a24'); b.box(X, Y, Z + 1.9, 1.2, .55, .5, '#8a3a4a'); } }],
  sahne(y, K1) { if (K1.rontgen20) y('nora', 'giris20', 2, 0); if (K1.nabiz20) y('vesper', 'eczane20', 2, 0); if (K1.son20) y('hush', 'kalp20', 2, 2); },
};
void TAU;
