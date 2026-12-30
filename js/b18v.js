// 18. bölümün bilgileri: Ters Dünya, fısıldayan kasabalılar, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 18,
  bolge: { ters18: {
    n: 18, ad: 'Ters Dünya', E: 50, R: 120, mini: '#a8b8d8', duvar: '#d4d6f0', acik: 'fisilti18', cikYazi: 'Kendi dünyana düş', hosgeldin: ['(The Upside Down World)', '(Ters Dünya. Burada herkes fısıldar)'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 47 ? 0 : Math.pow((d - 47) * .9, 1.4); },
    renk(c, x, z, y, e, r) { c.set(y > 1 ? '#dcdcf4' : '#c8d4e4'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['terssky18', { top: '#8a94c8', bot: '#f0e8f4', fog: '#d8d8ec', sun: '#fff4f8', si: 1.5, amb: '#f0ecff', gr: '#c0c8e0', ai: 1.8, el: .9, az: .7, night: 0, fn: 36, ff: 130 }],
    kapi: { x: 32, z: 94, r: 4, a: PI, on: 4, sabit: 1, yer: 'ters18k', en: 'The upside down door', yazi: 'Yukarı düş', yaz: 6.4, donus: ['Down is down again', 'Aşağısı yine aşağı'], kapali: ['The door is asleep', 'Kapı açılmıyor. Önce Nilo ile konuş'], nerede: 'Çiftliğin yanındaki ters duran kapıdan ya da haritadan git.', post: [[0, 0, 3.4, 1]] },
    yerler: { tkap18: ['The upside down door', 0, -41, PI], meydan18: ['The quiet square', 4, -5, PI], saat18: ['The turning house', 26, -12, -PI / 2], foto18: ['The photo room', -26, -12, PI / 2], kopru18: ['The thread bridge', 2, 30, PI] },
    harita: { tkap18: [0, -6], meydan18: [20, 0], saat18: [18, -4], foto18: [-18, -4], kopru18: [0, 14] },
    env: [['tree', 0, 12]],
  } },
  nerede: { ters18k: 'çiftliğin yanındaki ters duran kapıda', meydan18: 'Ters Dünya\'nın sessiz meydanında', saat18: 'Ters Dünya\'daki dönen evde', foto18: 'Ters Dünya\'daki fotoğraf odasında', kopru18: 'Ters Dünya\'daki ip köprüde' },
  ik: { ters18: '<path d="M8 20V6M4.500 9.500L8 6l3.500 3.500M16 4v14M12.500 14.500L16 18l3.500-3.500"/>', don18: '<path d="M4 12a8 8 0 0 1 14-5.300M18 3v4h-4M20 12a8 8 0 0 1-14 5.300M6 21v-4h4"/>' },
  sarki: [['ters', 'Ters Dünya', 'Uzak piyano, uzun sessizlikler']], sarkiYer: { ters18: 'ters' },
  sand: [[1170, 9628], [1232, 9574]],
  rozet: [['tersyuz18', 'İki dünyanın dostu', '18. bölümü tamamla', K => K.gorev.son18], ['tuy18', 'Gök yürüyüşçüsü', 'Göğün zemininde 12 fısıltıyı bul', K => Object.keys(K.fis18 || {}).length >= 12], ['hazine15', 'Sessiz hazine', '54 sandık bul', K => Object.keys(K.sandik).length >= 54]],
  toyun: [['dusus18', 'ters18', 'Yukarı düşüş', 'Düşerken doğru resmi yakala', 'dusus18'], ['ip18', 'don18', 'Işık ipi', 'Işığı kelimeden doğru resme çek', 'ip18']],
  yeni3: { dusus18: ['meydan18', 'nilo'], ip18: ['kopru18', 'nilo'] },
  kisi: [
    ['levon', 'saat18', 'ip18', '(whispering) Some words have lost their pictures.', '(fısıldayarak) Bazı kelimeler resimlerini kaybetti.', 'Join them with light, please.', 'Onları ışıkla birleştir lütfen.', 'Every word is home now.', 'Artık her kelime evinde.'],
    ['nilo', 'meydan18', 'dusus18', '(whispering) Do you want to fall again?', '(fısıldayarak) Yine düşmek ister misin?', 'Catch the right picture on the way!', 'Yolda doğru resmi yakala!', 'You fall better than me!', 'Benden iyi düşüyorsun!'],
    ['shelly', 'agac17', 'ag17', 'Old words are flying around the old tree.', 'Eski kelimeler yaşlı ağacın çevresinde uçuyor.', 'Be a spider and catch the right one!', 'Örümcek ol ve doğru olanı yakala!', 'Eight good legs!', 'Sekiz iyi bacak!'],
    ['buzz', 'depo17', 'raf17', 'Bzz! The shelf is a mess again.', 'Bzz! Raf yine karışmış.', 'Turn it and find the right picture!', 'Onu çevir ve doğru resmi bul!', 'Everything is in its place!', 'Her şey yerinde!'],
  ],
  sapka: [['semsiye18', 'Ters şemsiye', 250], ['ay18', 'Yarım ay tacı', 270]], arac: [['*bulut18', 'Ters araba', 1200]],
  wear: {
    semsiye18: b => { b.cyl(0, .06, 0, .012, .3, '#5a6080', 6); for (let i = 0; i < 8; i++) b.add(G.sph(7, 5), Math.sin(i * .785) * .14, .42, Math.cos(i * .785) * .14, .1, .05, .1, i % 2 ? '#b8a8e8' : '#ffffff', i * .785, -.4); },
    ay18: b => { b.add(G.tor(.09), 0, .06, 0, .15, .155, .2, '#c8d0f0', 0, PI / 2).add(G.tor(.22, PI * 1.2), 0, .24, .06, .09, .09, .09, '#fff0b8', 0, 0, .9); },
  },
  giysi: [['g_gece18', 'ceket', 'moon coat', 'ay paltosu', 350, { c: '#8a94c8', yaka: '#ffffff' }], ['g_sessiz18', 'ust', 'plain white shirt', 'sade beyaz gömlek', 140, { c: '#f4f4fc' }], ['g_tuy18', 'ayak', 'cloud socks', 'bulut çorap', 120, { c: '#dfe8ff' }]],
  esyaYap: {
    terslamba18: b => { b.cyl(0, 1.5, 0, .02, .5, '#5a6080', 5).add(G.cyl(16, .6), 0, 1.36, 0, .3, .34, .3, '#c8b8f0', 0, PI).sph(0, 1.12, 0, .13, .13, .13, '#fff4c0', 10, 8).cyl(0, 0, 0, .34, .06, '#8a94c8', 18).cyl(0, .06, 0, .03, 1, '#8a94c8', 6); },
    tersayna18: b => { b.box(0, 0, 0, .9, 1.6, .08, '#8a94c8').box(0, .1, .045, .74, 1.4, .02, '#dff0ff', 0, 0).add(G.gable(), 0, .1, .03, .7, -.4, .06, '#b8a8e8'); b.sph(0, .9, .07, .14, .14, .02, '#fff0b8', 10, 7); },
    kum18: b => { b.box(0, 0, 0, .6, .08, .6, '#a8703c').box(0, 1.1, 0, .6, .08, .6, '#a8703c').add(G.cone(16), 0, .34, 0, .24, .5, .24, '#dff0ff').add(G.cone(16), 0, .84, 0, .24, .5, .24, '#dff0ff', 0, PI).add(G.cone(12), 0, .92, 0, .17, .3, .17, '#ffcf6a', 0, PI); for (const x of [-.24, .24]) for (const z of [-.24, .24]) b.cyl(x, .08, z, .025, 1.02, '#c98f5a', 6); },
  },
  esya: [['terslamba18', '*terslamba18', 'upside down lamp', 'ters lamba', 240, 3.6, 2.6, 0, 1, 0, .4, .4], ['kum18', '*kum18', 'upward hourglass', 'yukarı akan kum saati', 330, 9.6, -5.9, 0, 1, 0, .4, .4]],
  kadro: {
    nilo: { m: 'hoodie-man', s: .68, head: 1.28, skin: '#f4e8ec', hair: '#dfe6ff', brow: '#b8c0e0', c: { Purple: '#8a94c8', LightBlue: '#e8ecf8', 'Feet/Purple': '#6a74a8', White: '#ffffff' }, ad: 'Nilo' },
    aura: { m: 'woman-b', s: .68, head: 1.28, skin: '#f8e4d0', hair: '#ffb84a', c: { White: '#ffb03a', Grey: '#e8603a', Hair_Blond: '#ffb84a', Hair_Brown: '#e89a2a', Orange: '#ffe08a' }, ad: 'Aura' },
    levon: { m: 'suit-woman', s: .9, skin: '#f0dcd8', hair: '#f4f4fc', brow: '#c8c8d8', c: { Black: '#b8a8e8', White: '#ffffff', Hair_Blond: '#f4f4fc', Hair_Brown: '#dcdcec', 'Feet/Black': '#6a74a8' }, w: ['gozluk'], ad: 'Mrs Levon' },
  },
  ani: [{ id: 'son18', x: 1200, z: 9612, gizle: () => false, kur: b => { const X = 1200, Y = -400, Z = 9612; for (let i = 0; i < 9; i++) { const a = i * .7; b.add(G.sph(9, 6), X + Math.sin(a) * 2.4, Y + 11 + Math.cos(a * 1.7), Z + Math.cos(a) * 2.4, .7, .5, .24, i % 2 ? '#ffcf2e' : '#ffe27a', a, .4); } } }],
  sahne(y, K1) { if (K1.dusus18) y('nilo', 'meydan18', 2, 2); if (K1.fisilti18) y('levon', 'saat18', 2, 0); },
};
void TAU;
