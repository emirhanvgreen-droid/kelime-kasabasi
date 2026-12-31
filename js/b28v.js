// 28. bölümün bilgileri: Rüya Denizi, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 28,
  bolge: { ruya28g: {
    n: 28, ad: 'Rüya Denizi', E: 47, R: 130, mini: '#c79be0', duvar: '#6a4fb0', acik: 'uyku28', cikYazi: 'Uyan', hosgeldin: ['The Dream Sea', 'Rüya Denizi. Burada her şey olabilir'], cikis: [0, -38], gel: [0, -31, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 40 ? 0 : d < 47 ? -(d - 40) * .1 : -.7 - Math.min(5, (d - 47) * .5); },
    renk(c, x, z, y, e, r) { c.set(y < -.5 ? '#8a7ae0' : '#f4d0e8'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['ruyasky28', { top: '#4a35a8', bot: '#ffc0dc', fog: '#d8a8e4', sun: '#ffe0f0', si: 1.9, amb: '#f4e0ff', gr: '#b890d8', ai: 1.9, el: .7, az: 2.2, night: .35, fn: 60, ff: 230 }],
    kapi: { x: -77, z: 60, r: 3.6, a: PI / 2, on: 3.8, sabit: 1, yer: 'yatak28', en: 'The old bed', yazi: 'Uykuya dal', yaz: 4.9, donus: ['Good morning!', 'Kasabadasın. Uyandın'], kapali: ['Not sleepy yet', 'Henüz uykun yok. Önce Opal ile konuş'], nerede: 'Kasabanın batısındaki dev yataktan ya da haritadan git.', post: [[-1.5, 0, 1, 3], [1.5, 0, 1, 3], [0, -1.6, 1.2, 3]] },
    yerler: { ryat28: ['The old bed', 0, -35, PI], iskele28: ['The bed ship', 22, -14, PI / 2], resim28: ['The painter\'s island', -21, -6, -PI / 2], ev28: ['The house with no windows', 0, 18, 0], atolye28: ['The dream workshop', 22, 12, PI / 2], fener28: ['The lighthouse', -20, 20, -PI / 2] },
    harita: { ryat28: [0, -6], iskele28: [6, 0], resim28: [-6, 0], ev28: [0, 6], atolye28: [6, 2], fener28: [-6, 4] },
    env: [['sea', 20, -20], ['sea', -26, 10]],
  } },
  nerede: { yatak28: 'kasabanın batısındaki dev yatağın yanında', iskele28: 'Rüya Denizi\'nde, yatak gemisinin yanında', resim28: 'ressamın şövalesinin başında', ev28: 'penceresiz evin önünde', atolye28: 'rüya atölyesinde', fener28: 'deniz fenerinin altında' },
  ik: { firca28: '<path d="M14 4l6 6-8 8-6-6zM6 12c-3 1-2 5-4 7 3 1 7 1 8-3"/>', silgi28: '<path d="M8 19l-5-5L13 4l7 7-8 8zM8 9l7 7M12 19h9"/>', yatak28: '<path d="M3 18V7M3 15h18v3M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>', istir28: '<path d="M3 14c0-6 4-9 9-9s9 3 9 9M3 14h18l-3 5H6z"/><circle cx="12" cy="14" r="2"/>' },
  sarki: [['ruya', 'Rüya Denizi', 'Müzik kutusu ve yumuşak korodan bir vals']], sarkiYer: { ruya28g: 'ruya' },
  sand: [[1188, 15590], [1213, 15622]],
  rozet: [['ruya28', 'İlk rüya', '28. bölümü tamamla', K => K.gorev.firtina28], ['baykus28', 'Yükseklerin ressamı', 'Direklerde uyuyan 12 baykuşu uyandır', K => Object.keys(K.baykus28 || {}).length >= 12]],
  toyun: [['ciz28', 'firca28', 'Yıldız yolu', 'Yıldızdan doğru resme çizgi çek', 'firca28'], ['istir28', 'istir28', 'Rüya istiridyeleri', 'Resimleri aklında tut, doğru kabuğu aç', 'gemi28']],
  yeni3: { ciz28: ['resim28', 'opal'], istir28: ['iskele28', 'doze'] },
  kisi: [
    ['opal', 'resim28', 'ciz28', 'The stars fall down here, and they can\'t find the way home.', 'Yıldızlar buraya düşüyor ve eve giden yolu bulamıyorlar.', 'Draw a line from the star to the right picture.', 'Yıldızdan doğru resme bir çizgi çek.', 'You draw so well!', 'O kadar güzel çiziyorsun ki!'],
    ['doze', 'iskele28', 'istir28', 'I am so sleepy that I forgot what is in my shells.', 'O kadar uykuluyum ki kabuklarımda ne olduğunu unuttum.', 'Look at them carefully. They will close soon!', 'Onlara dikkatle bak. Birazdan kapanacaklar!', 'Such a good memory! Mine is asleep.', 'Ne güzel bir hafıza! Benimki uyuyor.'],
    ['igor', 'yuk27', 'bavul27', 'My suitcases are full of old words. They are very heavy.', 'Bavullarım eski kelimelerle dolu. Çok ağırlar.', 'Lift the right one with your mind, won\'t you?', 'Doğru olanı aklınla kaldır, olur mu?', 'Bravo! I can still only move a spoon.', 'Bravo! Ben hâlâ yalnızca bir kaşığı oynatabiliyorum.'],
    ['sable', 'vagon27k', 'bilet27o', 'The train stops everywhere now, but the signs are missing.', 'Tren artık her yerde duruyor ama tabelalar kayıp.', 'Stop at the platform with the right picture, please.', 'Doğru resimli peronda dur lütfen.', 'On time! It feels wonderful, doesn\'t it?', 'Tam zamanında! Harika bir duygu, değil mi?'],
  ],
  sapka: [['uykuluk28', 'Uyku takkesi', 260], ['ayt28', 'Hilal tacı', 460]], arac: [['*yatak28', 'Tekerlekli yatak', 1850]],
  wear: {
    uykuluk28: b => { b.cyl(0, .02, 0, .25, .08, '#ffffff', 22).cyl(0, .09, 0, .23, .16, '#8a7ae0', 22, .8); [[.02, .28, -.02, .16], [.09, .36, -.07, .12], [.17, .36, -.12, .09], [.24, .28, -.16, .07], [.27, .17, -.18, .05]].forEach(([x, y, z, r]) => b.sph(x, y, z, r, r, r, '#8a7ae0', 12, 9)); b.sph(.27, .08, -.18, .075, .075, .075, '#ffffff', 10, 8); for (let i = 0; i < 5; i++) b.sph(Math.sin(i * 1.26) * .235, .17, Math.cos(i * 1.26) * .235, .03, .03, .02, '#ffe27a', 7, 5); },
    ayt28: b => { b.add(G.tor(.06), 0, .1, 0, .25, .25, .25, '#c8b8f8', 0, PI / 2); for (let i = 0; i < 9; i++) { const a = -2.2 + i * .55, r = .14; b.sph(Math.sin(a) * r, .33 - Math.cos(a) * r, .22, .028 + Math.sin(i / 8 * PI) * .03, .034 + Math.sin(i / 8 * PI) * .02, .03, '#ffe27a', 8, 6); } for (const s of [-1, 1]) b.sph(s * .2, .19, .15, .035, .035, .03, '#ffffff', 7, 5); },
  },
  giysi: [['g_pijama28', 'ceket', 'pyjama top', 'pijama üstü', 380, { c: '#8a9ae8', yaka: '#ffffff' }], ['g_bulut28', 'ust', 'cloud shirt', 'bulutlu tişört', 190, { c: '#c8e4ff' }], ['g_terlik28', 'ayak', 'moon slippers', 'ay terlikleri', 170, { c: '#ffd9f0' }]],
  esyaYap: {
    aylamba28: b => { b.cyl(0, 0, 0, .26, .06, '#6a4fb0', 24).cyl(0, .06, 0, .04, .5, '#c8b8f8', 10); for (let i = 0; i < 15; i++) { const a = -2.5 + i * .357, r = .34, k = Math.sin(i / 14 * PI); b.sph(Math.sin(a) * r, .95 - Math.cos(a) * r, 0, .05 + k * .09, .06 + k * .07, .05 + k * .06, '#fff0a8', 10, 8); } b.box(.12, .84, 0, .01, .28, .01, '#c8b8f8', 0, 0).sph(.12, .82, 0, .07, .07, .04, '#ffffff', 8, 6); },
    bulutyatak28: b => { b.box(0, .12, 0, 1.5, .22, 2.3, '#a890e0'); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; b.sph(Math.sin(a) * .74, .26, Math.cos(a) * 1.12, .28, .24, .28, '#ffffff', 11, 8); } b.sph(0, .42, .1, .72, .2, 1.05, '#d8ecff', 18, 12).sph(0, .58, -.8, .46, .16, .26, '#ffffff', 14, 9).sph(0, .52, .5, .7, .16, .62, '#c8b0f8', 16, 10); },
  },
  esya: [['aylamba28', '*aylamba28', 'moon lamp', 'ay lambası', 300, 4.4, 11, 0, 1, 0, .4, .4], ['bulutyatak28', '*bulutyatak28', 'cloud bed', 'bulut yatak', 620, 12.4, 5.2, 0, 1, 0, .8, 1.2]],
  kadro: {
    opal: { m: 'woman-b', s: .98, skin: '#e8b88f', hair: '#ff9ad0', brow: '#c86aa0', c: { White: '#8a9ae8', Grey: '#6a4fb0', Hair_Blond: '#ff9ad0', Hair_Brown: '#e87ab8', Orange: '#ffe27a' }, w: ['ayt28'], ad: 'Opal' },
    doze: { m: 'casual-man', s: 1.03, skin: '#f0c39d', hair: '#eef0f6', brow: '#d8dce8', c: { Red_Dark: '#8a9ae8', LightBlue: '#8a9ae8', LightBrown: '#c8d4ff', White: '#ffffff' }, w: ['uykuluk28', 'biyik'], ad: 'Captain Doze' },
    nox: { m: 'business-man', s: 1.05, skin: '#c4c4cc', hair: '#5a5a64', brow: '#4a4a54', c: { Suit: '#6a6a76', Black: '#54545e', Tie: '#8a8a94', White: '#d8d8de' }, w: [], ad: 'Mr Nox' },
  },
  ani: [],
  sahne(y, K1) { if (K1.gemi28) y('doze', 'iskele28', -2.4, 1); if (K1.firca28) y('opal', 'resim28', 2.4, 0); if (K1.atolye28) y('nox', 'atolye28', -2.6, .6); },
};
