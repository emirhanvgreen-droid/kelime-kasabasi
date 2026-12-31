// 22. bölümün bilgileri: Altın Kule, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 22,
  bolge: { kule22: {
    n: 22, ad: 'Altın Kule', E: 50, R: 120, mini: '#2a2440', duvar: '#141226', acik: 'ofis22', cikYazi: 'Şehre dön', hosgeldin: ['The Golden Tower', 'Altın Kule. Burada her şey parlıyor, ama her şey altın değil'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.max(Math.abs(x), Math.abs(z)); return d < 47 ? 0 : Math.pow((d - 47) * .9, 1.3); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? '#1a1830' : '#2a2646'); c.offsetHSL(0, 0, (r - .5) * .02); },
    sky: ['kulsky22', { top: '#0c1030', bot: '#6a4a7a', fog: '#3a2f58', sun: '#ffe0a0', si: 1.8, amb: '#d4c8ff', gr: '#8a7a90', ai: 2.3, el: .85, az: .5, night: .75, fn: 50, ff: 150 }],
    kapi: { x: 74, z: -262, r: 3.6, a: PI, on: 4, sabit: 1, yer: 'altin22k', en: 'The golden lift', yazi: 'Altın asansöre bin', yaz: 6.4, donus: ['Back to the street', 'Sokağa döndün'], kapali: ['The lift is locked', 'Asansör kilitli. Önce Mittens ile konuş'], nerede: 'Büyük Şehir\'de, mağazanın yanındaki altın asansörden ya da haritadan git.', post: [[0, -.4, 2.6, 5]] },
    yerler: { akap22: ['The golden lift', 0, -41, PI], plaza22: ['The golden square', 5, -16, PI], fab22: ['The golden workshop', -26, 8, PI / 2], kasa22: ['The bank', 26, 8, -PI / 2], kule22: ['The Golden Tower', 0, 25, PI] },
    harita: { akap22: [0, -6], plaza22: [18, 0], fab22: [-18, 2], kasa22: [18, 2], kule22: [0, 14] },
    env: [['tree', 17, -13]],
  } },
  nerede: { altin22k: 'Büyük Şehir\'de, mağazanın yanındaki altın asansörde', plaza22: 'Altın Kule\'nin meydanında', fab22: 'altın atölyede', kasa22: 'bankanın önünde', kule22: 'Altın Kule\'nin kapısında' },
  ik: { altin22: '<path d="M8 21v-6l-3-4c-.700-1.200.800-2.400 1.800-1.400L9 11.500V5a1.300 1.300 0 0 1 2.600 0v4-5.500a1.300 1.300 0 0 1 2.600 0V9 5a1.300 1.300 0 0 1 2.600 0v9c0 3-1 4.500-2 5.500V21z"/><path d="M20 3l.500 1.500L22 5l-1.500.500L20 7l-.500-1.500L18 5l1.500-.500z"/>', heykel22: '<path d="M7 21h10v-3H7zM9 18v-5l-2-3 1-1 3 2h2l3-2 1 1-2 3v5M12 8a2.200 2.200 0 1 0 0-4.400A2.200 2.200 0 0 0 12 8z"/>', kasa22: '<path d="M4 4h16v15H4zM7 21v-2M17 21v-2M12 8a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 8V6M12 17v-2M8.500 11.500h-2M17.500 11.500h-2"/>' },
  sarki: [['soygun', 'Altın Kule', 'Sessiz adımlar, gizli bir caz']], sarkiYer: { kule22: 'soygun' },
  sand: [[1166, 12022], [1234, 11978]],
  rozet: [['kule22', 'Usta soyguncu', '22. bölümü tamamla', K => K.gorev.son22], ['altin22', 'Altın parmak', 'Kasabadaki 12 solgun heykeli altına çevir', K => Object.keys(K.altin22 || {}).length >= 12], ['hazine19', 'Kule hazinesi', '66 sandık bul', K => Object.keys(K.sandik).length >= 66]],
  toyun: [['kasa22', 'kasa22', 'Kasa kapısı', 'Çarkı çevir, doğru resimde dur', 'soygun22'], ['heykel22', 'altin22', 'Kaçan heykeller', 'Doğru resimli olanı altına çevir', 'altin22']],
  yeni3: { kasa22: ['kasa22', 'mittens'], heykel22: ['fab22', 'gilda'] },
  kisi: [
    ['mittens', 'kasa22', 'kasa22', 'Psst! This safe is full of your words.', 'Pişt! Bu kasa senin kelimelerinle dolu.', 'Turn the wheel, and stop at the right picture!', 'Çarkı çevir ve doğru resimde dur!', 'Click! I didn\'t hear a thing. Purrfect.', 'Tık! Hiçbir şey duymadım. Mükemmel.'],
    ['gilda', 'fab22', 'heykel22', 'The little robots are running away with the pictures!', 'Küçük robotlar resimlerle kaçıyor!', 'Touch the right one, and turn it to gold!', 'Doğru olana dokun ve onu altına çevir!', 'What quality! What an effort!', 'Ne kalite! Ne çaba!'],
    ['orla', 'avlu21', 'kapi21', 'Your words have become doors.', 'Kelimelerin kapıya dönüştü.', 'Look at the right picture, and jump to it!', 'Doğru resme bak ve ona ışınlan!', 'Eyes first, feet later. Perfect!', 'Önce gözler, sonra ayaklar. Kusursuz!'],
    ['flint', 'kutup21', 'rune21', 'Help! The books have escaped again!', 'İmdat! Kitaplar yine kaçtı!', 'Pull the right one down with your wand.', 'Doğru olanı asanla aşağı çek.', 'Got it! It didn\'t even bite you.', 'Yakaladın! Seni ısırmadı bile.'],
  ],
  sapka: [['fotr22', 'Hırsız fötrü', 300], ['altintac22', 'Altın miğfer', 480]], arac: [['*limuzin22', 'Altın limuzin', 1600]],
  wear: {
    fotr22: b => { b.cyl(0, .05, 0, .27, .022, '#2a2636', 22).cyl(0, .06, 0, .158, .13, '#322e42', 18, .84).cyl(0, .065, 0, .163, .035, '#ffcf2e', 18, .98).sph(0, .185, 0, .1, .03, .13, '#2a2636', 10, 6); },
    altintac22: b => { b.add(G.sph(18, 12), 0, .05, 0, .175, .15, .18, '#ffc02e').cyl(0, .01, 0, .2, .03, '#ffe07a', 20).add(G.sph(10, 7), 0, .2, -.02, .035, .1, .17, '#e2352c').box(0, .02, .18, .05, .1, .02, '#ffe07a'); for (const s of [-1, 1]) b.add(G.cone(6), s * .2, .12, 0, .035, .16, .035, '#fff4c0', 0, 0, -s * .7); },
  },
  giysi: [['g_smokin22', 'ceket', 'black tuxedo', 'siyah smokin', 420, { c: '#20202c', yaka: '#ffcf2e' }], ['g_altin22', 'ust', 'golden shirt', 'altın gömlek', 220, { c: '#f0b429' }], ['g_sessiz22', 'ayak', 'quiet shoes', 'sessiz ayakkabı', 170, { c: '#3a3450' }]],
  esyaYap: {
    ordek22: b => { b.cyl(0, 0, 0, .34, .5, '#2a2636', 18).cyl(0, .5, 0, .38, .06, '#ffcf2e', 18).sph(0, .82, 0, .3, .24, .36, '#ffc02e', 16, 11).sph(0, 1.12, .18, .18, .18, .18, '#ffc02e', 14, 10).add(G.cone(6), 0, 1.09, .4, .09, .16, .05, '#ff8a2a', 0, PI / 2).add(G.cone(6), 0, .94, -.38, .1, .2, .08, '#ffc02e', 0, -.9); for (const s of [-1, 1]) b.sph(s * .09, 1.18, .32, .03, .035, .02, '#22262e', 7, 5).sph(s * .27, .84, -.02, .07, .14, .22, '#ffd35a', 9, 6); },
    kasa22e: b => { b.box(0, .08, 0, .9, 1, .74, '#4a5468').box(0, .16, .37, .74, .84, .05, '#6a7690', 0, 0).add(G.cyl(18, 1), -.02, .6, .42, .16, .07, .16, '#ffcf2e', 0, PI / 2); for (let i = 0; i < 3; i++) b.add(G.box(), -.02, .6, .47, .04, .46, .03, '#ffe07a', 0, 0, i * PI / 3); for (const [x, z] of [[-.36, .28], [.36, .28], [-.36, -.28], [.36, -.28]]) b.cyl(x, 0, z, .06, .08, '#2a2e3a', 8); b.box(.32, .5, .42, .05, .22, .05, '#ffcf2e', 0, 0); },
  },
  esya: [['ordek22', '*ordek22', 'golden duck', 'altın ördek', 320, 8.6, 9.7, 0, 1, 0, .4, .4], ['kasa22e', '*kasa22e', 'steel safe', 'çelik kasa', 340, -4.2, 9.9, PI, 1, 0, .5, .4]],
  kadro: {
    mittens: { hayvan: 'kedi22', s: 1, boy: 1.62, ad: 'Mittens', w: [] },
    gilda: { m: 'worker-woman', s: .96, skin: '#c98f62', hair: '#5a2a1a', c: { Worker_Vest: '#8a5a2a', Worker_Yellow: '#ffcf2e', 'Head/Worker_Yellow': '#ffcf2e', White: '#fff2d8' }, w: ['gozluk'], ad: 'Gilda' },
  },
  ani: [{ id: 'son22', x: 1206, z: 12004, gizle: () => false, kur: b => { const X = 1206, Y = -400, Z = 12004; b.cyl(X, Y, Z, 1, .7, '#8a5a34', 18).cyl(X, Y + .7, Z, .16, 1.5, '#7a5230', 8); for (const [x, y, z, r] of [[0, 2.9, 0, 1], [-.6, 2.5, .3, .7], [.6, 2.5, -.2, .7]]) b.sph(X + x, Y + y, Z + z, r, r * .85, r, '#4fae52', 11, 8); for (let i = 0; i < 7; i++) b.sph(X + Math.sin(i * 1.9) * .95, Y + 2.4 + (i % 3) * .4, Z + Math.cos(i * 1.9) * .9, .15, .16, .15, i % 3 ? '#e2352c' : '#ffcf2e', 8, 6); } }],
  sahne(y, K1) { if (K1.altin22) y('gilda', 'fab22', 2, 0); if (K1.ofis22) y('mittens', 'plaza22', 2, 0); },
};
void TAU;
