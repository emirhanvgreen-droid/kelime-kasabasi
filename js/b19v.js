// 19. bölümün bilgileri: Anılar, solmuş bir fotoğrafın içindeki kasaba, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 19,
  bolge: { ani19: {
    n: 19, ad: 'Anılar', E: 50, R: 120, mini: '#d8c8a8', duvar: '#f4ecd8', acik: 'okul19', cikYazi: 'Fotoğraftan çık', hosgeldin: ['Memories', 'Anılar. Büyükannenin 1965\'te çektiği fotoğrafın içindesin'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 47 ? 0 : Math.pow((d - 47) * .9, 1.4); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? '#f4ecd8' : '#d8c8a8'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['anisky19', { top: '#c8b48c', bot: '#f8f0dc', fog: '#ecdfc4', sun: '#fff4dc', si: 1.7, amb: '#fff4e0', gr: '#d0bc98', ai: 1.7, el: .8, az: .6, night: 0, fn: 34, ff: 125 }],
    kapi: { x: -41, z: 52, r: 3.6, a: PI, on: 4, sabit: 1, yer: 'ani19k', en: 'The memory box', yazi: 'Kutuya gir', yaz: 5.6, donus: ['Back to today', 'Bugüne döndün'], kapali: ['The box is locked', 'Kutu kilitli. Önce büyükanne ile konuş'], nerede: 'Bahçenin arkasındaki büyük eski kutudan ya da haritadan git.', post: [[0, 0, 2.8, 1]] },
    yerler: { akap19: ['The edge of the photo', 0, -41, PI], okul19y: ['The old school', -22, -12, PI / 2], sokak19: ['The broken road', 6, 14, PI], fener19y: ['The lighthouse', 26, 18, -PI / 2] },
    harita: { akap19: [0, -6], okul19y: [-18, -4], sokak19: [-6, 12], fener19y: [16, 4] },
    env: [['tree', 0, 14]],
  } },
  nerede: { ani19k: 'bahçenin arkasındaki büyük eski kutunun yanında', okul19y: 'anılar kasabasındaki eski okulda', sokak19: 'anılar kasabasındaki yarım kalmış yolda', fener19y: 'anılar kasabasındaki deniz fenerinde' },
  ik: { foto19: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.600"/>', kagit19: '<path d="M4 4h16v16H4zM7 7h10v8H7z"/>', tren19: '<path d="M3 6h18v10H3zM6 9h4v3H6zM14 9h4v3h-4zM6 19h.01M18 19h.01"/>' },
  sarki: [['anilar', 'Anılar', 'Yalnız bir piyano ve eski bir müzik kutusu']], sarkiYer: { ani19: 'anilar' },
  sand: [[1174, 10226], [1228, 10172]],
  rozet: [['ani19', 'Anı koruyucusu', '19. bölümü tamamla', K => K.gorev.fener19], ['album19', 'Albüm dolu', 'Kasabadaki 12 eski anının fotoğrafını çek', K => Object.keys(K.ani19 || {}).length >= 12], ['hazine16', 'Altın hazine', '57 sandık bul', K => Object.keys(K.sandik).length >= 57]],
  toyun: [['banyo19', 'kagit19', 'Karanlık oda', 'Beyaz kâğıtları suya koy, resimler çıksın', 'banyo19'], ['tren19', 'tren19', 'Pencereler', 'Geçen trende doğru resmi durdur', 'tren19']],
  yeni3: { banyo19: ['ani19k', 'gma'], tren19: ['gar', 'garsef'] },
  kisi: [
    ['mary', 'okul19y', 'banyo19', 'I\'ve been collecting your old words.', 'Eski kelimelerini topluyorum.', 'They are on white paper. Can you make them appear?', 'Beyaz kâğıtların üstündeler. Onları ortaya çıkarır mısın?', 'Every picture is back!', 'Bütün resimler geri geldi!'],
    ['henry', 'sokak19', 'tren19', 'The old train has come back.', 'Eski tren geri geldi.', 'Your words are in the windows. Stop the right one!', 'Kelimelerin pencerelerde. Doğru olanı durdur!', 'What a good eye!', 'Ne keskin göz!'],
    ['levon', 'saat18', 'ip18', '(whispering) Some words have lost their pictures.', '(fısıldayarak) Bazı kelimeler resimlerini kaybetti.', 'Join them with light, please.', 'Onları ışıkla birleştir lütfen.', 'Every word is home now.', 'Artık her kelime evinde.'],
    ['nilo', 'meydan18', 'dusus18', '(whispering) Do you want to fall again?', '(fısıldayarak) Yine düşmek ister misin?', 'Catch the right picture on the way!', 'Yolda doğru resmi yakala!', 'You fall better than me!', 'Benden iyi düşüyorsun!'],
  ],
  sapka: [['fotosapka19', 'Gazeteci şapkası', 260], ['cicek19', 'Kuru çiçek tacı', 250]], arac: [['*klasik19', '1965 klasik araba', 1300]],
  wear: {
    fotosapka19: b => { b.cyl(0, .06, 0, .3, .03, '#8a6a4a', 24).cyl(0, .08, 0, .19, .17, '#8a6a4a', 20, .9).cyl(0, .085, 0, .198, .05, '#3a2a1e', 20).box(.17, .1, .08, .1, .12, .02, '#ffffff', .9, 0); },
    cicek19: b => { b.add(G.tor(.1), 0, .06, 0, .17, .175, .22, '#8a7a4a', 0, PI / 2); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; b.sph(Math.sin(a) * .175, .085, Math.cos(a) * .18, .05, .04, .05, ['#e8b8a0', '#f4dcb0', '#c88a7a'][i % 3], 7, 5); } },
  },
  giysi: [['g_hirka19', 'ceket', 'old brown jacket', 'eski kahverengi ceket', 330, { c: '#8a6242', yaka: '#e8d8b8' }], ['g_kareli19', 'ust', 'cream shirt', 'krem gömlek', 150, { c: '#f4e8cc' }], ['g_ayak19', 'ayak', 'brown shoes', 'kahverengi ayakkabı', 160, { c: '#6a4428' }]],
  esyaYap: {
    gramofon19: b => { b.box(0, 0, 0, .8, .5, .7, '#7a4a28').box(0, .5, 0, .86, .06, .76, '#a8703c').cyl(0, .56, 0, .3, .04, '#22262e', 22).cyl(0, .6, 0, .09, .01, '#e2574a', 12).cyl(.3, .56, -.24, .035, .5, '#d8a83a', 7).add(G.cyl(18, .25), .18, 1.25, -.1, .5, .7, .5, '#ffcf5a', .5, -2.3); },
    ayna19: b => { b.box(0, 0, 0, .7, .08, .5, '#7a4a28').box(0, .08, -.1, .1, .5, .1, '#7a4a28').add(G.tor(.1), 0, 1.15, 0, .52, .7, .5, '#d8a83a').sph(0, 1.15, 0, .48, .66, .03, '#e8f4ff', 20, 14); },
  },
  esya: [['gramofon19', '*gramofon19', 'gramophone', 'gramofon', 320, -3.4, 5.6, 0, 1, 0, .5, .5], ['ayna19', '*ayna19', 'old mirror', 'eski ayna', 210, 6.8, 9.7, PI, 1, 0, .4, .4]],
  kadro: {
    mary: { m: 'woman-b', s: .94, skin: '#e8cda8', hair: '#6a4a30', brow: '#5a3e28', c: { White: '#e8d8b8', Grey: '#9a7a58', Hair_Blond: '#6a4a30', Hair_Brown: '#5a3e28', Orange: '#c8a878' }, w: ['kurdele'], ad: 'Mary' },
    henry: { m: 'casual-man', s: .98, skin: '#e0c09a', hair: '#4a3626', c: { Red_Dark: '#f0e4cc', LightBlue: '#6a5a48', LightBrown: '#a8865e', White: '#f0e4cc' }, w: ['kasket'], ad: 'Henry' },
  },
  ani: [{ id: 'fener19', x: -34, z: 50, gizle: () => false, kur: b => { const X = -34, Z = 50; b.box(X - 1.1, 0, Z, .12, 1.9, .12, '#7a4a28').box(X + 1.1, 0, Z, .12, 1.9, .12, '#7a4a28').box(X, 1.1, Z, 2.1, 1.3, .08, '#fff8e8', 0, 0).box(X, 1.24, Z + .05, 1.8, 1, .02, '#d8b888', 0, 0); for (const [x, c, c2] of [[-.36, '#6a4a30', '#c88a7a'], [.36, '#4a3626', '#6a8aa8']]) b.cone(X + x, 1.26, Z + .08, .24, .55, c2, 10).sph(X + x, 1.86, Z + .1, .17, .18, .1, '#f0cda8', 10, 7).sph(X + x, 1.94, Z + .08, .18, .14, .1, c, 9, 6); } }],
  sahne(y, K1) { if (K1.banyo19) y('gma', 'ani19k', 2, 2); if (K1.okul19) y('mary', 'okul19y', 2, 0); if (K1.yol19) y('henry', 'sokak19', 2, 2); },
};
void TAU;
