// 65. bölümün bilgileri: Masa Oyunu Krallığı, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(65, {
  key: 'masa65g', ad: 'Masa Oyunu Krallığı', mini: '#c8a878', hos: ['The Board Game Kingdom', 'Sıra kimde? Yüz yıldır kimse bilmiyor'],
  id: ['tahta65', 'arsiv65', 'zar65', 'kart65', 'saat65', 'son65'], yen: ['The big board', 'The archive of rules', 'Dice Mountain', 'The card castle', 'The chess clock', 'The last square'], ner: ['büyük tahtada', 'kurallar arşivinde', 'zar dağında', 'kart şatosunda', 'satranç saatinin yanında', 'son karede'],
  y: arazi.duz(-4, 4), renk: boya('#c8a878', '#a87a4a', '#8a5a34', 52), sky: { top: '#4a7ac8', bot: '#ffe8c8', fog: '#f0dcc0', sun: '#fff0d0', si: 2.6, amb: '#fff6e8', gr: '#b89868', ai: 2, night: 0 },
  kapi: [64, -86], ken: 'The chess king\'s door', kyazi: 'Oyuna gir', donus: ['Checkmate! Welcome home', 'Kasabadasın. Cebinde bir piyon buldun, göz kırptı'], kapali: ['It isn\'t your turn', 'Kapı kapalı. Önce büyük tahtada piyon Pim ile konuş'], knere: 'Kasabanın güneydoğusundaki şah kapısından', env: [['bird', 0, .7]],
  ik: { tb65: '<path d="M6 18L17 7l2.500 2.500L8.500 20.500H6z"/><path d="M4 9a5 5 0 1 1 7 4.500" stroke-dasharray="2 2"/>', py65: '<circle cx="12" cy="6" r="3"/><path d="M9 10h6M10 10c0 4-1.500 6-3 8h10c-1.500-2-3-4-3-8M6 21h12"/>' },
  sarki: [['masaoyunu', 'Yüz Yıllık Hamle', 'Zıplayan, tıkırdayan bir oyun havası']],
  rozet: [['son65', 'Sıra sende!', '65. bölümü tamamla, oyun yeniden başlasın', K => K.gorev.son65], ['tebesir65', 'Daire ustası', 'Tebeşirle 12 kaçak piyon yakala', K => Object.keys(K.tebesir65 || {}).length >= 12]],
  toyun: [['daire65', 'tb65', 'Daire içine al', 'Doğru resmin çevresine tebeşirle daire çiz', 'tahta65'], ['gecit65', 'py65', 'Doğru kapıdan geç', 'Gelen duvarda doğru resmin kapısından geç', 'arsiv65']],
  yeni3: { daire65: ['tahta65y', 'pim65'], gecit65: ['kart65y', 'margo65'] },
  kisi: [
    ['pim65', 'tahta65y', 'daire65', 'I took a step back yesterday. Backwards! Nothing happened. I did it again. I am unstoppable.', 'Dün bir adım geri attım. Geri! Hiçbir şey olmadı. Bir daha yaptım. Beni kimse durduramaz.', 'Draw a circle around the right picture!', 'Doğru resmin çevresine daire çiz!', 'A perfect circle!', 'Kusursuz bir daire!'],
    ['margo65', 'kart65y', 'gecit65', 'I have lost nineteen games this week. Nineteen! I am getting worse and worse, and I am so happy.', 'Bu hafta on dokuz oyun kaybettim. On dokuz! Gittikçe kötüleşiyorum ve çok mutluyum.', 'Run through the door with the right picture!', 'Doğru resmin kapısından koşarak geç!', 'Brilliant move!', 'Parlak bir hamle!'],
    ['odile64', 'buro64y', 'yuksel64', 'They lost a white bishop here in 1911. I have it in my drawer. I am waiting for somebody to ask.', 'Burada 1911\'de beyaz bir fil kaybolmuş. Çekmecemde duruyor. Birinin sormasını bekliyorum.', 'Ride the wind up to the right picture!', 'Rüzgara bin, doğru resme yüksel!', 'Found! Next, please.', 'Bulundu! Sıradaki lütfen.'],
    ['fitz64', 'vadi64y', 'in64', 'I play chess with my sister now. She says that I cheat. I say that I am early.', 'Artık ablamla satranç oynuyorum. Hile yaptığımı söylüyor. Ben de erken geldim diyorum.', 'Glide from the tower, and land on the right picture!', 'Kuleden süzül ve doğru resmin üstüne in!', 'What a landing!', 'Ne iniş ama!'],
  ],
  sapka: [['tac65', 'Cam taç', 950], ['zar65s', 'Zar şapka', 560]], arac: [['*zar65', 'Zar araba', 5800]],
  wear: {
    tac65: b => { b.add(G.tor(.14), 0, .12, 0, .36, .36, .8, '#a8e0f8', 0, PI / 2).cyl(0, .1, 0, .35, .18, '#c8f0ff', 24, 1.06); for (let i = 0; i < 8; i++) { const a = i * .785; b.add(G.cone(4), Math.sin(a) * .36, .42, Math.cos(a) * .36, .09, .3, .05, '#c8f0ff', a).sph(Math.sin(a) * .36, .6, Math.cos(a) * .36, .05, .05, .05, i % 2 ? '#ff6a9a' : '#ffcf2e', 8, 6); } },
    zar65s: b => { b.box(0, .1, 0, .6, .6, .6, '#fffaf0', .3, 0); const P = (u, v, c) => b.sph(Math.sin(.3) * .31 + Math.cos(.3) * u, .4 + v, Math.cos(.3) * .31 - Math.sin(.3) * u, .055, .055, .03, c, 9, 7); for (const [u, v] of [[-.16, .16], [.16, -.16], [0, 0], [.16, .16], [-.16, -.16]]) P(u, v, '#22304a'); b.sph(0, .71, 0, .09, .03, .09, '#e8483a', 12, 7).add(G.tor(.16), 0, .08, 0, .37, .37, .5, '#e8483a', 0, PI / 2); },
  },
  giysi: [['g_kralice65', 'ceket', 'royal red coat', 'kraliyet kırmızısı palto', 780, { c: '#a8283a', yaka: '#ffcf2e' }], ['g_65', 'ust', 'chess player T-shirt', 'satranççı tişörtü', 310, { c: '#2a3048' }], ['g_zar65', 'ayak', 'dice sneakers', 'zarlı spor ayakkabı', 340, { c: '#fffaf0' }]],
  esyaYap: {
    satranc65: b => { b.cyl(0, 0, 0, .34, .06, '#5a3a24', 18).cyl(0, .06, 0, .07, .6, '#8a5a34', 10).box(0, .66, 0, .96, .07, .96, '#8a5a34', 0, 0); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) b.box(-.35 + i * .1, .73, -.35 + j * .1, .1, .01, .1, (i + j) % 2 ? '#3a2a20' : '#f4e8d0', 0, 0); for (const [x, z, h, c] of [[-.35, -.35, .16, '#fffaf0'], [-.15, -.25, .1, '#fffaf0'], [.05, -.35, .2, '#fffaf0'], [.25, .25, .1, '#22304a'], [.35, .35, .18, '#22304a'], [-.05, .15, .1, '#22304a']]) b.cyl(x, .74, z, .035, h, c, 10, .6).sph(x, .76 + h, z, .03, .03, .03, c, 8, 6); },
    puf65: b => { b.box(0, .04, 0, .7, .66, .7, '#e8483a', 0, 0); const P = (x, y, z) => b.sph(x, y, z, .06, .06, .06, '#fffaf0', 9, 7); for (const [u, v] of [[-.18, .18], [.18, .18], [-.18, -.18], [.18, -.18], [0, 0]]) P(u, .37 + v, .34); P(0, .7, 0); for (const [u, v] of [[-.18, .18], [.18, -.18]]) { P(.34, .37 + v, u); P(-.34, .37 + v, u); } },
  },
  esya: [['satranc65', '*satranc65', 'chess table', 'satranç masası', 560, 78, 14, 0, 1, 0, .6, .6], ['puf65', '*puf65', 'dice seat', 'zar puf', 380, 81, 14, 0, 1, 0, .5, .5]],
  kadro: {
    pim65: { m: 'casual-man', s: .74, skin: '#f0d0b0', hair: '#fffaf0', brow: '#c8b8a0', c: { Red_Dark: '#fffaf0', LightBlue: '#e8dcc8', LightBrown: '#d8c8a8', White: '#fffaf0' }, w: [], ad: 'Pim' },
    margo65: { m: 'suit-woman', s: 1.06, skin: '#e8c0a0', hair: '#2a2030', c: { Black: '#a8283a', White: '#ffe8a0', Grey: '#8a1e30', DarkGrey: '#6a1424' }, w: ['tac65'], ad: 'Margo' },
  },
  sahne(y, K1) { if (K1.son65) { y('pim65', 'son65y', 2.4, 1); } },
});
