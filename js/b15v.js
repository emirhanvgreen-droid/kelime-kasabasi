// 15. bölümün bilgileri: Devin İçi, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 15,
  bolge: { dev15: {
    n: 15, ad: 'Devin İçi', E: 50, R: 120, mini: '#e88a9a', duvar: '#c85a78', acik: 'mide15', cikYazi: 'Ağızdan çık', hosgeldin: ['Welcome to the stomach!', 'Mideye hoş geldin!'], cikis: [0, -44], gel: [0, -36, 0],
    y: (x, z) => { const d = Math.hypot(x, z), k = d < 46 ? Math.sin(x * .16) * Math.cos(z * .14) * .45 : 0; return d < 46 ? k : k + Math.pow((d - 46) * .9, 1.5); },
    renk(c, x, z, y, e, r) { c.set(e > .9 ? '#c84a6a' : '#f0909a'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['midesky', { top: '#4a1f4c', bot: '#d08aa8', fog: '#b86a94', sun: '#fff0dc', si: 1.7, amb: '#ffe0e4', gr: '#b87a94', ai: 1.6, el: .95, az: .5, night: 0, fn: 34, ff: 120 }],
    kapi: { x: -14, z: 100, r: 8, a: PI, on: 7.4, sabit: 1, yer: 'dev15k', en: 'Gulp the giant', yazi: 'Ağzından içeri gir', yaz: 9.4, donus: ['Back in the town', 'Kasabaya döndün'], kapali: ['He is asleep', 'Uyuyor, ağzını açmıyor. Önce Doktor Pim ile konuş'], nerede: 'Kasabanın arkasında yatan Gulp\'ın ağzından ya da haritadan git.', post: [[-5, -1, 3.4, 8], [5, -1, 3.4, 8], [0, -6, 6, 8]] },
    yerler: { bkap15: ['The throat', 0, -41, PI], kiyi15: ['The green shore', 6, -26, PI], ates15: ['The big pot', 25, -6, -PI / 2], kafe15: ['The umbrella cafe', 22, 20, -PI / 2], klinik15: ['The plaster clinic', -24, 20, PI / 2], okul15y: ['The school bus', -26, -8, PI / 2], burun15: ['The nose tunnel', 0, 34, PI] },
    harita: { bkap15: [0, -6], kiyi15: [18, -4], ates15: [20, 0], kafe15: [20, 4], klinik15: [-20, 4], okul15y: [-20, 0], burun15: [0, 14] },
    env: [['clinic', -31, 20], ['pie', 25, 24]],
  } },
  nerede: { dev15k: 'kasabanın arkasında yatan devin yanında', kiyi15: 'devin midesindeki yeşil kıyıda', ates15: 'devin midesindeki büyük tencerede', kafe15: 'devin midesindeki şemsiyeli kafede', klinik15: 'devin midesindeki klinikte', okul15y: 'devin midesindeki okul otobüsünde', burun15: 'devin burun tünelinde' },
  ik: { balon15: '<circle cx="12" cy="12" r="8.500"/><path d="M7.500 10.500a5 5 0 0 1 4-3.500"/>', sapan15: '<path d="M4 14c3-6 6-6 8 0s5 6 8 0"/><circle cx="12" cy="6" r="2.500"/>' },
  sarki: [['mide', 'Devin İçi', 'Şakacı bas, balon sesleri ve vibrafon']], sarkiYer: { dev15: 'mide' },
  sand: [[1168, 7838], [1236, 7772]],
  rozet: [['devdostu', 'Devin doktoru', '15. bölümü tamamla', K => K.gorev.cikis15], ['sise15', 'Şişe avcısı', 'Denizdeki 12 şişeyi topla', K => Object.keys(K.sise15 || {}).length >= 12], ['hazine12', 'Mide hazinesi', '48 sandık bul', K => Object.keys(K.sandik).length >= 48]],
  toyun: [['mide15', 'balon15', 'Meyve denizi', 'Doğru resmin üstüne zıpla', 'mide15'], ['kim15', 'fener', 'Karanlıkta ara', 'Lambayı gezdir, doğru resmi bul', 'kim15']],
  yeni3: { mide15: ['kiyi15', 'tina'], kim15: ['burun15', 'nano'] },
  kisi: [
    ['tina', 'kiyi15', 'mide15', 'Old words are swimming in the green sea.', 'Eski kelimeler yeşil denizde yüzüyor.', 'Jump on the right one!', 'Doğru olanın üstüne zıpla!', 'You didn\'t get wet!', 'Hiç ıslanmadın!'],
    ['nano', 'burun15', 'kim15', 'It is dark in the nose today.', 'Bugün burnun içi karanlık.', 'Take the lamp and look for something.', 'Lambayı al ve bir şey ara.', 'You found everything!', 'Her şeyi buldun!'],
    ['gpa', 'tarla14', 'sapan14', 'The little white ones want to play.', 'Küçük beyazlar oynamak istiyor.', 'They are carrying something old.', 'Eski bir şey taşıyorlar.', 'Nobody shoots better than you!', 'Kimse senden iyi atamaz!'],
    ['iris', 'beyaz14', 'boya14', 'Something is hiding in the white room.', 'Beyaz odada bir şey saklanıyor.', 'Throw some paint, and you will see it.', 'Biraz boya at, onu göreceksin.', 'Everything has a colour again!', 'Her şeyin yine bir rengi var!'],
  ],
  sapka: [['pankek15', 'Pankek şapka', 240], ['steto15', 'Doktor aynası', 260]], arac: [['*ananas15', 'Ananas araba', 1050]],
  wear: {
    pankek15: b => { for (let i = 0; i < 3; i++) b.cyl((i % 2) * .01, .07 + i * .035, 0, .17 - i * .01, .03, i % 2 ? '#e8b060' : '#d9983f', 22); b.cyl(0, .172, 0, .09, .008, '#a8501a', 14).box(0, .18, 0, .05, .025, .05, '#ffe98a', 0, .4); },
    steto15: b => { b.add(G.tor(.05), 0, .06, 0, .135, .14, .3, '#22262e', 0, PI / 2).add(G.cyl(18, 1), 0, .12, .135, .05, .012, .05, '#dfe8f4', 0, PI / 2 - .2).add(G.cyl(10, 1), 0, .12, .142, .014, .014, .014, '#22262e', 0, PI / 2 - .2); },
  },
  giysi: [['g_doktor15', 'ceket', 'doctor\'s coat', 'doktor önlüğü', 340, { c: '#ffffff', yaka: '#e8eef8' }], ['g_meyve15', 'ust', 'fruit T-shirt', 'meyveli tişört', 160, { c: '#ff9a3a' }], ['g_terlik15', 'ayak', 'pink slippers', 'pembe terlik', 120, { c: '#ff8ab0' }]],
  esyaYap: {
    dis15: b => { b.sph(0, .62, 0, .46, .4, .4, '#ffffff', 18, 12).cone(-.2, .5, 0, .22, -.5, '#ffffff', 10).cone(.2, .5, 0, .22, -.5, '#ffffff', 10); for (const s of [-1, 1]) b.sph(s * .14, .68, .37, .045, .06, .03, '#22262e', 8, 6).sph(s * .24, .56, .34, .06, .035, .03, '#ff9ab0', 8, 5); b.sph(0, .56, .39, .06, .035, .02, '#e2574a', 8, 5); },
    kavun15: b => { b.sph(0, .5, 0, .6, .5, .6, '#8ad06a', 18, 12); for (let i = 0; i < 9; i++) b.add(G.tor(.05), 0, .5, 0, .6, .5, .5, '#5aa84a', i * PI / 9); b.box(0, .5, .1, 1.3, .9, 1.2, '#e0b070', 0, 0); },
    akva15: b => { b.box(0, 0, 0, 1.5, .7, .6, '#5a3a5a').box(0, .7, 0, 1.44, .8, .54, '#7ae0b0').box(0, 1.5, 0, 1.5, .08, .6, '#3a2a3a'); for (let i = 0; i < 6; i++) b.sph(-.55 + i * .22, .9 + (i % 3) * .2, .28, .09, .08, .02, ['#ff9a3a', '#b05ad0', '#ffcf2e'][i % 3], 9, 7); },
  },
  esya: [['dis15', '*dis15', 'smiling tooth lamp', 'gülen diş lambası', 210, 5.6, 5.2, -PI / 2, 1, 0, .5, .5], ['akva15', '*akva15', 'fruit aquarium', 'meyve akvaryumu', 380, 1.4, -6.2, 0, 1, 0, .8, .4]],
  kadro: {},
  ani: [{ id: 'cikis15', x: 1212, z: 7818, gizle: () => false, kur: b => { b.cyl(1212, -400, 7818, 1.6, .5, '#ffffff', 24).sph(1212, -398.2, 7818, 1.3, 1.1, 1.1, '#ffffff', 18, 12).cone(1211.4, -398.4, 7818, .6, -1.2, '#ffffff', 10).cone(1212.6, -398.4, 7818, .6, -1.2, '#ffffff', 10); for (const s of [-1, 1]) b.sph(1212 + s * .4, -398, 7818 - 1.05, .12, .17, .08, '#22262e', 8, 6); } }],
  sahne(y, K1) { if (K1.agiz15) y('tina', 'kiyi15', 0, 2); if (K1.mide15) y('bruno', 'ates15', 0, 3); if (K1.mutfak15) y('lily', 'kafe15', 2, 0); if (K1.servis15) y('nano', 'klinik15', 0, 2); if (K1.hasta15) y('prof', 'okul15y', 0, 2); },
};
