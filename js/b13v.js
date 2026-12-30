// 13. bölümün bilgileri: Kara Ev'in bahçesi, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 13,
  bolge: { karaev13: {
    n: 13, ad: 'Kara Ev', E: 48, R: 120, mini: '#2a2c44', duvar: '#8a7ac0', acik: 'golge13', cikYazi: 'Kasabaya dön', hosgeldin: ['The Black House is listening...', 'Kara Ev dinliyor...'], cikis: [0, -42], gel: [0, -34, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 45 ? 0 : -Math.pow((d - 45) * .8, 1.6); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) > 45 ? '#23263a' : '#3a4a48'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['karasky', { top: '#0b1026', bot: '#3a4468', fog: '#2a3250', sun: '#b8c8ff', si: 1.35, amb: '#a4b4e8', gr: '#46465e', ai: 1.6, el: .9, az: .8, night: .7, fn: 22, ff: 125 }],
    kapi: { x: -112, z: 58, r: 4, a: PI / 2, on: 3.4, yer: 'demir13', en: 'The iron gate', yazi: 'Bahçeye gir', yaz: 7.2, donus: ['Back to the town', 'Kasabaya döndün'], kapali: ['The gate is locked', 'Kapı kilitli, önce müfettişle konuş'], nerede: 'Okulun arkasındaki demir kapıdan ya da haritadan git.', post: [[-3.1, 0, .7, 6], [3.1, 0, .7, 6]] },
    yerler: { gkap13: ['The way home', 0, -38, PI], kapi13: ['The black house', 4, 9, PI], gul13: ['The dead roses', -24, -6, PI / 2], sera13: ['The glass house', 26, -8, -PI / 2], salin13: ['The old swing', -26, 20, 2.2] },
    harita: { gkap13: [0, -6], kapi13: [22, -2], gul13: [-20, 0], sera13: [20, 0], salin13: [-20, 2] },
    env: [['dark', 0, 26], ['narrow', -12, -20], ['round', 12, -22]],
  } },
  nerede: { demir13: 'okulun arkasındaki demir kapıda', kapi13: 'Kara Ev\'in önünde', gul13: 'Kara Ev\'in gül bahçesinde', sera13: 'Kara Ev\'in camlı serasında' },
  ik: { golge: '<path d="M12 3a4 4 0 0 1 4 4c0 1.500-.7 2.500-1.500 3.200C18 11.500 19 15 19 20c-2-1.500-3-1.500-4.700 0-1.500-1.500-3-1.500-4.600 0C8 18.500 7 18.500 5 20c0-5 1-8.500 4.500-9.800C8.700 9.500 8 8.500 8 7a4 4 0 0 1 4-4zM10.500 7v.1M13.500 7v.1"/>', lamba13: '<path d="M9 3h6l3 9H6zM12 12v6M8 21h8M10 18h4"/>', tablo13: '<rect x="4" y="4" width="16" height="16" rx="1.500"/><circle cx="12" cy="10.500" r="2.700"/><path d="M7.500 17c.7-2.500 2.300-3.500 4.500-3.500s3.800 1 4.500 3.500"/>' },
  sarki: [['karaev', 'Kara Ev', 'Müzik kutusu ve derin yaylılar']], sarkiYer: { karaev13: 'karaev' },
  sand: [[1166, 6622], [1234, 6578]],
  rozet: [['karaevci', 'Gölgelerin dostu', '13. bölümü tamamla', K => K.gorev.son13], ['golgeci', 'Gölge avcısı', '12 kaçak gölgeyi yakala', K => Object.keys(K.kacak13 || {}).length >= 12], ['hazine10', 'Karanlık hazine', '44 sandık bul', K => Object.keys(K.sandik).length >= 44]],
  toyun: [['duvar13', 'golge', 'Duvarın içinde', 'Gölge olup doğru resme yürü', 'duvar13'], ['kimdi13', 'tablo13', 'Hangi tablo?', 'Yanlış lambaları söndür, doğrusunu bırak', 'kimdi13']],
  yeni3: { duvar13: ['gul13', 'shade'], kimdi13: ['kapi13', 'crane'] },
  kisi: [
    ['shade', 'gul13', 'duvar13', 'Old words hang on the wall tonight.', 'Bu gece duvarda eski kelimeler asılı.', 'Become a shadow and find them.', 'Gölge ol ve onları bul.', 'You are flatter than me!', 'Benden bile düzsün!'],
    ['crane', 'kapi13', 'kimdi13', 'I have hung some old pictures again.', 'Bazı eski resimleri yeniden astım.', 'Turn off the wrong lamps, please.', 'Yanlış lambaları söndür lütfen.', 'I could hear you smile.', 'Gülümsediğini duydum.'],
    ['mira', 'vadi12', 'posta12', 'The wind has brought more old words.', 'Rüzgar başka eski kelimeler getirdi.', 'If you call Ember, he will help you.', 'Ember\'i çağırırsan sana yardım edecek.', 'The valley thanks you.', 'Vadi sana teşekkür ediyor.'],
    ['tobi', 'yuva12', 'bakim12', 'The baby hasn\'t eaten yet!', 'Bebek daha yemek yemedi!', 'If you feed him, he will sleep.', 'Onu beslersen uyuyacak.', 'He is already asleep!', 'Çoktan uyudu!'],
  ],
  sapka: [['silindir13', 'Kahya şapkası', 230], ['yarasa13', 'Yarasa tacı', 260]], arac: [['*tabut13', 'Kara araba', 950]],
  wear: {
    silindir13: b => { b.cyl(0, .06, 0, .205, .02, '#1a1a26', 24).cyl(0, .07, 0, .128, .2, '#1a1a26', 22, 1.08).cyl(0, .08, 0, .134, .035, '#8a7ac0', 22); },
    yarasa13: b => { b.add(G.tor(.09), 0, .07, 0, .14, .148, .12, '#2a2438', 0, PI / 2); b.sph(0, .13, .13, .04, .045, .03, '#2a2438', 9, 7); for (const s of [-1, 1]) b.add(G.cone(3), s * .085, .14, .12, .06, .12, .012, '#3a3050', 0, 0, -s * 1.2).add(G.cone(4), s * .022, .18, .13, .014, .04, .014, '#2a2438').sph(s * .016, .135, .158, .008, .01, .006, '#ffcf2e', 5, 4); },
  },
  giysi: [['g_pelerin13', 'ceket', 'long black coat', 'uzun siyah palto', 380, { c: '#1c1a2a', yaka: '#8a7ac0', kalin: 1 }], ['g_mor13', 'ust', 'purple shirt', 'mor gömlek', 150, { c: '#6a5ab0' }], ['g_sessiz13', 'ayak', 'soft black slippers', 'yumuşak siyah terlik', 130, { c: '#2a2438' }], ['g_kanat13', 'sirt', 'bat wings', 'yarasa kanadı', 620, { kanat: '#3a3050', ej: 1 }]],
  esyaYap: {
    saat13: b => { b.box(0, 0, 0, .7, .3, .5, '#3a2430').box(0, .3, 0, .54, 1.3, .4, '#4a2e3c').box(0, 1.6, 0, .72, .66, .5, '#3a2430').add(G.cone(4), 0, 2.4, 0, .5, .3, .36, '#3a2430', PI / 4).add(G.cyl(20, 1), 0, 1.93, .26, .25, .03, .25, '#f4ead0', 0, PI / 2).box(0, 2, .285, .02, .15, .01, '#1a1018', 0, 0).box(.05, 1.93, .285, .12, .02, .01, '#1a1018', 0, 0).box(0, .5, .21, .34, .9, .01, '#1a1018', 0, 0).cyl(0, .66, .22, .02, .6, '#ffcf5a', 6).add(G.cyl(14, 1), 0, .64, .23, .09, .02, .09, '#ffcf5a', 0, PI / 2); },
    mum13: b => { b.cyl(0, 0, 0, .2, .06, '#8a7a5a', 16).cyl(0, .06, 0, .035, .5, '#8a7a5a', 9).box(0, .54, 0, .56, .05, .05, '#8a7a5a'); for (const x of [-.26, 0, .26]) b.cyl(x, .56, 0, .06, .04, '#8a7a5a', 10).cyl(x, .6, 0, .036, x ? .16 : .24, '#f4ead0', 9).cone(x, x ? .76 : .84, 0, .026, .09, '#ffb03a', 7); },
    noir13: b => { b.box(0, 0, 0, 1.2, 1.5, .08, '#8a6a2a').box(0, .1, .05, 1, 1.3, .01, '#241a30').sph(0, .82, .06, .2, .25, .02, '#e8dcd4', 14, 10).sph(0, .96, .055, .25, .22, .015, '#c8c4d0', 13, 9).sph(0, .4, .055, .36, .34, .02, '#1a1424', 14, 9); for (const s of [-1, 1]) b.sph(s * .075, .84, .085, .024, .018, .01, '#22142c', 6, 5); b.box(0, .72, .085, .09, .016, .01, '#a83a4a', 0, 0); },
  },
  esya: [['saat13', '*saat13', 'grandfather clock', 'ayaklı saat', 390, 6, -4.4, -PI / 2, 1, 0, .7, .7], ['mum13', '*mum13', 'three candles', 'üçlü şamdan', 170, 3, 9.6, 0, 1, 0, .4, .4], ['noir13', '*noir13', 'strange portrait', 'garip portre', 280, -6.4, 6.4, PI / 2, 1, 1.4]],
  kadro: {
    noir: { m: 'suit-woman', s: 1.05, skin: '#e8dcd4', hair: '#c8c4d0', c: { Black: '#1a1424', White: '#6a5ab0', Hair_Blond: '#d8d4e0', Hair_Brown: '#b0acbc', 'Feet/Black': '#1a1424' }, ad: 'Madame Noir' },
    crane: { m: 'business-man', s: 1.2, skin: '#c8c0b8', hair: '#8a8890', c: { Suit: '#1c1a24', Black: '#14121a', Tie: '#6a5ab0', White: '#d8d4dc' }, w: ['silindir13'], ad: 'Mr Crane' },
    shade: { m: 'hoodie-man', s: .98, skin: '#5a54a8', hair: '#2a2658', c: { Purple: '#3a3678', LightBlue: '#4a4690', 'Feet/Purple': '#2a2658', White: '#7a74c8' }, ad: 'Shade' },
  },
  ani: [{ id: 'son13', x: 1212, z: 6620, gizle: () => false, kur: b => { b.box(1212, -400, 6620, 2.4, .3, .4, '#3a2430').box(1210.9, -400, 6620, .2, 3.4, .2, '#3a2430').box(1213.1, -400, 6620, .2, 3.4, .2, '#3a2430').box(1212, -399.2, 6620, 2.3, 2.5, .12, '#8a6a2a').box(1212, -399, 6619.93, 2, 2.1, .02, '#7a9ad0'); b.sph(1211.6, -397.6, 6619.9, .3, .3, .02, '#fff0c0', 12, 8).box(1212, -399, 6619.9, 2, .7, .02, '#5a8a5a', 0, 0); } }],
  sahne(y, K1) { if (K1.sessiz13) y('shade', 'gul13', 3, 2); if (K1.kimdi13) y('crane', 'kapi13', -5, 0); if (K1.son13) y('noir', 'sera13', 0, 3); },
};
