// 14. bölümün bilgileri: Beyaz Ülke, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 14,
  bolge: { beyaz14: {
    n: 14, ad: 'Beyaz Ülke', E: 52, R: 125, mini: '#eef1f8', duvar: '#c8d0e0', acik: 'yuz14', cikYazi: 'Kasabaya dön', hosgeldin: ['Welcome to the White Land...', 'Beyaz Ülke\'ye hoş geldin...'], cikis: [0, -46], gel: [0, -38, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 49 ? 0 : -Math.pow((d - 49) * .8, 1.6); },
    renk(c, x, z, y, e, r) { c.set('#f6f8fd'); c.offsetHSL(0, 0, (r - .5) * .012); },
    sky: ['beyazsky', { top: '#dfe7f6', bot: '#ffffff', fog: '#f4f7fd', sun: '#ffffff', si: 1.5, amb: '#ffffff', gr: '#dfe5f2', ai: 1.75, el: .9, az: .6, night: 0, fn: 40, ff: 170 }],
    kapi: { x: 16, z: 92, r: 4, a: PI, on: 3.4, yer: 'delik14', en: 'The white door', yazi: 'Beyaz kapıdan geç', yaz: 7.2, donus: ['Back to the town', 'Kasabaya döndün'], kapali: ['The door has no handle', 'Kapının kolu yok, önce Pixel ile konuş'], nerede: 'Kasabanın arkasındaki beyaz kapıdan ya da haritadan git.', post: [[-2.3, 0, .5, 6], [2.3, 0, .5, 6]] },
    yerler: { bkap14: ['The way home', 0, -42, PI], beyaz14: ['The White Land', 5, -28, PI], kapilar14: ['The broken doors', -25, -8, PI / 2], tepe14: ['The sandwich hill', 24, -10, -PI / 2], tarla14: ['The stolen garden', 25, 18, -PI / 2], sokak14: ['The new street', -24, 18, PI / 2], kuyu14: ['The white well', 0, 24, PI] },
    harita: { bkap14: [0, -6], beyaz14: [22, -2], kapilar14: [-20, 0], tepe14: [22, 0], tarla14: [20, 4], sokak14: [-20, 4], kuyu14: [0, 14] },
    env: [['gate', -31, -8], ['fence', 32, 18], ['yard', -31, 24]],
  } },
  nerede: { delik14: 'kasabanın arkasındaki beyaz kapıda', beyaz14: 'Beyaz Ülke\'nin girişinde', kapilar14: 'Beyaz Ülke\'deki kırık kapılarda', tepe14: 'Beyaz Ülke\'deki sandviç tepesinde', tarla14: 'Beyaz Ülke\'deki sebze bahçesinde', sokak14: 'Beyaz Ülke\'deki yeni sokakta', kuyu14: 'Beyaz Ülke\'deki kuyunun başında' },
  ik: { kopya: '<circle cx="9" cy="6.500" r="3"/><path d="M4 20c0-5 2-7.500 5-7.500s5 2.500 5 7.500zM15 4.200a3 3 0 0 1 0 5M16 13c2.600.6 4 3 4 7"/>', topla14: '<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/>', boya14: '<path d="M12 3c3.500 4.500 6 7.600 6 11a6 6 0 0 1-12 0c0-3.400 2.500-6.500 6-11zM9 14.500a3 3 0 0 0 2.500 2.800"/>', sapan14: '<path d="M12 21v-7M12 14L6 8V4M12 14l6-6V4M6 5c3 5 9 5 12 0"/>' },
  sarki: [['beyaz', 'Beyaz Ülke', 'Umutlu piyano, koro ve yaylılar']], sarkiYer: { beyaz14: 'beyaz' },
  sand: [[1163, 7232], [1238, 7172]],
  rozet: [['adveren', 'Ad veren', '14. bölümü tamamla', K => K.gorev.son14], ['ikizci', 'Kalabalık takım', 'Kopyanla 12 ikiz çemberi aç', K => Object.keys(K.cift14 || {}).length >= 12], ['hazine11', 'Beyaz hazine', '46 sandık bul', K => Object.keys(K.sandik).length >= 46]],
  toyun: [['sapan14', 'sapan14', 'Sapanla avla', 'Doğru resmi taşıyanı sapanla vur', 'sapan14'], ['boya14', 'boya14', 'Gizli resimler', 'Boya at, saklı resmi bul', 'boya14']],
  yeni3: { sapan14: ['tarla14', 'gpa'], boya14: ['beyaz14', 'iris'] },
  kisi: [
    ['gpa', 'tarla14', 'sapan14', 'The little white ones are playing again.', 'Küçük beyazlar yine oyun oynuyor.', 'They want to play with old words.', 'Eski kelimelerle oynamak istiyorlar.', 'They love playing with you!', 'Seninle oynamayı çok seviyorlar!'],
    ['iris', 'beyaz14', 'boya14', 'Some old words are hiding here.', 'Bazı eski kelimeler burada saklanıyor.', 'Take my paint to find them.', 'Onları bulmak için boyamı al.', 'You enjoy painting, don\'t you?', 'Boya yapmaktan hoşlanıyorsun, değil mi?'],
    ['shade', 'gul13', 'duvar13', 'The wall is full of old words tonight.', 'Duvar bu gece eski kelimelerle dolu.', 'Would you like to come in?', 'İçeri gelmek ister misin?', 'I enjoy walking with you.', 'Seninle yürümekten hoşlanıyorum.'],
    ['crane', 'kapi13', 'kimdi13', 'I need to clean the old pictures.', 'Eski resimleri temizlemem gerekiyor.', 'Don\'t forget to turn off the lamps.', 'Lambaları söndürmeyi unutma.', 'You never forget anything!', 'Hiçbir şeyi unutmuyorsun!'],
  ],
  sapka: [['bosluk14', 'Küçük beyaz', 280], ['asci14', 'Altın taç', 300]], arac: [['*sandvic14', 'Sandviç araba', 1000]],
  wear: {
    bosluk14: b => { b.sph(0, .2, 0, .1, .11, .1, '#ffffff', 16, 12).cone(0, .06, 0, .12, .12, '#ffffff', 16); for (const s of [-1, 1]) b.sph(s * .035, .21, .092, .014, .02, .01, '#22242c', 7, 6).sph(s * .055, .18, .085, .014, .009, .008, '#ffb0c0', 6, 5); b.sph(0, .175, .098, .014, .008, .006, '#e2574a', 6, 5); },
    asci14: b => { b.cyl(0, .07, 0, .13, .06, '#ffcf2e', 20); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; b.add(G.cone(4), Math.sin(a) * .12, .17, Math.cos(a) * .12, .03, .1, .02, '#ffcf2e', a).sph(Math.sin(a) * .12, .225, Math.cos(a) * .12, .016, .016, .016, ['#e2352c', '#4fa3ff', '#3bb87a'][i % 3], 6, 5); } },
  },
  giysi: [['g_boya14', 'ust', 'rainbow T-shirt', 'gökkuşağı tişört', 180, { c: '#ff8ac0' }], ['g_beyaz14', 'ceket', 'snow white coat', 'bembeyaz palto', 420, { c: '#f4f7ff', yaka: '#ffcf2e', kalin: 1 }], ['g_ayak14', 'ayak', 'golden trainers', 'altın spor ayakkabı', 220, { c: '#ffcf2e' }], ['g_kanat14', 'sirt', 'white angel wings', 'beyaz melek kanadı', 700, { kanat: '#ffffff' }]],
  esyaYap: {
    sehpa14: b => { for (const s of [-.3, .3]) b.box(s, 0, 0, .07, 1.7, .07, '#a8784a', 0, 0); b.box(0, .5, .03, .9, .06, .12, '#a8784a').box(0, .56, .05, .86, .8, .05, '#ffffff'); const R = ['#e2352c', '#ff9a3a', '#ffcf2e', '#3bb87a', '#4fa3ff', '#8a5cd6']; R.forEach((c, i) => b.box(0, .66 + i * .1, .08, .7, .09, .01, c, 0, 0)); },
    sandvic14: b => { b.cyl(0, 0, 0, .5, .05, '#ffffff', 24); const K = [['#d9a05a', .12, .4], ['#7ed06a', .05, .44], ['#e2352c', .05, .4], ['#ffcf5a', .04, .43], ['#c9566a', .06, .4], ['#d9a05a', .05, .4], ['#7ed06a', .05, .44], ['#8a4a2f', .09, .4], ['#ffcf5a', .04, .43], ['#d9a05a', .1, .4]]; let y = .05; for (const [c, h, r] of K) { b.cyl(0, y, 0, r, h, c, 20); y += h; } b.sph(0, y, 0, .4, .2, .4, '#d9a05a', 18, 10).cyl(0, y, 0, .015, .4, '#8a5a34', 5).sph(0, y + .4, 0, .06, .06, .06, '#3bb87a', 8, 6); },
    ayna14: b => { b.box(0, 0, 0, 1.3, .1, .4, '#ffcf2e').box(0, .1, 0, 1.2, 2, .1, '#ffcf2e').box(0, .2, .06, 1, 1.8, .01, '#e8f4ff'); for (const [x, c] of [[-.28, '#4fa3ff'], [.02, '#ff8ac0'], [.3, '#3bb87a']]) b.sph(x, 1.24, .08, .12, .14, .02, c, 12, 9).sph(x, .82, .08, .16, .28, .02, c, 12, 9); b.sph(0, 2.2, 0, .12, .12, .1, '#e2352c', 10, 8); },
  },
  esya: [['sehpa14', '*sehpa14', 'rainbow painting', 'gökkuşağı resmi', 260, 4.4, 1.6, -2.4, 1, 0, .8, .4], ['sandvic14', '*sandvic14', 'giant sandwich', 'dev sandviç', 240, -1.8, 8.9, 0, 1, 0, .6, .6], ['ayna14', '*ayna14', 'magic mirror', 'sihirli ayna', 420, -6.1, 1.4, PI / 2, 1, 0, .4, 1]],
  kadro: {
    bosluk: { m: 'hoodie-man', s: 1.1, head: 1.3, skin: '#ffffff', hair: '#ffffff', brow: '#ffffff', c: { Purple: '#ffffff', LightBlue: '#f4f7ff', 'Feet/Purple': '#ffffff', White: '#ffffff' }, ad: 'The Blank' },
  },
  ani: [{ id: 'son14', x: 1200, z: 7236, gizle: () => false, kur: b => { b.cyl(1200, -400, 7236, 2.6, .5, '#ffffff', 28).cyl(1200, -399.5, 7236, 2.1, .4, '#ffcf2e', 28).add(G.cyl(30, 1), 1200, -397.5, 7236, 1.5, .24, 1.5, '#ffcf2e', 0, PI / 2).add(G.cyl(30, 1), 1200, -397.5, 7236, 1.2, .3, 1.2, '#ffe27a', 0, PI / 2); } }],
  sahne(y, K1) { if (K1.yuz14) y('coco', 'beyaz14', -4, 0); if (K1.kule14) y('bobo', 'tepe14', 3, 2); if (K1.mahalle14) y('may', 'sokak14', 0, 3); },
};
