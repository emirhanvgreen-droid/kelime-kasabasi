// 10. bölümün bilgileri: Yarış Adası'nın yeri, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 10,
  bolge: { tren10: {
    n: 10, ad: 'Yarış Adası', E: 52, R: 120, mini: '#8fd0f4', duvar: '#c98a5a', acik: 'peron10', cikYazi: 'Uçan trenle dön', hosgeldin: ['Welcome to Race Island!', 'Yarış Adası\'na hoş geldin!'], cikis: [0, -46], gel: [0, -38, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 51 ? 0 : -Math.pow((d - 51) * .9, 1.7); },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); if (d > 51.5) c.set(d > 54 ? '#a8805a' : '#b9926a'); else c.set('#7ec86a'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['yarissky', { top: '#2f8fe6', bot: '#d8f2ff', fog: '#cdeafa', sun: '#fff3d6', si: 2.7, amb: '#dff0ff', gr: '#a9b98a', ai: 1.35, el: 1, az: .7, night: 0, fn: 90, ff: 300 }],
    kapi: { x: -24, z: -76, r: 3, a: 0, on: 3, yer: 'tren0', en: 'The flying station', yazi: 'Uçan trene bin', yaz: 7.4, donus: ['Back to the town', 'Kasabaya döndün'], kapali: ['No flying trains today', 'Uçan tren daha gelmedi, önce yarışa hazırlan'], nerede: 'Kasaba garının yanındaki altın kapıdan ya da haritadan git.', post: [[-2.4, 0, .5, 6], [2.4, 0, .5, 6]] },
    yerler: { tkap10: ['The way home', 0, -42, PI], tren10: ['Race Island', 5, -30, PI], bitis10: ['The stadium', 0, 9, PI], kale10: ['The castle', -30, 12, PI / 2], havuz10: ['The pool', 30, -10, -PI / 2], tiyatro10: ['The theatre', 27, 22, -PI * .75], pusula10y: ['Compass square', 0, -14, PI] },
    harita: { tkap10: [0, -6], tren10: [24, -2], bitis10: [0, 14], kale10: [-22, 2], havuz10: [22, 0], tiyatro10: [22, 8], pusula10y: [-24, 0] },
    env: [['stadium', 0, 26], ['castle', -38, 12], ['pool', 36, -10], ['church', -26, 34], ['mosque', -30, -22]],
  } },
  nerede: { tren0: 'kasaba garının yanındaki altın kapıda', tren10: 'Yarış Adası\'ndaki uçan garda', bitis10: 'yarış stadyumunun önünde', s_university: 'Büyük Şehir\'deki üniversitenin önünde' },
  ik: { kanca: '<path d="M12 3v9M12 12a4 4 0 1 0 4 4M9 6l3-3 3 3M16 16l2.500-1.500"/>', pusula: '<circle cx="12" cy="12" r="8.500"/><path d="M12 6l2.500 6L12 18l-2.500-6zM9.500 12h5"/>', parasut: '<path d="M3 11a9 7.500 0 0 1 18 0zM3 11l9 9 9-9M9 11l3 9 3-9"/>' },
  sarki: [['yaris', 'Büyük Yarış', 'Koşturan davullar ve flüt']], sarkiYer: { tren10: 'yaris' },
  sand: [[1168, 4818], [1236, 4780]],
  rozet: [['yarisci', 'Dünya şampiyonu', '10. bölümü tamamla', K => K.gorev.final10], ['tirmanici', 'Kanca ustası', 'Kancayla 12 yüksek bayrağı topla', K => Object.keys(K.bayrak10 || {}).length >= 12], ['hazine7', 'Ada hazinesi', '38 sandık bul', K => Object.keys(K.sandik).length >= 38]],
  toyun: [['parasut10', 'parasut', 'Gökten yolcu', 'Yolcuyu doğru resmin üstünde bırak', 'parasut10'], ['kule10', 'kanca', 'Kanca kulesi', 'Kancayla doğru resme uç', 'kanca10']],
  yeni3: { parasut10: ['tren10', 'carl'], kule10: ['bitis10', 'zoom'] },
  kisi: [
    ['carl', 'tren10', 'parasut10', 'Some old words want to jump from my train.', 'Bazı eski kelimeler trenimden atlamak istiyor.', 'Drop them on the right pictures!', 'Onları doğru resimlerin üstüne bırak!', 'What a soft landing!', 'Ne yumuşak bir iniş!'],
    ['zoom', 'bitis10', 'kule10', 'A champion needs practice!', 'Bir şampiyonun antrenmana ihtiyacı var!', 'Fly to the old words with your hook.', 'Kancanla eski kelimelere uç.', 'Still the fastest!', 'Hala en hızlısın!'],
    ['vera', 'magaza9', 'raf9', 'I found more old words on the shelves.', 'Raflarda başka eski kelimeler buldum.', 'Pull them with your gloves, please.', 'Onları eldivenlerinle çek lütfen.', 'Thank you, champion!', 'Teşekkürler şampiyon!'],
    ['velvet', 'havuz10', 'hafiza', 'Let\'s play a memory game, my friend.', 'Hadi bir hafıza oyunu oynayalım arkadaşım.', 'Find the pairs before me!', 'Çiftleri benden önce bul!', 'Well done! I like to say that now.', 'Aferin! Artık bunu söylemeyi seviyorum.'],
  ],
  sapka: [['pilot10', 'Yarışçı gözlüğü', 200], ['kupa10', 'Şampiyon tacı', 420]], arac: [['*vroom', 'Yarış arabası', 900]],
  wear: {
    kulaklik10: b => { b.add(G.tor(.1, PI), 0, .04, 0, .142, .142, .12, '#22242c'); for (const q of [-1, 1]) b.add(G.cyl(14, 1), q * .14, .0, 0, .045, .035, .045, '#22242c', 0, 0, PI / 2); b.box(.1, -.075, .11, .012, .012, .11, '#22242c', .5).sph(.075, -.08, .16, .016, .014, .014, '#e2352c', 7, 5); },
    pilot10: b => { b.sph(0, .03, -.01, .137, .13, .145, '#8a4a2a', 16, 11).add(G.tor(.12), 0, .03, 0, .14, .148, .1, '#3a2416', 0, PI / 2 - .3); for (const s of [-1, 1]) b.add(G.cyl(14, 1), s * .05, .075, .128, .042, .03, .042, '#ffcf2e', 0, PI / 2 - .25).add(G.cyl(14, 1), s * .05, .078, .136, .034, .03, .034, '#8fdcf0', 0, PI / 2 - .25).sph(s * .13, -.05, 0, .03, .05, .04, '#8a4a2a', 8, 6); },
    kupa10: b => { b.cyl(0, .08, 0, .118, .05, '#ffcf2e', 20); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; b.add(G.cone(4), Math.sin(a) * .112, .165, Math.cos(a) * .112, .03, .09, .03, '#ffcf2e').sph(Math.sin(a) * .112, .215, Math.cos(a) * .112, .014, .014, .014, i % 2 ? '#e2352c' : '#4fa3ff', 6, 5).sph(Math.sin(a) * .12, .1, Math.cos(a) * .12, .012, .02, .012, i % 2 ? '#4fa3ff' : '#e2352c', 6, 5); } },
  },
  giysi: [['g_yaris10', 'ceket', 'red racing jacket', 'kırmızı yarış ceketi', 430, { c: '#e2352c', yaka: '#ffffff', kalin: 1 }], ['g_sari10', 'ust', 'yellow winner\'s T-shirt', 'sarı şampiyon tişörtü', 130, { c: '#ffcf2e' }], ['g_kosu10', 'ayak', 'white running shoes', 'beyaz koşu ayakkabısı', 140, { c: '#ffffff' }], ['g_kanat10', 'sirt', 'golden rocket wings', 'altın roket kanadı', 560, { kanat: '#ffcf2e', ej: 1 }]],
  esyaYap: {
    kupa: b => { b.box(0, 0, 0, .5, .18, .5, '#3a2f4a').box(0, .18, 0, .4, .1, .4, '#5a4a6a').cyl(0, .28, 0, .06, .22, '#ffcf2e', 12).cyl(0, .5, 0, .15, .42, '#ffcf2e', 20, 1.7).cyl(0, .9, 0, .27, .04, '#ffe27a', 20); for (const s of [-1, 1]) b.add(G.tor(.2), s * .29, .74, 0, .13, .16, .13, '#ffcf2e'); b.add(G.cone(5), 0, .72, .22, .09, .04, .09, '#ffffff', 0, PI / 2); },
    kure10: b => { b.cyl(0, 0, 0, .28, .06, '#7a4a2f', 18).cyl(0, .06, 0, .04, .3, '#c9922a', 8).add(G.tor(.05), 0, .82, 0, .5, .5, .5, '#c9922a', 0, 0, .4).sph(0, .82, 0, .43, .43, .43, '#3a8ad0', 22, 15); for (const [x, y, z, a, c] of [[.2, .95, .32, .2, .16], [-.22, .8, .34, .17, .2], [0, 1.16, .18, .22, .1], [.3, .66, .22, .13, .13], [-.3, 1, -.2, .2, .16], [.1, .7, -.36, .22, .15]]) b.sph(x, y, z, a, c, .1, '#5ab85a', 9, 7); },
    tren10m: b => { for (let i = 0; i < 3; i++) { const x = -.55 + i * .55; b.box(x, .14, 0, .46, .26, .26, ['#e2352c', '#ffcf2e', '#3a7ad0'][i]).box(x, .4, 0, .5, .04, .3, '#ffffff'); for (const s of [-1, 1]) for (const q of [-.14, .14]) b.add(G.cyl(10, 1), x + q, .1, s * .13, .08, .03, .08, '#22242c', 0, PI / 2); } b.cyl(-.68, .42, 0, .05, .18, '#22242c', 9).box(0, 0, 0, 1.9, .03, .5, '#8a6a4a'); },
  },
  esya: [['kupa10', '*kupa', 'winner\'s cup', 'şampiyonluk kupası', 350, -6.2, .7, PI / 2, 1, 0, .6, .6], ['kure10', '*kure10', 'big globe', 'büyük yerküre', 240, 4.9, 6.1, 0, 1, 0, .9, .9], ['tren10', '*tren10m', 'toy train', 'oyuncak tren', 160, -4.6, 9.6, 0, 1, 0, 1.9, .5]],
  kadro: {
    zoom: { m: 'suit-woman', s: 1.02, skin: '#f0c39d', hair: '#ff6b4a', c: { Black: '#ffcf2e', White: '#e2352c', Hair_Blond: '#ff6b4a', Hair_Brown: '#d84a2a', 'Feet/Black': '#e2352c' }, w: ['kulaklik10'], ad: 'Miss Zoom' },
    carl: { m: 'worker-man', s: 1.04, skin: '#8a5a3a', hair: '#1c120c', c: { Worker_Vest: '#a83a2a', Worker_Yellow: '#a83a2a', 'Head/Worker_Yellow': '#7a2a1c', LightBrown: '#f4e6c8' }, ad: 'Carl' },
    vroom: { m: 'business-man', s: 1.12, skin: '#e8b88f', hair: '#1c1410', c: { Suit: '#22242c', Black: '#0f1116', Tie: '#e2352c', White: '#c9ccd8' }, w: ['pilot10', 'biyik'], ad: 'Baron Vroom' },
  },
  ani: [{ id: 'final10', x: 1204.4, z: 4797, gizle: g => g.t === 'final10' || g.t === 'kule10', kur: b => { b.box(1204.4, -400, 4797, 1.6, .5, 1.1, '#ffcf2e').box(1204.4, -399.5, 4797, 1.2, .5, .9, '#e9e4d8').cyl(1204.4, -399, 4797, .1, .5, '#ffcf2e', 10).cyl(1204.4, -398.5, 4797, .2, .4, '#ffcf2e', 14, 1.6); } }],
  sahne(y, K1) { if (K1.is10) y('zoom', K1.parasut10 ? 'bitis10' : 's_university', 3, -2); if (K1.parasut10) y('carl', 'tren10', -4, 2); if (K1.final10) { y('vroom', 'havuz10', 3, 5); y('velvet', 'bitis10', -4, -3); } },
};
