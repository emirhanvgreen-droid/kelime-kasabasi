// 21. bölümün bilgileri: Bulut Akademisi, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 21,
  bolge: { bulut21: {
    n: 21, ad: 'Bulut Akademisi', E: 50, R: 120, mini: '#e8f0fc', duvar: '#ffffff', acik: 'asa21', cikYazi: 'Kasabaya in', hosgeldin: ['The Cloud Academy', 'Bulut Akademisi. Dersler dokuzda başlar'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, z); return d < 47 ? 0 : Math.pow((d - 47) * .9, 1.3) * (1 + Math.sin(a * 9) * .3); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? '#f4f8ff' : '#d4e0f6'); c.offsetHSL(0, 0, (r - .5) * .02); },
    sky: ['bulsky21', { top: '#2f86e4', bot: '#cfe8ff', fog: '#d4e8fc', sun: '#fff0d0', si: 1.75, amb: '#e4eefc', gr: '#b0c4e4', ai: 1.5, el: .9, az: .6, night: 0, fn: 45, ff: 140 }],
    kapi: { x: -87, z: 46, r: 3.8, a: PI, on: 4, sabit: 1, yer: 'bulut21k', en: 'The open book', yazi: 'Kitaba adım at', yaz: 6, donus: ['Back on the ground', 'Yeniden yerdesin'], kapali: ['The book is closed', 'Kitap kapalı. Önce Flint ile konuş'], nerede: 'Okulun yanındaki dev açık kitaptan ya da haritadan git.', post: [[0, 0, 3, 1]] },
    yerler: { bkap21: ['The cloud gate', 0, -41, PI], avlu21: ['The courtyard', 4, -14, PI], kutup21: ['The flying library', -26, 8, PI / 2], sinif21: ['The exam room', 26, 6, -PI / 2], salon21: ['The great hall', 0, 24, PI] },
    harita: { bkap21: [0, -6], avlu21: [18, 0], kutup21: [-18, 2], sinif21: [18, 2], salon21: [0, 14] },
    env: [['tree', 0, 0]],
  } },
  nerede: { bulut21k: 'okulun yanındaki dev açık kitapta', avlu21: 'Bulut Akademisi\'nin avlusunda', kutup21: 'uçan kütüphanede', sinif21: 'sınav odasında', salon21: 'büyük salonda' },
  ik: { asa21: '<path d="M4 20L15 9M14 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM19 13l.600 1.800L21.400 15.400l-1.800.600L19 17.800l-.600-1.800-1.800-.600 1.800-.600z"/>', kitap21: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13"/>', merd21: '<path d="M3 20h5v-4h4v-4h4V8h5"/>' },
  sarki: [['bulut', 'Bulut Akademisi', 'Işıltılı bir okul valsi']], sarkiYer: { bulut21: 'bulut' },
  sand: [[1168, 11424], [1236, 11384]],
  rozet: [['bulut21', 'Bulut büyücüsü', '21. bölümü tamamla', K => K.gorev.son21], ['halka21', 'Keskin göz', 'Kasabadaki 12 büyü halkasına uzaktan ışınlan', K => Object.keys(K.halka21 || {}).length >= 12], ['hazine18', 'Bulut hazinesi', '63 sandık bul', K => Object.keys(K.sandik).length >= 63]],
  toyun: [['rune21', 'kitap21', 'Uçan kitaplar', 'Doğru resimli kitabı asayla çek', 'kitap21'], ['kapi21', 'merd21', 'Büyülü kapılar', 'Doğru resimli kapıya ışınlan', 'asa21']],
  yeni3: { rune21: ['kutup21', 'flint'], kapi21: ['avlu21', 'orla'] },
  kisi: [
    ['orla', 'avlu21', 'kapi21', 'Your words have become doors.', 'Kelimelerin kapıya dönüştü.', 'Look at the right picture, and jump to it!', 'Doğru resme bak ve ona ışınlan!', 'Eyes first, feet later. Perfect!', 'Önce gözler, sonra ayaklar. Kusursuz!'],
    ['flint', 'kutup21', 'rune21', 'Help! The books have escaped again!', 'İmdat! Kitaplar yine kaçtı!', 'Pull the right one down with your wand.', 'Doğru olanı asanla aşağı çek.', 'Got it! It didn\'t even bite you.', 'Yakaladın! Seni ısırmadı bile.'],
    ['nora', 'giris20', 'rontgen20', 'It is dark again, and your words are hiding.', 'Yine karanlık ve kelimelerin saklanıyor.', 'Take the lamp and find the right picture!', 'Lambayı al ve doğru resmi bul!', 'You have night eyes!', 'Gece gözlerin var!'],
    ['vesper', 'eczane20', 'hap20', 'Giant pills are falling from the shelf!', 'Raftan dev haplar düşüyor!', 'Catch the one with the right picture, please.', 'Doğru resimli olanı yakala lütfen.', 'Correct. As always.', 'Doğru. Her zamanki gibi.'],
  ],
  sapka: [['kep21', 'Mezuniyet kepi', 280], ['bulutsapka21', 'Bulut şapka', 260]], arac: [['*kitap21', 'Uçan kitap', 1450]],
  wear: {
    kep21: b => { b.cyl(0, .03, 0, .175, .1, '#3a4a9a', 20).box(0, .13, 0, .42, .025, .42, '#3a4a9a', .4, 0).cyl(0, .15, 0, .02, .02, '#ffcf2e', 8).cyl(.2, .02, .12, .008, .13, '#ffcf2e', 5).sph(.2, .02, .12, .022, .035, .022, '#ffcf2e', 6, 5); },
    bulutsapka21: b => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; b.sph(Math.sin(a) * .13, .08, Math.cos(a) * .13, .09, .075, .09, '#ffffff', 9, 7); } b.sph(0, .15, 0, .14, .1, .14, '#f4f9ff', 10, 8); for (let i = 0; i < 3; i++) b.sph(-.08 + i * .08, -.02 - (i % 2) * .03, .2, .012, .022, .012, '#4fb0f0', 5, 4); },
  },
  giysi: [['g_cubbe21', 'ceket', 'blue school robe', 'mavi okul cübbesi', 390, { c: '#3a4a9a', yaka: '#ffcf2e' }], ['g_yildiz21', 'ust', 'sky shirt', 'gök gömleği', 150, { c: '#a8d8ff' }], ['g_bulut21', 'ayak', 'cloud boots', 'bulut bot', 170, { c: '#f4f9ff' }]],
  esyaYap: {
    kure21: b => { b.cyl(0, 0, 0, .36, .1, '#5a3a7a', 18).cyl(0, .1, 0, .12, .5, '#8a6ab0', 12, .7).add(G.tor(.05), 0, 1.06, 0, .5, .5, .6, '#ffcf5a', .3, .3).add(G.tor(.05), 0, 1.06, 0, .44, .44, .6, '#ffcf5a', 1.4, .1).sph(0, 1.06, 0, .3, .3, .3, '#5ab0f0', 18, 13).sph(.1, 1.16, .2, .12, .1, .1, '#6ad08a', 8, 6); },
    asalik21: b => { b.box(0, 0, 0, .9, .7, .5, '#6a4a34').box(0, .7, 0, 1, .06, .6, '#8a6a4a'); for (let i = 0; i < 5; i++) b.add(G.cyl(7, .5), -.34 + i * .17, 1.04, 0, .035, .66, .035, ['#8a5a34', '#22262e', '#c8b08a', '#7a4a9a', '#4a7a5a'][i], 0, 0, (i - 2) * .12).sph(-.34 + i * .17 - (i - 2) * .04, 1.38, 0, .05, .05, .05, ['#ffcf2e', '#4fd0ff', '#ff6a8a', '#8af08a', '#ffffff'][i], 8, 6); },
  },
  esya: [['kure21', '*kure21', 'magic globe', 'büyülü küre', 280, 11.4, 9.7, 0, 1, 0, .4, .4], ['asalik21', '*asalik21', 'wand rack', 'asa dolabı', 300, -1.2, 9.9, PI, 1, 0, .5, .3]],
  kadro: {
    orla: { m: 'suit-woman', s: 1, skin: '#a86a48', hair: '#e8ecf8', brow: '#c8ccd8', c: { Black: '#4a5ac8', White: '#ffe9a0', Hair_Blond: '#e8ecf8', Hair_Brown: '#d0d6e8', 'Feet/Black': '#2a3a8a' }, w: ['yildiztac'], ad: 'Professor Orla' },
    flint: { m: 'hoodie-man', s: .82, head: 1.12, skin: '#f0c8a0', hair: '#c8502a', brow: '#a8401f', c: { Purple: '#3a4a9a', LightBlue: '#4a5a7a', 'Feet/Purple': '#6a4a34', White: '#ffcf2e' }, w: ['gozluk'], ad: 'Flint' },
    goldman: { m: 'casual-man', s: 1.06, skin: '#f0cda8', hair: '#d8a83a', brow: '#b88a2a', c: { Red_Dark: '#ffe9a0', LightBlue: '#c8962a', LightBrown: '#e8b83a', White: '#ffffff' }, w: ['silindir', 'biyik'], ad: 'Mr Goldman' },
  },
  ani: [{ id: 'son21', x: 1200, z: 11432, gizle: () => false, kur: b => { const X = 1200, Y = -400, Z = 11432; b.cyl(X, Y, Z, 1.1, .8, '#ffffff', 20).add(G.cone(6), X - .1, Y + 1.7, Z, .6, 1.7, .5, '#6ad8ff').add(G.cone(6), X - .1, Y + 1.1, Z, .6, -.8, .5, '#a8ecff'); } }],
  sahne(y, K1) { if (K1.asa21) y('orla', 'avlu21', 2, 0); if (K1.yaratik21) y('flint', 'kutup21', 2, 0); },
};
void TAU;
