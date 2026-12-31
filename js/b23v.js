// 23. bölümün bilgileri: Dünya Turu, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 23,
  bolge: { dunya23: {
    n: 23, ad: 'Dünya Turu', E: 50, R: 120, mini: '#e8d8a8', duvar: '#8ac8a0', acik: 'kapi23', cikYazi: 'Kasabaya dön', hosgeldin: ['Around the World', 'Dünya Turu. Beş ülke tek meydanda'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, z); return d < 47 ? 0 : Math.pow((d - 47) * .9, 1.3) * (1 + Math.sin(a * 7) * .3); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? y > 9 ? '#a8d4a8' : '#8ac078' : '#e8d8a8'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['dunsky23', { top: '#3a8ae0', bot: '#ffe8c8', fog: '#f0dcc0', sun: '#fff0cc', si: 2.1, amb: '#fff4e4', gr: '#c8b890', ai: 1.55, el: .8, az: .7, night: 0, fn: 55, ff: 160 }],
    kapi: { x: 18, z: -75, r: 3.4, a: 0, on: 3.6, sabit: 1, yer: 'dunya23k', en: 'The giant suitcase', yazi: 'Bavulun içine gir', yaz: 6, donus: ['Home again', 'Yeniden evdesin'], kapali: ['The suitcase is locked', 'Bavul kilitli. Önce Atlas ile konuş'], nerede: 'Kasaba garının yanındaki dev bavuldan ya da haritadan git.', post: [[0, -.6, 2.4, 4]] },
    yerler: { bavk23: ['The suitcase', 0, -41, PI], meydan23: ['World square', 5, -14, PI], gumruk23y: ['Customs', -25, 6, PI / 2], liman23y: ['The harbour', 24, 6, -PI / 2], pist23: ['The airfield', 0, 24, PI] },
    harita: { bavk23: [0, -6], meydan23: [18, 0], gumruk23y: [-18, 2], liman23y: [18, 2], pist23: [0, 14] },
    env: [['tree', -14, -30]],
  } },
  nerede: { dunya23k: 'kasaba garının yanındaki dev bavulda', meydan23: 'dünya meydanında', gumruk23y: 'gümrükte', liman23y: 'limanda', pist23: 'uçak pistinde' },
  ik: { gecit23: '<ellipse cx="7" cy="12" rx="4" ry="8"/><ellipse cx="17" cy="12" rx="4" ry="8"/><path d="M10.500 12h4M13 10l2 2-2 2"/>', bavul23: '<path d="M4 8h16v12H4zM9 8V5h6v3M4 13h16M8 13v2M16 13v2"/>', damga23: '<path d="M7 21h10M8 18h8v-3l-2-2V8a2 2 0 1 0-4 0v5l-2 2z"/>' },
  sarki: [['dunyatur', 'Dünya Turu', 'Yola çıkan neşeli bir akordeon']], sarkiYer: { dunya23: 'dunyatur' },
  sand: [[1168, 12620], [1232, 12580]],
  rozet: [['dunya23', 'Dünya gezgini', '23. bölümü tamamla', K => K.gorev.son23], ['bavul23', 'Kayıp eşya memuru', 'Kasabadaki 12 kayıp bavulu bul', K => Object.keys(K.bavul23 || {}).length >= 12], ['hazine20', 'Gezgin hazinesi', '69 sandık bul', K => Object.keys(K.sandik).length >= 69]],
  toyun: [['bant23', 'bavul23', 'Bavul bandı', 'Doğru resimli bavulu banttan al', 'gumruk23'], ['posta23', 'gecit23', 'Kapıdan postaya', 'Paketi doğru resimli kapıdan geçir', 'kapi23']],
  yeni3: { bant23: ['gumruk23y', 'bagci'], posta23: ['meydan23', 'atlas'] },
  kisi: [
    ['atlas', 'meydan23', 'posta23', 'My bag is full of letters with your words on them.', 'Çantam üstünde senin kelimelerin yazan mektuplarla dolu.', 'Send every parcel through the right door!', 'Her paketi doğru kapıdan geçir!', 'Delivered! The world is small, isn\'t it?', 'Teslim edildi! Dünya küçük, değil mi?'],
    ['bagci', 'gumruk23y', 'bant23', 'So many suitcases, and all of them look the same!', 'Bir sürü bavul var ve hepsi birbirine benziyor!', 'Take the one with the right picture before it goes away!', 'Doğru resimli olanı gitmeden al!', 'Everything is in order. You may go.', 'Her şey yolunda. Geçebilirsin.'],
    ['mittens', 'kasa22', 'kasa22', 'Psst! This safe is full of your words.', 'Pişt! Bu kasa senin kelimelerinle dolu.', 'Turn the wheel, and stop at the right picture!', 'Çarkı çevir ve doğru resimde dur!', 'Click! I didn\'t hear a thing. Purrfect.', 'Tık! Hiçbir şey duymadım. Mükemmel.'],
    ['gilda', 'fab22', 'heykel22', 'The little robots are running away with the pictures!', 'Küçük robotlar resimlerle kaçıyor!', 'Touch the right one, and turn it to gold!', 'Doğru olana dokun ve onu altına çevir!', 'What quality! What an effort!', 'Ne kalite! Ne çaba!'],
  ],
  sapka: [['kasif23', 'Kaşif şapkası', 260], ['pilot23', 'Pilot başlığı', 340]], arac: [['*sepetli23', 'Sepetli motosiklet', 1500]],
  wear: {
    kasif23: b => { b.cyl(0, .02, 0, .3, .025, '#c8a868', 22).add(G.sph(16, 10), 0, .06, 0, .175, .15, .19, '#d8b878').cyl(0, .04, 0, .178, .04, '#6a4a2a', 18).sph(0, .2, 0, .03, .02, .03, '#c8a868', 7, 5); },
    pilot23: b => { b.add(G.sph(16, 11), 0, .03, -.01, .19, .19, .2, '#7a4a2a'); for (const s of [-1, 1]) b.sph(s * .17, -.08, 0, .05, .1, .07, '#7a4a2a', 9, 7).add(G.tor(.16), s * .075, .12, .16, .06, .06, .08, '#c8ccd8', -.35).sph(s * .075, .12, .165, .05, .05, .02, '#8ad8ff', 9, 7); b.box(0, .1, .13, .34, .03, .05, '#4a2e1a', 0, 0); },
  },
  giysi: [['g_trenc23', 'ceket', 'green trench coat', 'yeşil trençkot', 420, { c: '#4a7a5a', yaka: '#c8b890' }], ['g_gezgin23', 'ust', 'striped traveller top', 'çizgili gezgin tişörtü', 170, { c: '#f4f4f0', cizgi: '#2f6fc8' }], ['g_yol23', 'ayak', 'walking boots', 'yürüyüş botu', 180, { c: '#8a5a34' }]],
  esyaYap: {
    kure23: b => { b.cyl(0, 0, 0, .34, .08, '#6a4a34', 18).cyl(0, .08, 0, .05, .3, '#c8963a', 9).add(G.tor(.05), 0, .84, 0, .5, .5, .8, '#c8963a', .4).sph(0, .84, 0, .42, .42, .42, '#4aa8e8', 22, 15); for (const [a, e, r] of [[0, .3, .2], [1.2, -.2, .18], [2.6, .4, .22], [4, 0, .2], [5.2, -.4, .16]]) b.sph(Math.sin(a) * Math.cos(e) * .3, .84 + Math.sin(e) * .3, Math.cos(a) * Math.cos(e) * .3, r * .8, r * .7, r * .8, '#6ac070', 9, 7); },
    bavul23e: b => { for (const [y, w, c, d] of [[0, 1, '#a8583a', '#e0b070'], [.36, .84, '#3a7a8a', '#d8c890'], [.68, .66, '#c89a3a', '#6a4a2a']]) { b.box(0, y, 0, w, .33, .56, c); for (const s of [-1, 1]) b.box(s * w * .3, y - .002, 0, .07, .338, .574, d, 0, 0); } b.add(G.tor(.16, PI), 0, 1.01, 0, .1, .08, .1, '#6a4a2a').sph(-.2, .52, .285, .07, .07, .01, '#ffffff', 9, 6).sph(.24, .16, .285, .08, .08, .01, '#ffcf2e', 9, 6); },
  },
  esya: [['kure23', '*kure23', 'world globe', 'dünya küresi', 290, 5.4, 9.8, 0, 1, 0, .4, .4], ['bavul23e', '*bavul23e', 'old suitcases', 'eski bavullar', 260, -7.2, 9.9, PI, 1, 0, .5, .4]],
  kadro: {
    atlas: { m: 'farmer-man', s: .98, skin: '#c98f62', hair: '#f0f0f0', brow: '#e4e4e4', c: { LightBlue: '#2f5a9a', Red: '#e8762a', Beige: '#c8a868', 'Head/Beige': '#c8a868' }, w: ['kasif23', 'biyik'], ad: 'Atlas' },
    bagci: { m: 'worker-man', skin: '#a86a48', hair: '#1c1410', c: { Worker_Vest: '#2a4a7a', Worker_Yellow: '#2a4a7a', 'Head/Worker_Yellow': '#2a4a7a', LightBrown: '#e8ecf4' }, w: ['polis', 'biyik'], ad: 'Officer Bagsy' },
    echo: { m: 'suit-woman', s: 1.06, skin: '#f0c8a4', hair: '#e8e0f8', brow: '#c8b8e0', c: { Black: '#3f7a56', White: '#f4ecd8', Hair_Blond: '#d8ccf0', Hair_Brown: '#c0b0e0', 'Feet/Black': '#2a4a3a' }, w: ['fotr22', 'gunes'], ad: 'Echo' },
  },
  ani: [{ id: 'son23', x: 1190, z: 12586, gizle: () => false, kur: b => { const X = 1190, Y = -400, Z = 12586; b.cyl(X, Y, Z, .9, .7, '#c8b890', 18); for (const [y, a, c] of [[1.9, .3, '#e2574a'], [1.5, -.6, '#4a9ae0'], [1.1, 1.1, '#4fae52']]) b.add(G.box(), X, Y + y, Z, 1.3, .28, .08, c, a); b.cyl(X, Y + .7, Z, .06, 1.7, '#8a5a34', 7); } }],
  sahne(y, K1) { if (K1.kapi23) y('atlas', 'meydan23', 2, 0); if (K1.bilet23) y('bagci', 'gumruk23y', 2, 0); },
};
void TAU;
