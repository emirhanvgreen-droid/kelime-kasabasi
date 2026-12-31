// 8. bölümün bilgileri: Boş Gemi'nin yeri, kişileri, eşyaları, rozetleri ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
// güvertenin yarı genişliği: kıç düz, burun sivri
export const gemiEn = z => z < -46 || z > 47 ? 0 : z < 12 ? 13 : 13 * Math.sqrt(Math.max(0, 1 - ((z - 12) / 35) ** 2));

export default {
  n: 8,
  bolge: { gemi8: {
    n: 8, ad: 'Yaşayan Gemi', E: 60, R: 120, mini: '#2f6f86', duvar: '#d8574a', acik: 'bos8', cikYazi: 'Kumsala dön', hosgeldin: ['Welcome aboard!', 'Gemiye hoş geldin!'], cikis: [0, -43.4], gel: [0, -36, 0],
    y: (x, z) => Math.abs(x) < gemiEn(z) - .4 && z > -46 && z < 46.6 ? 0 : -6.5,
    renk(c, x, z, y, e, r) { if (y > -1) c.set(Math.floor((x + 40) / 1.3) % 2 ? '#b07a48' : '#a56f3f').offsetHSL(0, 0, (r - .5) * .03); else c.set('#2c6d86').offsetHSL(0, 0, Math.sin(x * .3 + Math.sin(z * .21) * 2) * .03 + (r - .5) * .03); },
    sky: ['gemisky', { top: '#1c3350', bot: '#8fb0ae', fog: '#7d9fa3', sun: '#dff0ff', si: 1.7, amb: '#cfe4ee', gr: '#6a7a78', ai: 1.6, el: .8, az: .7, night: .35, fn: 45, ff: 190 }],
    it: (p, G1) => { const x = p.x - G1.x, z0 = p.z - G1.z, z = Math.max(-44.6, Math.min(43.5, z0)), w = Math.max(1, gemiEn(z) - 1), X = Math.max(-w, Math.min(w, x)), d = Math.hypot(X - x, z - z0); p.x = G1.x + X; p.z = G1.z + z; return d; },
    kapi: { x: 106, z: -46, r: 2.4, kum: 1, a: -PI / 2, on: 2.2, yer: 'gemi0', en: 'The empty ship', yazi: 'Gemiye çık', yaz: 5.2, donus: ['Back to the beach', 'Kumsala döndün'], kapali: ['The ship is far away', 'Gemi uzakta, önce Elif ile konuş'], nerede: 'Kumsaldaki iskeleden ya da haritadan git.', post: [[-1.7, 0, .3, 3], [1.7, 0, .3, 3]] },
    yerler: { gkap8: ['The way out', 0, -38, PI], gemi8: ['The deck', 2, -24, PI], masa8: ['The long table', 5.6, -9, -PI / 2], ocak8: ['The ship\'s mouth', 0, 13.4, PI], tencere8: ['The giant pot', -8, 1.5, PI / 2], burun8: ['The front of the ship', 0, 37.5, PI] },
    harita: { gkap8: [0, -6], gemi8: [22, -2], masa8: [26, 0], ocak8: [22, 2], tencere8: [-26, 0], burun8: [0, 6] },
    env: [['ship', 0, -20], ['table', 0, -9], ['bowl', -10, -20], ['oven', 0, 19], ['pan', 8.5, 5]],
  } },
  dunyaYer: { orman8: ['The old tree', -232, 16, PI / 2, 2] },
  nerede: { orman8: 'Gölge Ormanı\'nda, yaşlı ağacın yanında', gemi0: 'kumsaldaki iskelede', gemi8: 'boş geminin güvertesinde', masa8: 'gemideki uzun masada', ocak8: 'geminin ağzının önünde', tencere8: 'dev tencerenin yanında', burun8: 'geminin burnunda' },
  ik: { izf: '<path d="M8 3.500c2 0 3 2 2.700 4.500-.2 1.600-.7 2.500-.7 4H6c0-1.500-.7-2.700-.7-4.500C5.300 5 6 3.500 8 3.500zM6 14h4c0 2-.700 3-2 3s-2-1-2-3zM16 7.500c-2 0-3 2-2.700 4.500.2 1.600.7 2.500.7 4h4c0-1.500.700-2.700.700-4.500 0-2.500-.700-4-2.700-4zM14 18h4c0 1.800-.700 2.700-2 2.700s-2-.900-2-2.700z"/>', kepce: '<path d="M15 3v9M15 12a5 5 0 1 1-7 0zM15 3h3"/>', burun: '<path d="M13 4c0 5-5 8-5 12a3 3 0 0 0 3 3h5M17 6q3 2 0 4t0 4"/>', dondurma: '<path d="M7 11a5 5 0 1 1 10 0zM7.500 11L12 21l4.500-10"/>' },
  sarki: [['gemi', 'Yaşayan Gemi', 'Sisli deniz ve eski akordeon']], sarkiYer: { gemi8: 'gemi' },
  sand: [[1207, 3575], [1192, 3625]],
  rozet: [['gemici', 'Geminin dostu', '8. bölümü tamamla', K => K.gorev.uyan8], ['anici', 'Işıktan anılar', 'İz feneriyle 12 anıyı bul', K => Object.keys(K.ani8 || {}).length >= 12], ['hazine5', 'Gemi hazinesi', '34 sandık bul', K => Object.keys(K.sandik).length >= 34]],
  toyun: [['ay8', 'dondurma', 'Ay dondurması', 'Doğru topu külaha düşür', 'ay8'], ['kova8', 'burun', 'Güverte çantası', 'Fenerle bak, doğru sandığı aç', 'bos8']],
  yeni3: { ay8: ['aybaz', 'olly'], kova8: ['gemi8', 'basil'] },
  kisi: [
    ['basil', 'gemi8', 'kova8', 'Old words are hiding in my boxes.', 'Eski kelimeler sandıklarımda saklanıyor.', 'Turn on your lantern and open the right one!', 'Fenerini yak ve doğru olanı aç!', 'You have the nose of a cook!', 'Sende aşçı burnu var!'],
    ['rose8', 'burun8', 'telsiz', 'Good day, sailor! The radio is talking again.', 'İyi günler denizci! Telsiz yine konuşuyor.', 'Listen to the old words and find the right pictures.', 'Eski kelimeleri dinle, doğru resimleri bul.', 'Well done, sailor!', 'Aferin denizci!'],
    ['olly', 'aybaz', 'ay8', 'I am going to make a new ice cream with old words!', 'Eski kelimelerle yeni bir dondurma yapacağım!', 'Drop the right one on the cone.', 'Doğru olanı külaha düşür.', 'That is my new favourite!', 'Bu benim yeni favorim!'],
    ['basil', 'tencere8', 'hafiza', 'I put some old words in my soup.', 'Çorbama birkaç eski kelime koydum.', 'Will you help me find the pairs?', 'Çiftleri bulmama yardım eder misin?', 'Delicious!', 'Çok lezzetli!'],
  ],
  sapka: [['kaptan8', 'Kaptan şapkası', 280]], arac: [['*kepce', 'Yüzen kepçe tekne', 640]],
  wear: {
    kaptan8: b => { b.cyl(0, .06, 0, .137, .06, '#1d2b55', 18).add(G.cyl(18, 1.18), 0, .13, 0, .15, .07, .155, '#ffffff').add(G.sph(14, 8), 0, .075, .11, .11, .014, .075, '#16233d').sph(0, .125, .135, .03, .03, .012, '#ffcf2e', 9, 7); },
    asci8: b => { b.cyl(0, .06, 0, .13, .1, '#ffffff', 18); for (let i = 0; i < 7; i++) b.sph(Math.sin(i / 7 * TAU) * .085, .22, Math.cos(i / 7 * TAU) * .085, .085, .08, .085, '#ffffff', 10, 8); b.sph(0, .27, 0, .11, .08, .11, '#ffffff', 12, 9); },
  },
  giysi: [['g_deniz8', 'ust', 'blue sailor T-shirt', 'mavi denizci tişörtü', 80, { c: '#2f6fd0' }], ['g_kaptan8', 'ceket', 'captain\'s jacket', 'kaptan ceketi', 420, { c: '#1d2b55', yaka: '#ffcf2e', kalin: 1 }], ['g_atki8', 'boyun', 'sea blue scarf', 'deniz mavisi atkı', 110, { atki: ['#ffffff', '#2f8fc6'] }]],
  esyaYap: {
    dumen8: b => { b.add(G.tor(.07), 0, 0, 0, .52, .52, .4, '#8a5a34').add(G.cyl(14, 1), 0, 0, .02, .12, .1, .12, '#ffcf2e', 0, PI / 2); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; b.add(G.cyl(7, 1), Math.sin(a) * .36, Math.cos(a) * .36, 0, .028, .66, .028, '#a56f3f', 0, 0, -a).sph(Math.sin(a) * .7, Math.cos(a) * .7, 0, .045, .06, .045, '#ffcf2e', 7, 5); } },
    akvaryum8: b => { b.box(0, 0, 0, 1.3, .5, .55, '#7a4a2f').box(0, .5, 0, 1.24, .74, .5, '#8fdcf0').box(0, 1.24, 0, 1.3, .07, .55, '#3a2416'); for (let i = 0; i < 5; i++) b.sph(-.45 + i * .22, .72 + (i % 3) * .17, .25, .07, .05, .02, ['#ff7a3a', '#ffcf2e', '#e2574a', '#ffffff', '#ff9ac8'][i], 9, 7).add(G.cone(4), -.54 + i * .22, .72 + (i % 3) * .17, .25, .04, .06, .02, '#ff9a4a', 0, 0, -PI / 2); for (let i = 0; i < 4; i++) b.sph(-.4 + i * .26, .56, .24, .05, .12 + (i % 2) * .08, .02, '#2f9a5a', 6, 5); },
    capa8: b => { b.cyl(0, .16, 0, .055, 1.1, '#5a6a80', 10).add(G.tor(.14), 0, 1.36, 0, .13, .13, .13, '#5a6a80').box(0, 1.02, 0, .56, .08, .08, '#5a6a80').add(G.tor(.13, PI), 0, .46, 0, .42, .42, .42, '#5a6a80', 0, 0, PI); for (const s of [-1, 1]) b.add(G.cone(4), s * .42, .5, 0, .1, .22, .07, '#5a6a80'); b.cyl(0, 0, 0, .34, .12, '#8a5a34', 16); },
  },
  esya: [['dumen8', '*dumen8', 'ship\'s wheel', 'gemi dümeni', 220, -6.42, 7.4, PI / 2, 1, 1.5], ['akvaryum8', '*akvaryum8', 'fish tank', 'akvaryum', 380, -3.4, 5.4, 0, 1, 0, 1.3, .6], ['capa8', '*capa8', 'old anchor', 'eski çapa', 190, 5.9, -3.2, 0, 1, 0, .8, .8]],
  kadro: {
    basil: { m: 'casual-man', s: 1.05, skin: '#e2a982', hair: '#7a3a1c', c: { Red_Dark: '#ffffff', LightBlue: '#4a5a78', LightBrown: '#e2574a' }, w: ['asci8', 'biyik'], ad: 'Basil' },
    rose8: { m: 'suit-woman', s: 1.02, skin: '#c98f62', hair: '#b5432a', c: { Black: '#1d2b55', White: '#ffffff', Hair_Blond: '#b5432a', Hair_Brown: '#8a2f1c' }, w: ['kaptan8'], ad: 'Captain Rose' },
    olly: { m: 'hoodie-man', s: .78, head: 1.15, skin: '#8a5a3a', hair: '#1c120c', c: { Purple: '#2f8fc6', LightBlue: '#ffffff', 'Feet/Purple': '#e2574a', White: '#ffffff' }, ad: 'Olly' },
    ikiz1: { m: 'woman-a', s: .96, skin: '#f0c39d', hair: '#e8bd4e', c: { LimeGreen: '#ff9a4a', Gold: '#ffffff', 'Feet/Red': '#3a4a78' }, ad: 'Pip and Pop' },
    gemi: { gemiyuz: 1, ad: 'Bertha', w: [] },
  },
  ani: [{ id: 'bos8', x: 1194.4, z: 3580, gizle: g => g.t === 'bos8', kur: b => { b.cyl(1194.4, -400, 3580, .5, .5, '#8a5a34', 14).cyl(1194.4, -399.5, 3580, .46, .06, '#ffcf2e', 14).sph(1194.4, -399.3, 3580, .2, .16, .2, '#e2574a', 10, 8); } }],
  // görevlerden sonra gezerken nerede dururlar
  sahne(y, K8) { if (K8.yutan8) y('basil', K8.uyan8 ? 'gemi8' : 'tencere8', -3, 3); if (K8.dag8) y('rose8', K8.uyan8 ? 'burun8' : 'gemi8', -5, -2); if (K8.oda8) y('ikiz1', 'masa8', 3, 6); if (K8.ay8) y('olly', 'aybaz', -3, 2); },
};

